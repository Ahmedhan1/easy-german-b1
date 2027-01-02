# Verification report

Measured on 28 and 29 December 2026. Production was only read. "Not checked" at the end is as important as the rest.

## Tests

| What                                                                                 | Result                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Types, Biome, Knip, unit tests                                                       | pass, 867 unit tests. Most of them send the same request to the old and the new server and compare answer and database                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Browser tests against staging, with axe                                              | 112 of 112, after every deployment                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Full regression before the server was moved, run 52352436944                         | all 214 entries                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Full regression with the new server and the new frame, run 52504981861 (`52bf3ca0c`) | 214 of 216. `e2e_platform`: the test looked for the questions while the next page was loading, corrected. `market_plan`: one answer 429 although the counters had been emptied; not explained, the report now shows the counters when a suite fails                                                                                                                                                                                                                                                                                                                        |
| Full regression before the third brief                                               | **216 of 216** (run 52532379440, `38f3151f6`, 29 December). Staging serves `cdf3a0eb0`; only check scripts differ. The run before it (52517820593) had 210 of 216: five suites need the internet and were in the lane without it, now they always go to the other one; `market_plan` again met counters of earlier suites, cause not found (a local replay of the same order was clean). The script now reads the counters back and empties them again if needed; it prints its notes only when a suite fails, so it is not known whether that was needed in the green run |
| Full regression of the last code                                                     | **216 of 216** (run 52703778472, `a58fb74a3`, 30 December, 148 runner minutes); the 14 book suites are left out there. The run before it (52689257829) had 215 of 216: `arcade_active`, see number 58 in [QUALITY.md](QUALITY.md). `market_plan`: number 39 there                                                                                                                                                                                                                                                                                                          |
| Full regression of the fourth brief                                                  | **217 of 217** (run 52804993743, `88a696aae`, 30 December, 139 runner minutes), the code that staging serves; book suites that need no live book data are in it again. The run before it (52790010302, `3a258c2fe`) had 212 of 217: a word question that showed the whole dictionary entry and a key lost on a word card (both corrected in the platform); `book_scenes` and `books_unit` missed `02_content/B1` in the checkout, `bookanswers` looked for a heading that had been renamed (corrected in the check)                                                        |
| Full regression of the code prepared for the release                                 | **217 of 217** (run 52920751495, `4a2c4a996`, 31 December, 147 runner minutes), the code that staging serves; 217 of 217 also on `bed95fb8f` (run 52911710577). The run before them (52897404636, `14dab3432`) failed in `public_pq`: a change of mine made the offer bar too tall, taken back. An earlier one (52886767734) failed in `onboarding`: a button moved while the page loaded, corrected                                                                                                                                                                       |
| 14 book suites                                                                       | **14 of 14 next to the present site and 14 of 14 next to the new platform** (run 52920793997, `4a2c4a996`, 31 December, nothing published). The first run next to the new platform (52897409417) had 12 of 14: the sign-in from the books and the language of the app, both corrected                                                                                                                                                                                                                                                                                      |

### Checks of 1 January 2027 (branch `claude/kind-dirac-gart05`)

Run on one machine against a local copy; nothing was sent to staging or production.

| What                                                       | Result                                                                                                                                                           |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Types, Biome, Knip, unit tests                             | pass, 909 of 909                                                                                                                                                 |
| Browser tests of the platform, desktop and phone, with axe | 198 of 198 on the last code (`37d16ef10`), those of the admin area and the subscribers included                                                                  |
| The suites of the old site against the new platform        | 209 of 217 on `6fb1533fb` at the first try; the other eight passed afterwards on later commits, see below. The 217 were not repeated as a whole on the last code |
| Book suites, with the live books read only                 | 17 of 17; `books_lang` only after a correction                                                                                                                   |
| Films (`videos:check`)                                     | 1,560 of 1,560: exist, play inside our pages, length right                                                                                                       |

The eight: `learn2` (**a real gap**: the four new grammar topics had no films; then the test waited too short for the first save), `trainer_progress` (the
first days of the plan ask for less; expectation changed), `publicsync`, `typecheck`, `sessions`, `market_plan` (needed a part of the internet that
was closed), `lod_play` and `e2e_platform` (passed when repeated without a change; not explained further, four suites ran at the same time).
`books_lang` found **a real fault**: the language of a link was kept only when the script of the page had arrived.

