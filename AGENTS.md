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
- `mobinabinshun-beep/Live-Pack` is the single canonical runtime source of truth. The public demo Pages address is hosted by `mobinabinshun-beep/mobinabinshun-beep`; its deployment workflow copies only the exact, validated Live-Pack runtime to that URL. Do not treat the Product host as a separate content source, and do not write to Live-Pack from Line 2.
- The former Pages push workflow caused an unintended deployment incident. The workflow is now a no-op guard; do not restore the old deployment steps. The owner/admin must disable Pages in repository Settings.
- Random Game means the MiniGame chooser. Bubble Hunt, Mana Collector and Chaos Attack are separate Game modules; do not mix these classifications.


## Canonical runtime, public host, and Emergency boundary — 2026-12-07

- Canonical runtime source: `mobinabinshun-beep/Live-Pack` (`main`).
- Public demo address / Pages host: `https://mobinabinshun-beep.github.io/mobinabinshun-beep/`, deployed by the Product repository's `.github/workflows/deploy-live-pack-pages.yml` from an exact SHA-pinned Live-Pack revision after publication-guard validation.
- The Product repository is a delivery/orchestration host and candidate-source automation surface; it is not an independently maintained public runtime pack.
- Emergency is only a temporary Line-2 candidate workspace. It must not be selectable from the public demo, must not be deployed to Pages, and must not be described as a second live pack.
- The no-deploy workflow in this repository is intentional and remains enabled. It blocks Emergency-originated Pages deployment; it does not block the separate, approved Product Pages deployment from canonical Live-Pack.
- Emergency-to-Main promotion requires candidate audit, explicit owner approval, Line-3 automation, exact provenance, destination regression gates, backup/rollback evidence, and a separate publication decision. Passing Emergency machine QA alone is insufficient.
