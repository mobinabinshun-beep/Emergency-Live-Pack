# N.U Emergency Live-Pack

**محصول مستقل خروجی خط دو NUGS.** Emergency-Live-Pack یک محصول واقعی و قابل اجرا/آزمون با هویت مستقل است؛ ابزار یا پوشهٔ candidate موقت نیست. این محصول Main Live-Pack نیست و حق نوشتن مستقیم در آن را ندارد. نمایش عمومی آن باید به‌صورت مسیر مستقل و برچسب‌خورده در همان Demo Hub و بدون deployment دوم انجام شود.

اصلاحیهٔ الزام‌آور 2026-12-08: [هویت محصول خط دو و قرارداد Demo Hub مشترک](./NUGS-L2-EMERGENCY-PRODUCT-IDENTITY-AND-SHARED-DEMO-HUB-CLARIFICATION-001-fa.md).

- Main Live-Pack: https://github.com/mobinabinshun-beep/Live-Pack
- Emergency Live-Pack: https://github.com/mobinabinshun-beep/Emergency-Live-Pack
- Local preview entry: `http://localhost:8000/emergency-demo.html` after starting a local static server.
- Source snapshot: `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43` from `mobinabinshun-beep/Live-Pack`
- State: temporary L2 candidate; Emergency Pages incident open; manual browser QA and human acceptance pending.

The Emergency demo reads `emergency-pack-manifest.json`, probes `health.txt`, verifies tracked runtime files by Git blob SHA-1, and only then loads `index.html` in an iframe from this same origin. The game runtime and its data files are therefore served from this Emergency-Live-Pack snapshot, not fetched live from Main Live-Pack.

The game save, Wallet, health history, launcher preferences, Exchange preferences and offline cache use an Emergency-specific namespace (`nu-emergency-*` / `nu.emergency.*`). This prevents key collisions with Main Live-Pack even though GitHub Pages project sites share the same browser origin. Data is still browser-local; there is no server-authoritative wallet or cross-device synchronization.

The optional `assets/nu-celestial-city.png` binary was not copied in this bootstrap because the available GitHub file connector did not return binary bytes. The runtime has a procedural-renderer fallback; this omission is explicitly listed in the manifest and surfaced by the demo page.

## Deployment status — owner action required

Line 2 is not authorized to publish this candidate. An old `push: main` workflow remained active and candidate commits unintentionally triggered Emergency Pages runs. Runs `46938871897`, `46939078577` and `46939758709` completed successfully; run `46939078577` records a successful Deploy step. This was not an owner-approved release and is not QA or product acceptance.

The workflow has been replaced by a no-op safety guard with no Pages permission. One older run, `46939532688`, was still pending at the time of the incident report and could not be cancelled through the available repository connection. The owner/admin must cancel that run in Actions and disable this candidate repository's Pages site in Settings → Pages. Until then, `EMERGENCY-PAGES-INCIDENT-OPEN` remains.

## چرخهٔ جاری خط دو — اصلاحیهٔ مالک 2026-12-08

خط دو در همین مخزن محصول مستقل Emergency-Live-Pack را تولید و قابل اجرا/آزمون نگه می‌دارد. این محصول در Demo Hub عمومی به‌عنوان مسیر مستقل و برچسب‌خورده در کنار Main Live-Pack نمایش داده می‌شود؛ نه در Pages مستقل. خط سه فقط پس از gateهای سخت‌گیرانه می‌تواند candidate مناسب را به Live-Pack canonical ارتقا دهد. جزئیات و مرزهای دقیق در اصلاحیهٔ بالا ثبت شده‌اند.

## Historical lifecycle — 2026-12-02 (superseded)

عبارت‌های قدیمی دربارهٔ temporary candidate workspace و منع انتخاب Emergency در Demo Hub، با اصلاحیهٔ مالک 2026-12-08 superseded شده‌اند. تاریخچه برای provenance حفظ می‌شود؛ از آن به‌عنوان سیاست جاری استفاده نکنید.

## Canonical product identity

This candidate belongs to **N.U.G.S (N.U Game Studio)** within N.U. It is not the independent project N.U-G.S (Andreas). See the active [NUGS-PROJECT-BOUNDARIES-001](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-PROJECT-BOUNDARIES-001-fa.md).


## Historical owner clarification — 2026-12-02 (superseded by owner correction 2026-12-08)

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


## NUGS member handoff
For the cross-repository continuation plan, dependencies, stage gates, tests, and owner-only blockers, follow [NUGS-MEMBER-HANDOFF-IMPLEMENTATION-CHECKLIST-001](https://github.com/mobinabinshun-beep/Repository/blob/codex/nugs-command-center-blueprint-20261208/Operations/2026-12-08/NUGS-MEMBER-HANDOFF-IMPLEMENTATION-CHECKLIST-001-fa.md). This repository's work must remain within that checklist and the canonical three-line semantics correction.
