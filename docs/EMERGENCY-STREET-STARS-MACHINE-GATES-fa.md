# استاندارد گیت‌های ماشینی Street Stars — NUGS Emergency L2

## دامنه
این استاندارد فقط برای شاخهٔ کاندید Emergency است. فایل‌ها باید محلی، محدود و بدون انتشار عمومی بمانند. این گیت‌ها مجوز merge به Main، انتشار، promotion یا owner acceptance نیستند.

## گیت‌های الزامی
1. **Identity & scope:** مخزن، branch، commit و build identity مشخص؛ تغییرات فقط در Emergency candidate.
2. **Manifest integrity:** تطبیق byte-size و Git blob SHA برای هر فایل manifest؛ رد مسیر مطلق، traversal، symlink، duplicate و فایل بیش از سقف.
3. **Supply-chain:** وابستگی خارجی جدید ممنوع مگر pinned و بررسی‌شده؛ برای بازی مستقل، عدم نیاز به CDN یا network runtime.
4. **Static security:** رد eval، Function constructor، dynamic script injection، remote script/style، inline event handler تازه، و sinkهای ناامن.
5. **Storage isolation:** فقط namespace با پیشوند `nu-emergency-`; هیچ خواندن/نوشتن به کلیدهای Main و هیچ ارسال save data به شبکه.
6. **Runtime safety:** ورودی‌ها محدود، loopها و timerها کنترل‌شده، خطاها fail-closed، هیچ telemetry یا network request غیرضروری.
7. **Game contract:** بازی شروع/توقف/شروع مجدد، کنترل صفحه‌کلید/لمس، موج دشمن، HP/score، رویدادهای random gear، و وضعیت پایان بازی.
8. **Browser smoke:** Chromium دسکتاپ و موبایل؛ خطای uncaught، resource 404 و overflow بحرانی = FAIL.
9. **Evidence:** گزارش JSON و Markdown باید commit SHA دقیق، نام تست و نتیجهٔ هر check را ثبت کند.

## قاعدهٔ نتیجه
- هر check شکست‌خورده = MACHINE FAIL.
- تمام checkها موفق = MACHINE PASS فقط برای همان commit و همان مجموعهٔ آزمون.
- Human QA، visual acceptance، owner approval و انتشار همیشه وضعیت‌های جداگانه‌اند.
- هیچ‌گاه از Machine PASS به صورت خودکار نتیجهٔ Human PASS یا promotion صادر نشود.
- تغییر فایل بعد از آزمون، SHA را عوض می‌کند و همهٔ گیت‌ها باید روی commit جدید دوباره اجرا شوند.

## مسئولیت بازبینی
ChatGPT می‌تواند شواهد آزمون و diff را بررسی و نتیجهٔ فنی مستدل بدهد؛ این بررسی امضای رمزنگاری‌شده، اجرای مستقل در محیط مالک یا تأیید انسانی محسوب نمی‌شود. نتیجه باید به‌صورت «قبول ماشینی در محدودهٔ checkهای اجراشده» یا «رد با فهرست blockerها» ثبت شود.
