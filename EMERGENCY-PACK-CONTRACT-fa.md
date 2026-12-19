# قرارداد عملیاتی Emergency Live-Pack

- شناسه: NUGS-EMERGENCY-LIVE-PACK-20261201
- نسخهٔ قرارداد: 2.1
- تاریخ اصلاح: 2026-12-17
- وضعیت: TEMPORARY LINE-2 CANDIDATE / LOCAL-ONLY GATE PACK QA / NOT A LIVE PACK
- مخزن کاندید: `mobinabinshun-beep/Emergency-Live-Pack`
- مخزن مرجع runtime: `mobinabinshun-beep/Live-Pack`
- میزبان آدرس عمومی دمو: `mobinabinshun-beep/mobinabinshun-beep`

## 1. اصل حاکم و تفکیک نقش مخازن

1. **Live-Pack تنها مرجع canonical runtime و تنها slot اصلی محصول است.** نسخهٔ اجرایی معتبر و جاری در شاخهٔ `main` این مخزن نگهداری می‌شود.
2. **Product repository میزبان انتشار و اتوماسیون تحویل است، نه منبع runtime مستقل.** آدرس عمومی دمو `https://mobinabinshun-beep.github.io/mobinabinshun-beep/` متعلق به Pages این مخزن است؛ اما فایل‌هایی که در آن آدرس نمایش داده می‌شوند باید از revision دقیق و تأییدشدهٔ Live-Pack دریافت شوند.
3. workflow با نام `deploy-live-pack-pages.yml` در Product repository، دو SHA مورد انتظار را می‌گیرد، Live-Pack را دریافت و SHA آن را pin می‌کند، Publication Guard و allowlist را اجرا می‌کند، فقط runtime مجاز را upload می‌کند و سپس همان آدرس عمومی را verify می‌کند.
4. workflow موجود در Live-Pack با نام `continuous-pages-deploy.yml` فقط runtime را validate می‌کند و deployment موازی انجام نمی‌دهد.
5. **Emergency یک workspace موقت خط دو و کاندید ممیزی است؛ نه Live-Pack دوم، نه source of truth، نه مقصد Pages و نه نسخهٔ عمومی.**
6. محتوای Emergency فقط برای پیش‌نمایش محلی، بررسی دستی و ثبت شواهد خط دو استفاده می‌شود. هیچ مسیر عمومی، iframe، selector یا لینک عمومی نباید آن را در دمو قابل انتخاب کند.

## 2. جایگاه و حدود خط دو

1. خط دو در همین مخزن کار دستی، محدود، افزایشی و قابل‌ردیابی انجام می‌دهد.
2. خط دو حق تغییر مستقیم Live-Pack، انتشار عمومی، deployment، promotion، تغییر secret/permission یا اعلام پذیرش محصول را ندارد.
3. هر تغییر runtime باید در `emergency-pack-manifest.json` با Git blob SHA-1 و byte-size دقیق ثبت شود؛ provenance و bootstrap source نباید بازنویسی شوند.
4. پیش‌نمایش فقط از ریشهٔ مخزن و به‌صورت local اجرا می‌شود:
   ```bash
   python3 -m http.server 8000
   ```
   سپس `http://localhost:8000/emergency-demo.html` باز می‌شود.
5. صفحهٔ محلی `emergency-demo.html` manifest، health probe و hash فایل‌های لازم را بررسی می‌کند و در صورت شکست، fail-closed می‌ماند. این سازوکار به‌هیچ‌وجه مجوز انتشار یا تأیید انسانی نیست.
6. کلیدهای Save/Wallet/Health/Launcher/Exchange و cache اضطراری با namespaceهای `nu-emergency-*` و `nu.emergency.*` جدا می‌مانند. داده‌ها browser-local هستند و نباید به GitHub منتقل شوند.

## 3. مسیر مجاز بررسی و ارتقا به Main

Emergency فقط در صورت عبور از تمام مراحل زیر می‌تواند نامزد ورود به تنها slot اصلی Live-Pack شود:

1. ثبت دقیق candidate ID، source commit، bootstrap provenance، تغییرات و manifest.
2. ممیزی کامل tree/diff، dependency closure، مجوز دارایی‌ها، امنیت، privacy، سازگاری و ریسک‌های runtime.
3. اجرای Static Integrity، Machine QA، regression و تست‌های مقصد روی revision دقیق.
4. ثبت Human QA واقعی و رفع blockerها؛ نتیجهٔ ماشینی جایگزین آزمون انسانی نیست.
5. تأیید صریح مالک محصول برای همان candidate و همان دامنهٔ تغییر.
6. اجرای مسیر Line 3 با backup قابل‌بازیابی، allowlist، provenance، destination tests، post-write verification و rollback evidence.
7. انتشار عمومی فقط از طریق Product deployment workflow و با دو SHA دقیق؛ هرگز از workflow یا Pages خود Emergency.
8. ثبت نتیجه، محدودیت‌ها، artifactها، run IDها و تصمیم نهایی در Repository مرجع عملیات.