What the first runs found:

- `kids`: **a real fault, also in production.** When a video of the kids' course stopped for a question, the pictures to choose from stood behind the menu bar of the phone.
  The report of the first run had listed this suite as "not reproduced". Fixed, also for the questions in films; the suite now measures it.
- `e2e_platform` (tour of a new account): **a real, small fault.** The window listened for the Escape key only after it had been drawn. Fixed.
- `offline_ui`: the test looked for an old `<input type="button">` on the contact page; the new page has a `<button>`. Test changed, the check stays.
- `interview`: the local database command answered "internal error" once, before the test had begun. A `DELETE` is now sent again, as a `SELECT` was already.

The findings named in the brief:

| Finding                                                                   | Result                                                                                                            |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Shared promise, hanging requests                                          | reproduced with the old Worker, fixed, permanent test (`concurrency.test.ts`). The fix is in production already   |
| Seeding of the arcade in the check                                        | one process instead of thousands. Runner time of a full check: see "Runner time" below                            |
| Old pages asking for deleted scripts                                      | files of three earlier deployments still answer 200 on staging, an invented name 404                              |
| 91 requests over the CPU limit                                            | 27 December, production, some of them probably during a load test. In the 23 hours looked at on 28 December: none |
| Four suites that failed on both sides, `publicsync`, `/shop/`, SQLite 503 | explained in [MIGRATION.md](MIGRATION.md), "Causes of failing suites". `publicsync` needs `rsync` on the machine  |

## Students at the same time

On staging, with `scripts/load.ts`. Everybody arrives within 30 seconds. Every student opens the app; then a part of them each does a listening lesson
with its recordings, words, an episode of a game, the daily text and the level exam. 200 made-up accounts with a subscription. The script stops at 2 %
failures, at answers over 5 s or when its budget of requests is used. Answers of the language models are not part of it (homework marking and the interview were measured locally).

| Students within 30 s         | Requests                    | Failures                        | Typical answer (median) | 95 % of the answers | Verdict      |
| ---------------------------- | --------------------------- | ------------------------------- | ----------------------- | ------------------- | ------------ |
| 100                          | 2,800 (41 per second)       | 0                               | 74–194 ms               |                     | fine         |
| 500, before the change below | 12,354 (185 per second)     | 115 (0.9 %), all 503 within 3 s | 56–155 ms               | under 0.43 s        | at the limit |
| 500, 20 accounts             | 11,010 (160 per second)     | 0                               | 52–156 ms               | under 0.37 s        | fine         |
| **500, 180 accounts**        | **12,202 (179 per second)** | **0**                           | **55–148 ms**           | **under 0.31 s**    | **fine**     |
| 1,000, without recordings    | stopped after 1,503         | 37 (2.5 %), all 503             | 57–212 ms               | up to 1.6 s         | **too many** |

After the changes described below, on 30 December with the same script, without recordings (they never ask the database), 180 accounts:

| Students within 30 s                                     | Requests                     | Failures     | Typical answer (median) | 95 % of the answers | Verdict                   |
| -------------------------------------------------------- | ---------------------------- | ------------ | ----------------------- | ------------------- | ------------------------- |
| 500, version of 29 December, 05:24 UTC                   | 6,434 (93 per second)        | 0            | 56–157 ms               | under 0.56 s        | fine                      |
| **500, new version, 05:26 UTC**                          | **5,636 (84 per second)**    | **0**        | **53–165 ms**           | **under 0.44 s**    | **fine**                  |
| 750, new version, 05:27 UTC                              | 9,981 (150 per second)       | 9 (0.09 %)   | 66–169 ms               | under 1.9 s         | at the limit              |
| 750, with copies of the database                         | 10,440 (145 per second)      | 15 (0.14 %)  | 76–197 ms               | under 3.1 s         | copies do not help        |
| 750, final version, 05:41 UTC                            | 9,954 (138 per second)       | 11 (0.11 %)  | 71–224 ms               | under 3.5 s         | at the limit              |
| 1,000, final version, 05:42 UTC                          | stopped after 2,621          | 22 (0.8 %)   | 79–769 ms               | up to 8 s           | **too many**              |
| 500, four runs from 04:23 to 04:40 UTC (two with copies) | stopped after 1,240 to 2,186 | 0.3 to 2.3 % | 53–1,725 ms             | up to 10 s          | **too many at that hour** |
| more than 1,000                                          | not run                      |              |                         |                     | not justified             |

