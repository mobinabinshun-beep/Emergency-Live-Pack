#!/usr/bin/env python3
"""Read-only, non-publishing machine QA for the Emergency candidate."""
import argparse, hashlib, json, os, re, sys, threading
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]

def blob_sha(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode() + bytes([0]) + data).hexdigest()

def inspect(root=ROOT):
    checks = []
    def add(name, ok, detail):
        checks.append({"name": name, "status": "PASS" if ok else "FAIL", "detail": detail})
    try:
        m = json.loads((root / "emergency-pack-manifest.json").read_text(encoding="utf-8"))
    except Exception as exc:
        add("manifest", False, type(exc).__name__)
        return {"checks": checks, "machine_qa_status": "FAIL", "publication_gate": "BLOCKED",
                "publication_blockers": ["Manifest unreadable"]}
    add("schema", m.get("schema") == "NUGS-EMERGENCY-PACK/1", "Emergency manifest schema")
    add("identity", m.get("packId") == "NUGS-EMERGENCY-LIVE-PACK", "Emergency candidate identity")
    add("candidate", m.get("status") == "MANUAL-DEMO-CANDIDATE", "Line-2 candidate status")
    add("source-sha", bool(re.fullmatch(r"[0-9a-f]{40}", str(m.get("sourceRuntimeCommit", "")))), "Pinned source commit")
    entries = m.get("files") if isinstance(m.get("files"), list) else []
    add("inventory-count", bool(entries) and m.get("sourceFileCount") == len(entries), "Manifest file count")
    seen = set()
    verified = skipped = 0
    for entry in entries:
        rel = str(entry.get("path", ""))
        path = PurePosixPath(rel)
        if not rel or path.is_absolute() or ".." in path.parts or chr(92) in rel or rel in seen:
            add("path:" + rel, False, "Unsafe or duplicate path")
            continue
        seen.add(rel)
        file_path = root.joinpath(*path.parts)
        try:
            file_path.resolve(strict=True).relative_to(root.resolve())
            if any(root.joinpath(*path.parts[:i]).is_symlink() for i in range(1, len(path.parts) + 1)):
                raise ValueError("symlink")
            data = file_path.read_bytes()
            if entry.get("verify") is False:
                skipped += 1
                continue
            ok = len(data) == entry.get("bytes") and blob_sha(data) == entry.get("gitBlobSha")
            add("integrity:" + rel, ok, "Git blob SHA and byte-size match" if ok else "Hash or size mismatch")
            verified += 1
        except Exception as exc:
            add("integrity:" + rel, False, "Missing or unsafe file: " + type(exc).__name__)
    try:
        health_ok = "status=ok" in (root / "health.txt").read_text(encoding="utf-8")
    except Exception:
        health_ok = False
    add("health", health_ok, "health.txt status probe")
    try:
        wrapper = (root / "emergency-demo.html").read_text(encoding="utf-8")
        wrapper_ok = (all(token in wrapper for token in ("emergency-pack-manifest.json", "crypto.subtle", "health.txt", "index.html", "Welcome to N.U — Public Test Demo", "String(message", "missing.map")) and "id=\"version\"" not in wrapper and "id=\"source\"" not in wrapper)
    except Exception:
        wrapper_ok = False
    add("wrapper", wrapper_ok, "Integrity wrapper prerequisites")
    machine = "PASS" if all(item["status"] == "PASS" for item in checks) else "FAIL"
    deployment = m.get("deployment") or {}
    pages = deployment.get("pages", "UNKNOWN")
    publication = "PASS" if pages == "CANONICAL-SAME-ORIGIN-ONLY" and not deployment.get("blocker") else "BLOCKED"
    return {"checks": checks, "machine_qa_status": machine, "publication_gate": publication,
            "publication_blockers": [] if publication == "PASS" else ["Emergency publication is not authorized by manifest."],
            "manifest": {"pack_id": m.get("packId"), "pack_version": m.get("packVersion"),
                         "source_commit": m.get("sourceRuntimeCommit"), "pages_state": pages,
                         "declared_files": len(entries), "verified_files": verified, "skipped": skipped}}

