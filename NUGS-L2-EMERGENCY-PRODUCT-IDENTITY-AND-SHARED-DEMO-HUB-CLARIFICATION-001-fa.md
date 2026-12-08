# اصلاحیهٔ مالک: هویت محصول خط دو و قرارداد Demo Hub مشترک

- شناسه: NUGS-L2-EMERGENCY-PRODUCT-IDENTITY-AND-SHARED-DEMO-HUB-CLARIFICATION-001
- تاریخ: 2026-12-08
- دامنه: NUGS / N.U Game Studio
- وضعیت: Owner-directed architecture correction
- تقدم: این اصلاحیه بر عبارت‌های قدیمی «temporary candidate workspace»، «not a live pack»، «not selectable from public demo» و هر برداشت مشابه در اسناد قدیمی Emergency مقدم است؛ تاریخچه حذف نمی‌شود.

## 1) هویت قطعی Emergency-Live-Pack

Emergency-Live-Pack محصول واقعی و مستقل خروجی خط تولید دوم NUGS است؛ ابزار، جعبه‌ابزار، پوشهٔ موقت محلی یا صرفاً مجموعه‌ای از candidateهای بی‌هویت نیست.

خط دو می‌تواند از ورودی انسانی و/یا candidate خط یک، محصول قابل اجرا و قابل آزمون بسازد. محصول خط دو هویت مستقل خود را با نام Emergency-Live-Pack حفظ می‌کند.

## 2) مرز Main و Emergency

- Live-Pack تنها پک اصلی canonical و خروجی خط سه است.
- Emergency-Live-Pack محصول مستقل خروجی خط دو است.
- خط دو حق نوشتن مستقیم در Live-Pack ندارد.
- Machine QA یا وجود Emergency-Live-Pack به معنی promotion به Main، ادغام، Human QA یا Owner Acceptance نیست.
- خط سه می‌تواند پس از provenance، ممیزی سخت‌گیرانه روی SHA دقیق، همهٔ gateهای ماشینی، backup/restore معتبر و rollback plan دربارهٔ promotion تصمیم اجرایی بگیرد.
- حتی پس از promotion، تاریخچه و هویت Emergency حذف یا به‌صورت بی‌ردپا بازنویسی نمی‌شود.

## 3) قرارداد نمایش عمومی

Demo Hub عمومی در مخزن mobinabinshun-beep/mobinabinshun-beep حامل URL، رابط و فضای نمایش است؛ منبع حقیقت محتوای محصول نیست.

همان سایت و همان آدرس عمومی باید دو مسیر/سوژهٔ مستقل و صریحاً برچسب‌خورده برای تسترها ارائه کند:
1. Main Live-Pack
2. Emergency-Live-Pack

نمایش Emergency در Demo Hub به معنی Main شدن، جایگزینی Live-Pack یا ادغام محصول‌ها نیست. هر مسیر باید هویت، build/SHA، داده و گزارش QA قابل‌ردیابی خودش را نشان دهد.

## 4) ممنوعیت deployment دوم

- برای Emergency Pages یا Emergency Pages مستقل، deployment دوم ساخته یا فعال نشود.
- Emergency باید از مسیر کنترل‌شدهٔ همان Demo Hub عمومی قابل دسترسی باشد.
- workflow فعلی deploy-emergency-pages.yml یک no-op safety guard است و باید تا زمان اتصال امن به Demo Hub حفظ شود.
- workflowهای host و deployment در مخزن میزبان می‌مانند؛ ابزارهای اجرایی مشترک باید در N.U_G_S_Tools باشند.

## 5) وضعیت مشاهده‌شده در 2026-12-08

- مخزن Emergency-Live-Pack در metadata گیت‌هاب هنوز has_pages=true گزارش می‌کند.
- workflow مربوط به deploy-emergency-pages.yml در وضعیت active است، اما محتوای آن فقط پیام No deployment اجرا می‌کند و مجوز آن contents:read است؛ این workflow deployment انجام نمی‌دهد.
- این وضعیت به معنی مجاز بودن Emergency Pages نیست. تنظیم Pages مخزن هنوز نیازمند خاموش‌سازی توسط مالک/ادمین است.
- اتصال فعلی GitHub فقط خواندنی است و امکان تغییر Settings → Pages را ندارد؛ هیچ Pages setting در این ممیزی تغییر نکرده است.
- Demo Hub در شاخهٔ پیش‌فرض فعلی مسیر/فایل صریحی با نام Emergency ندارد؛ بنابراین دو مسیر نمایش در همان Hub هنوز پیاده‌سازی و end-to-end تست نشده‌اند.

## 6) اقدامات اجرایی بعدی

1. مالک/ادمین، Pages مخزن Emergency-Live-Pack را از Settings → Pages غیرفعال کند؛ این اقدام نباید به خاموش‌کردن Demo Hub یا Main Live-Pack منجر شود.
2. قرارداد path و manifest نمایش دو محصول در Demo Hub تعریف شود؛ Emergency از مخزن محصول خودش با SHA دقیق خوانده شود، نه از کپی دستی بدون provenance.
3. امنیت publication guard، allow-list مسیرها، CSP/origin، asset limits، product namespace و جلوگیری از cross-product data leakage بررسی شود.
4. pre/post backup، hash و restore test برای تغییر Demo Hub گرفته شود.
5. هر دو مسیر در همان URL با برچسب و build identity جدا نمایش داده شوند؛ regression و smoke test برای هر دو اجرا شود.
6. Human QA و Owner Acceptance برای هر محصول جداگانه ثبت شوند؛ Machine PASS جایگزین آن‌ها نیست.

## 7) وضعیت و قفل

این سند اصلاح معماری و ثبت وضعیت است؛ به‌خودی‌خود هیچ محصولی را deploy، merge یا promote نمی‌کند. تا پیش از تکمیل gateها:
- Emergency همچنان محصول مستقل خط دو است.
- Live-Pack همچنان تنها Main canonical است.
- Emergency Pages مستقل ممنوع است.
- مسیر Emergency در Demo Hub، یک کار اجرایی باز است.
- Human QA و Owner Acceptance مستقل و pending باقی می‌مانند.
