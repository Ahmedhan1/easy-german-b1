# Subscription and entitlement audit

## Full-system audit, 2026-12-12

No price, package, billing rule, Stripe setting or real customer subscription was changed. All plan states were produced on **synthetic local accounts** (the test sets the end date in the local database).

| Plan state | What must open / stay closed | Result | Test |
|---|---|---|---|
| Visitor | public pages only; every `/api/me*` refused | PASS | `apisweep.js`, `pagesweep.js` |
| Registered, no trial | lock cards; paid files, videos, homework, exam refused on the server, also by direct URL | PASS | `entitlements.js`, `apisweep.js` (free × 92 routes) |
| Free trial | A1.1 sample only: 2 grammar topics, 3 reading texts, 3 listening items, 2 writing tasks, 3 video topics (6 videos), book A1.1; one trial per account, same end on every device | PASS | `entitlements.js`, `trial.js`, `trialui.js` |
| Paid A1 / A2 / B1 / B2 (and combinations) | exactly the plan's levels in files, videos, books (SSO), homework, level exam | PASS | `entitlements.js`, `plancard.js`, `levellocks.js`, `booksso.js` |
| Inside the grace days | still open | PASS | `examattempt.js` |
| Past end + grace (ENT-01) | homework, level exam, files, sessions refused; account, data and enrolment row kept; renewal card shows the old levels | PASS | `examattempt.js`, `entitlements.js` |
| Renewal / new request | InstaPay request → receipt → team check; a receipt alone opens nothing; one open request at a time | PASS | `subscribe.js` |
| Books licence | licence expiry = enrolment end; trial licence opens only the trial book | PASS | `booksso.js`, `books_unit.mjs` |

**Finding VID-01 (owner wording):** the trial card says "3 videos", but the trial opens 3 video *topics* with 2 videos each (6 videos). Students get more than stated. The text is a business promise, so it was not changed. Proposal in `DEFECT_REGISTER.csv`.

---


Payment is manual: InstaPay or WhatsApp → the student uploads a receipt → an admin approves it → `enrollUser()`. There is no Stripe or payment-provider integration, so none was touched. Prices were only read (`GET /api/config` on production), not changed.

## How access is decided (code)

- `entitlements(env, req, u)` in `_worker.js` returns one of:
  - **preview/admin:** all levels;
  - **active enrolment:** `paid`, with the enrolment's levels and `until`;
  - **past end + grace:** `expired`, with nothing open;
  - **trial:** `trial`, until the trial ends;
  - otherwise nothing.
- `subEnded(env, e)`: end date + `access.grace_days` (default 7) has passed, unless the team switched `access.enforce_end` off. Data is never deleted; renewing reopens the same account.
- `mayRead(E, bucket)` gates `/learn/lv/<common|trial|teaser|paid|A1..B2>/*.json`.
- Books (books.dabeideutsch.com): single sign-on from the app requires `paid || trial`. The books then check their own licence in KV `LIC` with `lic.expires = enrolment end`.

### Fixed in this round: ENT-01

`studentApi` (homework, files, sessions, level exam, profile actions) checked only `status === 'active'`. An enrolment that had ended months ago still got 200. Now `subEnded()` is checked right after the status check (preview users exempt), the same rule the app's content gate uses.

The test (`tests/examattempt.js`):
- sets `end = 2025-01-01` and expects 403 `inactive` with `expired` on `/api/me/assignments`, `/files` and `/sessions`;
- then sets the end date back and expects 200 again.

## Package matrix: advertised vs. implemented

Advertised text and entitlement are from `GET https://dabeideutsch.com/api/config`. The defaults are `PKG_ENT` in `_worker.js`; the admin can override them per package.

