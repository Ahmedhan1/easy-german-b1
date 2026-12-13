# Changelog

## 2026-12-13 (afternoon): release R6, deployed and verified

**Deployed and verified:**
- **Release:** commit `8505da8a`, «Check and deploy» run 49111739813 (12:51–13:58 UTC). Checks 1–4 and the gate passed in CI.
- **Deployed parts:**
  - Books Worker `b72d7a74` at 100 % (books live check passed).
  - easydeutsch Pages `03b10609`.
  - Arcade media: 451 files uploaded to the private bucket.
  - dabeideutsch Pages `a7ee630f`.
- **Checks after the deploy:**
  - The CI live checks (`verify_live.sh`) all passed, and so did IndexNow (200) and the smoke test. The rollback was not needed.
  - From the session (read-only, as a guest): `lang_crawl.js` against https://dabeideutsch.com passed 412/0 in en, de and ar.
  - Production refuses `/api/me/arcade/life` to a visitor (401) and Arcade episode files to a visitor (403).
- **Rollback targets:** the R5 versions that were live before (Worker `652a2050`, Pages `b5b311bc`, books mirror `20c3c6cf`).
- **Now live:**
  - LANG-01, UI-17 and ENT-05 (G1).
  - The interview simulator with the owner's five interviewer portraits (I1, AV1) and the career guides (C1).
  - Build Your German Life S01E02–S01E05.
  - The test fixes: trialui follows the G1 plan, and levellocks waits for the account check.

**Not yet deployed:** Build Your German Life S02E01–S02E05 (`573a2ef7` … `c9d5e16a`), including the fix for how the spent amount is shown (no double minus). «Check and deploy» run 49117359517 was started for `c9d5e16a`. The German lines of these episodes still need human review (`docs/arcade/build-your-german-life/GERMAN_QA_REPORT.md`); the game stays behind its feature flag.

## 2026-12-13 — release R5, languages, phones, packages, interview simulator

**Deployed and verified (R5):** commit `cda8c4fa`, «Check and deploy» run 49080416919 (07:46 UTC).
- Books Worker `652a2050` (live check 21/0), books mirror `20c3c6cf`, website Pages `b5b311bc`.
- CI live checks 44/0, IndexNow and smoke test passed, rollback not needed.
- `verify_live.sh` from the session: 41/41 public checks. The 2 checks that need the Cloudflare token are CI-only.
- DEP-06 closed (deploys now run in GitHub Actions).

**Not yet deployed** (needs «Check and deploy» and production verification):
- **LANG-01:** English versions of the 17 Arabic-only landing and guide pages (`/en/<slug>/`, hreflang). The language switch and the saved language open the twin instead of the home page. New test `lang_crawl.js` crawls every sitemap URL in en, de and ar.
- **UI-17:** phones get a slimmer top bar, a scrollable tab row with faded edges, and a first-visit tour that dims the page. New test `mobile_app.js`.
- **ENT-05, sections by package:**
  - The admin chooses per section (grammar … Beruf, interview simulator) whether it opens in the free trial, for all paid packages, or for chosen packages.
  - The worker enforces it on `/learn/lv/*`; `/api/me` reports `ent.sec`.
  - Sections outside the plan stay visible with a lock and the packages.
  - After the free taster, the home page and a one-time message offer the packages.
  - Defaults keep today's access. New test `plan_access.js`.
- **Interview simulator** (section «interview», default packages pro, ziel, komplett, private):
  - 5 interviews, 34 questions with our own model answers: call centre, Ausbildung, embassy visa, airport and cabin crew, university admission.
  - Briefing with a dress and room checklist and confirmation of formal dress. The camera shows only on the device and is never recorded or sent.
  - **Own photo interviewer (AV1, no paid service):** one interviewer per track (Frau Becker, Herr Wagner, Frau Schulz, Herr Neumann, Frau Dr. Krüger). The owner designed the five portraits of fictional people to `docs/avatar/IMAGE_PROMPTS.md`; they replaced the first generated pair. Face points come from MediaPipe FaceLandmarker (Apache-2.0). `tools/avatar_build.py` builds a triangle mesh plus jaw and eyelid weights and the loudness envelope of every interviewer recording (`public/app/avatar/env.json`, voice-hash keys only). In the browser a canvas warps the photo: lips follow the playing recording with a soft-edged mouth, the eyes blink, the head sways and nods while listening. The drawn interviewer stays as the fallback. Checked locally: `interview.js` 33/0 and frame captures of all five faces.
  - Before AV1: a drawn, animated interviewer that speaks with recorded voices (180 new Piper recordings; Whisper QA 173/175, the 2 below the threshold are transcription quirks).
  - Answers are recorded as audio only. `/api/me/interview` gives the transcript plus recruiter scores, tips, corrections and an improved answer.
  - The report includes the model answer to listen to.
  - New test `interview.js`.
