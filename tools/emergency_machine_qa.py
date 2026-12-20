#!/usr/bin/env python3
"""Read-only, non-publishing machine QA for the Emergency candidate."""
import argparse, hashlib, json, os, re, subprocess, sys, threading
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[1]

def blob_sha(data):
    return hashlib.sha1(b"blob " + str(len(data)).encode() + bytes([0]) + data).hexdigest()

def checkout_sha(root=ROOT):
    try:
        return subprocess.check_output(
            ["git", "rev-parse", "HEAD"], cwd=root, text=True, stderr=subprocess.DEVNULL
        ).strip()
    except Exception:
        return os.getenv("GITHUB_SHA", "local")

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
    add("source-sha", bool(re.fullmatch(r"[0-9a-f]{40}", str(m.get("sourceRuntimeCommit", "")))), "Preserved original bootstrap source commit")
    add("refresh-source-sha", bool(re.fullmatch(r"[0-9a-f]{40}", str(m.get("runtimeRefreshSourceCommit", "")))), "Pinned current runtime refresh source commit")
    add("candidate-identity", bool(m.get("candidateIdentityId")), "Emergency candidate identity")
    branch = str(m.get("candidateRepositoryBranch", ""))
    add("candidate-branch", bool(branch.startswith("emergency/") and branch != "emergency/"), "Non-default Emergency candidate branch")
    try:
        build_identity = json.loads((root / "build-info.json").read_text(encoding="utf-8")).get("identityId")
    except Exception:
        build_identity = None
    add("build-identity", bool(build_identity and build_identity == m.get("candidateIdentityId")), "Manifest/build-info candidate identity match")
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
    if ( (root / "index.html").is_file() and (root / "nu-games.js").is_file() ):
        try:
            index_text = (root / "index.html").read_text(encoding="utf-8")
            games_text = (root / "nu-games.js").read_text(encoding="utf-8")
            background_ok = ('data-nu-background-mode="workbench-static"' in index_text and
                             "nu-pixel-world.js" not in index_text and
                             "nu-dynamic-layers.js" not in index_text and
                             'id="world-canvas"' not in index_text and
                             'id="pixel-world"' not in index_text and
                             "workbench-static" in games_text and
                             "NUGameWorldBackground" in games_text)
        except Exception:
            background_ok = False
    else:
        background_ok = True
    add("background-workbench", background_ok, "SVG-only workbench; no canvas RAF or legacy renderer scripts")
    machine = "PASS" if all(item["status"] == "PASS" for item in checks) else "FAIL"
    deployment = m.get("deployment") or {}
    pages = deployment.get("pages", "UNKNOWN")
    publication = "PASS" if pages == "CANONICAL-SAME-ORIGIN-ONLY" and not deployment.get("blocker") else "BLOCKED"
    return {"checks": checks, "machine_qa_status": machine, "publication_gate": publication,
            "publication_blockers": [] if publication == "PASS" else ["Emergency publication is not authorized by manifest."],
            "manifest": {"pack_id": m.get("packId"), "pack_version": m.get("packVersion"),
                         "source_commit": m.get("sourceRuntimeCommit"),
                         "runtime_refresh_source_commit": m.get("runtimeRefreshSourceCommit"),
                         "candidate_identity_id": m.get("candidateIdentityId"),
                         "candidate_repository_branch": m.get("candidateRepositoryBranch"),
                         "pages_state": pages,
                         "declared_files": len(entries), "verified_files": verified, "skipped": skipped}}

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

