# Emergency Live-Pack agent instructions

1. Read `EMERGENCY-PACK-CONTRACT-fa.md`, `emergency-pack-manifest.json` and `MANUAL-QA-CHECKLIST-fa.md` before edits.
2. This repository is the temporary Emergency Live-Pack. Do not confuse it with `mobinabinshun-beep/Live-Pack` (Main).
3. Line 2 works here manually and must not wait for Line 3.
4. Keep changes additive and scoped. Never write to Main Live-Pack from this repository's manual workflow.
5. When a runtime file changes, update its Git blob SHA-1 and byte count in `emergency-pack-manifest.json`; preserve source commit and provenance.
6. The demo must fail closed on missing required files or hash mismatch. Never substitute fake gameplay or wallet data.
7. Save data remains local to the browser. Never upload player saves or private test data.
8. Line 3 owns the later gated merge into Main. Do not merge or delete this repository as part of Line 2.
9. Record actual manual test results; never infer human PASS from a successful page deployment.