| Package | Price EGP | Advertised duration | Entitlement (levels · months · sessions · trainer) | Checked against implementation |
|---|---|---|---|---|
| a1 | 999 | 2 months | A1 · 2 · 0 · no | 5 A1 books ✓ (bands 1–5); flashcards, shadowing, homework ✓; A1 level exam ✓; certificate with verification ID ✓ (`/verify`) |
| a2 | 1199 | 3 months | A2 · 3 · 0 · no | 6 A2 books ✓ (bands 6–11); A2 exam ✓ |
| b1 | 1599 | 3 months | B1 · 3 · 0 · no | 7 B1 books ✓ (bands 21–27); "**+ trainer review**" while `trainer: false` → **SUB-02** |
| b2 | 1799 | 3 months | B2 · 3 · 0 · no | 5 B2 books ✓ (bands 12–16) |
| pro | 2999 | 3 months | pick 1 of A1–B2 · 3 · 12 · yes | sessions counter ✓, trainer messages ✓ |
| ziel | 7999 | 6–9 months | A1+A2+B1 · 9 · 36 · yes | platform part ✓; "visa steps, job openings, community contacts" are human services → **SUB-03** |
| komplett | 9999 | 12 months | A1–B2 · 12 · 48 · yes | 23 books ✓ (5+6+7+5); "job and relocation support" is a human service → SUB-03 |
| exam | 1699 | 6 weeks | pick B1/B2 · 2 · 4 · yes | "**4 full timed mock exams**": the platform has **1** full timed level exam per level plus **3 ten-question interim tests** (`learn/exams.json` tests B1: b1-t1..t3, 10 items each) → **SUB-01**. It grants 2 months for "6 weeks" (generous; informational) |
| club | 599 | monthly | manual · 1 · 4 · no | group sessions are scheduled by hand ✓ |
| private | 3500 | flexible | manual · 3 · 10 · yes | ✓ |
| c1 | — | soon | coming soon, cannot be ordered | ✓ (`coming_soon` refused by `/api/shop/package`) |

Book counts per level are from the live catalogue (`/api/shop/catalog`): A1 5, A2 6, B1 7, B2 5, total 23. They match the package texts.

## Inconsistency between books and app (info)

The app keeps an ended subscription open for `grace_days` (7) after the end date and says so on the home screen. The book licence written by `enrollUser()` expires **on** the end date. So a student can lose the books 7 days before the app closes. Recommendation: set `lic.expires = end + grace` in `enrollUser()`, or show the books' end date separately. This is an owner decision about access, so it was not changed.

## Decisions needed from the owner (no changes made)

1. **SUB-01:** either change the exam package text to match what exists ("1 full timed exam + 3 interim tests per level") or commission 3 more full mock exams per level. Exam content must come from a verified source (rule 15).
2. **SUB-02:** should B1 students get trainer review (`trainer: true`), or should the text be changed?
3. **SUB-03:** confirm who delivers visa, job and community support, so support staff know it is promised.
4. Books vs. app grace period (above).

## Development cycle 2 (2026-12-12)

* **SUB-01** closed in code: 4 numbered timed mock exams per level (EXAM_AUDIT.md). The wording «full» needs W6 (owner).
* **SUB-02** reclassified: B1 homework is reviewed by the trainer team (review queue for every enrolled student); the
  flag `trainer:false` means *no personal trainer*. Wording W2 proposed.
* **SUB-04** (new, fixed): the dashboard shows «Your plan includes», computed from the enrollment and the server's
  entitlements, never from sales text:

| Line | Shown when | Source |
|---|---|---|
| Levels · access until · grace period | paid enrollment | `ent.levels`, `ent.until`, `ent.grace` |
| All lessons of these levels | always (paid) | content buckets per level (403 otherwise) |
| Interactive course books | the account has a book licence | `user.lic_key` |
| 4 mock exams + 3 interim tests per level | always (paid) | level content |
| Level exam + certificate | always (paid) | exam attempts on the server |
| Weekly homework reviewed by the trainers | always (paid) | review queue |
| Instant automatic feedback (the app does not say «AI» to students) | always (paid) | `/api/ai/*` (signed-in) |
| German for your job | always (paid) | `paid` bucket |
| Speaking sessions used / total | `sessions_total > 0` | enrollment + bookings |
| Your trainer / «will be assigned soon» | trainer assigned / package includes one | `users.trainer_id` / package `ent.trainer` |

Test `plancard.js` 15/15 (Local verified): b1 (no sessions line, no trainer line), ziel (A1 · A2 · B1, 0 of 36
sessions, trainer soon), no subscription (no card), buttons open the right pages, no overflow, no JS errors.

* Promise-by-promise check of every package: `COMMERCIAL_PROMISES_MATRIX.csv`. Wording proposals:
  `PRODUCT_COMPLETENESS_REPORT.md` (W1–W10). **No price, package row or billing rule was changed.**