def browser_smoke(root=ROOT):
    from playwright.sync_api import sync_playwright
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
                    manifest_data = json.loads((root / "emergency-pack-manifest.json").read_text(encoding="utf-8"))
                    expected_identity = manifest_data.get("candidateIdentityId")
                    expected_refresh = manifest_data.get("runtimeRefreshSourceCommit")
                    candidate_meta = page.locator("#candidate-meta")
                    candidate_meta.wait_for(state="visible", timeout=10000)
                    meta_text = candidate_meta.inner_text()
                    assert expected_identity and expected_identity in meta_text, "Emergency wrapper does not display exact candidate identity"
                    assert expected_refresh and expected_refresh in meta_text, "Emergency wrapper does not display exact runtime refresh SHA"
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
                    world = game.locator(".world")
                    world.wait_for(state="attached", timeout=15000)
                    assert world.get_attribute("data-nu-background-mode") == "workbench-static", "Emergency preview must load the static SVG-only workbench mode"
                    game.locator("#nu-background-image.is-loaded").wait_for(state="attached", timeout=20000)
                    game.locator(".world.calibrated").wait_for(state="attached", timeout=20000)
                    background_state = world.evaluate("""el => ({
                        mode: el.dataset.nuBackgroundMode,
                        game: window.NUGameWorldBackground?.getState?.(),
                        background: window.NUBackgroundEngine?.getStatus?.(),
                        pixelWorldLoaded: typeof window.NUPixelWorld !== 'undefined',
                        dynamicLayersLoaded: typeof window.NUDynamicLayers !== 'undefined',
                        worldCanvas: !!document.querySelector('#world-canvas'),
                        pixelCanvas: !!document.querySelector('#pixel-world')
                    })""")
                    assert background_state["game"]["engineCreated"] is False, "static preview must not start world-canvas RAF"
                    assert background_state["background"]["state"] == "loaded", "canonical SVG background did not load"
                    assert background_state["background"]["naturalWidth"] > 0 and background_state["background"]["naturalHeight"] > 0, "SVG natural dimensions missing"
                    assert not background_state["pixelWorldLoaded"] and not background_state["dynamicLayersLoaded"], "legacy background renderer scripts must remain unloaded"
                    assert not background_state["worldCanvas"] and not background_state["pixelCanvas"], "background canvases must remain absent in static preview"
                    background_metrics = world.evaluate("""async el => {
                        const longTasks = [];
                        let observer = null;
                        try {
                            observer = new PerformanceObserver(list => { for (const entry of list.getEntries()) longTasks.push(entry.duration); });
                            observer.observe({ entryTypes: ['longtask'] });
                        } catch (_) {}
                        const started = performance.now();
                        await new Promise(resolve => setTimeout(resolve, 1500));
                        if (observer) observer.disconnect();
                        const resource = performance.getEntriesByType('resource').find(entry => entry.name.includes('nu-world-background.svg'));
                        const status = window.NUBackgroundEngine?.getStatus?.() || {};
                        return {
                            sampleWindowMs: Math.round(performance.now() - started),
                            longTaskCount: longTasks.length,
                            longTaskTotalMs: Math.round(longTasks.reduce((sum, value) => sum + value, 0) * 100) / 100,
                            svgTransferBytes: resource?.transferSize ?? null,
                            svgDecodedBytes: resource?.decodedBodySize ?? null,
                            svgResourceDurationMs: resource ? Math.round(resource.duration * 100) / 100 : null,
                            naturalWidth: status.naturalWidth || 0,
                            naturalHeight: status.naturalHeight || 0
                        };
                    }""")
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
                    candidate_cards = launcher_page.locator("#candidate-identity-list .identity-card")
                    candidate_empty = launcher_page.locator("#candidate-identity-empty")
                    candidate_empty.wait_for(state="visible", timeout=15000)
                    assert candidate_cards.count() == 0, "Emergency candidate must not be selectable from the public Launcher Identities registry"
                    assert "No parallel candidate runtime is published or selectable" in candidate_empty.inner_text(), "Launcher candidate archival policy message missing"
                    assert not errors, "JavaScript page error"
                    results.append({"name": name, "status": "PASS", "game_cards": count,
                                    "background_metrics": background_metrics,
                                    "detail": "verified SVG-only static background, captured resource/long-task metrics, launched a game, returned through Gateway and confirmed Launcher keeps candidate identities non-selectable"})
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
                   "commit_sha": checkout_sha(),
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
