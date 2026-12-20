# Change Record — Emergency Runtime Refresh 2026-12-17

- ID: NUGS-EMERGENCY-L2-RUNTIME-REFRESH-2026-12-17-001
- Candidate: NUGS-EMERGENCY-L2-20261217-777B71E0
- Version: EMERGENCY-L2-CANDIDATE-2026-12-17.1
- Source refresh: Live-Pack/main @ 777b71e0a50a18082e8c01ee84f61e1d01f08a14
- Preserved bootstrap source: fef2eccca1cb0cb39b1e8a26040326f5b3f17f43
- Emergency baseline: 57d050a64a4043880604a41eb8950e2fd9814da0
- Pre-write archive: e2ca2fe0840f12e92db3066347c0f29137e73c07
- Candidate branch: `emergency/l2-candidate-2026-12-17`
- Scope: Emergency-Live-Pack candidate workspace and local-only Product Gate Pack surgery console metadata/links.

## Operations
- Refreshed the allow-listed runtime payload from the exact current Live-Pack main SHA.
- Preserved the original bootstrap provenance in sourceRuntimeCommit and added a separate runtimeRefreshSourceCommit.
- Applied Emergency-only storage/cache namespace remapping.
- Repaired the Exchange event-handler syntax defect in the Emergency copy only.
- Added the current gameplay-loop and issue-mentor demo source files.
- Updated candidate identity, manifest, wrapper, manual checklist and local-only access instructions.
- Strengthened static validation for current runtime files and storage namespace isolation.

## Safety
- Live-Pack main was not modified.
- Product public runtime/Pages deployment was not modified.
- Emergency Pages settings and no-op deployment guard were not modified.
- No player data, Wallet values, cookies, secrets or tokens were copied.
- Machine QA, Human Findings, Owner Approval and Promotion remain separate and pending.
- Emergency remains active until the owner reports visual/manual results and gives the next instruction.



## First exact-cycle QA attempt and correction
- Initial PR run: [50026254084](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/50026254084) failed only the `candidate` check because the manifest status string had been changed from the QA arm's required `MANUAL-DEMO-CANDIDATE`. All 66 verified payload hashes, health and wrapper checks passed; browser smoke did not start.
- Static no-deployment validator: [50026253953](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/50026253953) passed on the PR merge ref.
- Corrective change: restore the required manifest status and make both candidate workflows checkout the PR head explicitly. The QA report now records `git rev-parse HEAD`, not the PR merge SHA, and checks the refresh SHA/candidate identity/branch separately.
- Current candidate Machine QA, static validation and no-deploy status remain pending until the rerun completes on the updated exact branch head.

- Launcher identity boundary is preserved: candidate metadata is shown in the local Emergency wrapper only; the canonical Launcher continues to keep candidate identities archived/non-selectable.


## QA evidence field semantics
- Exact candidate Machine QA passed on commit `e1e942300956b975415e786e59cb9942b6cedf05` (run 50027514104; desktop/mobile browser smoke PASS).
- Static integrity and negative fixtures passed on the same commit (run 50027514149).
- Manifest/build-info QA status fields remain PENDING intentionally; run IDs and exact commit evidence are recorded externally in Issue #106 and the PR so the manifest does not need to mutate its own tested SHA.


## Runtime refresh and static background workbench — 2026-12-20

- Emergency candidate payload refreshed from exact Live-Pack/main 3d11efedc1490c23379db64af22ebc79e6729cdd; original bootstrap source fef2eccca1cb0cb39b1e8a26040326f5b3f17f43 remains unchanged.
- Candidate identity/version: NUGS-EMERGENCY-L2-20261220-3D11EFED-STATIC / EMERGENCY-L2-WORKBENCH-2026-12-20.1.
- 66 runtime paths verified; 50 identical to Main; 16 intentional Emergency differences; no verified path is missing from Main. The optional city PNG remains omitted by the existing optional-asset contract.
- Emergency data/cache namespaces are preserved and re-applied to the refreshed source: save/settings, exchange cache/preferences/cooldown/lock/annotations/service-worker cache, health, launcher, motion, random-games and player UI storage events.
- The workbench now uses data-nu-background-mode=workbench-static. It loads the canonical SVG alone and does not mount background canvases or load Pixel World/Dynamic Layers scripts; nu-games skips NU.create in this mode.
- Browser QA checks that the SVG reaches loaded state, that no world-canvas RAF renderer is created, and captures resource/long-task measurements on desktop and mobile before gameplay interaction.
- Main Live-Pack exact-SHA Foundation/browser smoke passed on 3d11efedc1490c23379db64af22ebc79e6729cdd (run 50588080661); all 33 Live-Pack branch refs now point to that single tip.
- Emergency exact-SHA Machine QA, Static Integrity and No-Deploy checks are pending for the refreshed candidate commit. Human Findings, Owner Approval and promotion remain PENDING.
- No Emergency Pages deployment occurred; only the Product canonical Gate Pack preview remains permitted. The SVG filter and CSS background composition are left unchanged until the first static baseline is captured.


### QA correction — 2026-12-20

Machine QA attempt 50589384190 failed before browser setup because the inspector's new workbench check treated a minimal unit-test fixture (which intentionally has no index.html or nu-games.js) as a failed runtime. The dedicated static workbench contract test passed. The inspector has been corrected to enforce the check only when the runtime files are present; real candidate roots still must use workbench-static and omit both legacy renderer scripts and canvas elements. Rerun is required; no human QA or promotion is implied.
