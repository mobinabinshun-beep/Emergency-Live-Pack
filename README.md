# N.U Emergency Live-Pack

**Temporary Line-2 QA candidate workspace.** Main remains the canonical default; during this approved cycle, Emergency is selectable only through the Home-only Gate Pack inside the existing Product Demo Hub. There is no separate Emergency Pages deployment, public Emergency URL, second source of truth, or production runtime.

- Canonical tester entry: https://mobinabinshun-beep.github.io/mobinabinshun-beep/index.html (opens Main by default).
- Gate Pack: Product-hosted, same-origin, Home-only; active only for the exact candidate SHA after integrity, Machine QA and no-deploy evidence pass.
- Main public slot: Live-Pack @ f5b263011075160d8cea87978641d31a83971ff2.
- Emergency runtime refresh source: Live-Pack/main @ 777b71e0a50a18082e8c01ee84f61e1d01f08a14.
- Original bootstrap provenance: fef2eccca1cb0cb39b1e8a26040326f5b3f17f43.
- Current candidate ID: NUGS-EMERGENCY-L2-20261219-777B71E0; version: EMERGENCY-L2-CANDIDATE-2026-12-19.1; branch: `emergency/l2-candidate-2026-12-17`.
- Exact candidate commit and fresh QA run IDs are recorded in the Product manifest after the candidate commit completes. Until then Machine QA, Integrity, No-Deploy and Human Findings remain PENDING.
- Emergency Pages setting remains ENABLED_UNVERIFIED and is not used. The no-deploy guard is mandatory.
- The archived previous candidate and the empty pre-cycle state are preserved; no history is deleted.


