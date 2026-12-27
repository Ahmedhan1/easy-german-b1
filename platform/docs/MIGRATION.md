# Migration report

Staging: <https://dabei-staging.gymio-lic.workers.dev>. It has its own Worker, database, licence store and buckets. Production is unchanged.
Going live and going back: [ROLLOUT.md](ROLLOUT.md).

## What was done

| Area                                                                                           | State                                                                          |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| New Worker (strict TypeScript) in front of everything                                          | done                                                                           |
| Accounts: sign-in, sessions, roles on Better Auth and Drizzle, same D1                         | done                                                                           |
| Pages `/account/`, `/account/reset/`, `/verify/` with React, TanStack Router, Tailwind, Lucide | done                                                                           |
| Voices and large PDFs in R2, outside Git deployments                                           | done                                                                           |
| Bun, Vite, Biome, Knip, Vitest, Playwright, incremental CI                                     | done for `platform/`                                                           |
| Student app, admin, arcade, shop, parents' area, public pages, remaining API                   | **not migrated**: the existing JavaScript runs unchanged inside the new Worker |

Existing passwords keep working. At the next sign-in the hash is renewed in the new table; the old one is left as it was. Existing
sessions become new ones at the next page view. A read-only check of the 13 production accounts found nothing that would not migrate
(no address used twice, no unknown password format).

## Found on the way

- **Requests could hang or fail with a 500** when two arrived at once in one Worker instance (a promise of one request awaited in
  another). Production has this fault too. The fix is in this branch and in `claude/modest-newton-xiq6q4`, not yet live.
- **The preview environment of the Pages project uses the production database and uploads.** Nothing was deployed there. No branch
  preview should be until its bindings are changed.
- **Production is on the Workers Free plan** (10 ms CPU per request) and was stopped by that limit 91 times on 27 December, some of it probably during a load test that day.
- **This repository is public**, although comments in the workflows call it private.

## Before and after

|                                         | Before                            | After                                                |
| --------------------------------------- | --------------------------------- | ---------------------------------------------------- |
| Files in one deployment                 | 19,637 (limit 20,000)             | 2,268                                                |
| Size of one deployment                  | 417 MB                            | 84 MB                                                |
| Scripts and styles of the existing site | 1,991 KiB                         | 1,607 KiB (minified)                                 |
| Push to running copy                    | 131–228 min for the full pipeline | 37 s to the staging copy; tests after it about 1 min |
| Runner time of one full check           | 463–470 min (4 shares)            | see "Tests" (8 shares, without the book suites)      |
| Local Arcade upload in the test setup   | one process per file              | one process, 5,870 files in 16 s                     |

Account page on a slow phone (4× slower processor, 1.6 Mbit/s, median of 5, empty cache):

|                 | Old    | New    |
| --------------- | ------ | ------ |
| First content   | 0.68 s | 0.65 s |
| Largest content | 2.07 s | 2.21 s |
| Script ready    | 0.72 s | 2.89 s |
| Layout shift    | 0.096  | 0.055  |
| Transferred     | 372 KB | 478 KB |

React and the router are about 110 KB compressed, more than the whole script of the old page. The page is therefore part of the HTML.
Fields can be used at once, and a form sent before the script has arrived is sent when it is there. **The new stack does not make these
pages lighter.** The gains are in deployments, maintenance and safety.

CPU time of `/api/me` on staging, 60 requests each, mixed:

|                                                            | Median | 75 %  | Over 10 ms |
| ---------------------------------------------------------- | ------ | ----- | ---------- |
| Old cookie                                                 | 6 ms   | 8 ms  | 10 of 60   |
| New session, remembered (the usual case)                   | 7 ms   | 9 ms  | 11 of 60   |
| New session, read from the database (once in five minutes) | 11 ms  | 18 ms | 36 of 60   |
| Sign-in with 100,000 rounds                                | 49 ms  | 61 ms | 8 of 8     |

Cloudflare tolerates short peaks, and none of these requests failed. The sign-in is still the reason to decide about the plan first.

Costs: R2 holds about 0.33 GB more, inside the free 10 GB. The database gets four small tables and about ten written rows per sign-in.
Nothing measured here lowers the monthly bill. The savings are runner time and the room under the file limit.

## Tests

TESTS

## Next parts

See "Not migrated yet" in ROLLOUT.md. Each part is one branch, one staging deployment and one run of the existing suites.