تا زمانی که همهٔ مراحل و شواهد آن‌ها ثبت نشده‌اند، وضعیت candidate برابر PENDING / NOT PROMOTABLE باقی می‌ماند. موفقیت Machine QA به‌تنهایی مجوز merge، promotion یا deployment نیست.

## 4. وضعیت واقعی Candidate 0.5 در 2026-12-07

- Candidate: `EMERGENCY-L2-CANDIDATE-2026-12-07.5`
- Emergency main آخرین read-back: `bdd1ec91175f546a02b83288379f5e870907cd8f`
- Bootstrap source / `sourceRuntimeCommit`: `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43`
- Main comparison reference: `907ed843bdd00f9237afcc0ba74a0543f58d076c`؛ این فقط مرجع مقایسه و منشأ قابلیت portشده است و جایگزین bootstrap source نیست.
- Machine QA، Static Integrity و No-Deploy Guard روی commit ثبت‌شده PASS هستند.
- Human QA و Owner Product Approval: PENDING.
- Promotion eligibility: `false`.
- بنابراین این candidate هنوز به Live-Pack منتقل نشده و مجاز به نمایش عمومی نیست.

## 5. Guard، Pages و رخداد تاریخی

1. workflow `.github/workflows/deploy-emergency-pages.yml` یک no-op safety guard است و عمداً هیچ Pages deployment انجام نمی‌دهد.
2. این Guard فقط مسیر انتشار مستقیم از Emergency را می‌بندد؛ مانع deployment مجاز Product از Live-Pack نیست.
3. در 2026-12-02، workflow قدیمی Emergency به‌اشتباه چند deployment را اجرا کرد؛ runهای `46938871897`, `46939078577` و `46939758709` شواهد رخدادند. run `46939078577` شامل Deploy موفق بود.
4. Guard با commit `6585963d8fc06c8d6aab7de447f4e0ec3b951fa8` فعال شد. این Guard deploymentهای پیشین را حذف نمی‌کند و به‌تنهایی Pages setting را خاموش نمی‌کند.
5. در read-back مورخ 2026-12-07، metadata مخزن هنوز `has_pages=true` بود. غیرفعال‌سازی خود Pages نیازمند اقدام owner/admin در Settings → Pages است؛ این تغییر از این قرارداد یا workflow قابل‌ادعا نیست.
6. تا تأیید غیرفعال‌شدن Pages در تنظیمات، رخداد تنظیماتی Emergency به‌صورت OPEN ثبت می‌ماند؛ با این حال workflow فعلی نباید deployment جدیدی ایجاد کند.

## 6. قواعد ممنوع

- معرفی Emergency به‌عنوان پک زنده، نسخهٔ اصلی، محصول موازی یا مقصد Pages.
- نمایش، لینک‌کردن، embed کردن یا انتخاب Emergency در public demo.
- deployment مستقیم از Emergency یا خاموش‌کردن Guard برای راحتی انتشار Main.
- تغییر Live-Pack از خط دو یا promotion بدون Line 3 و تأیید صریح.
- تغییر `sourceRuntimeCommit` از `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43` به comparison reference.
- ادعای Human QA، Owner Approval، promotion یا public deployment بدون read-back و شواهد دقیق.
- انتقال دادهٔ محلی بازیکن، token، secret یا اطلاعات خصوصی به GitHub.

## 7. مرجع و تقدم اسناد

این نسخهٔ 2.0 از 2026-12-07 به بعد قرارداد جاری Emergency است و تمام عبارات ناسازگار نسخه‌های قبلی، از جمله معرفی Emergency به‌عنوان live pack مستقل یا معرفی Live-Pack به‌عنوان URL عمومی Pages، را supersede می‌کند. گزارش مادر عملیات:
`Repository/Operations/2026-12-07/NUGS-LIVE-PACK-DELIVERY-AND-EMERGENCY-ROLE-CORRECTION-001-fa.md`.


## 8. اصلاحیهٔ مالک — تجربهٔ عمومی QA از طریق Gate Pack (2026-12-11)

