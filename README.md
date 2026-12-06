# N.U Emergency Live-Pack

**Temporary Line-2 candidate workspace.** This repository is not a live pack, not a second deployment, and not a parallel production source of truth.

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

## Temporary lifecycle

Line 2 maintains this repository only as a temporary candidate workspace and performs local/manual checks. Line 3 audits provenance, dependencies, security and quality before deciding whether to promote accepted changes into the single Main Live-Pack slot. No second live pack or public deployment is created.

## Canonical product identity

The official native product name is **N.U-G.S (Andreas)**. This repository follows the binding [Product Naming Authority](./PRODUCT-NAMING-AUTHORITY.md).


## Owner clarification — 2026-12-02

Emergency is only the temporary Line-2 candidate workspace. `Live-Pack` remains the single live pack and sole Pages destination. No parallel live pack or public deployment is authorized. Line 3 owns the later audit and any promotion into the single Main slot.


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


## وضعیت اصلاح‌شدهٔ کاندید — 2026-12-06

- مرجع حاکم: پروتکل مصوب `REL-SINGLEPACK-001`، بخش 11؛ Emergency فقط workspace کاندید موقت خط دو است، نه پک زنده یا مقصد Pages.
- تنها runtime authority و مقصد Pages: [Live-Pack](https://github.com/mobinabinshun-beep/Live-Pack).
- Emergency فقط از پیش‌نمایش محلی/آفلاین استفاده می‌کند. URL عمومی Emergency برای تست یا انتشار مجاز نیست.
- manifest فعلی از نظر Git tree داخلی منطبق است، اما نسبت به Main فعلی 17 مسیر مشترک اختلاف دارد؛ این snapshot برای promotion آماده نیست.
- GitHub metadata هنوز `has_pages=true` گزارش می‌کند؛ owner/admin باید Pages این مخزن را در Settings غیرفعال کند. no-op workflow این تنظیم را خاموش نمی‌کند.
- [گزارش ممیزی و بازمهندسی candidate](./docs/EMERGENCY-CANDIDATE-REENGINEERING-001-fa.md)
- [اعتبارسنج خودکار manifest](./scripts/validate-emergency-pack.mjs) و [workflow فقط‌خواندنی](./.github/workflows/emergency-candidate-validation.yml)

CI این مخزن فقط یکپارچگی فایل‌ها و قرارداد candidate را بررسی می‌کند؛ deployment، browser QA، human acceptance یا owner approval محسوب نمی‌شود.


### شواهد اعتبارسنجی بازمهندسی — 2026-12-06

- [CI run 47595475251](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47595475251): PASS روی exact PR head `c8a6dcd7c4b1d27e2766b3c171cf93d2da88bee3`.
- 1 fixture معتبر پذیرفته و 6 ورودی نامعتبر رد شدند؛ 63 ورودی manifest نیز بررسی شدند.
- این PASS فقط validator و یکپارچگی snapshot است؛ به معنی browser QA، owner acceptance، خاموش‌شدن Pages یا آمادگی promotion نیست.
