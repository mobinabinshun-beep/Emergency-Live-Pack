# خلاصهٔ Candidate اضطراری — 2026-12-19

## هویت و منشأ
- Candidate ID: NUGS-EMERGENCY-L2-20261219-777B71E0
- Package version: EMERGENCY-L2-CANDIDATE-2026-12-19.1
- Runtime authority: mobinabinshun-beep/Live-Pack
- Runtime refresh source: Live-Pack/main @ 777b71e0a50a18082e8c01ee84f61e1d01f08a14
- Original bootstrap provenance preserved: fef2eccca1cb0cb39b1e8a26040326f5b3f17f43
- Emergency pre-cycle empty baseline: 507102602b06c161fe3b4946ab7051afb4ea7e77
- Pre-write archive record: https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/blob/main/04-OPERATIONAL-EVIDENCE/2026-12-17/NU-EMERGENCY-L2-ACTIVATION-001/PRE-WRITE-MANIFEST.md
- Current Product build-info inherited source commit: 7b3a0480b8fd33a69b4b9fcd98a0b6ff13c6607c; this is recorded as upstream build metadata, not substituted for the current Live-Pack HEAD.
- Main public QA slot is pinned to Live-Pack @ f5b263011075160d8cea87978641d31a83971ff2; Product deployment run 49384891146 verified this slot.

- Candidate branch: `emergency/l2-candidate-2026-12-17`

## Runtime payload
- Product allow-list: 68 paths.
- Emergency candidate manifest: 67 present entries (66 hash-verified payload entries + empty .nojekyll metadata).
- Optional binary omitted: assets/nu-celestial-city.png; the source blob SHA and size remain in missingOptionalAssets and the runtime fallback must be visually checked.
- Added current source files: assets/nu-world-background.svg, gameplay-loop.html, issue-mentor-demo.html and demos/issue-mentor/issue-mentor-demo.js.
- Main index, launcher, exchange, health, games, studio, graphics and world runtime files were refreshed from the exact Live-Pack source SHA above.

## Emergency-only changes
1. The original bootstrap source field remains unchanged; the refresh source SHA is recorded separately.
2. Storage/cache identifiers are remapped to Emergency-only namespaces for Save, Settings, Health, Launcher, Motion, Random Games, Exchange preferences, Exchange locks/guards, chart annotations and service-worker caches.
3. Main's syntax defect in nu-exchange.js at line 194 (literal backslash-n separators between event-handler statements) is corrected in this Emergency copy only.
4. build-info and manifest carry a new candidate identity and explicitly pending Machine QA/Human Findings/Owner Approval.
5. Local wrapper and local Gate Pack expose candidate identity, change summary and manual checklist.

## Known source and delivery limits
- Live-Pack/main exact-head foundation/browser smoke run 49989706341 succeeded.
- Live-Pack/main exact-head push validation run 49989706243 failed at nu-exchange.js:194; the Emergency-only syntax repair is included for retest.
- The public Product manifest/runtime identity is stale relative to current Live-Pack main; no public route is used or claimed.
- Emergency repository Pages remains unauthorized and the no-op guard must remain unchanged.
- This package is a temporary Line-2 candidate, not a second live runtime and not a promotion.

## Test state
- Historical prior candidate 2026-12-07 Machine QA/Integrity PASS on e0975611500284f1a327836eecdbe17bdf231fb0 is archived and is not transferable.
- Current 2026-12-19 candidate: exact-SHA Machine QA PENDING; Static Integrity PENDING; No-Deploy PENDING; Human Findings PENDING; Owner Approval PENDING.
- Exact run IDs will be recorded only after the new candidate SHA has completed all three workflows.
- Promotion eligibility: false.

## Local machine-QA harness (not tester entry)
Clone Product and Emergency side-by-side, run a static server from their common parent, then open:
http://localhost:8000/mobinabinshun-beep/pack-hub/gate-pack-surgery.html

Public QA entry is the canonical Product Gate Pack only; standalone Emergency Pages remain blocked.


## Launcher identity boundary
The candidate identity is recorded in build-info and shown by the local Emergency wrapper. The canonical Launcher intentionally does not surface historical/candidate identities as selectable cards; its Candidate list must remain empty with the existing archival-policy message. Do not modify the public Launcher to expose this Emergency candidate.


The manifest QA status fields are intentionally not rewritten with their own run IDs/commit SHA; exact evidence is held in the activation issue and Actions artifacts. This avoids changing the candidate SHA merely to record that same SHA's test result.


## Gate Pack cycle amendment — 2026-12-19

- The 2026-12-18 owner amendment supersedes the conflicting 2026-12-17 local-only selector restriction.
- Main remains the canonical default slot at f5b263011075160d8cea87978641d31a83971ff2; Emergency is a temporary QA slot refreshed from Live-Pack/main 777b71e0a50a18082e8c01ee84f61e1d01f08a14.
- Public tester entry remains https://mobinabinshun-beep.github.io/mobinabinshun-beep/index.html; the only route to Emergency is the Home-only Product Gate Pack in the same canonical Pages deployment.
- Emergency's own Pages remain prohibited. The existing no-deploy guard must pass on the new exact candidate SHA.
- Fresh exact-SHA Machine QA, Static Integrity and No-Deploy runs are pending for this cycle. Human Findings and Owner Approval remain PENDING; promotion eligibility remains false.


## Runtime refresh + background workbench — 2026-12-20

- New candidate identity: NUGS-EMERGENCY-L2-20261220-3D11EFED-STATIC
- Package: EMERGENCY-L2-WORKBENCH-2026-12-20.1
- Original bootstrap provenance remains fef2eccca1cb0cb39b1e8a26040326f5b3f17f43.
- Exact refresh source: Live-Pack/main @ 3d11efedc1490c23379db64af22ebc79e6729cdd; exact-SHA Foundation/browser smoke PASS run 50588080661.
- Live-Pack branch refs: 33/33 converge on 3d11efedc1490c23379db64af22ebc79e6729cdd; one unique runtime tip.
- The Emergency payload contains 66 hash-verified files plus the empty .nojekyll metadata entry; optional assets/nu-celestial-city.png remains explicitly omitted.
- Runtime comparison against current Main: 66 verified paths, 50 byte-identical, 16 intentional Emergency-specific differences, 0 missing paths.
- Emergency storage/cache keys remain namespaced for Save, Settings, Health, Launcher, Motion, Random Games and Exchange caches/locks/annotations/service-worker cache.
- Default Emergency visual mode is now workbench-static: the canonical SVG is loaded, while world-canvas RAF, Pixel World and Dynamic Layers are not mounted/loaded; the world-canvas RAF renderer is skipped.
- The 30-second gameplay showcase remains a separate non-interactive temporary page and does not write game state.
- Desktop/mobile browser QA now records SVG transfer/decoded bytes, resource duration and long-task count/duration. Exact Emergency candidate SHA tests are pending; Human Findings and Owner Approval remain PENDING.
- The SVG blur filter and CSS scale/overlay are intentionally not changed in this first isolated baseline. The next controlled visual step is to remove/replace the SVG filter and compare measured browser evidence, then reintroduce only approved layers.
- Emergency standalone Pages remain prohibited. Only the canonical Product Gate Pack preview is permitted; no direct deployment or promotion is performed.


### QA correction — 2026-12-20

The first refreshed-candidate Machine QA attempt (run 50589384190) stopped in the unit-test stage because the new background check was applied to a deliberately minimal temporary fixture that contains no runtime index/game files. The real candidate static contract test passed. The inspector now applies the SVG-only check to real runtime roots and leaves minimal fixtures unaffected; the candidate's actual background requirement remains enforced.
