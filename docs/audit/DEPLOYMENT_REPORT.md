# Deployment report — end-to-end audit release

**Result: not deployed.** The release gates passed, but the deploy was refused by the infrastructure at the first upload step. Production was **not changed** and still runs commit `2adaf13b81` (deployed 2026-12-06).

## Release candidate

| Item | Value |
|---|---|
| Repository | `ahmedhan1/easy-german-b1` (private, authoritative). Nothing was pushed to `dabei-deutsch`. |
| Branch | `claude/peaceful-hopper-z1wh4p` |
| Release commit | `aa7b6f6dbc5e32ecd5adc18e4595d6b6d760d2a7`, pushed; the remote branch equals the local one |
| Tested commit | `06616237`. Its product code is identical to `aa7b6f6d`: `git diff 06616237..aa7b6f6d` touches only tests, reports and evidence |
| Live before | Pages `dabeideutsch` deployment `62e9bbb9` (commit `2adaf13b81`); Pages `easydeutsch` `9eaa4f50` (`2adaf13b81`); Worker `easygerman-a1` version `cb621eba` (2026-12-06) |

## Release gates

| Gate | Result | Evidence |
|---|---|---|
| Regression and new tests | **68 tests: 67 passed; `apisweep` failed on a test bug (session cookie lookup), fixed, rerun 15/15** | `evidence/release/regression_part1_summary.md`, `regression_part2_summary.md`, `apisweep_rerun_summary.md` and the run logs |
| Fast check (syntax, asset versions, unit tests, type check) | passed | `12_ops/check/fast_check.sh` before every commit |
| Security | API sweep: 92 routes × 5 roles, 579 calls, 0 wrong grants; forged, expired, stretched and re-addressed session cookies refused; hostile input causes no server error; no stored XSS. The deployed site and books Worker have no npm runtime dependencies | `API_TEST_REPORT.md`, `SECURITY_AUDIT.md` |
| No critical open defect | no product defect of severity Critical or Blocker is open. ENV-01 (CI billing) is a Blocker of the pipeline, not of the product. The open High items are owner decisions or blocked (COM-01/02 wording, CI-05 merge, BOOK-01 voices) | `DEFECT_REGISTER.csv` |
| Protected content stays private | `publicsync` 11/11; nothing synced to the public mirror in this cycle | release regression part 1 |
| Rollback prepared | yes: recorded IDs of the live Pages deployments and Worker version; script with the Pages rollback API and `wrangler rollback` | see below |
| Database | additive only. `exam_attempts`, `arcade_best`, `life_state`/`life_log` and `arcade_runs.srv` are created by the code on first use. No migration has to run first, and no row is changed | `DATABASE_INTEGRITY_REPORT.md` |
| No students taking exams | checked read-only right before the deploy (2026-12-12 15:51 UTC): last student seen 2026-12-11 23:08, 0 in the last 30 minutes, 0 exams in the last 2 hours | production D1, SELECT only |

## What happened

The deploy followed `.github/workflows/deploy.yml` step by step from a clean worktree of the release commit, because GitHub Actions cannot start jobs (ENV-01).

1. `stage_from_kv.py`: built `dist`, 4,351 files, 23 books. Production KV was only read.
2. Book voices: none stored in R2 (BOOK-01/02; the books keep the platform voice).
3. **Books Worker (`wrangler deploy`): failed.** Wrangler found 6 new or changed static files. The asset upload `POST /client/v4/accounts/…/workers/assets/upload` was answered `401 Unauthorized` five times.

   **Cause (DEP-06):** this cloud session reaches the Cloudflare API through a proxy that adds the saved API token to every request to `api.cloudflare.com`. The asset upload must carry the short-lived upload token that Cloudflare issued for this upload session; the proxy replaces it, so Cloudflare refuses the upload. Pages uploads use the same mechanism, so the books Pages project and the website would fail in the same way.
4. The script stopped at step 3, so no further step ran. The Worker version list shows no new version, the live Worker is still `cb621eba`, and both Pages projects are still on `2adaf13b81`. The release worktree and its staged `dist` were deleted.

Not attempted, so as not to change anything without approval: storing the Cloudflare token differently, changing the environment's network settings, making a repository public, or buying Actions minutes.

## How the owner can release this commit

Either of these deploys exactly the tested code. Both use existing infrastructure; neither changes DNS, secrets, prices or Stripe.

**A. From a computer with `wrangler login` (about 10 minutes).** Run from the repository root at commit `aa7b6f6d`:

```bash
git fetch origin claude/peaceful-hopper-z1wh4p && git checkout aa7b6f6dbc5e32ecd5adc18e4595d6b6d760d2a7
(cd 05_digital/scale && python3 stage_from_kv.py)
(cd 05_digital/scale && npx wrangler@4 deploy)
(cd 05_digital/scale/pages && cp _worker.js _routes.json ../dist/ && npx wrangler@4 pages deploy ../dist --project-name easydeutsch --branch main --commit-hash aa7b6f6dbc5e32ecd5adc18e4595d6b6d760d2a7)
(cd 10_platform && bash tools/arcade_r2.sh --remote)
(cd 10_platform && npx wrangler@4 pages deploy --project-name dabeideutsch --branch main --commit-hash aa7b6f6dbc5e32ecd5adc18e4595d6b6d760d2a7)
rm -rf 05_digital/scale/dist
```

**B. Through GitHub Actions** once ENV-01 is solved: the workflow «Deploy validated commit» with `sha = aa7b6f6d…`. The workflow also requires a `full-check` commit status, which only CI can set.

Or connect a computer to a session, and Claude can run route A there.

## After a deploy: live verification (prepared, not run)

These read-only checks need no login and write nothing. Each fixed defect is checked by its content, not by the deploy message. Run against today's production (`2adaf13b81`), all fix checks fail as expected, so the checks can tell the two versions apart.

| Check | Expected after the release |
|---|---|
| Pages API: production deployment commit of `dabeideutsch` and `easydeutsch` | `aa7b6f6d…`, status success |
| `/`, `/app/`, `/admin/`, `/account/`, `/shop/`, `/contact`, `robots.txt`, `sitemap.xml` | 200 |
| `/api/me`, `/api/admin/students`, books `/api/progress`, `/api/words` as a visitor | 401/403 |
| `books…/band2/app.js?v=<patch_app hash>` and band 13 | contains `S._who` (SYNC-01) and `before_watch \|\| []` (BOOK-03) |
| `books…/_dabei/kursbuch.js`, `reader.js` | contain the owner tag `":who"` (SYNC-01) |
| books HTML | `Content-Security-Policy` header (SEC-04) |
| `/app/learn.js` | contains `starterNone` (UI-15) |
| `/admin/` | contains the PERF-04 field naming |
| Security headers on the site | HSTS, nosniff, CSP |

Then signed in with a test licence (not a customer's): write a note in a book, reload, sign out, sign in with a second test licence on the same browser and check that nothing is shown (SYNC-01).

## Rollback (prepared, not needed)

```bash
# Pages: back to the deployments recorded before the release
POST /client/v4/accounts/<account>/pages/projects/dabeideutsch/deployments/62e9bbb9-dffe-4d66-ac52-4876b866b6d1/rollback
POST /client/v4/accounts/<account>/pages/projects/easydeutsch/deployments/9eaa4f50-ee4a-489d-ab17-5b210b7d6eeb/rollback
# Worker
npx wrangler@4 rollback cb621eba-f771-483e-a0b6-d0e814b8ce22 --name easygerman-a1
```

The database needs no rollback: the new tables are additive, and the old code ignores them.