- **Career guides** inside the simulator, our own summaries with source links, dated 2026-12:
  - German-language call-centre jobs in Egypt: the work, employers seen in public ads, pay ranges from ads, hiring steps, 5 mock calls, a ready-to-apply checklist;
  - Ausbildung (§16a conditions and pay threshold);
  - study (blocked-account amounts).
- Live avatar options with prices for the owner's decision: `docs/INTERVIEW_AVATAR_OPTIONS.md`. Nothing was bought.

## 2026-12-12 (evening) — remediation: SYNC-03, SEC-08, PERF-03, workflows

**Not deployed** (ENV-01 billing block on GitHub Actions; DEP-06 in the cloud session). Production: Worker `cb621eba`, checked 20:03 UTC.
- Books Worker: newer course-book answers are kept when a band app saves an older copy (SYNC-03).
- Student area: «Sign out on all devices» (SEC-08).
- Account page: Turnstile only for registration (PERF-03).
- Tests: `sessions.js` (SEC-08, SEC-02); SYNC-03 checks in `books_unit` and `bookwriting`; clickall skips «Sign out».
- Workflows: step-level token, SHA-pinned actions, per-job permissions, live checks and automatic rollback in the deploy, read-only token-check workflow; ungated static-assets deploy removed.
- Release kit points at tested `0dc0f7c6` / release `e2fa787f`. Local regression: 63 + 6 rerun, all passing.

## 2026-12-12 (later) — deployment handover (no product code changed)

**Still not deployed**: production is `2adaf13b81` / Worker `cb621eba` (checked read-only 16:55 UTC).
- Release kit `12_ops/release/`:
  - `deploy_release.sh`: guarded deploy of exactly the tested code; books Worker first; automatic rollback when the live checks fail;
  - `verify_live.sh`: read-only live checks;
  - `live_behaviour.cjs`: test-account behaviour checks that restore the test data;
  - `rollback.sh`;
  - `RELEASE_PROCEDURE.md`.
- Dry run passed (16:48–16:54 UTC).
- `tests/bookwriting.js`: runs with existing test licences (`LIC_A`/`LIC_B`), picks an unsaved word, and checks course-book sync before and after opening the book app.
- New defect **SYNC-03** (Medium, pre-existing): opening the band-2 book app can put older course-book answers back on the server. Registered; not fixed in this release.

## 2026-12-12 — end-to-end audit and QA (branch `claude/peaceful-hopper-z1wh4p`)

**Not deployed**: the deploy of `aa7b6f6d` was refused at the asset upload (DEP-06); production is still `2adaf13b81`. See `DEPLOYMENT_REPORT.md`.

### Books
- **BOOK-03** (`8f24baf2`, `patch_app.py` START_FIX): the Start tab no longer crashes in books 11–16 (154 chapters had no
  «before you watch» list; the app called `.map` on it). Found by opening every book, not one sample.
