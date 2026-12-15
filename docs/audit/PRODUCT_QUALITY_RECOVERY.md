# Product Quality Recovery – assessment (2026-12-14)

Separate from the release GO/NO-GO. Passing regression and staging says the release does not break what the tests
cover; it does **not** say the product looks and feels ready to sell. This document is that second view.

**Verdict: NOT commercially ready.** 2 High, 12 Medium and 15 Low visual/functional defects below are reproducible
on a phone today (plus one still to reproduce); House of Jobs does not exist as a product yet. Production stays on R6.

## How this was captured

- Local copy only (`full_check.sh --no-books --hold`, local D1), synthetic accounts: one student registered and enrolled
  by the local admin into B1, package `komplett`; the local admin. No production request, no real student data.
- Phone: Playwright `devices['Pixel 7']` (412×915 CSS px, DPR 2.625, touch), Arabic and English, release candidate
  `a164961e`. 56 screens from a capture script + the existing game and interview journeys with screenshots
  (`arcade_play`, `life_play`, `lod_play`, `interview` with `SHOTS=`/`OUT=`).
- Every screen also measured in the page: sideways overflow, tap targets < 32 px, text < 12 px, clipped text,
  controls outside the screen, broken images, page errors.
- Screenshots are **not committed** (the repository is still public and they show paid content). They are kept
  outside the repository and were sent to the owner directly. Screenshot names below (e.g. `13_student_ar-home`)
  refer to that set.
- Not covered: real iPhone/Android hardware, real camera, real AI provider, real voices on the device, the Books
  reader (separate domain; covered by `booksui`/`books_lang` tests), production data volumes.

Measured, all screens: **no sideways scrolling on any of the 56 screens**, no broken images, no script errors
(console 401/403 lines are the logged-out probes and the Google sign-in origin on localhost).

## Feature status

| Area | Status | Evidence |
|---|---|---|
| Mobile public site / course pages | existing + verified (defects PQ-11, PQ-12) | `01`–`12` |
| Student app (dashboard, sections) | existing + verified, **navigation not acceptable** (PQ-01…PQ-09) | `13`–`42` |
| Video library («Watch & learn») | existing + verified, **does not look like a video library** (PQ-10) | `23`, `24`, `39` |
| Interview simulator | improved + verified locally (avatar teeth/motion in `a164961e`); entry and briefing defects (PQ-13…PQ-15) | `29`, `41`, `43`, `iv_*` |
| Games (3 arcade games) | improved + verified (feedback layer `fx.js`); layout defects, one High (PQ-16…PQ-25); fun/gameplay depth not accepted | game journey shots |
| Admin dashboard (phone) | existing + verified (menu, cards); readability defects (PQ-26…PQ-30) | `46`–`56` |
| House of Jobs | **planned** – no such product; today only «Ausbildung & work» + interview guides | `27`, `40` |
| Courses (books) | existing + verified by tests; not visually re-assessed here | – |

## Defects (reproducible)

Severity: **High** = a user cannot do something or it looks broken; **Medium** = clearly unprofessional or confusing;
**Low** = polish. Repro for all app items: Pixel 7, log in as an enrolled B1 `komplett` student, `/app/`.

### Student app and mobile UI

