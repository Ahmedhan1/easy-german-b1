# Trainer workflow audit

Date: 2026-12-12. Panel: `/admin/` with a trainer account (cookie `dda`, the same panel as the admin with fewer rights). Server rules: `staffApi` in `10_platform/public/_worker.js`. All results are from **local** runs on synthetic accounts (`*@example.com`). No real trainer or student account was used or changed.

## What a trainer can do, and how it is enforced

| Step | Where | Enforced on the server | Tests |
|---|---|---|---|
| Sign in with e-mail and password; the session is HMAC-signed, `SameSite=Strict`, `Secure` | `/admin/` login | `adminSession()` | `roles.js`, `perms.js`, `apisweep.js` |
| See **own students** and students without an active trainer, never another trainer's | Students, search, inbox, queue | `mineOnly` filter in every student query; `canSee(uid)` before reading or writing one student | `apisweep.js` (trainer isolation), `roles.js` |
| Mark homework: open text / play recording, grade (required) and feedback | Grading queue | `canSee` + grade required; recordings come from the private bucket, only for the student's trainer | `roles.js`, `homework.js` |
| Mark book shadowing recordings sent from the books | Queue (book, chapter, video shown) | upload tied to the student; no hand-in of another student's recording; no double hand-in | `bookshadow.js` |
| Level exam: mark writing and speaking; certificate only after the trainer's marks | Queue → exam | the exam waits for the trainer before a certificate is issued | `roles.js`, `examattempt.js` |
| Messages with own students | Inbox | `canSee` | `roles.js`, `apisweep.js` |
| Speaking sessions (groups) and bookings | Groups, slots | permission `slots` | `perms.js`, `clickall.js` |
| Placement test review | Placements | permission `placements` (trainer default) | `apisweep.js` (refused once the admin removes it), `perms.js` |
| Own AI marking keys (masked; only the trainer's own) | Keys | own keys only; other trainers' keys are admin-only | `keys.js`, `aikeys_unit.mjs`, `apisweep.js` |
| Preview the platform as a student with every subscription ("عرض المنصة") | Preview | preview account: nothing is recorded (no exam attempt, no progress) | `perms.js`, `levelexam.js` |

### Permissions

- A trainer gets `DEFAULT_PERMS = ["placements"]` unless the admin ticks more (`settings.trainer_perms[uid]`).
- The admin can also use the ready-made roles payments, support, homework, content and progress (`ROLE_PRESETS`).
- Any route not opened by a permission stays **admin-only** for trainers: settings, AI test, packages and prices, trainers, audit, other trainers' AI keys. `apisweep.js` checks that these routes exist, so the rule can never pass empty.
- Removing a permission takes effect on the next request. The sweep checks this with `placements` → 403.

## Results (local)

| Test | Result |
|---|---|
| `apisweep.js`: trainer × 92 routes, isolation, permission removal | 14/14 PASS |
| `pagesweep.js`: admin panel, 20 views × phone/laptop (the trainer uses the same views) | PASS: every control named, no overflow, no errors |
| `roles.js`, `perms.js`, `homework.js`, `bookshadow.js`, `keys.js`, `clickall.js` (trainer unit) | see `TEST_EXECUTION_REPORT.md` (full regression) |

## Findings

| ID | Finding | Status |
|---|---|---|
| A11Y-10 | Trainer and admin forms (groups, assign, files, placements, slots, settings, signature, account) had fields without an accessible name | Fixed; retested locally (`pagesweep.js`) |
| — | No trainer could reach another trainer's student, an admin-only route, or a student's data without `canSee` | no defect |

## Limits

- No real trainer used the panel during this audit. The workflow was run by the tests on local data.
- E-mail notifications to trainers run in mock mode locally (`mailtest.js`); delivery through the real mail provider was not tested.
