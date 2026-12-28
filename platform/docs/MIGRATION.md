# Migration report

Staging: <https://dabei-staging.gymio-lic.workers.dev>. It has its own Worker, database, licence store and buckets. Production is unchanged.
Going live and going back: [ROLLOUT.md](ROLLOUT.md).

## State of each area

| Area                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | State                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Worker in front of everything (strict TypeScript)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | done                                                    |
| Accounts: sign-in, sessions, roles, passwords on Better Auth and Drizzle, same D1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | done                                                    |
| `/account/`, `/account/reset/`, `/verify/`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | done                                                    |
| Shop, checkout, orders: pages and the student-facing `/api/shop/*`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | done                                                    |
| Placement test `/test/`, parents' area `/parent/`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | pages done, their API is the existing one               |
| Student app: day, overview, daily plan, my books, homework, level exam, live lessons, messages, notices and corrections, files, certificates, ranking, videos, Germany guide, placement result, account, profile, subscribing, locked sections; the learning path with the course week by week; lessons: grammar, reading, listening, dictation, speaking, writing, with their videos, exercises and the hand-in of the homework; vocabulary trainer; daily reading with the saved words; the welcome of a new account and the tour of the menu; exam training with the periodic tests and the four mock exams per level; job German; series; the interactive C1 book; the kids' course; Train to Hire; the interview simulator | pages done, their API is the existing one               |
| Voices and large PDFs in R2, outside Git deployments                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | done                                                    |
| Bun, Vite, Biome, Knip, Vitest, Playwright, incremental CI                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | done for `platform/`                                    |
| Admin area with its frame (sign-in, menu, dialogs) and all 29 views: live lessons with their recording, daily reading, the trainer's desk, the page of a student with its seven tabs, follow-up, the student's file, books, trainer's book, overview, calendar, shop, correction queue, students, questions, times for calls, packages, plan builder, settings, placement tests, AI, videos, signature, inbox, homework, files, keys, trainers, own account                                                                                                                                                                                                                                                                     | React, behind the old menu                              |
| Arcade: hub, chapter 1, LIE OR DIE, German Life, Last 60, Sternpost, Kiez-Kurier, Drachenflug, Der Krone nach                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | React pages of their own, their API is the existing one |
| The public pages, the rest of the API                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | **not migrated**                                        |

What is not migrated is the existing JavaScript. It runs unchanged behind the new Worker; roughly 1.5 MB of source in the browser (1.0 MB of it the student app, whose views have been replaced and stay as a fallback) and 0.9 MB
on the server. Each part can be moved and undone on its own.

## How a part moves

A new view takes the place of the old one inside the running app (`scripts/app-hook.ts`). It keeps the address, the texts, the look and
the ids and classes the existing suites use. If its script cannot be loaded, the old view is shown. Accounts of children keep the old
views, except the kids' course, which is the same for everyone.

Existing passwords keep working. At the next sign-in the hash is renewed in the new table; the old one is left as it was. Existing
sessions become new ones at the next page view. A read-only check of the 13 production accounts found nothing that would not migrate
(no address used twice, no unknown password format).

## Scripts across a release

A deploy replaces all static files at once. A tab opened before it still asks for the old names, and for some seconds a server with the
previous version is asked for the new ones. So `deploy:staging` first copies the build into the upload bucket (`scripts/keep-build.ts`,
`build/…`, only new names), and the Worker answers from there when a file is missing (`src/edge/build-files.ts`). Nothing else in the bucket can
be reached that way (`tests/unit/build-files.test.ts`). The reload in `scripts/prerender.ts` stays as a last resort. Old files are never deleted;
a build is 1.5 MB.

## Before and after

|                                            | Before                                                            | After                                                      |
| ------------------------------------------ | ----------------------------------------------------------------- | ---------------------------------------------------------- |
| Files in one deployment                    | 19,686 (limit 20,000)                                             | about 2,300                                                |
| Size of one deployment                     | 398 MB                                                            | 78 MB                                                      |
| Push to running copy                       | 131–228 min for the full pipeline                                 | 37 s to the staging copy, about 2 min with the tests after |
| Runner time of one full check              | 463–470 min (4 shares)                                            | about 270 min (8 shares, 25–38 min each)                   |
| First byte, median                         | `/` 78 ms, `/account/` 93 ms, `/app/` 85 ms, `/api/config` 400 ms | 57 ms, 60 ms, 59 ms, 98 ms                                 |
| Database queries for the first app request | 46                                                                | 39                                                         |

The first byte compares production with staging, which has almost no traffic. The check takes less runner time because the book suites are
not part of it on GitHub (their data is not in the repository); they were run locally.

Slow phone (4× slower processor, 1.6 Mbit/s, 150 ms, empty cache, median of 5; both sites behind the same HTTP/2 proxy with the same compression):