- **CNT-01** (`8f24baf2`): numbered-order exercises accept the numbered answer (band 1 Kap 2 Ü7).
- **SYNC-01**: on a shared browser the next student no longer sees or inherits the previous student's book notes
  (`8f24baf2`), course-book answers and saved words (this commit: owner tag `who` from `/api/progress` and `/api/words`,
  parked per owner in the browser, restored on the owner's next login).
- **SYNC-02** (`8f24baf2`): text typed offline is pushed as soon as the connection returns, without a reload.
- **DEP-05**: book pages load `app.js` / `app.css` with a version (`?v=`), so a fixed app reaches students without waiting
  for the 4-hour browser cache.

### Accessibility
- **A11Y-09**, **A11Y-10** (`8f24baf2`): unnamed controls found by the page sweep now have names (0 of 25,357 unnamed).
- **PERF-04** (`06616237`): the field naming of A11Y-09/10 froze the admin page on long lists (7.2 s); it now only names new fields (0.4 s). Found by the regression, never deployed.
- **UI-15** (`06616237`): «Add words» buttons only for word lists the student can use, and each press says what happened.

### Tests and tools (no test removed or weakened)
- New: `inventory.py` (system inventory and route matrix), `apisweep.js` (every API route × visitor/free/paid/trainer/admin,
  hostile input, isolation, stored XSS; now also forged, expired and re-addressed session cookies), `pagesweep.js`
  (every page × viewports, controls, axe), `bookwriting.js` (all 23 books: tabs, writing, reload, second device, other student,
  offline, shared browser; now also Kursbuch answers and words), `exams_audit.py`, `video_audit.py`, `db_integrity.py`,
  `books_audit.py`, `controls_report.py`, `feature_matrix.py`, `defect_register.py`.
- `clickall.js` writes each control it pressed with its outcome.
- Test seed: every book is installed into the local store (bands ≥6 as packs), never into the publish folder (TST-06); an existing local dist gets the freshly patched book apps (TST-07).
- New `uifixes.js` (UI-15, PERF-04).

### Reports
- All 28 reports of the audit brief in `docs/audit/`, the defect register in the audit format (statuses Open … Production
  verified), evidence in `docs/audit/evidence/`.

## 2026-12-12 — development cycle 3 (branch `claude/peaceful-hopper-z1wh4p`, not deployed)

### Books
- **BS-01** (`8dd149cb`): book shadowing reaches the trainer: «Send to my trainer» in the reader, upload tied to the
  student, `/api/me/shadow`, review queue, playback, feedback; card «Your recordings from the books» on the homework page.
- **BS-02** (`1072c7a7`): recorder at 64 kbit/s, stops by itself at 2½ minutes and says so; «too long» (413) message.

### Security
- **SEC-04** (`f95f806c`): Content-Security-Policy on every book page. **SEC-07** (`2a880c23`, `1072c7a7`): relative icon links.
- **SEC-03** (`f95f806c`): self-host `undici`, `ws` and `sharp` pinned to patched versions (`npm audit`: 0).

### Operations and tests
- **OPS-01** (`f95f806c`): the self-host books Worker starts again (module rules).
- **TST-04** (`f95f806c`): `lod_play` waits for fade-ins before axe.
- **TST-05** (`2aa4c0bd`): an existing books dist gets fresh reader files.
- Download cache for test data (`2aa4c0bd`): the data step goes from 89 s to 7–8 s (measured locally).
- `bookshadow.js` (new, 27 checks). Full regression: 64/64 on `1072c7a7` (local).

### Code quality
- `Env` typedef, typed `env` and `DB` parameters (`2aa4c0bd`): strict errors 673 → 644; checkJs 0.

### Reports
- New: SHADOWING_RECORDER_REPORT, GERMANY_RESOURCES_REPORT, FEATURE_PLAN_MATRIX.csv, Germany link evidence.
- Updated: every report listed in the brief; the Google sign-in verification plan.

## 2026-12-12 — development cycle 2 (branch `claude/peaceful-hopper-z1wh4p`, not deployed)

### Security and the public mirror
- **SEC-05, SEC-06** (`bfbc15bf`): `12_ops/sync_deploy_repo.sh` no longer copies the level-exam answer key or the
  subscriber lesson files into the public repository. `tests/publicsync.mjs` (11/11) checks it on every fast check.
  Nothing was pushed to the public repository.

### Exams
- **SUB-01** (`d0f8e4e7`, `2a83afa2`): four numbered, timed mock exams per level (Goethe format, all four modules), each
  with its own texts and tasks and its own best result, and the «not official» note. No item was written or changed.

### Subscriptions
- **SUB-04** (`fea956d4`, `ae8375a5`): the dashboard card «Your plan includes» is built from the account's real
  entitlements (levels, access date, grace, books, exams, homework, sessions used, trainer).
- **UI-12** (`bcf106f6`): a package name saved as `{ar}` never shows as «[object Object]».
- **UI-13** (`579be03c`): the plan card's books «Open» is a real link, not a button that navigates the page (found by `clickall`).
- **UI-14** (`41f759ac`): the plan card says «instant automatic feedback». The student pages never name AI (found by `audit2`).

### Books and audio
- **DEP-02, KB-02** (`fe533335`): versioned book reader scripts; course-book audio is revalidated (ETag/304), so a
  corrected track is heard at once.
- **BV-01** (`943a723a`): book voices are recorded by their own workflow and stored in the private R2 bucket. The
  deploy no longer drops them when an unrelated test fails.

### Design, accessibility, layout
- **PERF-01..03** (`98e88bb9`, `234c10c5`): layout shifts fixed. Local CLS: shop 0.568 → 0.002, test 0.156 → 0.004,
  home 0.082 → 0.004, account 0.056 → 0.029. `bbbc29fe` was a worker approach that did not apply and was reverted.
- **A11Y-03..08** (`c387bafa`): contrast, labels, alt text, button names; visible focus ring; reduced motion; loading
  skeleton in the app; spacing and state tokens in `site.css`.

### Code quality and pipeline
- **CQ-01** (`58404d59`): the worker type-checks with 0 errors (TypeScript checkJs + Workers types, pinned dev-only
  tools). Strict-mode ratchet at 673.
- **DEP-03** (`943a723a`):
  - `fast_check.sh` (~11 s) runs on every push;
  - the full regression runs in duration-balanced parallel shards (clickall split into 4);
  - a commit status gate;
  - the deploy runs only for a validated commit of the private repository.
  Validated locally and with actionlint. **Not run in CI** (Actions billing).

- **DEP-04** (`579be03c`): the asset versions were stale after `c387bafa` (site.css/site.js changed after the last
  stamp). They are restamped, and the fast check runs before each commit.

### Full regression
- 63 tests in 4 shards at `579be03c`: 61 passed. `audit2` (→ UI-14) and `lod_play` (TST-04, arcade, not
  reproducible) passed on the re-run at `d9ee8fa9`. Local only (TEST_EXECUTION_REPORT.md, runs 4–5).
- `12_ops/check/durations.tsv` now holds the times measured in that run.

### Tests added or hardened
- New:
  - `publicsync.mjs`, `plancard.js`, `cls.js`, `typecheck.mjs`, `a11y.js`;
  - `mockexam.js` extended, `books_unit` and `kursbuch` extended.
- `bookvideos.js` waits for the recording state instead of a fixed 400 ms (`b845f7d8`). This is not weakened: it waits
  up to 3 s for the same state.

### Reports
`c387bafa`, `e2c2abfa` and the final report commit: completeness, commercial promises, deployment optimization, UI
library evaluation, design system, UI/UX improvement, defect register (66), coverage matrix; cycle-2 sections in every
other report.

## 2026-12-11 — audit and fix round (branch `claude/peaceful-hopper-z1wh4p`, not deployed)

### Security
- **SEC-01 (critical):** Google sign-in no longer joins an account registered by someone else with the same, never-verified e-mail. When it links, the old password is removed and old sessions end. Staff e-mails are refused.
- **SEC-02:** rate limit on `/api/auth/google` (40 per 15 min per IP).

### Subscriptions
- **ENT-01:** a subscription past its end date + grace days no longer opens homework, files, sessions or the level exam through the API.

### Level exam
- **EX-05:** the 60-minute limit is enforced by the server.
  - New table `exam_attempts`: migration `0011_exam_attempts.sql`, also created on first use.
  - A hand-in more than 10 minutes late keeps the answers but scores 0 in Schreiben/Sprechen and does not pass.
- **EX-08:** the same attempt cannot be handed in twice (409 `duplicate`).
- **UX-01:** sticky exam bar with time, answered count, save mark and part links, placed under the phone menu.
- The hand-in confirmation says answers become final. The start card warns when certificate details are missing.

### Registration and profile
- **ONB-01/02:** registration asks for name, e-mail, phone and password only. The first-visit form after Google asks for names and phone only.
- Certificate details (country, city, birth date, birth place) are optional on the profile page, with a reminder card on the home screen.
- **ONB-03:** saving the profile keeps fields the form did not send.
- **ONB-04:** Google One Tap.
- **A11Y-02:** labels tied to their inputs.

### Deployment
- **DEP-01:** every page loads its scripts and stylesheets with a content version (`tools/stamp_assets.py`), so a deploy reaches students at once instead of after Cloudflare's 4-hour browser cache.
- `full_check.sh --shard N/M` runs every M-th test, for parallel CI jobs. It is verified to cover all 55 tests once.
- `full_check.sh` enables `GOOGLE_MOCK` in the local `.dev.vars`; it works only on localhost.

### Tests
- New: `examattempt.js` (33 checks), `onboarding.js` (29), `examui.js` (25), `assetstamp.mjs`. All are in the full check.
- `e2e3.js`, `trial.js` and `coach.js` no longer fill the removed registration fields. `e2e3.js` now also fails if the birth-date field comes back.
- `roles.js` and `e2e4.js` start the level exam before handing it in, as the app does since EX-05. Their checks are unchanged.
- `full_check.sh` starts each run with today's *local* mail log cleared and local automatic marking switched on (TST-01, TST-02).

### Documentation
- `docs/audit/`: the 17 reports of this round, the defect register and the test coverage matrix.

Earlier rounds: see `docs/qa/` (EX-01–EX-07, A11Y-01, BA-01/02, CI-01–03) and the git history.