این اصلاحیه بر تمام بندهای ناسازگار نسخهٔ 2.0، به‌ویژه ممنوعیت انتخاب یا embed شدن Emergency در دمو عمومی، تقدم دارد. ممنوعیت انتشار مستقیم از Pages خود مخزن Emergency همچنان برقرار است.

1. آدرس ورود تستر همان آدرس canonical محصول است: `https://mobinabinshun-beep.github.io/mobinabinshun-beep/index.html`. ورود همیشه با Main آغاز می‌شود.
2. فقط در صورت فعال بودن candidate دقیق Emergency، Gate Pack در صفحهٔ Home هر دو پک نمایش داده می‌شود. Gate Pack با Gateway یکی نیست: Gateway فقط Profile، List/Menu و Home را درون پک جاری ارائه می‌کند و هرگز روی Home نمایش داده نمی‌شود؛ Gate Pack فقط روی Home نمایش داده می‌شود.
3. تغییر پک فقط با نگه‌داشتن کنترل Gate Pack و تأیید صریح انجام می‌شود. Refresh، Gateway و مسیرهای داخلی نباید پک را تغییر دهند.
4. Product repository می‌تواند SHA دقیق Emergency را برای QA عمومی assemble کند؛ این مجوز فقط QA Preview است، نه Production Release. workflow no-deploy مخزن Emergency تغییر نمی‌کند.
5. حافظهٔ Main پایدار می‌ماند. حافظهٔ Emergency مستقل، موقت، قابل‌بازیابی پس از refresh و دارای انقضای 24 ساعت عدم فعالیت است؛ خروج تأییدشده از Gate Pack آن را پاک می‌کند. گزارش ارسال‌شده پاک نمی‌شود.
6. شناسنامهٔ candidate، خلاصهٔ تغییرات، Machine QA، وضعیت Human QA و چک‌لیست تست باید برای تستر قابل‌مشاهده باشند. Machine PASS به معنی Human PASS نیست.
7. پس از ادغام تأییدشده و بازنشستگی candidate، Gate Pack باید حذف شود؛ سابقه و شواهد candidate حفظ می‌شوند.

این اصلاحیه از 2026-12-11 مرجع جاری است. بندهای قدیمی «LOCAL QA ONLY» فقط به پیش‌نمایش داخلی خط دو و ممنوعیت Pages مستقل Emergency اشاره دارند و دیگر ممنوعیت QA عمومی از مسیر Product محسوب نمی‌شوند.



## 9. اصلاحیهٔ اجرایی مالک — مدل سه‌خطی و تفکیک آزمون از تأیید (2026-12-16)

این اصلاحیه بر بندهای ناسازگار قبلی، از جمله هر عبارتی که Human QA یا Human Acceptance را به‌عنوان گیت تأیید داخل Emergency یا پیش‌شرط Machine PASS خط دو تعریف کند، تقدم دارد. تاریخچهٔ قبلی حفظ می‌شود و این اصلاحیه قرارداد اجرایی جاری برای چرخهٔ جدید است.

### 9.1 سه خط
1. خط یک منابع داخلی و بیرونی، کدها، روش‌ها، طراحی‌ها و شواهد را با provenance، license، نسخه/SHA و محدودیت‌ها گردآوری می‌کند. خروجی خط یک دادهٔ پژوهشی است، نه کد مورد اعتماد یا آمادهٔ اجرا.
2. خط دو ورودی‌ها را از نظر انطباق، provenance، مجوز، امنیت و privacy ممیزی می‌کند؛ فقط ورودی پاک‌سازی‌شده و غیرحساس را در Emergency به‌عنوان candidate موقت قرار می‌دهد. Emergency محیط تشریح، جراحی، آزمایش و بازخورد است.
3. خط سه candidateهای واجد Machine Verification و ممیزی را برای ارزیابی و انتقال کنترل‌شده به تنها Live-Pack canonical دریافت می‌کند.

### 9.2 آزمون انسانی در برابر تأیید
- در Emergency هیچ Human Acceptance، Human PASS یا Owner Product Approval صادر نمی‌شود.
- تستر انسانی سناریو را اجرا و Finding/Report شامل expected/actual، محیط، candidate ID، exact SHA و شواهد ثبت می‌کند. این گزارش ورودی ممیزی است، نه تأیید.
- candidate فقط پس از عبور از Machine Verification روی exact SHA، ممیزی خط دو، provenance/license/security checks و نبود یافتهٔ منفی حل‌نشده برای خط سه eligible می‌شود.
- خط سه حق تبدیل گزارش انسانی به PASS یا نادیده‌گرفتن یافتهٔ منفی را ندارد؛ گزارش‌ها باید triage و در صورت لزوم reproduction/patch/retest شوند.
- در سطح پروژه فقط دو تأیید وجود دارد: **Machine Verification** روی exact SHA و **Final Human Acceptance** پس از بسته‌بندی خصوصی Driver و بررسی artifact دقیق. تأیید انسانی نهایی، gate دوم و آخر پروژه است؛ انتشار عمومی پس از آن و طبق مسیر مجاز انجام می‌شود.