| Student app                       | Old    | New    |
| --------------------------------- | ------ | ------ |
| Day is there                      | 3.07 s | 3.09 s |
| Day again, from cache             | 0.56 s | 0.61 s |
| Plan, opened directly             | 4.15 s | 4.20 s |
| Books, opened directly            | 4.13 s | 4.29 s |
| Reading text, opened directly     | 5.60 s | 5.60 s |
| Grammar list, opened directly     | 6.59 s | 6.45 s |
| Listening lesson, opened directly | 4.36 s | 4.23 s |
| Speaking task, opened directly    | 5.69 s | 5.83 s |
| Writing task, opened directly     | 3.35 s | 3.47 s |
| My words, opened directly         | 5.84 s | 5.76 s |
| A film, opened directly           | 3.39 s | 3.61 s |

The new views are not faster to open than the old ones; they are level or slightly behind, the listening lesson by 0.4 s. A page asks for
its script and its contents at the same moment, and the scripts of the page that is opened are preloaded.

The first version of the new views needed 7.1 s here. Now every view is a file of its own, the day is asked for early, and the interview
simulator, Train to Hire, the kids' course and the C1 book are loaded when they are opened. That pays for React.

| Account page    | Old    | New    |
| --------------- | ------ | ------ |
| First content   | 0.68 s | 0.65 s |
| Largest content | 2.07 s | 2.21 s |
| Script ready    | 0.72 s | 2.89 s |
| Layout shift    | 0.096  | 0.055  |
| Transferred     | 372 KB | 478 KB |

The account page is part of the HTML: fields can be used at once, and a form sent before the script has arrived is sent when it is there.
**The new stack does not make pages lighter.** The gains are in deployments, runner time, the way back and maintenance.

CPU time of `/api/me` on staging, 60 requests each, mixed:

|                                                            | Median | 75 %  |
| ---------------------------------------------------------- | ------ | ----- |
| No session                                                 | 0 ms   | 1 ms  |
| Old cookie                                                 | 6 ms   | 8 ms  |
| New session, remembered (the usual case)                   | 7 ms   | 9 ms  |
| New session, read from the database (once in five minutes) | 11 ms  | 18 ms |
| Sign-in with 100,000 rounds                                | 49 ms  | 61 ms |

Costs: R2 holds about 0.33 GB more, inside the free 10 GB. The database gets four small tables and about ten written rows per sign-in.
**Nothing measured here lowers the monthly bill**; production is on the free plan. The sign-in is the reason to decide about the plan first
(see "Limits" in ROLLOUT.md).

## Checks

- Media library complete: 17,423 files compared by MD5 with the originals, 17,415 recordings decoded, 400 samples fetched over HTTP. The PDFs open on staging.
- Backup: the daily restore into the standby account was checked, and Time Travel is available.
- `bun run check`: types, Biome, Knip, 354 unit tests.
- The existing suites run against the new site in `Platform regression`. Commit `9a13825ae`: all 147 suites passed (run 52205492087).
- A suite can pass while it checks less, because it no longer finds what it looks for. The number of checks of every suite was compared
  between the runs; `levellocks` had lost three and has them again.
- **The check started only 147 of the 235 suites.** 53 of the others pass without the books server and are part of it since 28 December
  (`full_check.sh`, 61 entries, as two long ones run in shares). The rest needs the books server, a downloaded voice model or the live sites, is a
  helper, or only measures.
- First run of the enlarged check (run 52258597357, commit `7591e9c4e`): 206 of 212 entries passed. The causes of the six are in the table below.
  A regression of this branch was among them, found only because the check is larger now.
- The 14 book suites pass locally against the new site.
- Further suites outside the standard check were run against the old and the new site with the same data and gave the same results. Those that
  fail do so on both: they need publishers' books or settings that are only in production.

### Causes of failing suites

| Suites                       | Cause                                                                                                                                                                                        |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| audit35, examattempt, family | Test only. The local server closes a connection that was quiet for 15 s; the suites stop their process for longer and then use it. `suite_setup.cjs` gives every request its own connection. |
| clickall                     | React error 418: the language changed in another tab between loading and the first render. Fixed in `main.tsx`.                                                                              |
| pagesweep                    | Needed 1,163–1,199 s of the 1,200 s allowed, also before. Split into five parts.                                                                                                             |
| qa_regress, e2e3             | A class they look for was missing in the new overview. Restored.                                                                                                                             |
| practice, first_day          | Two class names were missing in the new interview practice and on the new page of the kids' course. Restored.                                                                                |
| market_plan → e2e_platform   | `market_plan` took back the published reading articles and left them so; the browser test after it found none. It puts them back now.                                                        |
| arcade_active                | The suite guesses, and about once in forty runs all guesses were wrong. It now compares the bonus with its right answers.                                                                    |
| adminmobile                  | Needs a student in the list and was the first suite of its share, on an empty database. It makes its own now.                                                                                |
| e2e3, e2e4                   | They stand in for the bot check with an empty answer. The new form then offers "try again", and the suites pressed that button instead of "sign in".                                         |
| reading                      | `wrangler d1 execute` answered "internal error" once while the server was writing. A question (never a change) is asked again now.                                                           |
| e2e_platform                 | The trainer's book is not in the repository, so 404 is right there; the test expects it. An API call was once answered in HTML: see "Found on the way".                                      |
| everybutton, kids            | Not reproduced: both pass locally. The report showed no finding; it now shows the lines and the end of the log.                                                                              |

