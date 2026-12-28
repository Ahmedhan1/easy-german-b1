# Recovery and handover

For the next person or agent: read this first, then [MIGRATION.md](MIGRATION.md) (state of every area), [VERIFICATION.md](VERIFICATION.md) (results) and [ROLLOUT.md](ROLLOUT.md) (going live, going back).

## Where the work is

| What                          | Where                                                                                                                                    |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Migration, first agent        | `claude/sleepy-heisenberg-506qp9`, last commit `768345ff0` (28 December 2026, 03:49 UTC): 40 commits ahead of `main`, none behind        |
| Continuation                  | `claude/ecstatic-albattani-fnxsgm`, started from that commit by fast-forward                                                             |
| `claude/modest-newton-xiq6q4` | identical to `main` (`db406ce7e`). Nothing is left to recover from it                                                                    |
| Production                    | Pages project `dabeideutsch`, deployment `79518d25`, commit `29ed8e7d0`. `main` has one later commit, with documents and test tools only |
| Staging                       | Worker `dabei-staging`; every push of the continuation branch that touches `platform/` or the site deploys to it                         |

`main` got three more commits on 28 December (chat of the student for the trainer, no notice about slow saving). They are merged here (`ceb0f164c`).

**Checkpoint to go back to:** `768345ff0`.

## Second brief: the server, on the Free plan (from 28 December 2026, 19:00 UTC)

Decisions of the owner: move the whole server, beginning with the arcade; stay on Cloudflare's Free plan without any new cost; cut preview and
staging off from production; make the repository private once everything that depends on it is known to go on working.

| Step                                     | State                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Arcade API and chapter files             | moved: `src/arcade`, `src/api`. Unit tests play all 69 episodes against the old and the new server and compare answers and data. One step of a story: 4 ways to the database instead of 16; one file: 1 instead of 9                                                                                                                                                                                                        |
| Daily reading, saved words               | moved: `src/reading`. The pipeline that writes the texts stays in the old Worker; it still answers until the texts of a day are published                                                                                                                                                                                                                                                                                   |
| Messages, notices, corrections, ranking  | moved: `src/messages`, `src/notes`, `src/progress/ranking.ts`. New migration `0002`: only tables the old Worker creates itself at first use                                                                                                                                                                                                                                                                                 |
| Course, plan of the days, saved progress | moved: `src/course`, `src/plan`, `src/progress`. Compared in 21 unit tests with random students in 9 packages.                                                                                                                                                                                                                                                                                                              |
| Start of the app, homework list          | moved: `src/account`, `src/homework`, `src/exams/standing.ts`. The account and everything its first screen needs come in one batch: 1 way to the database instead of 7 or 8 (counted in the memory database, with the cookie of a returning visitor). D1 counts a batch as one of the 50 queries a request may make. The weekly mail to parents is looked for with one query; the old Worker is called only when one is due |
| Handing in homework, marking with AI     | moved: `src/homework`, `src/marking`, `src/ai`, `src/interview`. Compared with a scripted language model: both servers ask it the same questions and give the same marks, points and rows. Handing in a text: 3 ways to the database instead of 25. Known difference: a unit of Train to Hire that does not exist (`b1-09`) is refused instead of stored                                                                    |
| Exam of a level                          | moved: `src/exams`; the questions with their answers are in `src/exams/bank.json`, inside the Worker and never public. All 15 forms compared with the old server. Result, certificate, points and next level are stored together or not at all. Two corrections: a start clicked while the exam is marked cannot open a second one, and a recording of somebody else is refused                                             |
| Live sessions, files, official results   | moved: `src/sessions`, `src/files`, `src/exams/official.ts`, `src/plan/sessions.ts`, `src/homework/hire.ts`. One batch decides about a booking, so a last place goes to one student. Correction of the row above: before the first day of a subscription the exam can be looked at again, only starting it is refused, as with the old server                                                                               |
| Preview of the Pages project             | has the staging database, uploads and licence store since 28 December 19:20 UTC; production compared before and after, unchanged. `10_platform/wrangler.toml` says the same. There were no preview deployments. Its secrets are still copies of production's                                                                                                                                                                |
| Private repository                       | **not switched.** On GitHub Free a private repository gets $12 of Actions a month (about 2,000 Linux minutes) and 500 MB of artifacts; then runs stop, the daily backup included. One full regression needs 351 minutes, and 4 GB of artifacts are stored                                                                                                                                                                   |
| Next                                     | family and parents, account and placement, books and videos, public forms, AI and simulators, shop administration, admin area, sign-in                                                                                                                                                                                                                                                                                      |

