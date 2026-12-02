# قرارداد عملیاتی Emergency Live-Pack

- شناسه: NUGS-EMERGENCY-LIVE-PACK-20261201
- وضعیت: TEMPORARY / MANUAL LINE-2 / SEPARATE FROM MAIN
- مخزن: mobinabinshun-beep/Emergency-Live-Pack
- مخزن اصلی: mobinabinshun-beep/Live-Pack

## دستور مالک و تقدم
این مخزن بنا بر دستور مستقیم مالک در 2026-12-01 به‌عنوان لایف‌پک اضطراری مستقل ایجاد/فعال‌سازی می‌شود. این دستور، استثنای موقت و محدود بر سند قدیمی «تک‌پک زنده» است؛ فقط تا زمان ادغام کنترل‌شدهٔ Emergency در Main Live-Pack اعتبار دارد. این استثنا مجوز ایجاد چند Main، تغییر بی‌اجازهٔ Main یا انتشار محصول نیست.

## تفکیک دو پک
1. **Main Live-Pack** مرجع اصلی و مقصد نهایی است.
2. **Emergency Live-Pack** نسخهٔ مستقل و موقت برای تست مرورگری و ادامهٔ دستی خط دو است.
3. Emergency از snapshot دقیق Main در commit ثبت‌شده در manifest bootstrap شده؛ پس از bootstrap، به‌روزرسانی خودکار از Main ندارد.
4. تغییرات خط دو فقط در Emergency انجام می‌شود، مگر دستور صریح جداگانهٔ مالک.
5. خط سه در اولین فرصت امن، پس از backup، inventory، hash verification، dependency checks و QA gates، تغییرات Emergency را به Main merge/promote می‌کند.
6. پس از تأیید merge و انتقال ترافیک/QA به Main، Emergency طبق تصمیم مالک archive یا غیرفعال می‌شود؛ تا آن زمان نباید حذف شود.

## صفحهٔ تست
ورودی مستقل: `/Emergency-Live-Pack/emergency-demo.html`
صفحه قبل از نمایش بازی، manifest همین مخزن را با cache-busting می‌خواند، health probe را بررسی می‌کند، SHA-1 اشیای Git را برای فایل‌های ردیابی‌شده کنترل می‌کند و سپس `index.html` همین مخزن را در iframe هم‌مبدأ باز می‌کند.

## داده‌ها و محدودیت‌ها
- ماژول‌ها، HTML، CSS و دارایی‌های موجود از همین Emergency-Live-Pack سرو می‌شوند.
- کلیدهای Save/Wallet/Health/Launcher/Exchange و cache آفلاین در Emergency با پیشوندهای `nu-emergency-*` و `nu.emergency.*` جدا شده‌اند؛ چون Main و Emergency در GitHub Pages origin مشترک دارند.
- داده همچنان browser-local و مبتنی بر localStorage است؛ سرور مرکزی، حساب مشترک یا cross-device sync وجود ندارد.
- نبود asset اختیاری در manifest ثبت می‌شود و fallback رندرر فعال می‌ماند.
- صفحهٔ آنلاین، deployment یا human QA فقط پس از مشاهدهٔ شواهد واقعی PASS محسوب می‌شوند.

## مرزهای ممنوع
- تغییر Main Live-Pack از خط دو.
- ادعای merge، deploy، QA یا acceptance بدون read-back و شاهد.
- جایگزینی خطای fetch/hash با دادهٔ ساختگی.
- ذخیرهٔ دادهٔ خصوصی بازیکن در GitHub.
- تبدیل این Emergency snapshot به release محصول.


## اصلاحیهٔ مالک — Emergency فقط کاندید موقت خط دو (2026-12-02)

این اصلاحیه جایگزین هر عبارت این قرارداد می‌شود که Emergency را «لایف‌پک مستقل/دوم»، مقصد Pages یا نسخهٔ اجرایی زنده معرفی کند:
- مخزن `Live-Pack` تنها پک زنده، تنها source of truth اجرایی و تنها مقصد Pages است.
- این مخزن فقط workspace موقت خط دو برای پیش‌نیازها، نمونهٔ اجرایی، تغییرات additive، تست محلی و handoff است؛ یک کاندید است، نه محصول یا پک زندهٔ دوم.
- در خط دو Pages این مخزن فعال/منتشر نمی‌شود و URL عمومی آن به‌عنوان محیط تست اعلام نمی‌شود. تست مرورگری فقط از پیش‌نمایش محلی/آفلاین و با ثبت دقیق SHA مجاز است.
- namespace اضطراری برای جلوگیری از برخورد داده با Main حفظ می‌شود؛ دادهٔ محلی این کاندید هرگز به GitHub منتقل نمی‌شود.
- خط دو حق تغییر مستقیم `Live-Pack` یا promotion ندارد. خط سه پس از ممیزی، در صورت پذیرش، فقط اسلات یگانهٔ Main را به‌روزرسانی می‌کند.
- وضعیت manualBrowserQa و humanAcceptance تا ثبت شواهد واقعی همچنان PENDING است.

این اصلاحیه با دستور مستقیم مالک در 2026-12-02 ثبت شده و بخش‌های ناسازگار قرارداد اولیه را از این تاریخ supersede می‌کند.
