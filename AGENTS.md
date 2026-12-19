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


## Owner amendment — public QA preview through Product Gate Pack (2026-12-11)

This owner instruction supersedes every earlier clause in this file that prohibited Emergency from being selectable or embedded in the public tester demo. It does **not** authorize Emergency's own GitHub Pages deployment or production release.

- The canonical tester entry is `https://mobinabinshun-beep.github.io/mobinabinshun-beep/index.html`; it opens Main by default.
- When, and only when, an exact Emergency candidate is active, the Product-hosted tester experience may expose it through **Gate Pack** on the Home page. Gate Pack is distinct from Gateway. Gateway is intra-pack only, has exactly Profile, List/Menu and Home, and never appears on Home. Gate Pack appears only on Home and nowhere else.
- Switching requires the defined press-and-hold interaction and explicit confirmation. Declining preserves the current pack. Refresh and all ordinary in-pack navigation preserve the selected pack. Emergency-to-Main also requires explicit Gate Pack confirmation.
- Emergency remains a temporary Line-2 QA candidate, not a second canonical Live-Pack or a production release. Product Pages may assemble only the exact pinned Emergency SHA with passing integrity and machine-QA evidence. Emergency's own Pages no-deploy guard remains mandatory.
- The active candidate is visible only while its authoritative candidate status is ACTIVE. After approved integration/retirement, Gate Pack must disappear; the historical candidate and its audit evidence remain archived.
- Main memory persists across refresh and pack transitions. Emergency memory is isolated and temporary: it survives refresh during the test session, expires after 24 hours of inactivity, and is cleared on confirmed Gate Pack exit. Main saves and already-submitted reports are never cleared by Emergency cleanup.
- Human QA, owner production acceptance and production promotion remain separate gates. A public QA preview is not a production release and does not imply human approval.
- Testers need the exact candidate identity, candidate change summary, machine-QA evidence and a usable checklist/report path in the Emergency experience. Report findings through the existing NUGS reporting channels; do not upload private player saves.

The Product-hosted dual-pack build is the only public QA delivery path. No new Emergency Pages workflow or direct Emergency Pages deployment is permitted.


## Owner order — Local-only Gate Pack and Emergency refresh (2026-12-17)

This instruction supersedes the 2026-12-11 public Gate Pack preview clause for this activation cycle:
- Only the Product-hosted local surgery console at `pack-hub/gate-pack-surgery.html` may open the Emergency wrapper, and only on localhost.
- No public Gate Pack selector, public Emergency iframe, Product Pages dual-runtime route, Emergency Pages deployment, or second canonical runtime is authorized.
- Current runtime refresh source is Live-Pack/main `777b71e0a50a18082e8c01ee84f61e1d01f08a14`; original bootstrap provenance `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43` must remain recorded separately.
- Line 2 may write only to Emergency candidate files and the local-only Gate Pack console metadata/links. Do not write to Live-Pack runtime or Product public runtime.
- Keep all Emergency storage/cache namespaces isolated. The Exchange syntax correction is Emergency-only.
- Record human findings using the four presence states and behavior states in `MANUAL-QA-CHECKLIST-fa.md`. “Exists and acceptable” and “works” are observations, not approval.
- Do not empty Emergency or disable the local console before the owner reports the visual/manual test results and gives the next instruction. After the later reset, preserve archive, exact commits, machine reports and human findings.

- Candidate payload is staged on the non-default branch `emergency/l2-candidate-2026-12-17`; do not merge it to main or change Pages source during this local QA cycle.


## Owner amendment — active Emergency QA through canonical Product Gate Pack (2026-12-18)

This amendment supersedes only conflicting 2026-12-17 local-only Gate Pack restrictions:
- The permanent tester entry is https://mobinabinshun-beep.github.io/mobinabinshun-beep/index.html; Main opens by default.
- During an active cycle, the Product-hosted Gate Pack is the sole Home-only route between Main and Emergency. Gateway remains intra-pack navigation only.
- Gate Pack activation requires authoritative ACTIVE status, exact candidate SHA, manifest/file integrity, same-SHA Machine QA and no-deploy guard evidence. Invalid/stale/failed candidates are not selectable.
- Product Pages may assemble the exact Emergency candidate in the same canonical deployment. Emergency's own Pages setting/deployment remains prohibited and its no-deploy guard is mandatory.
- No direct Emergency URL, second deployment, parallel runtime, Main write from Line 2, or automatic promotion is permitted.
- Refresh and ordinary navigation preserve the selected pack. Cancel preserves current state. Confirmed Emergency exit clears only Emergency namespaces/cache/service-worker scope; Main state is never cleared. The 24-hour inactivity rule must be tested before it is treated as implemented.
- Human QA is a tester report, not acceptance. Do not merge, promote, empty Emergency, or disable Gate Pack until the owner reports findings and gives the next instruction.