To run suites locally: `SITE=platform bash 12_ops/check/full_check.sh --only "<suites>"`; the book suites need the contents of the books
store in the local cache.

## Found on the way

- Train to Hire: a text or voice message the trainer returned ("please revise") could not be sent again; the form was gone. In B2-08 the same
  answer could stand twice in a question, once right and once wrong. On a phone the button "Continue" of the call slid behind the menu. All fixed.
- On the start page the line for a day that was missed was yellow on pink and hardly readable (contrast 1.2). Fixed.
- **Requests could hang or fail with a 500** when two arrived at once in one Worker instance (a promise of one request awaited in
  another). `main` has the fix by now, and so does this branch.
- **A moment without the database was answered with Cloudflare's error page** by the new session layer, which the scripts of the pages cannot
  read. Every failure is now JSON with a number that is also in the log, and nobody loses the session over it (`tests/unit/failures.test.ts`).
- **The preview environment of the Pages project uses the production database and uploads.** Nothing was deployed there. No branch
  preview should be until its bindings are changed.
- **Production was stopped by the CPU limit of the free plan** 91 times on 27 December, some of it probably during a load test that day.
- **This repository is public**, although comments in the workflows call it private.
- The placement test in production loses a recording after a reload (its security policy blocks `fetch("data:")`). Fixed in the new page.
- After signing in from the link of an order, production does not lead to that order (it expects 8 characters, order numbers have 6).
  Fixed in the new page.
- The Arabic hint in the exercises named a button that does not exist («تحقّق»; the button says «صحّح»). Fixed in the new exercises.
- Some tables and columns existed in production but in no migration. Added as 0027 and 0028.

- `kids_all` reports the preview pictures of YouTube as missing when the machine cannot reach YouTube. Everything else in the 30 units passes.

- **An hour lost in summer**: the admin area saved and showed the times for calls and the end of a sale at a fixed +02:00. Egypt has summer
  time again since 2023, so both were an hour off from the end of April to the end of October. The new views calculate with Cairo's time.
  Times saved in summer with the old view keep their moment.

## Decisions on the way

- The admin area is a page of its own now and loads nothing of the old scripts: 293 instead of 485 KB of JavaScript for the first view, each
  further view when it is opened. A view that breaks or cannot be loaded says so and leaves the menu working. It shares the style sheets of
  the student app (cards, icon font), so both keep one look.
- The admin area is written in Arabic. A trainer who had chosen English for the site got it from left to right; that is fixed.
- `uifixes` checked that the old page names fields that somebody puts into it. It checks the real list of students now, and found 187 fields
  without a name in the old page (not in the new one).
- The games keep their old style sheets (`arcade.css`, `lod.css`, `life.css`, `flight.css`, `kurier.css`, `kingdom.css`): about 90 KB of drawings, scenes and
  animations. Writing them again as Tailwind classes would change how a finished game looks and moves and gain nothing. This is the one
  exception from "Tailwind only". What was added is Tailwind.
- The rules of the games are kept apart from their screens and tested on their own (`tests/unit/arcade*.test.ts`). The street of Kiez-Kurier can be
  ridden there from beginning to end without a picture.
- `krone.js` plays Der Krone nach from the first order to the last (13 orders, 24 tasks on the islands, three sieges, two duels, a reload). Both 3D
  games share one `three` file from npm (489 KB; the old copy had 670 KB). A saved realm of the old game is read as it is.
- New browsers return a promise from `scrollTo` and `scrollIntoView`. `useEffect(() => x.scrollTo(0, 0))` then breaks the page, because React takes
  the promise for a function that cleans up. Write `void` or braces.
- The arcade had scripts of its own for a warm-up of earlier words. The part of `practice` that called them directly moved to the unit tests.
- The trial page `/trial/` is generated from the reader of the books site (`10_platform/tools/build_trial.py`). It stays with the books site and
  is not migrated here.

## Next parts

The public pages, and last the remaining API, each compared old against new.
