# چک‌لیست تست دستی Emergency Live-Pack

Build identity: `EMERGENCY-SNAPSHOT-2026-12-02.2`
Local preview entry: `http://localhost:8000/emergency-demo.html`

## A. بارگذاری پک
- [ ] صفحه از پیش‌نمایش محلی Emergency باز می‌شود.
- [ ] نسخه و Main source commit نمایش داده می‌شود.
- [ ] health probe برابر status=ok است.
- [ ] 62 فایل runtime با Git blob SHA-1 و byte-size تأیید می‌شوند؛ `.nojekyll` metadata از payload check مستثناست.
- [ ] در صورت hash mismatch یا HTTP error بازی بارگذاری نمی‌شود.
- [ ] هشدار asset اختیاریِ حذف‌شده نمایش داده می‌شود و fallback رندرر کار می‌کند.

## B. بازی‌ها
- [ ] صفحهٔ بازی از همان origin و Emergency-Live-Pack بارگذاری می‌شود.
- [ ] Bubble Hunt قابل شروع و تعامل است.
- [ ] Mana Collector قابل شروع و تعامل است.
- [ ] Chaos Attack قابل شروع و تعامل است.
- [ ] ناوبری Gateway، برگشت به Library و تغییر بازی کار می‌کند.
- [ ] خطای کنسول، فایل 404 یا خطای resource ثبت می‌شود.

## C. داده و ذخیره
- [ ] ذخیرهٔ محلی بعد از refresh باقی می‌ماند.
- [ ] کلیدهای Emergency با پیشوندهای `nu-emergency-*` و `nu.emergency.*` ذخیره می‌شوند.
- [ ] کلیدهای Main (`nu-world-save-v1` و سایر کلیدهای canonical) دست‌نخورده باقی می‌مانند.
- [ ] دادهٔ Emergency با Main origin قاطی نمی‌شود، با وجود origin مشترک GitHub Pages.
- [ ] رفتار Wallet و تراکنش‌ها بررسی می‌شود.
- [ ] مشخص است داده‌ها localStorage همین مرورگرند و server sync ندارند.

## D. دستگاه‌ها
- [ ] Desktop Chromium، viewport معمولی.
- [ ] Mobile Chromium، portrait.
- [ ] Mobile Chromium، landscape.
- [ ] لمس و صفحه‌کلید جداگانه بررسی شوند.

نتیجهٔ انسانی تا زمان ثبت گزارش tester برابر PENDING است. هیچ‌یک از checkboxها به‌صورت خودکار PASS نمی‌شوند.


## E. Generation 1 Random Games — Line-2 candidate checks
- [ ] Random Game card is visible in Generation 1 Library and opens the MiniGame chooser.
- [ ] Pixel F1 Overtake starts, lane changes work, score increases on overtakes, collision ends the run.
- [ ] Pixel Tank Battle starts, movement and firing work, targets can be cleared.
- [ ] Pixel Blocks starts, pieces move/rotate/drop, completed rows clear and score increases.
- [ ] Pixel Pong starts, player paddle moves, ball rebounds, CPU score/loss is handled.
- [ ] Random Game selects one of the four mini-games.
- [ ] Pause/resume, restart and exit work for each mode.
- [ ] Keyboard and touch controls are usable.
- [ ] Best scores persist only under `nu-emergency-random-games-v1`; no shared Wallet/Save key is written.
- [ ] No console errors, missing resources or unexpected network calls.

These are manual checks, not auto-PASS. Record browser, viewport, exact candidate commit and evidence. Keep human acceptance PENDING until an actual tester report is recorded.


## E. قفل دامنهٔ جاری — 2026-12-06

- [ ] تست فقط از local static preview انجام می‌شود؛ GitHub Pages یا URL عمومی Emergency استفاده نمی‌شود.
- [ ] پیش از تست، candidate commit و packVersion دقیق در گزارش ثبت می‌شوند.
- [ ] snapshot با Main فعلی یکی فرض نمی‌شود؛ 17 مسیر مشترک در ممیزی 2026-12-06 متفاوت بوده‌اند.
- [ ] هیچ دادهٔ واقعی بازیکن، secret یا save شخصی وارد گزارش/مخزن نمی‌شود.
- [ ] نتیجهٔ machine validator از نتیجهٔ browser QA و human acceptance جدا ثبت می‌شود.
- [ ] اگر Pages در Settings هنوز فعال است، آن را blocker امنیتی/حاکمیتی ثبت کنید؛ فقط owner/admin می‌تواند خاموش کند.
- [ ] promotion یا merge فقط از مسیر Line 3 و با تأیید مالک مجاز است.

تا تکمیل موارد انسانی، وضعیت Human QA و Acceptance برابر PENDING باقی می‌ماند.
