# بازمهندسی کنترل‌شدهٔ Emergency Candidate — گزارش ممیزی و طرح اجرا

- شناسه: NUGS-EMERGENCY-CANDIDATE-REENGINEERING-001
- نسخه: 1.0.0
- تاریخ ممیزی: 2026-12-06
- وضعیت: PHASE-1-DOCUMENTED / VALIDATOR-ADDED / PROMOTION-BLOCKED
- مخزن بررسی‌شده: `mobinabinshun-beep/Emergency-Live-Pack`
- شاخهٔ مبنای ممیزی: `main`
- HEAD مبنای Emergency: `ffa75152b93a20d3e87254e5326378e5dd5bad13`
- تنها مرجع runtime: `mobinabinshun-beep/Live-Pack`
- HEAD فعلی Live-Pack هنگام ممیزی: `907ed843bdd00f9237afcc0ba74a0543f58d076c`
- Product Source HEAD: `6e5922cb7955032bc8a19428b0731f834cce6f67`

## 1. تصمیم حاکمیتی: Emergency اکنون چیست؟

تعریف فعال و لازم‌الاجرا از پروتکل مصوب `REL-SINGLEPACK-001`، نسخهٔ 1.0.0، الحاقیهٔ مالک بخش 11 مورخ 2026-12-02 و اصلاحیهٔ مالک در `EMERGENCY-PACK-CONTRACT-fa.md` گرفته می‌شود:

- `Live-Pack` تنها پک زنده، تنها source of truth اجرایی و تنها مقصد Pages است.
- مخزن `Emergency-Live-Pack` فقط workspace کاندید موقت خط دو است؛ نه پک زندهٔ دوم، نه runtime موازی، نه مقصد انتشار عمومی.
- تست Emergency فقط در پیش‌نمایش محلی/آفلاین مجاز است.
- خط دو فقط در مخزن کاندید تغییر می‌دهد؛ Main را مستقیم تغییر نمی‌دهد.
- خط سه مسئول بررسی provenance، اختلاف‌ها، وابستگی‌ها، امنیت، کیفیت و promotion کنترل‌شده به همان اسلات یگانهٔ Main است.
- merge/promotion، پذیرش انسانی و release محصول مراحل مستقل‌اند و هیچ‌کدام از CI سبز نتیجه نمی‌شوند.

نام تاریخی مخزن و فایل‌ها حفظ می‌شود تا provenance نشکند؛ تغییر نام انبوه یا حذف تاریخچه انجام نمی‌شود.

## 2. حل تعارض اسناد

### اسناد حاکم
1. `REL-SINGLEPACK-001-fa.md` در مخزن Protocols، بخش 11: الحاقیهٔ مالک 2026-12-02 صریحاً تعریف کاندید خط دو را تثبیت و برداشت متعارض از الحاقیهٔ اضطراری 2026-12-01 را supersede می‌کند.
2. `NUGS-PROJECT-BOUNDARIES-001-fa.md`: محدودهٔ L3 فقط N.U.G.S است و به‌تنهایی مجوز write، deployment یا secret ایجاد نمی‌کند.
3. `EMERGENCY-PACK-CONTRACT-fa.md` و `AGENTS.md`: اصلاحیهٔ مالک، candidate-only، local-preview-only و ممنوعیت Pages را ثبت کرده‌اند.

### اسناد/سوابق قدیمی که بخش‌های متعارضشان دیگر دستور اجرا نیست
- `MANUAL-QA-EXECUTION-2026-12-01-fa.md`: بخش پیشنهاد فعال‌سازی Pages و تعریف Emergency به‌عنوان پک مستقل، تاریخی است و با الحاقیهٔ 2026-12-02 supersede شده است.
- `docs/operations/MAIN-EMERGENCY-TEAM-HANDOFF-2026-12-03.md` و runbook متصل در Product Source: عبارت‌های «دو پک زنده»، انتشار Emergency و تأیید deployment اضطراری با پروتکل فعال single-pack تعارض دارند. این گزارش آن دستورهای قدیمی را اجرا نمی‌کند.
- Issue #2 در Emergency، پیشنهاد host عمومی در ریشهٔ Emergency و انتخاب Emergency از URL عمومی را منعکس می‌کند؛ آن پیشنهاد نیز با تعریف candidate-only فعلی سازگار نیست.

