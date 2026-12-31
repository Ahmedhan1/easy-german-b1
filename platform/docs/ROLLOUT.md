# Going live, and going back

Nothing here has been done. Production still runs the existing site only. Every step needs the owner's approval.

## What changes in production

| Part                     | Today                                | After going live                                                                                      |
| ------------------------ | ------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Website                  | Pages project `dabeideutsch`         | Worker `dabei-platform` (`platform/src/edge/index.ts`); no code of the old Worker is in it            |
| Database                 | D1 `dabei`                           | the same database, plus the tables and indexes of `migrations/`; no existing column or row is changed |
| Voices                   | in every deployment                  | R2 bucket `dabei-media`, uploaded once (`bun run media:sync`)                                         |
| Large PDFs (paid)        | in every deployment                  | R2 bucket `dabei-papers`, which never gets an address of its own                                      |
| Uploads, licences, books | R2 `dabei-uploads`, KV, books Worker | the same                                                                                              |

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

1. Add a production configuration: the bindings of `10_platform/wrangler.toml` including `AI`, the two buckets the old site does not have
   (`MEDIA` = `dabei-media`, `PAPERS` = `dabei-papers`; both are filled), the variables of `wrangler.jsonc`
   without the test keys, `PUBLIC_ORIGIN=https://dabeideutsch.com`, `LEGACY_COOKIES=keep`. Leave out `STANDBY`, `MAIL_MOCK` and `AI_MOCK`.
2. Set the same secrets as the Pages project. `SECRET` must be identical, otherwise everybody is signed out.
3. Apply `migrations/` to `dabei`. The files only add tables and indexes, and can be tried on a restored copy first.
4. Deploy to a `workers.dev` address and run the read-only live checks against it (`12_ops/release/verify_live.sh`).
5. Open the start page, `/account/` and one signed-in page there. The first request after a release checks the tables once
   and needs more database queries than later ones.
6. The corrected articles of the daily reading: copy `mag/ehrenamt-A2-2-b8d9635e.mp3` from the bucket `dabei-staging-uploads` to `dabei-uploads`,
   then `python3 10_platform/tools/mag_load.py > mag.sql` and `wrangler d1 execute dabei --remote --file mag.sql`. Articles already published stay as they are.
7. Move the domain `dabeideutsch.com` from the Pages project to the Worker.
8. Watch errors, CPU time and sign-ins for a day.
9. A week later, when nothing has to be taken back: give the recordings an address of their own. Connect `voice.dabeideutsch.com` to the bucket
   `dabei-media` (a new DNS entry; costs nothing), first make sure that no PDF is left in it, and build with
   `VITE_VOICE_HOST=https://voice.dabeideutsch.com`. A recording then costs no Worker request, about half of all requests. When the address does not
   answer, the page asks the Worker as before.

## Going back

Moving the domain back to the Pages project is enough. No data has to be restored:

- `LEGACY_COOKIES=keep` hands out the old cookie next to the new one, so nobody is signed out.
- `users.pass` is still the reference for passwords. Changes made while the new site was live are in it.
- The old site does not read the `auth_*` tables. They can stay.

A single bad release of the Worker is undone with `wrangler rollback`.

What has been tried:

- On staging, 28 December: back to an older version and forward again. Each took seconds; all five roles could sign in, and sessions
  from before stayed open in both directions.
- `tests/unit/auth.test.ts`, "the way back to the existing site": a sign-in from the new site is accepted by the existing Worker alone, and so is
  the password after it has been strengthened.
- **Not tried:** moving the domain itself. That needs production.
  Time Travel restores the database to a minute of the last days. It also undoes everything customers did since, so it is only for damaged data.

## The books site (`easygerman-a1`), a release of its own

Independent of the move above, before or after it. Until then the students' books still open YouTube for a time in the film and still have the faults listed in [QUALITY.md](QUALITY.md).

1. What changes: the reader (times play inside the page) and the corrections in `05_digital/scale/src/book-fixes.js`. The Worker applies them when it hands out a chapter; the stored books in KV stay as
   they are, and no licence, progress or past result is touched.
2. The commit needs the status `full-check` (workflow `Check and deploy`). The platform regression runs the checks of the books that need no live data; the other book suites run only there.
3. Run `Deploy validated commit` with `deploy: books` and `upload_i18n: false`. It notes the running version first and goes back to it by itself when the check of the live site fails.
4. Open one chapter as a student: a time in a question plays inside the page, and a saved exercise is still there.

Going back: `wrangler rollback 50c7bb97-7520-47ca-b628-9a3831b04d1c --name easygerman-a1` (the version of 27 December, in use on 31 December). Not tried, because that needs production.

## After a quiet month

1. Set `LEGACY_COOKIES=drop`.
2. Remove `/voice` and the large PDFs from Git, and the media steps from the old release workflow.

## Limits

- **Password hashing.** New hashes use 100,000 rounds (20,000 before). That costs CPU time at sign-in only. The Workers Free plan
  allows 10 ms of CPU per request; this account is on the Free plan (December 2026), and
  production already reached that limit 91 times on one day. The plan stays and the hashing is not weakened, so this risk remains: of about 75,000 requests to staging on 28 and 29 December
  none was stopped, although one in ten used more than 10 ms, but Cloudflare does not promise that. Google sign-in does not need this time.
- **Queries.** The Free plan allows 50 D1 queries per request. `tests/d1_budget.js` checks the heaviest screens (46 at most). The
  very first signed-in request after a release checks the tables as well and needed 61: open one yourself before moving the domain.
- **Students at the same time.** 500 who arrive within half a minute and really work ran without a failure, 750 with one refused request in a thousand, 1,000 were too many ("D1 DB is
  overloaded"). In a slow quarter of an hour of the database service even 500 were too many. Written rows end the day first, at about 3,400 visits (calculated) for production, staging
  and books together. See [VERIFICATION.md](VERIFICATION.md).
- **No load tests on the days of the move.** Staging uses the same daily allowance as production.
- **Voices.** On Pages they are free static files. Behind the Worker each play that is not in the browser's cache is one Worker
  request and one R2 read. An address of their own removes the Worker request: step 9 above. The games send up to 12 spoken lines in one answer.
- **Sessions** are read from the database at most every five minutes per browser. Signing out on all devices and a changed password
  still take effect at once, because the account is read with every request.

## What is left of the old code

Nothing that runs. `10_platform/public/_worker.js` and its scripts stay in the repository as the way back and for the tests that compare both servers.
