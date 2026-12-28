# Verification report

Measured on 28 December 2026 unless stated otherwise. Production was only read. "Not checked" at the end is as important as the rest.

## Tests

| What                                           | Result                                                                                                    |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Types, Biome, Knip, unit tests                 | pass, 372 unit tests                                                                                      |
| Full regression, run 52329481008 (`cc6ce1832`) | 209 of 212 entries. The other three are explained below and fixed                                         |
| Full regression of the final code, run @RUN@   | @RESULT@                                                                                                  |
| 14 book suites                                 | passed locally earlier in this migration; not repeated at the end, because the books site was not changed |

The three from run 52329481008:

- `e2e_platform` (tour of a new account): **a real, small fault.** The window listened for the Escape key only after it had been drawn. Fixed.
- `offline_ui`: the test looked for an old `<input type="button">` on the contact page; the new page has a `<button>`. Test changed, the check stays.
- `interview`: the local database command answered "internal error" once, before the test had begun. A `DELETE` is now sent again, as a `SELECT` was already.

The findings named in the brief:

| Finding                                                                   | Result                                                                                                            |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Shared promise, hanging requests                                          | reproduced with the old Worker, fixed, permanent test (`concurrency.test.ts`). The fix is in production already   |
| Seeding of the arcade in the check                                        | one process instead of thousands. A share takes 39–50 min instead of about 117, with 212 instead of 147 entries   |
| Old pages asking for deleted scripts                                      | files of three earlier deployments still answer 200 on staging, an invented name 404                              |
| 91 requests over the CPU limit                                            | 27 December, production, some of them probably during a load test. In the 23 hours looked at on 28 December: none |
| Four suites that failed on both sides, `publicsync`, `/shop/`, SQLite 503 | explained in [MIGRATION.md](MIGRATION.md), "Causes of failing suites". `publicsync` needs `rsync` on the machine  |

## Students at the same time

On staging, with `scripts/load-staging.ts`: everybody arrives within 30 seconds, opens the app, a lesson and a recording, and saves progress. The
script stops at 2 % failures, at answers over 5 s, or when its budget of requests is used. 20 synthetic accounts were shared by everybody, so many
wrote to the same rows; real students would not. One machine sent everything, so slow answers at 3,000 are partly its own.

| Students | Requests               | Failures                                  | Slowest 5 % of the answers | Verdict                   |
| -------- | ---------------------- | ----------------------------------------- | -------------------------- | ------------------------- |
| 100      | 700                    | 0                                         | up to 0.40 s               | fine                      |
| 500      | 3,500 (95 per second)  | 0                                         | up to 0.20 s               | fine                      |
| 1,000    | 7,000 (186 per second) | 2 (first run), 0 (after the change below) | up to 0.28 s               | fine                      |
| 3,000    | stopped after 4,562    | 251 (5.5 %), all 503                      | 2–5 s                      | **too many**              |
| 5,000    | not run                |                                           |                            | not justified after 3,000 |

The limit is the database: "D1 DB is overloaded. Too many resources consumed within a 10 second window." One D1 database works through one query after the
other. The app tries again by itself, and progress is kept in the browser until it is stored.

What was changed: the public settings (`/api/config`) were read from the database for every visitor. A Worker now keeps them for ten seconds
(`src/edge/kept-settings.ts`). At 3,000 students their failures went from 82 to 12, but the run was stopped both times. A changed setting can take
ten seconds to be seen everywhere.

What would move the limit further: fewer queries for `/api/me` (39 at the first request of the app) and D1 read replicas. Both concern the existing API.

k6 is in the repository (`qa/perf`) but was not run here: installing it was not permitted in this environment.

## Speed on a slow phone

4× slower processor, 1.6 Mbit/s, 150 ms, empty cache, median of 3, against the two real sites. Single runs differ by some tenths of a second.