- Main Live-Pack: https://github.com/mobinabinshun-beep/Live-Pack
- Emergency Live-Pack: https://github.com/mobinabinshun-beep/Emergency-Live-Pack
- Canonical public demo: https://mobinabinshun-beep.github.io/mobinabinshun-beep/index.html — Main only; do not use it to test this Emergency candidate.
- Local Gate Pack entry: http://localhost:8000/mobinabinshun-beep/pack-hub/gate-pack-surgery.html
- Local direct fallback: http://localhost:8000/Emergency-Live-Pack/emergency-demo.html
- Original bootstrap provenance (preserved): `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43`
- Current runtime refresh source: `777b71e0a50a18082e8c01ee84f61e1d01f08a14` from Live-Pack/main
- Candidate branch: `emergency/l2-candidate-2026-12-17`
- Candidate: `EMERGENCY-L2-CANDIDATE-2026-12-17.1` · Identity: `NUGS-EMERGENCY-L2-20261217-777B71E0`
- Manifest: 67 entries (66 verified payload files plus empty .nojekyll metadata); the optional binary `assets/nu-celestial-city.png` is absent and must use the recorded fallback.
- State: exact candidate Machine QA and static integrity passed (evidence linked in Repository issue #106); manifest QA fields intentionally remain PENDING to avoid self-referential evidence. Human Findings PENDING; Owner Approval PENDING; promotion false; publication gate BLOCKED.
- Pre-write recovery record: [Emergency baseline manifest](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/blob/main/04-OPERATIONAL-EVIDENCE/2026-12-17/NU-EMERGENCY-L2-ACTIVATION-001/PRE-WRITE-MANIFEST.md) — baseline commit `57d050a64a4043880604a41eb8950e2fd9814da0`.

## Historical local machine-QA preview (not the tester entry)

Clone Product and Emergency side-by-side under one parent directory:

1. `git clone https://github.com/mobinabinshun-beep/mobinabinshun-beep.git mobinabinshun-beep`
2. `git clone --branch emergency/l2-candidate-2026-12-17 https://github.com/mobinabinshun-beep/Emergency-Live-Pack.git Emergency-Live-Pack`
3. From the parent directory run `python -m http.server 8000`.
4. Open `http://localhost:8000/mobinabinshun-beep/pack-hub/gate-pack-surgery.html`.

This local wrapper is retained only for the non-publishing machine-QA harness. It is not the tester route and is not the retired layer-surgery console. Human testers must use the canonical Product URL and the Home Gate Pack.

The Emergency wrapper verifies `emergency-pack-manifest.json`, `health.txt` and every verified Git blob SHA before loading `index.html`. The runtime is served from this Emergency snapshot, not fetched live from Main.

Emergency storage/cache keys are isolated from Main, including Save, Settings, Health, Launcher, Motion, Random Games and Exchange. Data remains browser-local; no server-authoritative wallet or cross-device synchronization exists.

The current Main source still has a separate push-validation failure in `nu-exchange.js:194`; a narrowly scoped syntax correction is applied only in this Emergency candidate. Live-Pack main is not modified. Product's current single-pack manifest still points at an older runtime SHA, so the public served identity is not inferred from this candidate.

The optional binary `assets/nu-celestial-city.png` was not copied because the available GitHub file connector did not return binary bytes. The procedural-renderer fallback is explicitly recorded and requires human visual inspection.


## Deployment status — owner action required

Line 2 is not authorized to publish this candidate. An old `push: main` workflow remained active and candidate commits unintentionally triggered Emergency Pages runs. Runs `46938871897`, `46939078577` and `46939758709` completed successfully; run `46939078577` records a successful Deploy step. This was not an owner-approved release and is not QA or product acceptance.

The workflow has been replaced by a no-op safety guard with no Pages permission. One older run, `46939532688`, was still pending at the time of the incident report and could not be cancelled through the available repository connection. The old pending run was cancelled. The owner/admin must still verify/disable this candidate repository's Pages site in Settings → Pages. Until that administrative check is complete, `EMERGENCY-PAGES-INCIDENT-OPEN` remains and no tester route may be exposed.

## Temporary lifecycle

Line 2 maintains this repository only as a temporary candidate workspace and performs local/manual checks. Line 3 audits provenance, dependencies, security and quality before deciding whether to promote accepted changes into the single Main Live-Pack slot. No second live pack or public deployment is created.

## Canonical product identity

This candidate belongs to **N.U.G.S (N.U Game Studio)** within N.U. It is not the independent project N.U-G.S (Andreas). See the active [NUGS-PROJECT-BOUNDARIES-001](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-PROJECT-BOUNDARIES-001-fa.md).


## Owner clarification — 2026-12-02

Emergency is only the temporary Line-2 candidate workspace. `Live-Pack` remains the single canonical runtime source and sole Main slot. The public demo Pages address is hosted by `mobinabinshun-beep/mobinabinshun-beep`; its gated deployment workflow publishes only the exact, validated Live-Pack runtime. Emergency itself has no public deployment path and must not be selectable from the public demo. Line 3 owns the candidate audit and any approved promotion into the single Main slot.


The repository workflow is a no-op safety guard. Pushes to this candidate workspace must not create Pages deployments; the workflow reuses the former deployment concurrency group to supersede stale queued deployment attempts.


## ثبت رخداد انتشار ناخواسته — 2026-12-02

پس از ثبت commitهای خط دو مشخص شد workflow قدیمی `push: main` هنوز فعال بوده و commitها به‌صورت خودکار اجرای Pages را آغاز کرده‌اند؛ این با اصلاحیهٔ مالک (Emergency فقط candidate، بدون deployment) مغایر است.

- Repository metadata در 2026-12-02 مقدار `has_pages=true` را نشان داد.
- اجرای `46938871897` روی commit `338089cb3e57cd08c23a356dd872d83614301a4a`: SUCCESS.
- اجرای `46939078577` روی commit `7a3dc5d7ee30ec5c0b620b07435fafc35725f34d`: SUCCESS؛ گام `Deploy Emergency Live-Pack` نیز SUCCESS ثبت شد.
- اجرای `46939758709` روی commit `d909b304473568aef9bb9f725bba52dc8da88672`: SUCCESS.
- اجراهای `46939197879`, `46939343293`, `46939370741`, `46939412805` لغو شدند.
- اجرای قدیمی `46939532688` با head `edc28fd58e914e2a59da875e355dadf9f5bf8d8e` ابتدا PENDING بود و پس از فعال‌شدن safety guard با نتیجهٔ CANCELLED خاتمه یافت.
- workflow مخزن به یک no-op safety guard بدون مجوز Pages تبدیل شد؛ commit آخر guard: `6585963d8fc06c8d6aab7de447f4e0ec3b951fa8`. اجرای no-op guard با runهای `46940038692`, `46940293586`, `46940404391` موفق/بدون deployment اجرا شده و runهای قدیمی deploy صف‌شده لغو شده‌اند. Guard از deploymentهای جدید جلوگیری می‌کند، اما deploymentهای تکمیل‌شده را پس نمی‌گیرد و به‌تنهایی Pages site را خاموش نمی‌کند.

**اقدام لازم مالک/مدیر مخزن:** اجرای `46939532688` اکنون CANCELLED است؛ اقدام باقی‌ماندهٔ مالک/مدیر: از Settings → Pages، Pages این مخزن کاندید را غیرفعال کنید یا منبع انتشار آن را حذف کنید. تا انجام این اقدام، وضعیت `EMERGENCY-PAGES-INCIDENT-OPEN` باقی می‌ماند. این رخداد فقط به Emergency مربوط است؛ هیچ deployment یا تغییری در Main Live-Pack از این عملیات انجام نشده است.

این رخداد به‌عنوان خطای trigger/workflow ثبت می‌شود، نه مجوز انتشار یا پذیرش محصول. Human QA و owner acceptance همچنان PENDING هستند.


## بازوی آزمون ماشینی Emergency

- [بازوی آزمون ماشینی و مرز شواهد](./MACHINE-QA-ARM-fa.md)
- Workflow: [Emergency Candidate — Machine QA (Non-Publishing)](./.github/workflows/emergency-machine-qa.yml)
- اجرا: Pull Request، push به main و اجرای دستی؛ بدون انتشار یا دسترسی write.
- گزارش: artifact شامل JSON و Markdown با run ID و commit SHA؛ retention برابر ۱۴ روز.
- Machine QA و Publication Gate مستقل‌اند؛ با وضعیت فعلی manifest، آزمون محلی می‌تواند PASS شود اما انتشار همچنان BLOCKED می‌ماند.
- Human QA و پذیرش مالک همچنان مستقل و دستی هستند.


## Machine QA gate — merged and enabled (2026-12-07)

- PR #5 merged into Emergency `main`: `dd542321ad9674e16f6b88bea2c9b2c646d5af6c`.
- The non-publishing machine QA workflow is now present on `main`: `.github/workflows/emergency-machine-qa.yml`.
- Exact pre-merge candidate head `9287698df7703ee986cb3ea73601ffe7b40dda06` passed run [47705664853](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47705664853): unit tests, manifest/file integrity, health probe, desktop Chromium and mobile Chromium smoke tests.
- Evidence artifact: `emergency-machine-qa-47705664853`, ID `16009954418`, SHA-256 `3bee02e698fbeb41e703a0982ab5c44e564370aa95ff82482629c19015cc661f`, retained until 2026-12-20.
- The post-merge main commit has not yet produced a new Actions run through the available connection. The exact PR head above is the tested code; the merged workflow will run for subsequent PR/push events.
- Machine QA is not Human QA, Owner Approval, publication authorization or a promotion gate. Emergency Pages remains unauthorized and the no-op deployment guard remains unchanged.


## Static candidate gate — installed 2026-12-07

- `scripts/validate-emergency-pack.mjs`: validates manifest lifecycle, provenance fields, safe paths, regular-file/no-symlink constraints, Git blob SHA-1, byte sizes, required runtime paths, payload bounds, missing optional assets and the no-Pages deployment guard.
- `scripts/test-emergency-pack-validator.mjs`: positive fixture plus six negative fixtures (path traversal, duplicate path, tampered hash, missing required file, public deployment enabled and Pages write permission).
- `.github/workflows/emergency-candidate-validation.yml`: read-only `contents: read`, runs on PR/push/manual dispatch; never publishes.
- The manifest now records candidate-only lifecycle, the current Pages settings observation (`has_pages=true`), stale-source comparisons, and the latest exact-main machine QA evidence.
- Manifest inventory: 63 entries; 62 payload entries verified; empty `.nojekyll` is the sole metadata exception.
- This gate is independent of browser QA, Human QA, Owner Approval and Line-3 promotion.


## Local browser preview — Line 2 only

From the repository root, run:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/emergency-demo.html`. Use the local preview only; do not use the historical GitHub Pages URL. The Emergency Pages setting is still reported as enabled, and the owner/admin must disable it in Settings. The no-op guard blocks new deployment jobs but does not disable the Pages setting or remove historical deployments.


## Candidate 0.3 — error diagnostics and browser QA

- Version: `EMERGENCY-L2-CANDIDATE-2026-12-07.3`.
- Local preview shell now shows the exact failed file path/reason and names each missing optional asset with its fallback reason.
- The machine browser smoke now opens Launcher Identities, verifies the Emergency identity card and copy control on desktop and mobile, in addition to game launch and Gateway return.
- Exact-candidate machine/static QA is pending; prior candidate 0.2 passed all three gates on its exact SHA.


## Source parity audit — 2026-12-07

The Emergency runtime preserves its original bootstrap provenance at `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43`. Live-Pack/main `907ed843bdd00f9237afcc0ba74a0543f58d076c` is the comparison reference only; no full rebase was performed. Recursive tree comparison: 64 common paths, 49 identical and 15 differing; 18 Emergency-only paths and 3 Main-only paths. Of the 62 manifest-verified runtime paths, 47 match Main, 14 differ intentionally, and `random-games.html` is an intentional Emergency-only Generation-1 MiniGame chooser.

The 14 differing manifest paths are classified: eight modules differ only in Emergency storage/cache namespaces; `nu-launcher.js` and `nu-motion.js` preserve Emergency namespaces; `nu-games.js` routes to the candidate-only Random Games chooser; `index.html` is the Emergency runtime entry rather than the public Main host; `build-info.json` carries candidate identity/QA state; `pixel-art-studio.html` carries its Human-QA candidate banner. Launcher HTML/CSS now match Main. The superseded `N.U-G.S-NAMING.md` historical note is outside the runtime manifest and was not edited.

Candidate version: `EMERGENCY-L2-CANDIDATE-2026-12-07.4`. Exact-candidate gates are pending after the source provenance update.


## Candidate 0.4 — exact-SHA gate results

- Candidate: `EMERGENCY-L2-CANDIDATE-2026-12-07.4`
- Tested commit: `bdacf2715fb6fea2656657278ba1d617845d7fd9`
- Machine QA: PASS — [run 47775694619](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47775694619); desktop/mobile Chromium verified the demo, game launch, Gateway return and Launcher Identities. Artifact ID `16040540544`, SHA-256 `d04018be0c3874137aaf65e88fa2aa9c262cf1bab4c754d6b72e8eca4be8a761`.
- Static Integrity Gate: PASS — [run 47775694426](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47775694426).
- No-Deploy Guard: PASS — [run 47775694504](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47775694504); no Pages deployment occurred.
- Human QA, Owner Product Approval and public deployment remain PENDING / UNAUTHORIZED.


## Provenance correction — candidate 0.5

The manifest and build-info preserve the original Emergency bootstrap source commit `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43`. The Main commit `907ed843bdd00f9237afcc0ba74a0543f58d076c` is only the comparison reference and the source of the explicitly ported Launcher Identities feature. This candidate has not been fully rebased onto Main; Line 3 owns any later merge/rebase. Candidate `.5` gates are pending after this metadata correction.


## Candidate 0.5 — provenance-preserving gate results

- Exact candidate commit: `e0975611500284f1a327836eecdbe17bdf231fb0`.
- Machine QA PASS: [run 47776325949](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47776325949), artifact ID `16040815772`, SHA-256 `6163d54cafd96cecb50944880a28c8cd7db0be193e252e1ab50baba5c665be3c`.
- Static Integrity Gate PASS: [run 47776326126](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47776326126).
- No-Deploy Guard PASS: [run 47776325987](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47776325987).
- Source bootstrap remains `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43`; Main comparison reference remains `907ed843bdd00f9237afcc0ba74a0543f58d076c`.
- Human QA, Owner Product Approval and public deployment remain PENDING / UNAUTHORIZED.


## Current architecture correction — 2026-12-07

- Public demo URL: `https://mobinabinshun-beep.github.io/mobinabinshun-beep/` (Product repository Pages host).
- Canonical live runtime source: `mobinabinshun-beep/Live-Pack` (`main`).
- Product's `deploy-live-pack-pages.yml` is the only public delivery path; it pins the exact Live-Pack SHA and expected source SHA, runs the publication guard, and publishes only the allowlisted runtime.
- Emergency is local Line-2 candidate QA only. The public demo must never link, embed, or offer a selector for this repository.
- The Emergency no-deploy guard remains enabled. It does not block Product's separate, gated deployment from Live-Pack.
- Candidate 0.5 has machine gates PASS, but Human QA and Owner Product Approval are PENDING and promotion eligibility is false.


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


## Owner clarification — three-line workflow (2026-12-16)

- Line 1 researches internal/external sources and records provenance, license, version/SHA and risks. Research outputs are not executable or merge-ready.
- Line 2 audits and sanitizes material, then uses Emergency as a temporary candidate workbench when the canonical Live-Pack/Line-3 path is blocked and earlier tests are needed.
- Human testers execute scenarios and submit reports/findings; **there is no Human Acceptance gate inside Emergency**. Machine Verification on the exact candidate SHA plus Line-2 audit determines Line-3 eligibility.
- Line 3 evaluates and promotes eligible candidates into the single canonical Live-Pack. Final Human Acceptance takes place downstream, after private Driver packaging; public downloadable/installable distribution remains separately gated.
- Emergency is normally empty/parked. After the Live-Pack path is unblocked and Automation/Maya complete their Line-3 responsibilities, the workbench is emptied and parked again while all audit evidence is retained.
- Emergency Pages remains non-publishing. Gate Pack must be restored/adapted through the single canonical Product deployment path; the retired dual-pack deployment workflow must not be re-enabled.
- Operational record: https://github.com/mobinabinshun-beep/Repository/issues/106
- Machine QA PASS on exact restoration SHA: https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/49674831565


## Owner order superseding public Gate Pack preview — 2026-12-17

The 2026-12-11 public QA preview clause and the 2026-12-16 dual-pack public delivery description are historical and are superseded for this activation cycle:
- Only the localhost-only Gate Pack surgery console is permitted.
- Emergency candidate files live on non-default branch `emergency/l2-candidate-2026-12-17`; the default `main` branch is left unchanged to avoid any possible branch-based Pages publication.
- The draft PR is for exact-SHA integrity/browser QA only. It must not be merged as part of this test cycle.
- No public Emergency URL, public iframe, public Home selector, Product Pages dual-runtime route or Emergency Pages deployment is authorized.
- Previous Machine QA PASS on `EMERGENCY-L2-CANDIDATE-2026-12-07.5` is historical and does not transfer to the current candidate.


The Emergency candidate identity is shown only in the local wrapper/Gate Pack evidence. The manifest/build-info QA status fields intentionally remain PENDING; exact run evidence is recorded externally in Repository issue #106 so the manifest does not attempt to contain its own commit/run SHA. The canonical Launcher intentionally keeps candidate identities archived and non-selectable; this cycle does not add a parallel runtime selector.


## Owner amendment — canonical Product Gate Pack cycle (2026-12-19)

The 2026-12-18 owner amendment supersedes the conflicting 2026-12-17 local-only selector order. The public tester starts at the canonical Product URL, Main remains default, and the Home-only Gate Pack may switch to the exact active Emergency candidate after same-SHA integrity/Machine QA/no-deploy checks. The local layer-surgery console remains retired. Emergency Pages remain non-publishing. Human Findings are reports only; no Human Acceptance, merge, promotion, or cleanup is performed before the owner reports test results and gives the next instruction.