How a group moves: write `src/<group>/`, add it to `src/api/app.ts`, compare with `compareWorkers` of `tests/unit/two-workers.ts` (old and new Worker side by
side, in memory; `tests/unit/plan-api.test.ts` is an example), then run the existing suites of the group. Suites that change the same settings must run one after
the other.

## Checked again on 28 December 2026, not taken over from the reports

| Claim                               | Result                                                                                                                                                                                                     | How                                                                     |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Concurrency fix                     | on `main` **and in production** (`6cd17e66b` is an ancestor of the deployed commit)                                                                                                                        | `git merge-base --is-ancestor`                                          |
|                                     | the error is reproduced with the Worker before the fix, and gone with today's                                                                                                                              | `tests/unit/concurrency.test.ts`                                        |
| Better Auth shared between requests | safe: kept only after its start has finished                                                                                                                                                               | reading `src/auth/gateway.ts`, same test                                |
| "10,500 of 15,370 files uploaded"   | out of date: the upload is complete                                                                                                                                                                        |                                                                         |
| Media in R2                         | 17,423 files = 17,415 recordings + 8 PDFs, 335,488,958 bytes, all identical to Git. (17,366 was the count of an earlier day)                                                                               | MD5 of every file against the bucket, both lists reduced to one SHA-256 |
| Media bucket not public             | no r2.dev address, no domain                                                                                                                                                                               | Cloudflare API                                                          |
| Staging separate from production    | own D1, KV and upload bucket. Shared by intention: `dabei-media`, which the Worker only reads                                                                                                              | bindings of the deployed Worker                                         |
| Lint, types, Knip, unit tests       | pass (130 of 130)                                                                                                                                                                                          | run locally on `768345ff0`                                              |
| Full regression                     | `2b62547fc` passed completely. `02fd89a24`: 7 of 8 shares; `ds_sweep` found a link 27 px high in the exam training (fixed)                                                                                 | GitHub Actions                                                          |
| Full regression, continuation       | `ba13acc9d`: all 8 shares passed, `ds_sweep` included                                                                                                                                                      | GitHub Actions run 52230692557                                          |
| "30 of 30 browser tests passed"     | true, but without the tests for subscribers: those need an administrator password and were skipped on every run. They now run in the regression (`10_platform/tests/e2e_platform.mjs`), 112 of 112 locally | GitHub Actions, local run                                               |
| Secrets in the repository           | none found; the matches are examples and test values                                                                                                                                                       | pattern search over the tracked files, not over the history             |

## Working on it

- After `bun run build`, restart `scripts/start-local.ts`: it keeps the list of files it started with. A suite whose log says `NEW SITE NOT
  TESTED` was shown the old views and counts as failed.
- A push starts the staging deploy; the regression runs only with `[regression]` in the commit message, and a new one stops the one in progress.

## Open for the owner

1. **The repository is public.** Everything in it, course content included, can be read by anybody.
2. The preview environment of the Pages project `dabeideutsch` has staging data now, but its secrets are still copies of production's; the preview of `easydeutsch`
   calls the production books Worker. Do not deploy a branch preview of either.
3. **Workers plan.** On the Free plan (10 ms CPU) a sign-in with 100,000 PBKDF2 rounds is over the limit. See "Limits" in ROLLOUT.md.
