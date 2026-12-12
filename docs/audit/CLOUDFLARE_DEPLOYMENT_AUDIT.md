# Cloudflare and deployment audit

Date: 2026-12-11. Everything here was measured read-only (GitHub REST API, `curl -I` against production, Cloudflare API with the saved token through the session proxy). Nothing was deployed, and no DNS, zone setting or secret was changed.

## 1. What runs where

| Part | Cloudflare product | Source | Deployed by |
|---|---|---|---|
| dabeideutsch.com (site, student app, admin, API) | Pages project `dabeideutsch`, advanced mode (`public/_worker.js` handles every request) | `10_platform/public` (= `dabei-deutsch/site`) | `easy-german-b1` workflow *Check and deploy*, or `dabei-deutsch` workflow *Deploy dabei Deutsch website* |
| Database | D1 `dabei` | lazy `CREATE TABLE IF NOT EXISTS` in the worker; `10_platform/migrations/*.sql` kept as the record | worker on first use |
| Uploads, PDFs | R2 `dabei-uploads` | — | — |
| Licences | KV `LIC` | — | admin |
| Books content | KV `BOOKS` | `dabei:*` keys | build scripts |
| books.dabeideutsch.com | Worker with static assets | `05_digital/scale` | *Check and deploy* (books) or `dabei-deutsch` *Deploy books* |

## 2. Why a deploy takes so long (CI-04)

Timings come from the GitHub jobs API. Run 47860495001 (2026-12-07):

| Job | Start | End | Duration |
|---|---|---|---|
| check (`12_ops/check/full_check.sh`, 55 tests one after another) | 15:57:59 | 17:23:18 | **85 min** |
| voices (`book_voice.py --minutes 170`, Piper on the CPU) | 15:57:59 | 18:49:49 | **172 min** |
| deploy (`needs: [check, voices]`) | waited until 18:49 | skipped (check failed) | — |

Successful site-only runs (47662069851, 47553840474) took 84 min and 68 min of checks before a deploy of about 3–6 min. The `dabei-deutsch` deploy workflows take about 30 s (site) and 2 min (books), because they deploy without tests.

So the bottleneck is not Cloudflare. It is (a) the sequential 85-minute test suite and (b) the deploy waiting for the voice recorder.

## 3. Why CI stopped (ENV-01): Actions minutes

Since 2026-12-11 every job ends after about 4 s with *"The job was not started because recent account payments have failed or your spending limit needs to be increased"*.

`easy-german-b1` is **private**, so its minutes count against the account's included minutes. Here is the sum of all job durations, each rounded up to the minute as GitHub bills them:

| Month | Minutes | Biggest consumers |
|---|---|---|
| 2026-11 | 67 | caption panel 48 |
| 2026-12 (to the 11th) | **2,056** | `check` 1,707 (83 %) · `voices` 174 · `pdfs` 136 · `deploy` 35 |

GitHub Free includes 2,000 private-repository minutes a month (Pro includes 3,000). December's usage passed 2,000 just before the jobs stopped. That points strongly to the cause: the included minutes ran out and the account has no working payment method or spending limit. I cannot read the account's billing page from this session (the API is limited to the repositories), so the owner should confirm it under *Settings → Billing and plans*. I did not make the repository public to get around this; that was forbidden.

## 4. Caching (DEP-01, DEP-02, KB-02)

| URL | `_headers` asks for | Production sends | Effect |
|---|---|---|---|
| `/app/` (HTML) | `max-age=0` | `max-age=0`, DYNAMIC | fresh |
| `/app/app.js` | `max-age=0, must-revalidate` | **`max-age=14400`** | old app for up to 4 h after a deploy |
| `/learn/voice.json` | `max-age=0` | `max-age=0` | fresh (JSON is not a cached extension) |
| books `/_dabei/reader.js`, `/_dabei/kursbuch.js` | none | `max-age=14400` | old reader for up to 4 h |

Cause: the zone's *Browser Cache TTL* (4 h) raises any lower origin value for file types Cloudflare caches by default (.js, .css, images). HTML and JSON are not affected.

**Fixed in the repository (DEP-01):**
- `10_platform/tools/stamp_assets.py` gives every local script and stylesheet in the 34 HTML pages a content version (`app.js?v=<sha256[:10]>`). The pages themselves are never cached, so a deploy is live on the next page load.
- `tests/assetstamp.mjs` makes the full check fail when a stamp is stale.

The other fix would be zone setting *Browser Cache TTL → Respect existing headers*. I did not change it: it is a critical zone setting and needs the owner's approval.

**Open:**
- DEP-02: the books Worker needs the same version on its two script URLs (`src/worker.js` lines with `/_dabei/reader.js` and `/_dabei/kursbuch.js`).
- KB-02: course-book MP3s are cached for 1 day under their track number, so a replaced recording stays stale for a day.