**500 students who arrive within half a minute and really work is the highest number that was shown to run clean; 750 work with one refused request in a thousand. 1,000 was not
reached.** An earlier version of this report said 1,000: that run only opened the app, a lesson and a recording.

**The number is no promise.** Between 04:23 and 04:40 UTC on 30 December even 500 were too many: every query took almost twice as long (0.19 instead of 0.11 ms on average). 45 minutes later
the version of the day before and the new one both ran clean, one right after the other. So it was the shared database service, not the new code.
The accounts are shared by several students in these runs, so some hand-ins meet a daily limit (429) or a game that has moved on (409); with one account each a little more would be written.

The limit is the database, not the Worker: "D1 DB is overloaded. Too many resources consumed within a 10 second window." One D1 database works
through one request after the other. No single query is slow (0.05–0.2 ms each); the number of trips counts. What was changed for that:

- a step of a game goes to the database twice instead of four times (a unit test holds it there);
- the public settings and the homework of a level are kept in the Worker for ten and sixty seconds;
- the student app reads its first screen in few batches.

The browser keeps progress until it is stored and sends it again, so a refused request delays it and does not lose it.

**Since the fourth brief** opening the app asks 6 statements instead of 43, and an episode of a game 231 instead of 292, because a step no longer reads the saved progress and the sessions
of the day again. Load test on staging right after the reset of the free limits, 31 December, 00:06 to 00:21 UTC, 180 accounts, 34,586 requests in all, no failure of the Worker itself:

| Run                                               | Requests                               | Failures (all 503) | Opening the app: median / 95 % | Verdict      |
| ------------------------------------------------- | -------------------------------------- | ------------------ | ------------------------------ | ------------ |
| **500 within 30 s, with recordings**              | **7,000 (budget used after 48 s)**     | **0**              | **224 / 792 ms**               | **fine**     |
| 750 within 30 s, without recordings               | 9,779                                  | 7 (0.07 %)         | 279 / 2,108 ms                 | at the limit |
| 1,000 within 30 s                                 | stopped after 2,828                    | 39 (1.4 %)         | 262 / 5,053 ms                 | **too many** |
| 1,000, version of the third brief (43 statements) | stopped after 2,181                    | 40 (1.8 %)         | 409 / 5,991 ms                 | too many     |
| 1,000, new version                                | stopped after 2,652                    | 21 (0.8 %)         | 255 / 3,866 ms                 | too many     |
| 1,000, version of the third brief                 | stopped after 2,605                    | 13 (0.5 %)         | 357 / 5,106 ms                 | too many     |
| **600 spread over 5 minutes, without recordings** | **7,900 (25 per second, budget used)** | **0**              | **188 / 298 ms**               | **fine**     |

What this shows: opening the app under load became faster (median 255 and 262 instead of 357 and 409 ms), so the packed reading stays. **It did not move the limit:** in two pairs of runs the share of
refused requests differs more between two runs of the same version than between the versions. The packed statement is now the most expensive one (3.5 ms on average of the 5 minutes measured), and the number of
trips per second stays what the database refuses. The remaining trips check on every request who is signed in and what they may open; keeping that answer in the Worker would mean that signing out, a
blocked account or an ended subscription takes effect later, so it was not done.

What one visit costs, measured locally with a meter in front of the database:

| Activity                                               | Worker requests | Rows read | Rows written | R2 reads |
| ------------------------------------------------------ | --------------- | --------- | ------------ | -------- |
| Open the app                                           | 1               | 411       | 1            | 0        |
| A listening lesson                                     | 10              | 327       | 10           | 0        |
| My words                                               | 12              | 21        | 1            | 0        |
| Homework                                               | 2               | 395       | 17           | 0        |
| An episode of a game (before: 1,370 read, 146 written) | 58              | 585       | 47           | 114      |
| The daily text, first time on a day (later: 3 written) | 10              | 226       | 30           | 0        |
| An answer in the interview simulator                   | 3               | 93        | 2            | 1        |
| The level exam                                         | 3               | 192       | 11           | 0        |

A visit of the mix above is about 25 requests and 29 written rows (37 before). The Free plan allows, **for production, staging and the books together**, each day:

|                 | Allowed   | Enough for (calculated, not tested)                            | Production on a normal day now |
| --------------- | --------- | -------------------------------------------------------------- | ------------------------------ |
| Written rows    | 100,000   | **about 3,400 visits (before: 2,700): this limit comes first** | about 2,300                    |
| Worker requests | 100,000   | about 4,000 visits                                             | about 4,200                    |
| Read rows       | 5,000,000 | about 5,000 visits                                             | about 95,000                   |

The steps of an episode used to write a row each into a log, a counter and two indexes. They now stand with the saved game, in the one row that every step writes
anyway, and go to the log together when the episode ends (or after sixty steps): `src/arcade/story/trail.ts`. A repeated step is still recognised, nobody can play faster
than before, and no step is missing in the log; the unit tests unfold the log and compare it step by step with the one of the old server.

When the database refuses a query because too many ask at once, the Worker asks again up to four times after a short random wait (`src/db/patient.ts`). This is safe for
changes too, because a refused query was not carried out. After any other failure only requests that just read are repeated.

The check who is signed in asks again as well since 30 December; it went to the database on its own path and gave up at once. A unit test keeps it that way (`failures.test.ts`).

Reading from copies of the database (D1 read replication) was tried and measured: 15 instead of 9 refused requests, no shorter waits. It is taken out again and switched off on staging.
Asking the same query only once per trip would save nothing: there are no such queries.

k6 is in the repository (`qa/perf`) but was not run here: installing it was not permitted in this environment.

## Speed on a slow phone

4× slower processor, 1.6 Mbit/s, 150 ms, empty cache.

Public pages, production against staging, median of 5 (29 December; the last two rows 28 December):

| Page          | First content, old → new | Largest content, old → new | Layout shift, old → new | Script, old → new | Everything, old → new |
| ------------- | ------------------------ | -------------------------- | ----------------------- | ----------------- | --------------------- |
| Home          | 1.00 → 0.97 s            | 1.36 → 1.00 s              | 0.055 → 0.001           | 40 → 190 KB       | 462 → 560 KB          |
| Account       | 0.84 → 0.81 s            | 2.09 → 0.85 s              | 0.105 → 0.000           | 143 → 169 KB      | 656 → 514 KB          |
| Shop          | 0.98 → 0.75 s            | 0.98 → 0.75 s              | 0.239 → 0.206           | 40 → 169 KB       | 755 → 841 KB          |
| Placement     | 0.93 → 0.74 s            | 0.93 → 0.74 s              | 0.067 → 0.049           | 76 → 191 KB       | 507 → 483 KB          |
| Pronunciation | 0.97 → 0.81 s            | 1.14 → 0.81 s              | 0.066 → 0.012           | 43 → 124 KB       |                       |
| Article       | 1.02 → 1.06 s            | 1.25 → 1.06 s              | 0.428 → 0.369           | 39 → 112 KB       |                       |

After that measurement the scripts of the public pages were reduced (29 December, compressed): home 145 KB, account 118, shop 125, placement 140, contact 128, articles 8 to 10 KB. The layout shift
of an article went from 0.37 to 0.06, of the shop from 0.21 to 0.06.

Student app, old site and new one on the same computer behind the same HTTP/2 front, median of 3 (29 December). Time until the contents of the view are there:

| Opened directly | Old    | New    | Everything loaded, old → new |
| --------------- | ------ | ------ | ---------------------------- |
| Day             | 2.89 s | 2.78 s | 787 → 571 KB                 |
| Plan            | 4.18 s | 3.63 s | 882 → 650 KB                 |
| Reading         | 5.26 s | 4.61 s | 877 → 726 KB                 |
| Grammar         | 5.50 s | 4.88 s | 950 → 975 KB                 |
| Speaking        | 5.33 s | 4.74 s | 1,032 → 905 KB               |
| Writing         | 3.18 s | 2.78 s | 906 → 395 KB                 |

The app loads about 200 KB of script instead of 336 KB. **The public pages carry more script than before** (React); they are seen earlier, but on a slow phone it takes
longer until all of it has arrived.

First byte, median of 11 from this environment: `/` 89 → 45 ms, `/account/` 79 → 49 ms, `/app/` 82 → 44 ms, `/shop/` 84 → 52 ms, `/api/config` 438 → 65 ms.
Staging has almost no other visitors, production has some.

