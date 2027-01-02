# Going live, and going back

Nothing here has been done. Production still runs the existing site only. Every step needs the owner's approval.

## What changes in production

| Part                     | Today                                | After going live                                                                                                            |
| ------------------------ | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Website                  | Pages project `dabeideutsch`         | Worker `dabei-platform` (`platform/src/edge/index.ts`) with Durable Objects for the API; no code of the old Worker is in it |
| Database                 | D1 `dabei`                           | the same database, plus the tables and indexes of `migrations/`; no existing column or row is changed                       |
| Voices                   | in every deployment                  | R2 bucket `dabei-media`, uploaded once (`bun run media:sync`)                                                               |
| Large PDFs (paid)        | in every deployment                  | R2 bucket `dabei-papers`, which never gets an address of its own                                                            |
| Uploads, licences, books | R2 `dabei-uploads`, KV, books Worker | the same                                                                                                                    |

The Pages project stays in place with its last deployment. That is the way back.

## Before

1. The owner has reviewed the staging copy and agreed in writing.
2. `Platform staging` and `Platform regression` are green for the exact commit.
3. The daily backup (`dr.yml`) of that day is green. It restores the dump and compares every table **on Sundays only**: start it by hand with
   `standby` for the day of the release. Its schedule reads the tool from the branch `claude/modest-newton-xiq6q4`, so do not delete that branch.
4. Note a Time Travel bookmark: `wrangler d1 time-travel info dabei`.
5. `bun run media:check` reports no missing file.
6. The account stays on the Free plan (decision of the owner, 28 December 2026). Read "Limits" below: what they mean on a busy day.

## Going live

Everything is in the workflow `Platform production` (`.github/workflows/platform-production.yml`) with the configuration `platform/wrangler.production.jsonc`. It is started by hand
on the working branch, one step after the other. Everything but `check` asks for the words `GO LIVE`.

1. `check` reads only: the regression, staging and the backup are green, the build is complete, the token may do what is needed. It can be started at any time.
2. `prepare` adds the new tables and puts the Worker `dabei-platform` on its own address, `https://dabei-platform.gymio-lic.workers.dev`. Visitors see nothing of it.
   The first time it stops and names the secrets that are missing. Enter them in Cloudflare (Workers, `dabei-platform`, Settings, Variables and Secrets) and start it again:
   - `ADMIN_PASSWORD`: the password of the admin area. Production has none saved in its settings, so without this nobody gets in with the password alone.
   - `TURNSTILE_SECRET`: Cloudflare, Turnstile, "dabei Deutsch", secret key.
   - `SECRET` is made by the workflow. **Nobody signs in again**: for a browser that is signed in at the old site, the new one asks the old one once whose cookie it is, and opens a session of its own
     ([SIGN_IN.md](../../docs/ops/SIGN_IN.md)). There is nothing to do for it. The step `check` makes sure that the old site answers at `dabeideutsch.pages.dev`.
   - `GEMINI_API_KEY` and `GROQ_API_KEY` only if they are not saved in the admin area under the keys of the language models (production has saved keys there; look before opening).
     Also add `dabei-platform.gymio-lic.workers.dev` to the hostnames of the widget "dabei Deutsch" (Cloudflare, Turnstile): signing in to the admin area and registering need the bot check, and
     on 31 December it was allowed on the present addresses only. Google sign-in works on `dabeideutsch.com` only and cannot be tried here.
