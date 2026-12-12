# API test report

Date: 2026-12-12. Test: `10_platform/tests/apisweep.js`, run locally against the site (`:8788`) and the books Worker (`:8797`) on local test data, in the regression since commit `aabdd418`.

Evidence: `docs/audit/evidence/apisweep.tsv` has one row per call: route, role, method and status.

The sweep reads every route from the code (`_worker.js`: `p === "/api/…"` and `startsWith` prefixes). It does not use a hand-written list, so a new route is swept without anyone remembering to add it. `inventory.py --check` fails while a route has no test.

## Result: 14 / 14 passed

| Check | Result |
|---|---|
| Every site API route × every role (visitor, free student, paid student, trainer, admin), GET and POST | **92 routes, 579 calls, 0 server errors (5xx)** |
| Admin routes refuse visitors and students | ok (401/403 every time) |
| `/api/me*` refuses a visitor | ok (401, or a 302 redirect to `/account`) |
| Admin-only routes (settings, AI test, packages, trainers, audit, other trainers' AI keys) refuse a trainer | ok (the test also checks these routes exist, so the rule cannot pass empty) |
| Trainer without permissions | reaches only the own-work routes: whoami, students, queue, messages, sessions, assignments, exams, own AI keys |
| Trainer permission removed by the admin (`placements`) | refused at once on the server (403) |
| Trainer isolation | another trainer's student is invisible in students, search, queue and messages |
| Student data isolation | `?user_id=` / `?id=` of another student never returns their data |
| Hostile input: `?id=abc`, very large ids, SQL-like strings, `../` paths, `<script>`; POST bodies `not json`, `[]`, `null`, SQL | no 5xx; the users table is intact afterwards |
| Stored XSS | a student name with markup is shown as text in the admin list and does not run |
| Books Worker (8 API routes) | no 5xx; `/admin/api/*`, `/api/progress`, `/api/words`, `/api/device/remove` refuse a visitor (401) |

Status codes over all calls: 401 × 246, 200 × 143, 403 × 87, 400 × 54, 404 × 46, 302 × 11, 204 × 4, 415 × 3, 409 × 1. The sweep never deletes anything with an admin or trainer session. Logout, delete and remove routes run last and only as a visitor.

## Endpoint groups and their deeper tests

The sweep checks access rules and robustness. Behaviour is tested per group in the flow tests:

| Group | Routes (examples) | Flow tests |
|---|---|---|
| Account, auth | `/api/register`, `/api/login`, `/api/google`, `/api/logout`, `/api/me`, password reset, e-mail confirm | `onboarding.js`, `e2e3.js`, `e2e4.js`, `examattempt.js` (SEC-01 Google linking), `mailtest.js` |
| Entitlements | `/api/me/*` per plan, trial, expiry + grace | `entitlements.js`, `levellocks.js`, `trial.js`, `trialui.js`, `examattempt.js` (ENT-01) |
| Learning | `/api/me/progress`, `/api/me/videos`, `/api/me/continue`, words | `learn.js`, `learn2.js`, `continue.js`, `words.js` |
| Homework, sessions, messages, files | `/api/me/hw*`, `/api/me/sessions`, `/api/me/messages`, `/api/me/files` | `homework.js`, `roles.js`, `perms.js`, `audit97.js` |
| Exams | `/api/me/exam`, `/api/admin/exams` | `levelexam.js`, `examattempt.js`, `examui.js`, `mockexam.js` |
| Shop, PDFs, subscribe | `/api/shop/*`, `/api/me/pdf*`, `/api/subscribe` | `shop.js`, `subscribe.js` |
| Admin, trainer | `/api/admin/*` | `adminstudents.js`, `roles.js`, `perms.js`, `keys.js`, `aikeys_unit.mjs`, `clickall.js` |
| Arcade, life | `/api/arcade/*`, `/api/life/*` | `arcade_api.js`, `arcade_play.js`, `arcade_admin.js`, `life_api.js`, `life_play.js` |
| Books Worker | `/api/activate`, `/api/check`, `/api/progress`, `/api/words`, SSO, `/admin/api/*` | `books_unit.mjs`, `booksso.js`, `synctest.js`, `bookwriting.js`, `kursbuch.js`, `booksui.js` |

## Changes to the API in this release

| Route | Change | Compatible? |
|---|---|---|
| books `GET /api/progress?band=N`, `GET /api/words` | answer also carries `who`, a licence fingerprint (8 bytes of SHA-256 over a prefix and the licence key, SYNC-01) | yes: a new field, ignored by old pages. It is not the key and cannot be turned back into it. |

## Limits

- Real Google sign-in and One Tap were not tested: that needs a real Google account in a browser, which this environment does not have. The local tests use the server's mock mode (`GOOGLE_MOCK=1`, only on 127.0.0.1). See `USER_JOURNEY_TEST_REPORT.md`.
- Stripe is not called by any test, and no payment configuration was touched. The shop works with manual bank and wallet payments, checked in `shop.js`.
- Load tests run only locally (`life_load.k6.js`); none ran against production.