**قاعدهٔ تقدم:** پروتکل مصوب مالک و اصلاحیهٔ مالک در قرارداد Emergency بر handoffها و پیشنهادهای قدیمی مقدم‌اند. اصلاح متن Product Source runbook و رابط Main باید در تغییر مستقل و با مجوز دامنهٔ همان مخزن انجام شود؛ این شاخه به Main یا Product Source دست نمی‌زند.

## 3. شواهد وضعیت موجود

### 3.1 یکپارچگی داخلی manifest
در HEAD مبنای Emergency:
- 63 ورودی در `emergency-pack-manifest.json` ثبت شده‌اند.
- 62 فایل payload دارای بررسی فعال‌اند؛ `.nojekyll` تنها استثنای metadata با `verify=false` است.
- تمام 63 مسیر در Git tree وجود دارند.
- هیچ اختلاف Git blob SHA-1 یا byte-size میان manifest و Git tree مشاهده نشد.
- این مدرک، یکپارچگی snapshot ثبت‌شده در Git را نشان می‌دهد؛ نه تازه‌بودن snapshot نسبت به Main، نه صحت محتوای محصول، نه HTTP delivery، نه human QA.

### 3.2 اختلاف با Main فعلی
مقایسهٔ recursive Git tree دو مخزن در زمان ممیزی:
- Emergency: 74 فایل
- Main: 67 فایل
- مسیر مشترک: 64
- blob یکسان: 47
- blob متفاوت: 17

17 مسیر متفاوت شامل فایل‌های زیر است:
`N.U-G.S-NAMING.md`, `build-info.json`, `index.html`, `launcher.html`, `nu-engine.js`, `nu-exchange-engines.js`, `nu-exchange-guard.js`, `nu-exchange-lock.js`, `nu-exchange-sw.js`, `nu-exchange-visuals.js`, `nu-exchange.js`, `nu-games.js`, `nu-health.js`, `nu-launcher.css`, `nu-launcher.js`, `nu-motion.js`, `pixel-art-studio.html`.

در نتیجه، snapshot Emergency با manifest خودش منطبق است اما نسبت به Main فعلی **STALE** است. تغییرات namespace اضطراری در storage و Exchange عمداً برای جداسازی داده‌ها ایجاد شده‌اند؛ بنابراین کپی‌کردن کورکورانهٔ فایل‌های Main به Emergency، یا برعکس، ممنوع است. هر یک از 17 اختلاف باید به‌صورت جداگانه به یکی از دسته‌های intentional isolation، Main-only host/navigation، functional drift یا unexplained drift طبقه‌بندی شود.

### 3.3 تناقض مسیر انتخاب عمومی
در `Live-Pack/main/index.html`، انتخابگر Emergency هنوز URL عمومی زیر را بارگذاری می‌کند:
`https://mobinabinshun-beep.github.io/Emergency-Live-Pack/emergency-demo.html?embedded=1`

این مسیر با پروتکل candidate-only و منع Pages عمومی Emergency ناسازگار است. این یک مسئلهٔ Main-side است؛ این شاخه آن را تغییر نمی‌دهد. تا اصلاح مستقل و مجاز Main، نباید ادعا شود انتخابگر عمومی Emergency با سیاست فعلی سازگار است.

### 3.4 وضعیت Pages و workflow
- GitHub repository metadata در 2026-12-06 مقدار `has_pages=true` را نشان داد.
- workflow فعلی `.github/workflows/deploy-emergency-pages.yml` فقط job مسدودکننده/no-op دارد و Pages permission ندارد.
- [run 46966377328](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/46966377328) روی HEAD مبنا موفق است؛ این فقط موفقیت safety guard است، نه deployment.
- guard به‌تنهایی Pages را از Settings خاموش نمی‌کند و deploymentهای تاریخی را پس نمی‌گیرد.
- اقدام لازم: مالک/مدیر مجاز باید Pages این مخزن را در Settings غیرفعال کند. این اقدام از طریق کد یا دستیار دارای دسترسی محدود قابل انجام/تأیید نیست.

### 3.5 QA و پذیرش
- manifest/tree consistency: PASS در ممیزی read-only.
- local browser QA: PENDING تا گزارش واقعی tester.
- human acceptance: PENDING.
- owner product approval: PENDING.
- public Emergency deployment: UNAUTHORIZED / NOT ALLOWED.
- promotion eligibility: BLOCKED.

## 4. معماری هدف Emergency Candidate

