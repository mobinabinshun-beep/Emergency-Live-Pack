# چک‌لیست تست دستی Emergency Live-Pack

Build identity: `EMERGENCY-SNAPSHOT-2026-12-01.1`
Entry: `emergency-demo.html`

## A. بارگذاری پک
- [ ] صفحه از URL مستقل Emergency باز می‌شود.
- [ ] نسخه و Main source commit نمایش داده می‌شود.
- [ ] health probe برابر status=ok است.
- [ ] 61 فایل runtime با Git blob SHA-1 و byte-size تأیید می‌شوند؛ `.nojekyll` metadata از payload check مستثناست.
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