## 5. Security headers (production, `curl -I`)

dabeideutsch.com sends HSTS (1 year, includeSubDomains), CSP, X-Frame-Options SAMEORIGIN, nosniff, Referrer-Policy, Permissions-Policy and COOP `same-origin-allow-popups`; all of these are correct. The CSP keeps `'unsafe-inline'` for scripts because the pages use inline scripts; removing it means moving those scripts into files. books.dabeideutsch.com has no CSP (SEC-04).

## 6. Release process (CI-05)

Every production deploy since 2026-12-04 was dispatched from `claude/focused-bell-p1psh4`, not from `main`. `main` is 83 commits behind what is live, so a rollback "to main" would undo a week of fixes. Recommendation: review that branch together with this one, merge to `main`, and deploy only from `main`.

## 7. Proposed pipeline change (not applied; needs owner approval)

I changed no workflow. Actions cannot run (ENV-01), so a workflow change could not be tested, and the brief treats pipeline changes as high-risk. The proposal:

1. **Split the full check into 4 parallel shards.** Use a `matrix: shard [1..4]` that calls `full_check.sh --shard N/4`. The option is now in the script and verified: the 4 shards run 14 + 14 + 14 + 13 = all 55 tests exactly once, and each shard starts its own local servers. Every test still gates the deploy, so the suite is not weakened. Estimated wall time, not measured: about 25 min instead of 85; total minutes rise by roughly 4 × 4 min of setup.
2. **Stop waiting for the voices job.** Change to `needs: [check]`. The voices job uploads its output to R2/KV itself when it finishes, and the books read the map from there. The deploy then takes about 30 min. As a side effect it fixes BOOK-01, because voices would no longer be lost whenever a test fails.
3. **Save minutes.**
   - Run the full check locally before dispatching; `bash 12_ops/check/full_check.sh` runs on any machine with the Cloudflare token (it reads the books KV read-only), as this audit showed.
   - Dispatch only the deploy (`tests` input = a short smoke list) when the local full check passed at the same commit, and keep the report as evidence.
   - Record book voices on a local machine (`book_voice.py`) instead of the 172-minute CI job.
4. **Not recommended after all: deploying the site from the public `dabei-deutsch` repository.** Its minutes are free, but it cannot hold the subscriber lesson files: they must stay private, and they already leaked there (SEC-05, SECURITY_AUDIT.md). The public repository can still deploy the books Worker, whose content lives in KV.

The owner should choose between 1+2 (faster, uses more parallel minutes) and 3 (saves minutes).

## 8. Development cycle 2 (2026-12-12): what changed

| Item | Status | Detail |
|---|---|---|
| §4 DEP-02, KB-02 | **Fixed in code** (`fe533335`) | Both reader script URLs carry the same content hash (`src/assetv.js`, written by `tools_stamp_reader.py`; `--check` in the fast check). Course-book audio is sent with ETag + `no-cache` and answers 304, so a replaced track is heard at once while unchanged tracks cost no download |
| §7.1 shards | **Implemented** (`943a723a`) | `check` matrix with input `shards` (4 by default; 1/6/8 possible). Shards are balanced by measured duration (`12_ops/check/durations.tsv`, LPT). clickall is split in 4 parts, which was the long pole. With the measured durations: 4 shards 20.8 min of test time, 6 or 8 shards 14.9 (floor: clickall part 1). Measured locally, run one after another: 28.9 / 26.0 / 17.9 / 21.8 min per shard including setup. A `gate` job sets the commit status `full-check` |
| §7.2 voices | **Implemented** | `book-voices.yml` runs on its own and uploads to the private R2 bucket `dabei-uploads/build/book-voice/`. The deploy no longer `needs` it |
| deploy | **Implemented** | `deploy.yml` (reusable + manual). It refuses a commit without a successful `full-check` status and runs only in `ahmedhan1/easy-german-b1`, never from the public mirror |
| fast check | **Implemented** | `fast-check.yml` + `12_ops/check/fast_check.sh`: syntax, stamps, unit tests, type check, public sync safety. About 11 s locally on every push (docs-only pushes are skipped) |
| §6 CI-05 | Open (owner) | Deploys still come from a feature branch; merge and release from one branch |
| ENV-01 | **Blocked** | Actions billing. Nothing above was run in CI. Each change was checked with actionlint (0 findings), a local run of the same scripts and a simulated shard split |

Wall-time estimate (not measured in CI):

| | Before | After |
|---|---|---|
| Check | 68–84 min, measured from the API | ~21 min + ~4 min setup with 4 shards |
| Deploy | 3–6 min, measured | Unchanged; no longer waits for voices |

Billed minutes per release rise by about 3 × 4 min of setup. With the fast check alone a push costs about 1–2 minutes.
Every test still gates a deploy; no test was removed.
