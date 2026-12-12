# Edge case and failure test report

Date: 2026-12-12. All cases ran locally (site `:8788`, books Worker `:8797`, local D1/KV/R2) on synthetic data. "Retested" means the case is in a regression test that passed in this release's run (see `TEST_EXECUTION_REPORT.md`).

## Network and saving

| Case | Expected | Result | Test |
|---|---|---|---|
| Book: typing while offline, staying on the page, connection returns | text stays on the device, then reaches the server without a reload | PASS after fix **SYNC-02** (before: only on the next edit or page leave) | `bookwriting.js` |
| Book: leaving the page right after typing | pushed at once (beacon on `pagehide`) | PASS | `synctest.js`, `bookwriting.js` (reload) |
| Book: two devices with different offline progress | merged; nothing lost | PASS | `synctest.js` |
| Book: server returns 401/403 on save | not retried forever (signed out / no licence) | by code review (`push()`) | — |
| Shadowing upload fails | retry, no double hand-in | PASS | `bookshadow.js` |
| Exam: reload or leaving the page during the exam | same attempt, answers, plays and clock | PASS | `levelexam.js`, `examui.js`, `mockexam.js` |
| Slow connection: exam hand-in 3 minutes after the deadline | counted normally (10-minute grace) | PASS | `examattempt.js` |

## Concurrency and repetition

| Case | Expected | Result | Test |
|---|---|---|---|
| Two simultaneous exam hand-ins | exactly one accepted, one row | PASS | `examattempt.js` (EX-08) |
| Exam open in two tabs | the second tab shows the state, cannot hand in | PASS | `examui.js` |
| Second subscription request while one is checked | refused | PASS | `subscribe.js` |
| Second free trial on the same account | refused | PASS | `entitlements.js` |
| Double click on a shop order / receipt | one order | PASS | `shop.js` |
| Arcade: replayed or out-of-order game actions (idempotency key, version) | ignored / refused | PASS | `arcade_api.js`, `life_api.js` |

## Time

| Case | Expected | Result | Test |
|---|---|---|---|
| Device clock 3 hours ahead during the level exam | the server clock decides (60 min) | PASS | `examui.js` |
| Subscription just inside / past end + grace days | open / closed | PASS | `examattempt.js` |
| Expired, stretched (future expiry, old signature) or re-addressed session cookie | refused | PASS (new) | `apisweep.js` |
| Reset and confirmation links used twice or after a newer one | refused | PASS | `mailtest.js` |

## Input

| Case | Expected | Result | Test |
|---|---|---|---|
| Malformed JSON, `[]`, `null`, huge ids, `abc` ids, SQL-like and `../` strings on every route | 4xx, never 5xx; data intact | PASS | `apisweep.js` |
| Markup in a student name | shown as text in the admin | PASS | `apisweep.js` |
| Forged price in a shop order | ignored; the server computes the price | PASS | `shop.js` |
| Book progress upload over 400 KB / not an object | 413 / 400 | by code (`/api/progress`) | — |
| Book exercise answers with typographic quotes, extra spaces, punctuation | normalised before comparing | PASS (gap keys typed in all 23 books) | `bookwriting.js` |
| Numbered order answer ("2 – 4 – 1 – 5 – 3") | graded right; a wrong order still wrong | PASS after fix **CNT-01** | `bookwriting.js` |

## People and devices

| Case | Expected | Result | Test |
|---|---|---|---|
| **Shared browser**: student A signs out, student B signs in, the same book | B sees none of A's notes, course-book answers or words; nothing of A reaches B's account; A gets everything back | PASS after fix **SYNC-01** (before: A's work was shown to B and copied into B's account) | `bookwriting.js` |
| Device limit of a book licence | the extra device is refused with a clear message; removing a device works | PASS | `booksui.js`, `books_unit.mjs` |
| Archived or blocked student | cannot sign in; books closed; data kept | PASS | `adminstudents.js` |
| A trainer whose permission is removed mid-session | refused at the next request | PASS | `apisweep.js` |
| Chapter data without the optional "before you watch" part (books 11–16) | the chapter opens | PASS after fix **BOOK-03** (before: the Start tab crashed in 154 chapters) | `bookwriting.js` |

## Not tested

- A real network drop on a phone (only Playwright's offline switch was used).
- Running out of browser storage (localStorage full): the book app keeps the copy in memory (by code), not tested.
- Cloudflare outages and D1 errors in production.