### لایه A — Snapshot و provenance
- هر candidate به source repository، source ref، source commit، candidate commit، manifest version و file-level Git blob SHA/byte-size متصل باشد.
- missing optional assets با دلیل، SHA منبع و fallback واقعی ثبت شوند.
- هر snapshot immutable تلقی شود؛ تغییر runtime باید version و manifest جدید بسازد.
- تاریخچهٔ قبلی حذف نشود؛ candidate جدید با commit/branch جدید ساخته شود.

### لایه B — Local Preview فقط
- ورودی QA محلی: `emergency-demo.html`.
- اجرای محلی از static server؛ نه GitHub Pages، نه URL عمومی، نه deployment مستقل.
- پیش از بازکردن runtime: schema/identity، health probe، فهرست فایل‌ها، اندازه و Git blob hash بررسی شود.
- در هر خطا، بازی باز نشود و خطا با مسیر دقیق نمایش داده شود.
- داده‌ها browser-local بمانند و namespace اضطراری حفظ شود؛ هیچ save، Wallet، گزارش خصوصی یا دادهٔ بازیکن وارد Git نشود.

### لایه C — Machine validation
اسکریپت `scripts/validate-emergency-pack.mjs` اضافه شده است. این اسکریپت:
- مسیرهای مطلق، traversal، backslash، مسیر تکراری و symlink را رد می‌کند؛
- schema، pack identity، source commit و تعداد فایل‌ها را بررسی می‌کند؛
- byte-size و Git blob SHA-1 فایل‌های manifest را روی working tree کنترل می‌کند؛
- سقف تعداد فایل، اندازهٔ هر فایل و اندازهٔ کل payload را اعمال می‌کند؛
- فقط `.nojekyll` خالی را به‌عنوان metadata exception می‌پذیرد؛
- وجود فایل‌های runtime ضروری را کنترل می‌کند؛
- candidate-only، no-public-deployment، وضعیت Pages و gateهای promotion را بررسی می‌کند؛
- workflow انتشار Emergency را از نظر وجود Pages write permission یا actionهای deploy بررسی می‌کند.

Workflow جدید `.github/workflows/emergency-candidate-validation.yml` فقط read-only است و هیچ Pages deployment، artifact upload، secret یا write permission ندارد. نتیجهٔ آن فقط static integrity است؛ browser QA یا پذیرش انسانی نیست.

### لایه D — QA انسانی
هر گزارش باید exact candidate commit، مرورگر/سیستم‌عامل، viewport، سناریو، expected/actual، خطای console/network، نتیجه و evidence reference داشته باشد. تست‌ها از چک‌لیست دستی اجرا می‌شوند. CI هرگز checkbox انسانی را PASS نمی‌کند.

### لایه E — Line 3 promotion
فقط پس از:
1. طبقه‌بندی و review هر اختلاف با Main؛
2. dependency closure و provenance؛
3. security/privacy/storage isolation review؛
4. machine regression و local browser QA؛
5. backup و recovery point؛
6. owner approval برای همان scope و SHA؛
7. بررسی مستقل مقصد و post-transfer verification؛
می‌توان candidate را برای همان اسلات یگانهٔ Live-Pack پیشنهاد داد. هیچ automatic sync یا direct write به Main وجود ندارد.

## 5. دامنهٔ تغییرات این مرحله

- افزوده شد: `scripts/validate-emergency-pack.mjs`.
- افزوده شد: `.github/workflows/emergency-candidate-validation.yml`.
- manifest با metadata جدید candidate lifecycle، Main drift و وضعیت Pages به‌روزرسانی شد؛ فهرست 63 فایل runtime و hashهای آن‌ها دست‌نخورده ماند.
- قرارداد، README، گزارش QA تاریخی و handoff pointer با الحاقیهٔ اصلاحی به‌روزرسانی می‌شوند؛ تاریخچه حذف یا بازنویسی نمی‌شود.
- هیچ runtime محصول، Main Live-Pack، Product Source، Pages setting، secret یا permission تغییر داده نشده است.

## 6. معیار پذیرش این بازمهندسی

- [ ] validator روی exact commit موفق شود.
- [ ] PR workflow فقط read-only باشد و هیچ deployment نداشته باشد.
- [ ] تمام 63 ورودی manifest بررسی شوند و هیچ hash/size mismatch وجود نداشته باشد.
- [ ] مسیرهای ناامن، duplicate، missing file، hash mismatch و size-limit در تست منفی رد شوند.
- [ ] هیچ workflow Emergency مجوز Pages write یا action انتشار نداشته باشد.
- [ ] Pages setting توسط مالک/مدیر غیرفعال و با read-back تأیید شود.
- [ ] هر 17 اختلاف با Main طبقه‌بندی و disposition شود.
- [ ] انتخابگر عمومی Main با سیاست candidate-only در تغییر مستقل اصلاح شود.
- [ ] local browser QA و human acceptance با گزارش انسانی ثبت شوند.
- [ ] هیچ promotion بدون مجوز مالک انجام نشود.

