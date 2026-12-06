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


## الحاقیهٔ عملیاتی و تثبیت تعریف فعال — 2026-12-06

این الحاقیه برای جلوگیری از برداشت متناقض از بخش‌های تاریخی همین قرارداد ثبت می‌شود.

1. مرجع الزام‌آور تعریف پک زنده، پروتکل `REL-SINGLEPACK-001` نسخهٔ 1.0.0، به‌ویژه الحاقیهٔ مالک بخش 11 مورخ 2026-12-02 است. آن الحاقیه برداشت متعارض از تعریف اضطراری 2026-12-01 را supersede کرده است.
2. Emergency-Live-Pack فقط workspace کاندید موقت خط دو است؛ پک زندهٔ دوم، مقصد عمومی Pages، source of truth یا deployment مستقل نیست.
3. تست فقط در پیش‌نمایش محلی/آفلاین مجاز است. فعال‌کردن Pages، افزودن workflow انتشار یا توزیع URL عمومی Emergency ممنوع است.
4. `Live-Pack` تنها مرجع runtime و مقصد Pages است. خط دو حق write مستقیم به آن ندارد.
5. خط سه فقط پس از ممیزی اختلاف‌ها، provenance، dependencies، security، QA، backup و تأیید مالک می‌تواند promotion را برای همان اسلات یگانه پیشنهاد کند.
6. گزارش اجرای 2026-12-01 و handoff مورخ 2026-12-03 اسناد تاریخی‌اند. هر دستور متعارض آن‌ها دربارهٔ فعال‌سازی Pages، deployment اضطراری یا دو پک زنده برای اجرا superseded است؛ سوابق تاریخی حذف نمی‌شوند.
7. در ممیزی 2026-12-06، 63 ورودی manifest با Git tree داخلی منطبق بودند، اما 17 مسیر مشترک با Main فعلی اختلاف داشتند؛ promotion ممنوع/مسدود باقی می‌ماند.
8. GitHub repository metadata هنوز `has_pages=true` را نشان می‌دهد. فقط owner/admin می‌تواند Pages را در Settings غیرفعال کند؛ no-op guard جایگزین آن نیست.

گزارش تفصیلی و شواهد: [EMERGENCY-CANDIDATE-REENGINEERING-001-fa.md](./docs/EMERGENCY-CANDIDATE-REENGINEERING-001-fa.md).
