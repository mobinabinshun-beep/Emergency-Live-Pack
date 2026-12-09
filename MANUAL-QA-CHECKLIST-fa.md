# چک‌لیست تست دستی Emergency Live-Pack

Build identity: `EMERGENCY-L2-CANDIDATE-2026-12-07.5`
Local preview entry: `http://localhost:8000/emergency-demo.html`

> **مرز انتشار:** این چک‌لیست فقط برای پیش‌نمایش محلی Candidate در خط دو است. Emergency نباید در public demo انتخاب، embed یا منتشر شود. آدرس عمومی دمو از Live-Pack canonical تغذیه می‌شود؛ عبور از این چک‌لیست به‌تنهایی مجوز promotion نیست.


## A. بارگذاری پک
- [ ] صفحه از پیش‌نمایش محلی Emergency باز می‌شود.
- [ ] متن Welcome مطابق مرجع نمایش داده می‌شود؛ شناسهٔ build و commit در گزارش tester ثبت می‌شود و در UI عمومی نمایش داده نمی‌شود.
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


## E. Generation 1 Random Games — intentional Emergency-only MiniGame chooser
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


## G. Launcher Identities — Line-2 candidate checks

- [ ] Launcher opens and the CALIBRATION / IDENTITIES tabs are available.
- [ ] IDENTITIES tab loads the registry from `build-info.json`.
- [ ] Emergency candidate card displays the exact identity ID and pack version.
- [ ] Machine QA, Human QA, Owner Approval and deployment states are not conflated.
- [ ] COPY IDENTITY control copies the identity record without exposing local save data.
- [ ] Launcher calibration, preferences and motion state use Emergency-only storage keys.
- [ ] Main canonical storage keys remain untouched.


## H. Street Stars — Mohammad / S.S (candidate 0.1)

Candidate branch: `candidate/street-stars-beat-em-up-v1`
Local entry: `http://localhost:8000/street-stars.html`

- [ ] The Street Stars entry appears on the Emergency candidate home page.
- [ ] Game loads without console errors or missing resources.
- [ ] Start/restart and pause/resume work.
- [ ] Keyboard movement (WASD and arrow keys) works.
- [ ] Touch controls work on mobile portrait and landscape.
- [ ] Attack, special pulse, dodge and stance-cycle controls respond.
- [ ] Three animation states display distinctly: SLUNG, TRANSITION, DUAL_READY.
- [ ] HP reaches zero cleanly; restart restores a fresh run.
- [ ] Enemy waves, score and wave progression behave consistently.
- [ ] Save key is limited to `nu-emergency-street-stars-v1`; no Main save or Wallet keys are changed.
- [ ] Layout remains usable at desktop and mobile viewports; reduced-motion preference is respected.
- [ ] Replace temporary procedural character art with approved sprite sheets from the supplied model references; verify front/side/back consistency and accessory placement.
- [ ] Human tester records browser, device, viewport, exact candidate commit and evidence. Do not mark PASS without an actual test.

Human QA and owner acceptance remain PENDING. This checklist is not publication or promotion authorization.


## I. Street Stars — Q faction and random gear design checks (planned)
- [ ] Q SHADE, WARDEN and SCOUT are visually distinct at gameplay scale.
- [ ] Q faction remains fictional and uses no real extremist insignia, flags, slogans or propaganda imagery.
- [ ] Random gear state changes occur without requiring a manual weapon switch.
- [ ] PULSE, GUARD, BURST and ARC are abstract arcade modifiers, not real-world weapon operation.
- [ ] Random event timing and outcomes are bounded; no unbounded damage, score or health.
- [ ] Randomness is reproducible in automated tests through a controlled seed.
- [ ] Reduced-motion preference is respected by flashes and effects.
- [ ] Human tester confirms enemy readability, difficulty fairness and mobile touch usability.

These checks are NOT complete merely because the design specification exists. Record results against the exact candidate SHA after implementation.