### 9.3 فعال‌سازی و reset
- Emergency در حالت عادی خالی و Park است.
- وقتی مسیر Live-Pack/Line 3 مسدود است و تست زودهنگام لازم است، میزکار موقت از snapshot/contract معتبر بازیابی و برای scope مشخص فعال می‌شود.
- مسیر رفت و برگشت tester باید از Gate Pack موجود و روی ورودی canonical محصول باشد؛ Gateway داخل هر Pack باقی می‌ماند و نقش تغییر Pack ندارد.
- Emergency Pages مستقل، deployment دوم، Runtime canonical دوم یا انتشار محصول از Emergency مجاز نیست.
- پس از رفع انسداد Live-Pack، بازشدن گیت‌ها و تکمیل مسئولیت‌های Automation و Maya در خط سه، candidateها تعیین تکلیف، محیط کاری تخلیه و Emergency دوباره Park می‌شود. اسناد، manifest، گزارش‌ها، artifactها و provenance حفظ می‌شوند.

### 9.4 وضعیت بازیابی 2026-12-16
- Emergency main از tree تاریخی commit `13d7e2fff4f72b3796c97733a92ba1659d4101f1` بازیابی شد.
- Commit بازیابی: `ecd268bcb74a32b567bec8223998a2903390822d`.
- Machine QA روی exact SHA: PASS، run `49674831565`; artifact ID `16943206904`, SHA-256 `c648e6e44f378f4816594582632dcf7fff87e50db55ad83449c30e12009dd9f5`.
- Candidate Integrity: PASS، run `49674831573`.
- Emergency Pages no-op guard: SUCCESS، run `49674831593`.
- این نتایج فقط candidate integrity و browser machine QA را ثابت می‌کنند؛ هیچ Human Acceptance، انتشار یا promotion انجام نشده است.
- Repository metadata همچنان `has_pages=true` را نشان می‌دهد؛ no-op guard مانع اجرای deployment workflow است، اما خاموشی تنظیم Pages ادعا نمی‌شود.

مرجع مالک و گزارش جامع: https://github.com/mobinabinshun-beep/Repository/issues/106


## 10. اصلاحیهٔ اجرایی مالک — فعال‌سازی محلی Emergency از مسیر Gate Pack (2026-12-17)

این اصلاحیه برای چرخهٔ فعلی بر بند 8 مورخ 2026-12-11 دربارهٔ QA عمومی از طریق Gate Pack تقدم دارد. این اصلاحیه REL-SINGLEPACK-001 را تغییر نمی‌دهد و هیچ استثنای انتشار عمومی ایجاد نمی‌کند.