3. Open the start page, `/account/` and `/admin/` on that address and sign in. It works on the real database. **The sign-in to `/admin/` has to succeed before `open`**: it shows that both secrets are right.
4. `open` puts a route `dabeideutsch.com/*` in front of the old site. No domain, DNS entry or certificate is moved. If a check of the live site fails, the route is taken away again by itself.
   Then it gives the regular work (topic of the day, reminders before a live lesson, cleaning) to the new Worker: one row of `service_state` changes its name. Until then the timer of the books
   site starts that work, but a Worker cannot reach a route on its own domain ([Cloudflare](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#global-fetch-strictly-public)):
   it would have gone on starting it on the old site. `back` gives it back. Then it loads the corrected articles of the daily reading; articles already published stay as they are. `www` goes on leading to `dabeideutsch.com` by a rule of the domain.
5. Watch errors, processor time and sign-ins for a day. After ten minutes the row `tick` in `service_state` has a new time.
6. The new packages and prices (`docs/business/PRICING.md`) come with the release, because production has no packages of its own. The prices of the
   builder and some texts of the start page are rows of the settings: `bun scripts/price-change.ts <folder> <day>` writes `apply.sql` and `rollback.sql`.
   With the word of the owner, and right after `open`: `wrangler d1 execute dabei --remote --file <folder>/apply.sql`. Without it the builder keeps the
   prices of 2026 and a package put together costs less than the ready one. The same way `rollback.sql` takes it back. The step `back` above brings
   the old prices of the packages back by itself, but not the rows: run `rollback.sql` then, too.
7. The recordings need no step of their own: the build asks (`scripts/voice-host.ts`) whether the old site on `dabeideutsch.pages.dev` serves them and
   then takes them from there. They are static files of Cloudflare Pages: free, without a limit, and no request of the Worker, which saves about half of
   all requests. When that address does not answer, for the build or later for one student, the Worker serves them as before. So the Pages project
   `dabeideutsch` stays deployed, also when it is no longer needed as the way back. The bucket `dabei-media` gets no address of its own: it still holds
   eight PDFs of paid levels.

## Going back

The step `back` takes the route away; the old site was there all the time and answers again. No data has to be restored:

- Whoever was signed in before the move still is: the new site leaves the old cookie in the browser. Only those who signed in on the new site since then sign in again once, because the two
  sites have different values of `SECRET`. Links for parents made on the new site have to be made again.
- `users.pass` is still the reference for passwords. Changes made while the new site was live are in it.
- The old site does not read the `auth_*` tables. They can stay.

A single bad release of the Worker is undone with `wrangler rollback`, but not to a version from before the Durable Objects (31 December, 02:21 UTC on staging).

What has been tried:

- On staging, 28 December: back to an older version and forward again. Each took seconds; all five roles could sign in, and sessions
  from before stayed open in both directions.
- `tests/unit/auth.test.ts`, "the way back to the existing site": a sign-in from the new site is accepted by the existing Worker alone, and so is
  the password after it has been strengthened.
- `migrations/` on an empty database with the structure of production (31 December): all five files run, and no existing table or index changes.
- `tests/unit/old-site.test.ts`: the move and the way back with the real old Worker, two different secrets and one database, for students, children, parents, trainers and the administrator.
- **Not tried:** the route itself, and the question to the live `dabeideutsch.pages.dev` (the step `check` asks it). That needs production. Cloudflare describes it as the way to test a move from Pages
  ([Migrate from Pages](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/)).
- Time Travel restores the database to a minute of the last days. It also undoes everything customers did since, so it is only for damaged data.

## The books site (`easygerman-a1`), a release of its own

Independent of the move above, before or after it. Until then the students' books still open YouTube for a time in the film and still have the faults listed in [QUALITY.md](QUALITY.md).

1. What changes: the reader (times play inside the page) and the corrections in `05_digital/scale/src/book-fixes.js`. The Worker applies them when it hands out a chapter; the stored books in KV stay as
   they are, and no licence, progress or past result is touched.
2. The commit needs the status `books-check`: run `Check and deploy` with `scope: books` and `deploy: none`. It tests a copy of the live books next to the present website and next to the new platform.
   (`full-check` also counts, but it includes every suite of the old website, which is being replaced and whose known faults make some of them fail.)
3. Run `Deploy validated commit` with `deploy: books` and `upload_i18n: false`. It notes the running version first and goes back to it by itself when the check of the live site fails.
4. Open one chapter as a student: a time in a question plays inside the page, and a saved exercise is still there.

Going back: `wrangler rollback 50c7bb97-7520-47ca-b628-9a3831b04d1c --name easygerman-a1` (the version of 27 December, in use on 31 December). Not tried, because that needs production.

## After a quiet month

1. Leave `OLD_SITE` and the Pages project as they are for 180 days after the move: that is how long an old sign-in lasts. Then remove `OLD_SITE`. Removed earlier, or with the Pages project gone,
   nothing breaks for those who have visited since the move; the others sign in once, and links sent to parents before the move stop working.
2. Remove the large PDFs from Git, and the media steps from the old release workflow. `/voice` stays, and so does the Pages project: the recordings are
   served from it.

## Limits

- **Processor time.** The Free plan allows a Worker 10 ms for a request, and more than sign-in needed more: opening the app took 19 ms (median), up to 221 ms under load. On 30 December
  Cloudflare stopped 9 requests to staging for it. Since 31 December the API answers in Durable Objects (`src/edge/desk.ts`), which may use 30 seconds; Cloudflare recommends them for
  this ([Workers limits](https://developers.cloudflare.com/workers/platform/limits/)). The Worker itself needs 1 to 4 ms. The password hashing was not weakened (100,000 rounds, 20,000 before).
- **Durable Objects on the Free plan** allow 100,000 requests and 13,000 GB-s a day; a full day of requests needs about a tenth of the time. When they are used up nothing is charged: the Worker answers itself
  again, as before 31 December. Uploads, the chat with a language model and pictures always stay with the Worker.
- **Queries.** The Free plan allows 50 D1 queries per request. `tests/d1_budget.js` checks the heaviest screens (35 at most). The first signed-in request after a release needs 14.
- **Students at the same time.** 500 who arrive within half a minute and really work ran without a failure, 750 with one refused request in a thousand, 1,000 were too many ("D1 DB is
  overloaded"). In a slow quarter of an hour of the database service even 500 were too many. Written rows end the day first, at about 4,900 visits (calculated) for production, staging
  and books together. See [VERIFICATION.md](VERIFICATION.md) and [CAPACITY_20000.md](../../docs/ops/CAPACITY_20000.md).
- **No load tests on the days of the move.** Staging uses the same daily allowance as production.
- **Voices** come from the Pages project of the old site as free static files, see step 6 above; only when it does not answer each play is a request of
  the Worker and an R2 read. The games send up to 12 spoken lines in one answer.
- **Sessions** are read from the database at most every five minutes per browser. Signing out on all devices and a changed password
  still take effect at once, because the account is read with every request.

## What is left of the old code

Nothing that runs. `10_platform/public/_worker.js` and its scripts stay in the repository as the way back and for the tests that compare both servers.
