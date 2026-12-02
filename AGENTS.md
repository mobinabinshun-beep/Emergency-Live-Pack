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


## Owner clarification — candidate-only operation (2026-12-02)

- This repository is a temporary Line-2 candidate workspace, not a second live pack or production source of truth.
- Do not enable this repository's GitHub Pages site, do not dispatch a deployment, and do not add a publishing workflow. Use local static preview only.
- The only live Pages destination is `mobinabinshun-beep/Live-Pack`; Line 2 must never modify it.
- The former Pages push workflow caused an unintended deployment incident. The workflow is now a no-op guard; do not restore the old deployment steps. The owner/admin must disable Pages in repository Settings.
- Random Game means the MiniGame chooser. Bubble Hunt, Mana Collector and Chaos Attack are separate Game modules; do not mix these classifications.