1. Gate Pack مجاز این چرخه فقط کنسول جراحی محلی Product در `pack-hub/gate-pack-surgery.html` است. این کنسول فقط روی `localhost` کار می‌کند و از مسیر sibling clone به Emergency wrapper می‌رسد.
2. این کنسول **public Home selector نیست**، Gateway نیست و به معنی اجرای هم‌زمان Main و Emergency نیست. در هر لحظه فقط Runtime اضطراریِ تأییدشده با manifest/hash در preview باز می‌شود.
3. Candidate روی شاخهٔ غیرپیش‌فرض `emergency/l2-candidate-2026-12-17` قرار دارد تا شاخهٔ default/Pages دست‌نخورده بماند؛ PR فقط برای QA است و نباید در این چرخه merge شود.
4. مسیر محلی مجاز: دو مخزن Product و Emergency در یک پوشهٔ والد clone شوند؛ از پوشهٔ والد `python -m http.server 8000` اجرا شود؛ سپس `http://localhost:8000/mobinabinshun-beep/pack-hub/gate-pack-surgery.html` باز شود.
5. هیچ public URL برای Emergency، iframe عمومی، Product Pages dual-runtime route، Emergency Pages deployment یا تغییر Pages settings در این چرخه مجاز نیست. وضعیت تاریخی `has_pages=true` همچنان نیازمند اقدام owner/admin در Settings است.
6. محتوای runtime از Live-Pack/main با refresh source دقیق `777b71e0a50a18082e8c01ee84f61e1d01f08a14` گرفته شده است. bootstrap اصلی `fef2eccca1cb0cb39b1e8a26040326f5b3f17f43` در `sourceRuntimeCommit` حفظ می‌شود و refresh source در فیلد جداگانه ثبت می‌شود؛ این دو نقش نباید یکی شوند.
7. نسخهٔ Main در `nu-exchange.js:194` خطای Syntax ناشی از literal newline markers دارد. اصلاح محدود در Candidate اضطراری انجام شده؛ Live-Pack و Product runtime دست‌نخورده‌اند.
8. تمام کلیدهای Save/Settings/Health/Launcher/Motion/Random Games/Exchange و cache باید namespace اضطراری داشته باشند؛ اشتراک origin در preview محلی دلیل مهم این جداسازی است.
9. Machine QA، Human Findings، Owner Approval و Final Human Acceptance مستقل‌اند. گزارش تستر فقط Finding/Observation است. در این چرخه از کدهای وجود E/N/W/A و رفتار K/NK/B استفاده می‌شود؛ A و K تأیید محصول نیستند.
10. Emergency تا دریافت نتیجهٔ تست بصری/دستی مالک فعال می‌ماند. هیچ reset، تخلیه، حذف داده، خاموش‌کردن Gate Pack یا Park مجدد پیش از گزارش مالک و دستور مرحلهٔ بعد انجام نمی‌شود.
11. پس از تکمیل تست و دستور بعدی مالک، Candidate مصرف و Emergency دوباره Park می‌شود؛ اما archive manifest، Git history، machine reports، test findings و provenance حفظ می‌شوند. Gate Pack محلی نیز در همان مرحله غیرفعال می‌شود.

مرجع فعال‌سازی و شواهد: https://github.com/mobinabinshun-beep/Repository/issues/106


## 10. اصلاحیهٔ مالک — چرخهٔ موقت دو اسلات QA از طریق Gate Pack (2026-12-18)

این بخش بر بندهای متعارض قبلی، به‌ویژه ممنوعیت انتخاب عمومی Emergency و local-only بودن Gate Pack، مقدم است؛ ممنوعیت Emergency Pages مستقل پابرجاست.

1. لینک ثابت تستر همان https://mobinabinshun-beep.github.io/mobinabinshun-beep/index.html است و همیشه با Main آغاز می‌شود.
2. در چرخهٔ فعال، دو اسلات موقت QA یعنی Main و Emergency در همان Product Demo Hub وجود دارند؛ در هر لحظه فقط Runtime انتخاب‌شده فعال است.
3. Gate Pack فقط روی Home نمایش داده می‌شود و تنها مسیر Main↔Emergency است. تعویض با press-and-hold و تأیید صریح انجام می‌شود؛ لغو هیچ state یا داده‌ای را تغییر نمی‌دهد.
4. Refresh و ناوبری درون‌پک انتخاب جاری را حفظ می‌کنند. Gateway فقط ناوبری درون همان پک است.
5. Gate Pack فقط با candidate ACTIVE، exact-SHA integrity و Machine QA موفق ظاهر می‌شود. stale/hash mismatch/failed/retired باید fail-closed باشد.
6. Product همان artifact و deployment canonical را برای QA assemble می‌کند؛ Emergency Pages، URL مستقل و deployment دوم ممنوع‌اند.
7. Emergency state و cache مستقل‌اند؛ پاک‌سازی فقط پس از خروج تأییدشده و فقط در namespace اضطراری مجاز است. Main saveها هرگز حذف یا بازنویسی نمی‌شوند. قانون 24 ساعت بی‌فعالیتی باید در تست تأیید شود.
8. Human Findings در Emergency گزارش‌اند، نه Human Acceptance. Merge/Promotion/خالی‌سازی Emergency فقط پس از گزارش مالک و دستور مرحلهٔ بعد انجام می‌شود.

## 11. وضعیت چرخهٔ 2026-12-19

- Candidate ID: NUGS-EMERGENCY-L2-20261219-777B71E0
- Runtime refresh source: Live-Pack/main @ 777b71e0a50a18082e8c01ee84f61e1d01f08a14
- Main public QA slot: Live-Pack @ f5b263011075160d8cea87978641d31a83971ff2
- Candidate branch: `emergency/l2-candidate-2026-12-17`
- Exact candidate SHA, Machine QA, Static Integrity and No-Deploy run IDs must be recorded only after the new commit and workflows complete.
- Standalone Emergency Pages remains blocked; Product canonical Gate Pack is the only QA route.
