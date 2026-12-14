# Product Recovery – implementation plan

Source: `PRODUCT_QUALITY_RECOVERY.md` (defects PQ-01 … PQ-30, PQ-G). Production stays on R6; nothing here is
deployed without the owner's explicit approval. Release safety rules are unchanged.

## Evidence rule (every fix)

An issue is closed only with all of:
1. before and after phone screenshots (same route, same viewport, same account type), kept outside the repository
   while it is public and sent to the owner;
2. exact route, device/viewport and reproduction steps (in the defect table);
3. an automated regression test that fails on the old code and passes on the new one;
4. a real-browser run (Chromium, Pixel 7 and a desktop viewport; Arabic and English);
5. verification as a student **and** as an admin where the screen exists for both.

A committed CSS change alone never closes an issue.

## Phases

| Phase | Scope | Defects | Exit check |
|---|---|---|---|
| **P1 – High defects** | German Life panel action bar (distinct component classes); phone navigation with ≤ 5 primary destinations plus grouped menus; coach bubble never covers primary actions | PQ-16, PQ-01, PQ-02, PQ-03 | new tests `life_panels`, `appnav`; all phone journeys that use the menu updated to the new flow and green |
| **P2 – Mobile design system** | One token/component layer (`/assets/ds.css`) for app and admin: type scale, spacing, 44 px controls, buttons, chips, tables-as-cards, dialogs, sheet, bottom bar, toasts; RTL/LTR rules (`dir`/`bdi`/`unicode-bidi: isolate` for Latin/number runs, one digit system per language, locale dates) | PQ-04, PQ-05, PQ-06, PQ-08, PQ-11, PQ-12, PQ-26 … PQ-30 | measured sweep (`probe_overflow`, new `ds_sweep`) on all critical routes: no sideways scroll, no control outside the screen, no primary control < 44 px, no text < 12 px; axe clean |
| **P3 – Interview and games** | Interview: entry ≤ 2 taps, camera/microphone granted **and** denied paths tested, wording does not claim «realistic/immersive» until live interaction exists; LiveKit / DeepInterview investigation (cost, data flow, privacy) for approval – no paid service without approval. Games: remove credits/raw config from player screens, toasts never over controls, then **one** fully polished prototype (The Last 60 Seconds ch. 1: real station map, debrief, art) before the others | PQ-13 … PQ-25, PQ-G | interview tests with permission denied; full playthroughs on a phone (recorded screenshots) |
| **P4 – Missing product** | House of Jobs as a real A1–B2 product (content structure, job pathways, lessons, exercises, assessments, student navigation); video library with thumbnails, duration, level, description, transcript, playback; course audit (what exists / what is missing) | PQ-10, House of Jobs | visible and usable in a student account; tests for navigation, access by plan, playback |
| **P5 – Evidence and acceptance** | Before/after sets, test runs, student + admin walk-throughs; updated defect register | all | acceptance list below |

Protected content (House of Jobs lessons, paid video metadata) is built so that it is served only through the
existing entitlement checks; while the repository is public, paid content is not committed (same rule as the arcade
packages) – structure, code and tests are.

## Acceptance (owner's criteria)

- Zero open High or Medium defects on critical student and admin phone journeys.
- Primary controls accessible and ≥ 44 px where practical.
- No horizontal overflow on critical routes.
- No placeholder content or raw technical settings shown to students.
- Real camera/microphone tests with permission granted and denied.
- Real game playthroughs, not only unit tests.
- House of Jobs and the video/course additions visible and usable in the student account.

## Status

Tracked per defect in `PRODUCT_QUALITY_RECOVERY.md` (column added when a fix is verified).

### Phase progress (local verification only; nothing deployed, production stays on R6)

- **P1** – done: PQ-01, PQ-02, PQ-03, PQ-16, PQ-17, PQ-21, PQ-22, PQ-31, PQ-33.
- **P2** – mostly done: shared layer `public/assets/ds.css` (decision and rules in `docs/design/DESIGN_SYSTEM.md`:
  no UI library; Tailwind, Pico and Web Awesome do not fit a no-build, two-direction site of 50 hand-written pages),
  PQ-05, PQ-06, PQ-11, PQ-12, PQ-26, PQ-27, PQ-28, PQ-30, PQ-32 fixed; PQ-04 partly; PQ-08 and PQ-25 closed as not defects with the
  reason; still open: PQ-07, PQ-09 (both Low) and PQ-29 (Low, browser-controlled). New regression tests in
  CI: `ds_sweep.js` (164 screens × 6 checks), `admin_pq.js`, `public_pq.js`.
- **P3 – P5** – not started.
