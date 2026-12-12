# Admin workflow audit

Date: 2026-12-12. Panel: `/admin/`, 20 views. Server: `staffApi` / admin routes in `10_platform/public/_worker.js`; books admin `/admin/api/*` in `05_digital/scale/src/worker.js`.

Everything below ran **locally on synthetic test data**. Destructive actions (archive, permanent delete, licence changes, receipt decisions) were tested only there. In production nothing was deleted, no price or package was changed, no marketing text in the database was edited, and Stripe and payment settings were not touched.

## Views, actions and tests

| View | What the admin does | Server rule | Tests |
|---|---|---|---|
| Overview | KPIs, capacity, client errors | admin, or permission `overview` | `audit97.js`, `clickall.js`, `pagesweep.js` |
| Students | search, enrol (level, months), extend, archive/restore, permanent delete (owner only, typed confirmation, refused when a confirmed payment exists), test-account flag, Excel export (`export` permission) | `canSee`, audit log entry for every change | `adminstudents.js`, `entitlements.js`, `apisweep.js` |
| Placements | review placement tests, set level | `placements` | `perms.js`, `onboarding.js` |
| Grading queue, inbox | as for trainers, for all students | admin sees all | `roles.js`, `homework.js`, `bookshadow.js` |
| Assignments (homework) | weekly plan per level, model answer, required flag | admin or `assign` | `homework.js` |
| Files | level files in the private bucket | admin or `files` | `audit97.js` |
| Groups / slots | speaking sessions, booking capacity | admin or `slots` | `clickall.js`, `audit97.js` |
| Questions | answer visitors' questions | admin or `questions` | `clickall.js` |
| Shop | PDF orders: receipt check, confirm / refuse; the price is computed on the server, never taken from the client | admin or `shop` | `shop.js`, `subscribe.js` |
| Packages / builder | packages and prices | **admin only** | `apisweep.js` (trainer refused). Prices were not changed in this audit. |
| Settings | site texts and settings, testimonials | **admin only** | `apisweep.js`, `pagesweep.js` |
| AI settings, keys | marking providers, keys (masked) | AI test admin only; keys own/all | `keys.js`, `aikeys_unit.mjs` |
| Trainers | create trainers, permissions, roles | **admin only** | `perms.js`, `roles.js` |
| Videos | grammar videos per topic (0–6, checked on the server) | admin | `bookvideos.js` (the books show the change) |
| Signature | certificate signature image | admin | `captest.js` |
| Account | change the admin password | admin | `pagesweep.js` |
| Arcade card | switch on, daily sessions | admin | `arcade_admin.js` |
| Books admin (`/admin/api/state\|create\|update`) | licence keys of the books | books admin login; a visitor gets 401 | `apisweep.js`, `books_unit.mjs` |

## Results

| Check | Result |
|---|---|
| Every admin route refuses a visitor, a free student and a paid student | PASS (`apisweep.js`, 92 routes) |
| Admin-only routes refuse a trainer | PASS |
| 20 admin views × phone and laptop: render, no JS error, no horizontal overflow, every control has an accessible name | PASS (`pagesweep.js`, after the A11Y-10 fix) |
| Every button of the admin panel clicked (AR/EN/DE, desktop/mobile); a click that does nothing is listed | see `BUTTON_AND_FORM_AUDIT.csv` and `TEST_EXECUTION_REPORT.md` (`clickall.js`, 4 parts) |
| Stored XSS through a student name into the admin list | PASS: shown as text |

## Findings in this audit

| ID | Finding | Status |
|---|---|---|
| A11Y-10 | Admin forms with fields without an accessible name (assign 25, placements 10, groups, files, slots, settings, signature, account) | Fixed; retested locally |
| — | No admin route was open to a lower role | no defect |

## Limits

- The admin panel is Arabic-first. The English/German labels in the panel were not reviewed for wording.
- The real admin password and the production panel were not used. The live check after the deploy was read-only (pages load, refusals for visitors; see `DEPLOYMENT_REPORT.md`).
