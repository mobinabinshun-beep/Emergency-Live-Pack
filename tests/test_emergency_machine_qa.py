import json
import tempfile
import unittest
from pathlib import Path

from tools.emergency_machine_qa import ROOT, blob_sha, inspect


class EmergencyMachineQATests(unittest.TestCase):
    def test_git_blob_sha_uses_git_object_format(self):
        self.assertEqual(blob_sha(b"hello\n"), "ce013625030ba8dba906f756967f9e9ca394464a")

    def test_machine_pass_does_not_authorize_publication(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            payload = b"fixture\n"
            (root / "fixture.txt").write_bytes(payload)
            (root / "health.txt").write_text("status=ok\n", encoding="utf-8")
            (root / "emergency-demo.html").write_text(
                "emergency-pack-manifest.json crypto.subtle health.txt index.html Welcome to N.U — Public Test Demo String(message missing.map", encoding="utf-8"
            )
            manifest = {
                "schema": "NUGS-EMERGENCY-PACK/1",
                "packId": "NUGS-EMERGENCY-LIVE-PACK",
                "status": "MANUAL-DEMO-CANDIDATE",
                "sourceRuntimeCommit": "a" * 40,
                "runtimeRefreshSourceCommit": "c" * 40,
                "candidateIdentityId": "fixture-candidate",
                "candidateRepositoryBranch": "emergency/test-candidate",
                "sourceFileCount": 1,
                "files": [{"path": "fixture.txt", "bytes": len(payload),
                           "gitBlobSha": blob_sha(payload), "verify": True}],
                "deployment": {"pages": "UNAUTHORIZED-DEPLOYMENT-INCIDENT-OPEN", "blocker": "owner action pending"},
            }
            (root / "build-info.json").write_text(json.dumps({"identityId": "fixture-candidate"}), encoding="utf-8")
            (root / "emergency-pack-manifest.json").write_text(json.dumps(manifest), encoding="utf-8")
            report = inspect(root)
            self.assertEqual(report["machine_qa_status"], "PASS")
            self.assertEqual(report["publication_gate"], "BLOCKED")

    def test_failure_report_preserves_path_and_optional_asset_reason(self):
        wrapper = (ROOT / "emergency-demo.html").read_text(encoding="utf-8")
        self.assertIn("String(message", wrapper)
        self.assertIn("missing.map", wrapper)

    def test_launcher_identity_contract_is_present(self):
        launcher_html = (ROOT / "launcher.html").read_text(encoding="utf-8")
        launcher_js = (ROOT / "nu-launcher.js").read_text(encoding="utf-8")
        launcher_css = (ROOT / "nu-launcher.css").read_text(encoding="utf-8")
        motion_js = (ROOT / "nu-motion.js").read_text(encoding="utf-8")
        self.assertIn('data-launcher-tab="identities"', launcher_html)
        self.assertIn("loadIdentities", launcher_js)
        self.assertIn(".identity-card", launcher_css)
        self.assertIn("nu-emergency-launcher-calibration-v1", launcher_js)
        self.assertIn("nu-emergency-launcher-preferences-v1", launcher_js)
        self.assertIn("nu-emergency-motion-level-v1", launcher_js)
        self.assertIn("nu-emergency-motion-level-v1", motion_js)


    def test_static_svg_background_workbench_contract(self):
        index_html = (ROOT / "index.html").read_text(encoding="utf-8")
        games_js = (ROOT / "nu-games.js").read_text(encoding="utf-8")
        self.assertIn('data-nu-background-mode="workbench-static"', index_html)
        self.assertNotIn("nu-pixel-world.js", index_html)
        self.assertNotIn("nu-dynamic-layers.js", index_html)
        self.assertNotIn('id="world-canvas"', index_html)
        self.assertNotIn('id="pixel-world"', index_html)
        self.assertIn("workbench-static", games_js)
        self.assertIn("NUGameWorldBackground", games_js)

    def test_path_traversal_is_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "health.txt").write_text("status=ok\n", encoding="utf-8")
            (root / "emergency-demo.html").write_text(
                "emergency-pack-manifest.json crypto.subtle health.txt index.html Welcome to N.U — Public Test Demo String(message missing.map", encoding="utf-8"
            )
            manifest = {
                "schema": "NUGS-EMERGENCY-PACK/1",
                "packId": "NUGS-EMERGENCY-LIVE-PACK",
                "status": "MANUAL-DEMO-CANDIDATE",
                "sourceRuntimeCommit": "b" * 40,
                "sourceFileCount": 1,
                "files": [{"path": "../outside.txt", "bytes": 0, "gitBlobSha": "0" * 40, "verify": True}],
                "deployment": {"pages": "UNAUTHORIZED-DEPLOYMENT-INCIDENT-OPEN", "blocker": "pending"},
            }
            (root / "emergency-pack-manifest.json").write_text(json.dumps(manifest), encoding="utf-8")
            report = inspect(root)
            self.assertEqual(report["machine_qa_status"], "FAIL")
            self.assertTrue(any("Unsafe or duplicate" in item["detail"] for item in report["checks"]))


if __name__ == "__main__":
    unittest.main()