## 7. Rollback و نگهداری

- این مرحله در branch جداگانه انجام می‌شود؛ Main دست‌نخورده است.
- rollback این تغییرات فقط با `git revert` commitهای همین branch/PR انجام شود؛ reset، force-push و حذف تاریخچه ممنوع است.
- در صورت شکست validator، candidate به وضعیت BLOCKED می‌رود؛ hash mismatch با بازنویسی بی‌مدرک manifest پنهان نمی‌شود.
- snapshot قدیمی و گزارش شکست حفظ می‌شوند.
- Pages setting فقط توسط owner/admin تغییر می‌کند؛ rollback کد نمی‌تواند Pages setting یا deployment قدیمی را خاموش کند.

## 8. گام بعدی

1. تکمیل و مشاهدهٔ CI validator روی PR همین شاخه.
2. بررسی 17 اختلاف فایل، با تمرکز بر تفکیک namespace داده و تغییرات host در `index.html`.
3. تهیهٔ یک ماتریس تصمیم per-file: KEEP-EMERGENCY / REBASE-FROM-MAIN / MERGE-LOGIC-MANUALLY / DROP-FROM-CANDIDATE؛ هیچ گزینه‌ای بدون diff review اعمال نشود.
4. ثبت مسئلهٔ Main selector و runbook متعارض برای اصلاح جداگانه توسط owner/maintainer مخزن Product Source و Live-Pack.
5. اجرای local QA فقط پس از تثبیت snapshot candidate؛ پذیرش انسانی همچنان مستقل است.

---
**نتیجهٔ ممیزی:** INTERNAL-MANIFEST-INTEGRITY-PASS / MAIN-SNAPSHOT-DRIFT-17-FILES / PAGES-SETTINGS-ACTION-REQUIRED / HUMAN-QA-PENDING / PROMOTION-BLOCKED / NO-PRODUCTION-CHANGE.


## 9. شواهد CI بازمهندسی — 2026-12-06

- [Emergency Candidate Integrity — run 47595475251](https://github.com/mobinabinshun-beep/Emergency-Live-Pack/actions/runs/47595475251): completed / success روی exact PR head `c8a6dcd7c4b1d27e2766b3c171cf93d2da88bee3`.
- checkout action به نسخهٔ `v5.0.0` با SHA ثابت `08c6903cd8c0fde910a37f88322edcfb5dd907a8` pin شده است.
- آزمون fixtureها: 1 حالت معتبر پذیرفته شد و 6 حالت نامعتبر رد شدند: path traversal، مسیر تکراری، Git blob hash دستکاری‌شده، فایل ضروری مفقود، فعال‌شدن public deployment policy و وجود Pages write permission در guard.
- validator نهایی 63 ورودی manifest را بررسی کرد: 62 فایل payload به‌علاوهٔ استثنای metadata برای `.nojekyll`.
- مجموع byteهای بررسی‌شده: 640,422.
- نتیجهٔ CI فقط static integrity و policy consistency است؛ browser QA، human acceptance، خاموش‌شدن Pages در Settings یا مجوز promotion را ثابت نمی‌کند.

PR #3 همچنان Draft و ادغام‌نشده است. هیچ Main/Pages/runtime write انجام نشده است.


### یادداشت زنجیرهٔ شواهد پس از CI

پس از اجرای موفق `47595475251` روی commit `c8a6dcd7c4b1d27e2766b3c171cf93d2da88bee3`، دو commit مستنداتی به شاخه افزوده شد. مقایسهٔ Git نشان داد تنها فایل‌های تغییرکرده پس از آن CI عبارت‌اند از `README.md` و همین گزارش؛ هیچ کد validator، manifest، runtime یا workflow تغییر نکرده است. HEAD فعلی شاخه پس از این اصلاحات مستنداتی `dc2c91c4cfd12da25fadafff4550a588495a0545` است. اجرای CI روی این HEAD نهایی مشاهده نشده؛ بنابراین CI موفق را دقیقاً به commit `c8a6...` نسبت می‌دهیم، نه به‌عنوان آزمون exact-head برای `dc2c...`.