| ID | Sev | Defect | Repro / measurement | Shots |
|---|---|---|---|---|
| PQ-01 | **High** | Main navigation on the phone is one horizontally scrolling strip of ~26 tabs at the top. Labels are cut at both edges, nothing shows that there is more, no grouping. | Home: 20 tab buttons measured outside the screen (e.g. «استماع» at x = −56…27, «مسلسلات وكرتون» at x = −545…−408). | `13`, `15`, `37`, `38` |
| PQ-02 | Medium | The floating coach bubble (bottom left) covers content on every screen: picture corners, card text, the «Mock exam 2» button on Exam training, guide text. | Open any section and scroll; the bubble stays over the cards. | `17`, `26`, `41` |
| PQ-03 | Medium | Header language switch: a button labelled only «ع» (28×32 px), plus EN/DE and «Log out» squeezed into the same line. | Measured 28×32 px (< 44 px). | `13`, `37` |
| PQ-04 | Medium | Mixed-direction text breaks: listening credits «… CC0) ((AILABS»; shop title «كتب ألماني PDF كاملة – من A1 لـ B2» wraps with «B2» alone; exam lock text «(فاضل 21).» split around an inline button. | `/app/` → Listening; `/shop/` (ar); `/app/` → Level exam. | `19`, `05`, `31` |
| PQ-05 | Low | Two digit systems on the same screen: «٤ ديسمبر ٢٠٢٦», «٤٢٠,٠٠», «٧:٠٠ م» next to 0/13, 30, 32. | Germany step by step; German Life HUD; admin slots. | `34`, life HUD, `54` |
| PQ-06 | Low | Small tap targets: level chips 31 px high, «see packages» link 29 px, checklist checkboxes 13×13 px. | Measured on Watch & learn, Germany, admin enrol form. | `23`, `34`, `49` |
| PQ-07 | Low | Mixed picture styles in one list: photos (Grammar, Listening, Writing, Speaking) and a flat cartoon (Reading). | Open the sections one after another. | `17`–`22` |
| PQ-08 | Low | Icon-only button without a name on Learning path (`a.btn.navy`, 65×32, no text, no label). | Learning path. | `15` |
| PQ-09 | Low | A new paying student's dashboard opens with «confirm your email», «placement test» and a row of zeros; «Current level B1 / B1» repeats the level. | Fresh enrolment → Home. | `13`, `37` |

### Video library

| ID | Sev | Defect | Repro | Shots |
|---|---|---|---|---|
| PQ-10 | Medium | «Watch & learn» is a numbered text list of grammar topics with a film-count badge: no thumbnails, durations or preview. On a phone it reads as a table of contents, not a video library. | `/app/` → Watch & learn. | `23`, `24`, `39` |

### Public site and course pages

| ID | Sev | Defect | Repro | Shots |
|---|---|---|---|---|
| PQ-11 | Low | Launch-offer bar: in English it takes three lines (icon on its own line, about 80 px) before the hero; on `/shop/` it sits above the header, on all other pages below. | `/`, `/shop/`, `/trial/` in en and ar. | `05`, `07`–`12` |
| PQ-12 | Low | Arabic breadcrumb «This page in English» breaks in the middle of the link. | `/learn-german-from-zero/` (ar). | `04` |

### Interview simulator

| ID | Sev | Defect | Repro | Shots |
|---|---|---|---|---|
| PQ-13 | Medium | The simulator itself is hard to find: the tab opens with three long guide cards; the interviews start about two phone screens further down. | `/app/` → Interview simulator. | `29`, `41`, `43` |
| PQ-14 | Medium (device check needed) | The briefing camera preview shows a dark portrait box with the fake camera; in the room the same stream shows. Must be checked on a real Android phone and iPhone. | Interview → a track → tick formal dress → Camera on. | `iv_brief` |
| PQ-15 | Low (mock) | The report mixes languages (Arabic tips in the English UI). Local AI is a mock, so the real provider's output is unverified. | Finish an interview with `AI_MOCK=1`. | `iv_report` |

Interviewer avatar: teeth, mouth and head motion improved in `a164961e` (frame-by-frame sheets, `interview` 33/0).
Still to accept: a check on a real phone with the real voices.

### Games

| ID | Sev | Defect | Repro / cause | Shots |
|---|---|---|---|---|
| PQ-16 | **High** | German Life: the OK/close button of the Journal, People, Map, Tasks, Wallet and Settings panels is invisible (a 4 px gold line). Players can only close by tapping outside or Esc. | Cause: class `.gbar` is defined twice in `arcade/life.css`: line 25 (HUD bar: `height:4px; width:70px/46px; overflow:hidden`) and line 86 (panel button bar). The first one shrinks the second. | life `12_map` … `13_wallet` |
| PQ-17 | Medium | The arcade hub shows raw settings to staff: «enabled: false · staff_only: true». | `/arcade/` as admin. | `44`, life `01_hub` |
| PQ-18 | Medium | Arcade is closed by default: a paying `komplett` student sees «الأركيد لسه مش متاح / هنفتحه قريب للمشتركين» until an admin opens it. The production setting was not read (that needs an account on production). | `/arcade/` as the student. | `44` |
| PQ-19 | Medium | LIE OR DIE chapter map: chapter cards have empty dark picture areas. | LOD → level map. | lod `02_map` |
| PQ-20 | Medium | The Last 60 Seconds: the station plan («Lageplan») is grey placeholder bars. The debrief stat tiles overlap, with stray characters between them. | Chapter 1 → Map; finish → debrief. | arcade `06_map`, `11_debrief` |
| PQ-21 | Medium | Toasts cover controls: «احفظ» sits over Close/Hint in the solve dialog; «اتسجل في الدفتر» sits over «finish interrogation». | Solve dialog; LOD interview. | arcade `08`, `09`; lod `08` |
| PQ-22 | Low | Technical credits (voice model names, dataset id, licence) appear on the player's recap screens. | Finish an episode. | life `11_recap`, lod `16_debrief` |
| PQ-23 | Low | German Life arrival: the lower half of the phone screen is empty. The HUD line is dense, with text under 12 px. | Start S01E01. | life `04`, `05` |
| PQ-24 | Low | LOD: the «الحقيقة ماتت» overlay's first line is cut and the content behind it shows through. Weekly board empty state is a blank page. | Lose all credibility; open the board. | lod `13_die`, `18_board` |
| PQ-25 | To reproduce | The save-error toast «مش قادر أحفظ – هنحاول تاني» showed on the Last 60 intro during the automated phone run. | Re-run `arcade_play` on a phone and watch for the toast. | arcade `03_intro` |
| PQ-G | Product | Fun: the feedback layer (sparkles, shake, streaks, confetti, timer pulse) is in. Interaction stays mostly read → choose, and chapters are long text blocks. Not accepted as «fun» until it is play-tested with real students. | – | – |

### Admin dashboard (phone)

| ID | Sev | Defect | Repro | Shots |
|---|---|---|---|---|
| PQ-26 | Medium | Grading queue: each overdue student lists all homework titles as one run-on paragraph («·»-separated). It is unreadable on a phone, and the «remind» button floats beside it. | Admin → Grading queue. | `51` |
| PQ-27 | Low | Long e-mails break in the middle («example.co / m»). | Admin → Trainers. | `50` |
| PQ-28 | Low | Placement review card shows a placeholder score string «(%- G -% · L -% · H)» while sections are ungraded. | Admin → Placement review. | `55` |
| PQ-29 | Low | Date fields show the US pattern mm/dd/yyyy inside the Arabic right-to-left screens. | Students filter, Slots, Settings. | `49`, `54`, `56` |
| PQ-30 | Low | Enrol form fields stick out 5 px on the left edge. | Admin → Students → open a student. | `49` |

## Acceptance criteria used (provisional)

No «Product Recovery Brief» file exists in the repository. Until the owner's brief is added, these measurable
criteria are used. The platform is **not** marked commercially ready until all hold on a real Android phone and a real
iPhone, in Arabic and English:

1. No High or Medium defect from this list open.
2. Phone navigation: at most 5 primary destinations always visible (bottom bar or equivalent), the rest grouped; no
   primary label cut off.
3. Every tap target ≥ 44×44 px (WCAG 2.5.5 target size, AAA); no text under 12 px; no element outside the screen; no sideways scroll.
4. Right-to-left text: no broken parentheses, numbers or mixed-language lines on any screen; one digit system per language.
5. No floating element covers content or controls.
6. Video library: thumbnail, title, duration and level per video; play works on the phone.
7. Interview: the student reaches a live interview in ≤ 2 taps from the tab; camera preview works on both phones;
   the report in the student's language.
8. Games: every panel closable by a visible button; no placeholder art or raw config visible; play-tested by at
   least 5 students with a recorded «would play again» rating.
9. Admin: every list readable on a phone without reading run-on text; all dates in the UI locale.
10. House of Jobs: built against an agreed scope (currently planned only).

## Next steps (proposal, not started)

Recovery batches, each a separate tested candidate, deployed only with the owner's approval:
1. PQ-16, PQ-17, PQ-21, PQ-24, PQ-27, PQ-28, PQ-30. Small, contained fixes.
2. PQ-01…PQ-03, PQ-06, PQ-08: phone navigation redesign (bottom bar + «more» sheet) with screenshots before and after.
3. PQ-04, PQ-05, PQ-29: right-to-left/number/date pass across app, admin and games.
4. PQ-10, PQ-13: video library cards; interview entry.
5. PQ-19, PQ-20, PQ-22, PQ-23, PQ-G: game art and gameplay depth.
6. House of Jobs scope, after the owner's brief.

## Recovery status (updated as fixes are verified – see `RECOVERY_PLAN.md`)

| ID | Status | Fix | Test (old code → new code) | Evidence (outside the repository) |
|---|---|---|---|---|
| PQ-16 | fixed, verified locally | `cdaca568`: `.ghud-meter` (HUD) and `.gactions` (panel/dialog actions, 44 px) are separate components | `life_play`: 14 failures → 137/0 (phone + desktop, six panels: OK button inside its bar and dialog, ≥ 44 px, element under the tap point) | `PQ16_life_panels_before_after.jpg` |
| PQ-01 | fixed, verified locally | bottom bar with ≤ 5 destinations (per account type) + one grouped «Menu» sheet; desktop side menu unchanged | new `appnav`: old code fails at once (24 tabs on screen, 87 px top bar, 28×32 px language buttons) → 186/0 (active / trial / no plan × ar / en × Pixel 7 / 275 px / desktop) | `PQ01_nav_before_after.jpg` |
| PQ-02 | fixed, verified locally | the coach button is an item of the menu (phone top bar, desktop side menu), never a layer over the page | `appnav`: never covers a page control, at the top or the end of the page | same |
| PQ-03 | fixed, verified locally | language buttons 44×44 px; logout moved into the menu | `appnav` | same |
| PQ-31 (new) | fixed, verified locally | found by `appnav` at 275 px: a long German word in «this week», the placement buttons and the level card widened the page by 5–32 px | `appnav` (sideways check now against the visible width) | – |
| PQ-17 | fixed, verified locally | the staff note on the Arcade hub says in words whether the Arcade is closed, staff-only or open, and where to change it (no `enabled: false · staff_only: true`) | `arcade_play`: new check «no raw settings or code values on the hub» (phone + desktop) | – |
| PQ-21 | fixed, verified locally | toasts sit at the top of the screen, never catch a tap, and no longer cover the action buttons at the bottom | `arcade_play`, `lod_play`: every toast shown during a full playthrough is checked against every visible control (new helper `tests/_toastwatch.js`) | – |
| PQ-22 | fixed, verified locally | voice-model names, dataset id and licence are folded behind «Image and voice credits» (the CC BY attribution stays one tap away) | `life_play` (recap), `lod_play` (debrief): no model/dataset names in the visible text, credits folded, summary ≥ 44 px | – |
| PQ-33 (new) | fixed, verified locally | interview briefing: when only the camera was refused or missing, the student was told «we need microphone access» although the microphone worked; now: «camera not available, continue with the microphone only». A device without any microphone gets its own message. The check releases the microphone again. | new `interview_perm` (real browser permission: granted / camera refused / both denied, Pixel 7): old message fails the camera-refused case | `ivperm_*.png` |
| T-01 (test outside CI, needs a decision) | open – owner decision | `tests/access.js` is not in the CI list and has failed since the interview tab (I1) and the per-plan locks (G1) were added: it expects 11 locked sections for a student without a plan (the menu has 12) and «no locked section» after an A1 enrolment on the `test` package (the interview stays locked because the plan does not include it). Same failures on desktop, so not caused by the new navigation. The assertions were **not** changed: either the test expectation or the plan rule has to be confirmed by the owner. | `access`: 34 passed / 3 failed with the new navigation (only the way it opens a section changed); the desktop case fails the same way | – |
| PQ-32 (new, test gap) | fixed, verified locally | `tests/ds_sweep.js` measures against the device width (not `innerWidth`) and also lists every visible element whose box leaves the screen | `ds_sweep` | – |
| PQ-06 | fixed, verified locally | new shared layer `public/assets/ds.css` (linked on every page after the page's own styles, see `docs/design/DESIGN_SYSTEM.md`): on phones buttons, fields, selects, summaries, the burger and language buttons are at least 44 px; checkboxes/radios 24 px; inline text links keep a 24 px target; admin phone buttons raised from 40 to 44 px | `ds_sweep` (every public page, every student-app section, every admin section; Pixel 7 and 360 px; Arabic and English): before the layer 768 controls under the minimum (268 distinct) → after 0 | `scratchpad/rx/ds_rep*.json` |
| PQ-05 | fixed, verified locally | dates, times and amounts use Latin digits everywhere (`ar-EG-u-nu-latn` in the app, admin, shop, contact, verify and German Life; prices formatted with `en-US`) | `ds_sweep` «one digit system» on all 164 screens | – |
| PQ-04 | partly fixed | exam status line in its own paragraph with numbers isolated (`<bdi>`), listening credits folded and written left-to-right, headings balanced; the shop title and course-page cases still need a check in the phase-2 screenshot pass | `learn` (credits), `examui`, `langmix` | – |
| PQ-08 | not a defect (measurement error) | the «button without a name» is the «افتح →» link inside a **closed** card on Learning path; Chromium still gives hidden content inside a closed `<details>` a box, and `innerText` of hidden text is empty, so the assessment probe counted it. The sweep now asks the browser whether the element is visible (`checkVisibility`) and checks that every visible button, link and field has a name | `ds_sweep` «every button, link and field has a name» on 164 screens: 0 findings; negative control (an injected icon-only link) fails as expected | – |
| PQ-26 | fixed, verified locally | grading queue: each overdue homework is its own list item (bullets inside the card); the remind button sits under the list | `admin_pq` (Pixel 7): 19 list items = the server's overdue list; button under the list, no overlap, 44 px; no sideways scroll. Old page: no list; first fix (button beside the name, caught on the screenshot review): fails «under the list» | `scratchpad/rx/adminpq/` |
| PQ-27 | fixed, verified locally | long e-mails may break only before «@» or a dot, or after a hyphen (`<wbr>`), in trainers, students and placement cards | `admin_pq`: 11 parts, none split across lines | same |
| PQ-28 | fixed, verified locally | placement card shows only graded parts («G 70%»), or «لسه ما اتصححش» when nothing is graded; empty «· ·» separators removed when a lead has no e-mail, country or goal | `admin_pq` (seeded leads, then removed) | same |
| PQ-30 | fixed, verified locally – was worse than recorded | opening a student's enrol form pushed the whole admin page 39 px sideways on a 360 px phone (6 px on Pixel 7): on phones each table cell is a two-column grid and the form's fixed `min-width:260px` could not shrink. Phone table cells now use `minmax(0,1fr)` and a cell with an open form spans the full card width | `admin_pq` at Pixel 7 and 360 px: 0 px sideways, nothing outside the screen, «save» 44 px and on screen | same |
| PQ-25 | not a defect | the save-error toast on the Last 60 intro comes from `arcade_play`, which refuses the first save on purpose to test the retry | `arcade_play` | – |
| PQ-29 | open (Low), browser-controlled | the native date field draws its pattern from the browser/device language, not from the page; a custom date field is not planned unless you want one | – | – |
| PQ-11 | fixed, verified locally (layout only; the offer wording is unchanged) | the offer bar stood under the header on pages without `<main>` and above it on `/shop/`: since the landmark fix (QA-A11Y-03) the page wrapper also moved the bar. The bar now stays above the header on every page. Its icon stays beside the text, so in English and German the bar is 2 lines / 65 px instead of 3 lines / 99 px on a phone; the space kept free while the settings load was lowered to match | `public_pq` (9 pages × ar/en/de, Pixel 7): old code 43 failures → 0 | `scratchpad/rx/pq11/` |
| PQ-12 | fixed, verified locally | the breadcrumb link to the twin page («This page in English» / «الصفحة دي بالعربي») is kept on one line and isolated from the text around it | `public_pq` | same |
| PQ-34 (new) | fixed, verified locally | found by the new `interview_live` on a 320 px phone (Galaxy S9+): the «No camera? Continue with the microphone only» button was on screen from the start although it carries `hidden` (`.btn{display:inline-flex}` beat the browser's own `[hidden]` rule), and with the 304 px camera button it widened the page to 390 px, so the interview room was cut on the right and «Ja, ich höre Sie gut» could not be tapped. `ds.css`: `[hidden]` always hides; on screens ≤ 400 px a long button label wraps. | `interview_live`: «briefing fits the screen», «the room fills the screen, every button inside it» (S9+ and Pixel 7) | `ivl_*.png` |
| PQ-35 (new) | fixed, verified locally | the interview report opened where the page had been scrolled before the room (mid-table); now it starts at its top | `interview_live`: «the report opens at its top» | same |
| AG1 (Phase 3) | prototype, verified locally | new staff-preview game «Kiez-Kurier» (der/die/das courier, 6 districts, progression, synthesised sound, phone-first) – see `docs/arcade/KIEZ_KURIER.md` | `kurier_play` 32/0 incl. axe | `scratchpad/rx/KUR_1.jpg`, `KUR_2.jpg` (not committed) |
| PQ-36 (new, **High**) | fixed, verified locally – live on production until a release | the site header `Permissions-Policy: camera=()` (in `public/_headers`) forbids the camera on every page, so the interview simulator never gets a camera: a student who allows it is told «The camera is not available on this device». Production sends the same header (read-only `curl -I https://dabeideutsch.com/app/`, 2026-12-15). `interview_perm` did not see it because its «granted» stand-in asked the browser for the microphone only. Now `camera=(self)`; the test asks for the real camera first and checks the page's policy | `interview_perm` with the corrected stand-in: old header 2 passed / 3 failed («camera is not available» with permission granted) → 15/0 | – |
