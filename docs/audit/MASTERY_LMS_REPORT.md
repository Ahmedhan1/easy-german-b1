# Mastery-based progression (lessons, weeks, homework, trainer sessions)

Date: 2026-12-16. Scope: the brief «mastery-based LMS» (sections 1–9). Status: **implemented and tested on a local copy only.
Not deployed. Production deployment waits for the owner's explicit approval** (brief §8).

Owner decisions taken before the build:

- **Everyone starts over.** All students, old ones included, start at lesson 1 of their level under the new rules. Progress
  that the browser stored earlier (`/api/me/learn`) is not credited to the course.
- **Provisional AI grade.** Writing and speaking homework is marked by the AI at once. A mark of 80 or more opens the next
  step provisionally. The trainer's grade is final: «redo» or a grade under 80 locks again.

## 1. Rules as built (server-side, `public/_worker.js`)

| Rule | How it is enforced |
|---|---|
| Course map | The server builds each level's course from the lesson files, as the page did before. A1 has 8 weeks, A2–B2 have 12. The order within a week is fixed. |
| Lesson pass mark | Grammar, vocabulary, reading, listening, dictation/fun and periodic tests are graded **by the server**: `POST /api/me/course/check`. The pass rule is `right·100 ≥ 80·questions`, so 79 % stays locked and exactly 80 % opens. The page no longer receives answer keys or explanations for a lesson that is not passed. Options are shuffled per student. |
| Homework lessons | Each writing or speaking lesson is linked to its homework in the weekly plan (`hwplan.json`). It passes on a trainer grade of 80 or more, or, before the trainer grades it, on an AI mark of 80 or more. A lesson marked low or «redo» can be submitted again. |
| Order within a week | Lesson n+1 is locked until lesson n is passed. A homework lesson only has to be *submitted* for the next lesson to open; its mark still counts for the week. Optional extras never lock and never block. |
| Week gating | Week w+1 opens when every required lesson of week w has passed, its required homework is graded ≥ 80, and any team assignments of that week (`DEFAULT_ASSIGNMENTS`) are done. |
| No skipping | A locked lesson is served as a stub with its title only (`/learn/lv/...json` is filtered per student). Its check returns 403, homework for it cannot be submitted (403), and `/api/me/learn` no longer ticks course lessons. Browser history and typed URLs show a lock page. |
| Passed stays passed | A passed lesson never locks again and is served in full, keys included. |
| Brute force | 5 failed checks per lesson per 6 hours, then 429 with the wait time. |
| Trainer sessions | A slot can carry a week (admin form, 1–12). Without one, the n-th session of a student counts as week n. Booking is 403 until that week is complete, and the page explains what remains. The meeting link is hidden while the week is incomplete. Package rules (HIRE, `sessions_total`, payments) are unchanged: this gates *eligibility to book* only. |
| Staff view | `GET /api/admin/course?user=&level=` gives trainers (their own students) and admins the weeks, missing items and recent tries. |
| Exemption | Only an admin can exempt a student up to week n (`POST /api/admin/course`). A reason is required and every change is audited (`course.override`). |
| Staff and preview accounts | Not gated (they review content). |
| Level exam | Not gated by the course; it keeps its own rules. The mock exam is now an optional extra. |

## 2. Database changes (need approval before deploy)

All changes are additive. No existing row is changed or deleted. File: `migrations/0013_course_mastery.sql`. The Worker also
creates the tables on first use (`CREATE TABLE IF NOT EXISTS`), as it already does for other tables.

- `course_progress` (user, level, kind, item → best score, tries, passed, last): primary key on user/level/kind/item.
- `course_tries` (failed-check log for the 5-per-6-hours limit), with an index on user.
- `course_override` (admin exemptions: user, level, up to week, by, when, reason).
- `slots.week INTEGER` (nullable; old slots stay without a week).

The query-plan check (`tests/query_plans.mjs`) now treats the three new tables as growing tables, so a full scan on a request
path would fail the fast check. A mutation was run to prove it: an added full-scan query on `course_progress` failed it.

## 3. Behaviour changes the owner should know

1. **Old progress is not credited** (owner decision). Every student's course starts at lesson 1 the first time they open it after the deploy.
2. On a failed check the student sees which questions were right or wrong, but not the right answer or the explanation.
   Explanations appear after a pass.
3. Vocabulary: going through the flash cards is practice. The course lesson passes with a short server vocabulary quiz after the cards.
4. The mock exam moved from the core list to the optional extras of the last week.
5. Trainer sessions: slots without a week count by order (first booked session = week 1).
6. An exemption is the only way to move a student on without the work (for example, for a student with proven level). It is admin-only and audited.

## 4. Tests (local copy, `full_check.sh --no-books --hold`; not CI)

New tests:

- `tests/mastery.js`: 54 checks through the API. Lesson 2 is locked before lesson 1 passes, 79 % stays locked and 80 % opens
  (the exact rule is checked for 1–100 questions). There is no skipping by check, `/api/me/learn` or homework. The try limit
  holds. Homework at AI 79 keeps week 2 and its session closed, and AI 80 opens them. A trainer grade of 79 or «redo» locks
  again and hides the session link, and a resubmission opens again. Sessions for week 2 cannot be booked in week 1. The state
  is the same after a new login (another device). Admin and trainer views work, a trainer cannot set an exemption, and an
  exemption needs a reason and is audited. Subscription, exam eligibility and other-level access are unchanged.
- `tests/course.js` (reworked, 47 checks): the same rules in the browser. Arabic runs on a phone at 360 px, English on a
  desktop. It covers the lock icons and reasons, the lock dialog, server grading with no key in the page, 3/6 against 6/6,
  the «next lesson» button, the lock page on browser navigation, and that a fake «100 %» in the progress store does not tick
  a lesson.

**Mutation proof** that the tests catch the defects (the Worker was restored afterwards):

| Mutation | Result |
|---|---|
| Gate forced off (`gate = false`) | `mastery.js`: more than 25 checks failed (locks, stubs, API bypasses, try limit, sessions) |
| Pass mark lowered to 79 (lessons, trainer, AI) | `mastery.js`: 9 checks failed (exact rule, AI 79, trainer 79, session gate, link) |

Existing tests were not weakened. Tests written before this change enrol their students with a local-only exemption
(`COURSE_TEST_EXEMPT=1` together with `AI_MOCK=1`, set in `.dev.vars` by `full_check.sh` only; production has neither). The
mastery tests turn it off for their students (`course_gate: true`).

Local results of the existing suites after the change are in section 6.

## 5. Not done or not proven

- No real Android device. Phone results are Chromium emulation (Pixel-7 viewport), not a physical device (AD1).
- No C1 platform course yet. The rules apply to every level the course map covers (A1–B2). A future C1 joins once its lesson
  files exist.
- AR/EN/DE wording of the new messages was written here. It needs a native-speaker read before launch.
- The full CI regression has not run on this change yet. It runs before any deploy.

## 6. Local regression results

Local copy only (`full_check.sh --no-books --hold`, AI_MOCK=1, COURSE_TEST_EXEMPT=1), one suite at a time; **not CI**.

| Suite | Result |
|---|---|
| mastery.js (new) | 54 / 54 |
| course.js | 47 / 47 |
| learn.js / learn2.js | 175 / 175 (twice) · 101 / 101 |
| homework · sessions · mockexam · plancard | 27/27 · 12/12 · 63/63 · 17/17 |
| levelexam · examattempt · examui · levellocks | 33/33 · 33/33 · 25/25 · 11/11 |
| entitlements · subscribe · plan_access · hire | 25/25 · 18/18 · 15/15 · 63/63 |
| appnav · mobile_app · mobile · adminmobile | 196/196 · 42/42 · 95/95 · 17/17 |
| onboarding · roles · perms · adminstudents | 29/29 · 58/58 · 46/46 · 16/16 |
| qa_regress · uifixes · audit97 · a11y | 14/14 · 10/10 · 55/55 · 14/14 |
| langmix · lang_crawl · langsw · cls · keys | 30/30 · 432/432 · OK · 12/12 · 12/12 |
| interview · interview_perm · kurier_play | 33/33 · 15/15 · 32/32 |
| ds_sweep | 821 / 821 (after fix, see below) |
| clickall 1–4 · pagesweep · tour | no failures · 4/4 · no failures |
| admin_pq · public_pq · seo · shop · mailtest | 11/11 · 94/94 · 59/59 · 46/46 · 20/20 |
| trial · coach · e2e3 · e2e4 · captest | no JS errors |
| assetstamp · typecheck (strict baseline 640) | 1/1 · 2/2 |

Findings during the run and their fixes:
- ds_sweep first run: 4 FAIL – the course week «تمارين إضافية» / «Extra practice» summary was 32 px high on phones (needs ≥ 44 px). Fixed (`.cx>summary` min-height 44 px); rerun 821/821.
- learn2: 3 FAIL – gated students no longer saved the vocabulary practice record. Restored the practice record (the course still counts only the server quiz); rerun 101/101.
- e2e3: duplicate `#gw` id in the admin sessions form – the new week select is now `#gwk`.
- A `//` comment in learn.js swallowed the rest of a minified line (runtime error on several pages) – replaced with `/* */`; affected suites rerun green.
- mailtest first run failed only because the local daily mail cap was reached by earlier suites in the same day (full_check clears it at start; the ad-hoc runner did not); after clearing today's local mail log: 20/20.
- trialui not run: needs the books server (`--no-books`).