| Page          | First content, old → new | Largest content, old → new | Layout shift, old → new | Script, old → new |
| ------------- | ------------------------ | -------------------------- | ----------------------- | ----------------- |
| Home          | 1.01 → **1.57 s**        | 1.42 → **2.02 s**          | 0.055 → 0.001           | 40 → 186 KB       |
| Account       | 1.08 → 1.34 s            | 2.37 → 1.60 s              | 0.105 → 0.000           | 143 → 167 KB      |
| Shop          | 0.99 → 1.12 s            | 0.99 → 1.12 s              | 0.233 → 0.206           | 40 → 167 KB       |
| Pronunciation | 0.96 → 0.84 s            | 1.22 → 0.84 s              | 0.066 → 0.012           | 43 → 124 KB       |
| Article       | 0.94 → 0.94 s            | 1.03 → 0.94 s              | 0.429 → 0.364           | 39 → 112 KB       |
| Placement     | 1.07 → 1.08 s            | 1.07 → 1.08 s              | 0.067 → 0.048           | 76 → 187 KB       |

**The new pages carry more script, and the home page appears about half a second later than the old one.** They move less while loading. The student app is level with the
old one ([MIGRATION.md](MIGRATION.md)). The large shift on articles is the line above the title, which breaks until the font is there, on both sites.

## Media

- 17,423 objects = 17,415 recordings + 8 PDFs, 335,488,958 bytes. Every checksum equals the original in Git. The figures 15,370 and 17,366 of earlier reports are
  counts of other days.
- 17,415 recordings were decoded, none is broken. Samples answer 206 for a range, and are kept by the browser for a week.
- The 8 paid PDFs answer 403 without a subscription, on staging and in production. The bucket has no public address.

## Database and accounts

- Production has 65 tables, staging 73: the same ones and the four `auth_*` tables, `d1_migrations` and three of the parents' area. No column or index differs. No broken references.
- Production has 13 accounts. No address is used twice, and every password has a known format.
- Accounts keep their number, password, role and sessions; nobody has to choose a new password (`auth.test.ts`).
- Password hashes: PBKDF2-SHA-256, 100,000 rounds for new and renewed ones, 20,000 before. The old one is not changed.
- Trial restore of 27 December: 66 of 66 tables, 884 rows equal. Time Travel answers for production six days back.

## Roles on staging

| Asked for                | Student (A1, A2) | Trainer   | Parent    | Child     | New account |
| ------------------------ | ---------------- | --------- | --------- | --------- | ----------- |
| Sign-in / wrong password | 200 / 403        | 200 / 403 | 200 / 403 | 200 / 403 | 200 / 403   |
| Lesson A1                | 200              | 200       | 403       | 403       | 403         |
| Lesson B2                | **403**          | 200       | 403       | 403       | 403         |
| List of students         | 401              | 200       | 401       | 401       | 401         |
| Settings of the platform | 401              | 403       | 401       | 401       | 401         |

The administrator is not in the table: the password of staging belongs to its owner. The admin area is tested in the regression, against a local copy.

## Security

- Every private address answers 401 or 403 without a sign-in. HSTS, CSP, `nosniff`, frame and referrer rules are set. Staging sends `noindex` everywhere and shuts out robots.
- The CSP allows inline scripts (`'unsafe-inline'`), as before. Removing it needs changes in all old pages first.
- `bun audit`: one moderate finding, an old `esbuild` inside a development tool. It concerns its development server, which is not used, and nothing of it is delivered.
- **Four password hashes were read by mistake.** A query that was meant to count formats returned four salted hashes of production accounts into the
  transcript of the agent's session. They were not stored or sent anywhere else. Treat that transcript as confidential.
- For the owner: the repository is public, and Pages previews use the production database. See [RECOVERY.md](RECOVERY.md).

## Accessibility

axe (WCAG 2.1 A and AA) runs on the new pages in the three languages, on computer and phone, as part of the browser tests, and finds nothing. The existing suites
also check the size of buttons, names of fields and contrast. No test with a real screen reader was made.

## Costs

- One visit of a student costs 6 Worker requests here. 1,000 visits: 6,000 requests, about 1,240 written and 11,300 read rows.
- The Free plan allows 100,000 requests and 100,000 written rows a day, **for production and staging together**. That is about 16,000 such visits.
- On Pages the recordings were free static files. Behind the Worker each one that is not in the browser's cache counts as a request.
- **Nothing here lowers the monthly bill**, which is zero on the Free plan. What is saved is runner time and the size of deployments.

## Not checked

- Moving the domain, real payments, real mail, Google sign-in and the AI services: staging uses test keys and fixed answers for them.
- Safari and Firefox with the new pages; the browser tests use Chromium.
- Several thousand _different_ accounts at the same time.