class QuietHandler(SimpleHTTPRequestHandler):
    pack_passport_payload = None

    def do_GET(self):
        if self.path.split("?", 1)[0] == "/pack-passport.json" and self.pack_passport_payload:
            body = json.dumps(self.pack_passport_payload, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def log_message(self, *_args):
        pass

def browser_smoke(root=ROOT):
    from playwright.sync_api import sync_playwright
    manifest = json.loads((root / "emergency-pack-manifest.json").read_text(encoding="utf-8"))
    build_info = json.loads((root / "build-info.json").read_text(encoding="utf-8"))
    QuietHandler.pack_passport_payload = {
        "packId": manifest.get("packId"),
        "packCommit": os.getenv("GITHUB_SHA", "local"),
        "productSourceSha": manifest.get("sourceRuntimeCommit"),
        "humanQaStatus": "PENDING",
        "releaseStatus": "QA_ONLY_NOT_PRODUCTION",
        "deploymentMode": "LOCAL_QA_PREVIEW_ONLY",
        "machineQaRunId": os.getenv("GITHUB_RUN_ID", "local"),
        "files": {
            item.get("path", ""): {"gitBlobSha": item.get("gitBlobSha"), "bytes": item.get("bytes")}
            for item in manifest.get("files", [])
        },
    }
    server = ThreadingHTTPServer(("127.0.0.1", 0),
        lambda *args, **kwargs: QuietHandler(*args, directory=str(root), **kwargs))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = "http://127.0.0.1:" + str(server.server_port)
    results = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            try:
                viewports = [("desktop", {"width": 1365, "height": 900}),
                             ("mobile", {"width": 390, "height": 844})]
                for name, viewport in viewports:
                    errors = []
                    context = browser.new_context(viewport=viewport, service_workers="block")
                    page = context.new_page()
                    page.on("pageerror", lambda error: errors.append(str(error)))
                    page.goto(base + "/emergency-demo.html", wait_until="networkidle", timeout=45000)
                    page.locator("#game").wait_for(state="visible", timeout=30000)
                    status_text = page.locator("#status").inner_text()
                    assert status_text in {"EMERGENCY PACK VERIFIED", "DEMO READY"}, "unexpected demo ready status: " + status_text

                    # Exercise the actual first-visit flow: the intro overlay sits above
                    # the game UI and must be dismissed before testing game navigation.
                    intro = page.locator("#intro")
                    if intro.is_visible():
                        close_intro = page.locator("#intro-close")
                        assert close_intro.is_visible(), "first-visit guide is visible but has no usable close control"
                        close_intro.click()
                        intro.wait_for(state="hidden", timeout=5000)

                    game = page.frame_locator("#game")
                    game.locator("#game-library .game-card").first.wait_for(state="visible", timeout=30000)
                    count = game.locator("#game-library .game-card").count()
                    assert count >= 3, "game cards missing"
                    launch = game.locator("#game-library button[data-game]").first
                    launch.focus()
                    launch.press("Enter")
                    game.locator("#game-view.active").wait_for(state="visible", timeout=15000)
                    game.locator("#game-canvas").wait_for(state="visible", timeout=15000)
                    # The Gateway is the canonical in-game navigation surface.
                    # nu-hex-gateway.css intentionally hides #back-home while nu-game-active.
                    gateway_trigger = game.locator("#nu-hex-gateway .nu-gateway-trigger")
                    gateway_trigger.focus()
                    gateway_trigger.press("Enter")
                    gateway_back = game.locator("#nu-hex-gateway .nu-gateway-item[data-action='back']")
                    gateway_back.wait_for(state="visible", timeout=5000)
                    gateway_back.click()
                    game.locator("#home-view.active").wait_for(state="visible", timeout=15000)

                    launcher_page = context.new_page()
                    launcher_page.on("pageerror", lambda error: errors.append(str(error)))
                    launcher_page.goto(base + "/launcher.html", wait_until="networkidle", timeout=45000)
                    launcher_page.locator("#tab-identities").click()
                    launcher_page.locator("#identity-view").wait_for(state="visible", timeout=10000)
                    runtime_card = launcher_page.locator("#active-runtime-identity .identity-card")
                    runtime_card.wait_for(state="visible", timeout=15000)
                    runtime_text = runtime_card.inner_text()
                    expected_identity = build_info.get("identityId")
                    expected_pack_commit = os.getenv("GITHUB_SHA", "local")
                    assert expected_identity and expected_identity in runtime_text, "Emergency runtime identity card missing exact product identity"
                    assert manifest.get("packId") in runtime_text, "Emergency runtime identity card missing exact pack ID"
                    assert expected_pack_commit in runtime_text, "Emergency runtime identity card missing exact pack commit"
                    assert runtime_card.locator("button", has_text="COPY IDENTITY").is_visible(), "runtime identity copy control missing"
                    assert not errors, "JavaScript page error"
                    results.append({"name": name, "status": "PASS", "game_cards": count,
                                    "detail": "verified pack, launched a game, returned through Gateway and loaded Launcher Identities"})
                    context.close()
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=3)
    return results

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--browser", action="store_true")
    parser.add_argument("--json-out", default="artifacts/emergency-machine-qa.json")
    parser.add_argument("--markdown-out", default="artifacts/emergency-machine-qa.md")
    args = parser.parse_args()
    report = inspect()
    report["browser_checks"] = []
    if report["machine_qa_status"] == "PASS" and args.browser:
        try:
            report["browser_checks"] = browser_smoke()
        except Exception as exc:
            report["browser_checks"] = [{"name": "browser", "status": "FAIL",
                                         "detail": type(exc).__name__ + ": " + str(exc)[:250]}]
    if args.browser and not all(item["status"] == "PASS" for item in report["browser_checks"]):
        report["machine_qa_status"] = "FAIL"
    report.update({"run_id": os.getenv("GITHUB_RUN_ID", "local"),
                   "commit_sha": os.getenv("GITHUB_SHA", "local"),
                   "started_at": datetime.now(timezone.utc).isoformat()})
    report["overall_status"] = ("PASS" if report["machine_qa_status"] == "PASS" and report["publication_gate"] == "PASS"
                                else "BLOCKED_FOR_PUBLICATION" if report["machine_qa_status"] == "PASS" else "FAIL")
    lines = ["# Emergency Machine QA", "", "- Machine QA: **" + report["machine_qa_status"] + "**",
             "- Publication gate: **" + report["publication_gate"] + "**",
             "- Commit: `" + report["commit_sha"] + "`", "- Run ID: `" + report["run_id"] + "`", "", "## Checks"]
    lines += ["- **" + item["status"] + "** `" + item["name"] + "` - " + item["detail"]
              for item in report["checks"] + report["browser_checks"]]
    lines += ["", "## Publication blockers"] + ["- " + item for item in report["publication_blockers"]]
    lines += ["", "> Machine PASS is not Human QA, owner approval, deployment authorization or release approval."]
    markdown = "\n".join(lines) + "\n"
    for filename, payload in [(args.json_out, json.dumps(report, ensure_ascii=False, indent=2) + "\n"),
                              (args.markdown_out, markdown)]:
        path = Path(filename)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(payload, encoding="utf-8")
    summary = os.getenv("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as handle:
            handle.write(markdown)
    print(markdown)
    return 0 if report["machine_qa_status"] == "PASS" else 1

if __name__ == "__main__":
    sys.exit(main())