## Media

- 17,423 objects = 17,415 recordings + 8 PDFs, 335,488,958 bytes. Every checksum equals the original in Git. The figures 15,370 and 17,366 of earlier reports are
  counts of other days.
- 17,415 recordings were decoded, none is broken. Samples answer 206 for a range, and are kept by the browser for a week.
- The 8 paid PDFs answer 403 without a subscription, on staging and in production. The bucket has no public address.

Checked again on 30 December, 16:25 UTC, after the new recordings: 17,533 of 17,533 recordings of the platform are in the bucket and identical (MD5); 80 more there are earlier ones that no page asks for.
The other 1,727 of the 19,260 names belong to files of the books site.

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
- Previews of both Pages projects no longer reach production data. The preview of `dabeideutsch` still holds copies of production's keys: see [RECOVERY.md](RECOVERY.md).
- The paid PDFs lie in a bucket of their own (`dabei-papers`), so that the recordings can get a public address without them.
- The whole history of the repository was searched for keys: none (23,212 versions of text files, all branches).
- For the load tests the counter for registrations was raised for the address of the test machine, on staging only, and removed afterwards.

## Accessibility

axe (WCAG 2.1 A and AA) runs on the new pages in the three languages, on computer and phone, as part of the browser tests, and finds nothing. The existing suites
also check the size of buttons, names of fields and contrast. No test with a real screen reader was made.

## Costs

- **The bill stays zero.** Nothing paid was switched on, no account was added.
- R2 holds about 3.4 GB of the free 10 GB, copies for staging included.
- On Pages the recordings were free static files. Behind the Worker each one that is not in the browser's cache counts as a request. An address of their own takes them out of
  that allowance: step 9 of "Going live" in [ROLLOUT.md](ROLLOUT.md).

### Processor time of the Worker

The Free plan allows a Worker 10 ms for a request. Measured on staging from the logs of Cloudflare, in milliseconds:

| Request              | Worker, 31 December 00:06 (median / 99 %) | Worker, after 02:21 | Durable Object, after 02:21 |
| -------------------- | ----------------------------------------- | ------------------- | --------------------------- |
| Opening the app      | 19 / 126                                  | 1 / 2               | 7 / 34                      |
| Sign-in              | 26 / 105 (30 December)                    | not in the logs     | 22 / 47                     |
| Listening texts      | 6 / 47                                    | 1 / 2               | 6 / 20                      |
| Checking an exercise | 6 / 46                                    | 1 / 2               | 5 / 23                      |
| Saving progress      | 3 / 23                                    | 1 / 3               | 3 / 30                      |

The load was not the same (1,000 students before, 150 after), so the last column says little about speed; what counts is that this work now has 30 seconds. Only an upload still took more than 10 ms in
the Worker (13 ms, one of four). With 150 students 2,477 requests ran without a failure; every role could sign in, and sessions from before stayed open. The 2,429 requests to the Durable Objects in the logs took
222 seconds together. Cloudflare's own count for the first 3,358 requests: 28.3 GB-s, so 100,000 requests need about 850 of the 13,000 GB-s of a day (calculated from it); no request failed at a desk
(14 were left by the visitor before the answer: the tests of cancelled requests).

**Correction.** Earlier versions of this page said that none of the requests to staging was stopped and that production hit the limit 91 times on 27 December. Both were wrong: on 30 December, 04:40 UTC, 9 requests to
staging were stopped (`exceededCpu`, six of them opening the app), and the 91 of 27 December belong to a script without a name, probably a preview under test, not to the live site.

### Runner time

| Full check                                    | Shares | Runner minutes | Entries |
| --------------------------------------------- | ------ | -------------- | ------- |
| Original                                      | 4      | 463–470        | 147     |
| End of the first part                         | 8      | 351            | 214     |
| One database for all suites                   | 4      | 235            | 216     |
| Two groups of suites side by side on a runner | 2      | 143            | 216     |

## Not checked

- Moving the domain, real payments, real mail, Google sign-in and the AI services: staging uses test keys and fixed answers for them.
- Safari and Firefox with the new pages; the browser tests use Chromium.
- More than 180 different accounts at the same time, and a whole day at the limits of the Free plan. The visits per day above are calculated.
