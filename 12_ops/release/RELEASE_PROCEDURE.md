# Production release procedure: release `e2fa787f` (tested product code `0dc0f7c6`)

This is for a computer with a working Cloudflare login. It cannot run from the Claude cloud session: there the
asset upload is refused (DEP-06, `docs/audit/DEPLOYMENT_REPORT.md`).

## What goes live

| Commit | Role | Relationship |
|---|---|---|
| `0dc0f7c6d1d6b2258575a7c45c0d6fa86f9d8bb3` | tested product code (remediation regression: 69 tests, 63 + 6 rerun, all pass) | contains f66df7a8 (SYNC-03, SEC-08, PERF-03 fixes) |
| `e2fa787f37ed17f38f68e6e24e062e66deac9cd1` | release candidate = **the commit to deploy** | descends from 0dc0f7c6; changes only a test (clickall skips «Sign out») |
| later commits on the branch | reports and evidence | descend from e2fa787f; no deploy input changed |

Every deploy input is byte-identical (same git tree hash) in all three commits:
- `05_digital/scale/{src,reader,pages,patch_app.py,stage_from_kv.py,wrangler.toml,_headers}`
- `10_platform/{public,wrangler.toml,tools/arcade_r2.sh,arcade_media}`

`deploy_release.sh` checks all of this again before anything is uploaded. It refuses:
- a commit that is not on `origin/claude/peaceful-hopper-z1wh4p`;
- a commit that does not contain `0dc0f7c6`;
- a commit whose deploy inputs differ from `0dc0f7c6`.

It then builds and deploys from a fresh, clean `git worktree` of exactly that commit, never from your working tree.
Evidence for all of this is in `docs/audit/evidence/release/release_kit_validation.txt`.

## Route A: GitHub Actions (preferred once Actions can start jobs)

1. **Secret:** under Settings → Secrets and variables → Actions, set `CLOUDFLARE_API_TOKEN`. The token needs these permissions on account `4679bb21…`:
   - Workers Scripts Edit
   - Cloudflare Pages Edit
   - Workers KV Storage Edit
   - D1 Edit
   - Workers R2 Storage Edit
   - Account Settings Read
2. **Token check:** Actions → «Cloudflare token check» → Run workflow (read-only). Expected: `token status: active`, then one `OK` line each for the Worker, both Pages projects, D1, both KV namespaces and R2.
3. **Release:** Actions → «Check and deploy» → Run workflow on branch `claude/peaceful-hopper-z1wh4p`, deploy = `both`.
   - The full regression runs in parallel shards and writes the `full-check` status.
   - Only if every shard passes, «Deploy validated commit» runs: it records the live versions, deploys the books Worker, then checks it with `verify_live.sh --books-only`, and stops if that fails.
   - It then deploys the books mirror, the Arcade media and the website, and runs the full `verify_live.sh`, with a second try after 60 s.
   - On any failure it **rolls back automatically**: `wrangler rollback` for the Worker, the Pages rollback API for both Pages projects.
   - The job summary lists the rollback targets and the new Worker version.
4. **Behaviour checks:** `live_behaviour.cjs` with test accounts (below), from any computer; no Cloudflare login is needed.

On 2026-12-12 at 18:00 UTC, Actions still refused to start jobs: «recent account payments have failed or your spending limit needs to be increased» (ENV-01). Until that is cleared, use route B.

## Route B: a computer with `wrangler login`

## Prerequisites (one time)

1. **Tools:** git, curl, Python 3 with `requests` (`python3 -m pip install --user requests`), and Node 18 or newer (20 recommended).
2. **A clone of the private repository**, on the release branch at its latest head. The kit scripts come from the head; the deployed code comes from `e2fa787f`.
   ```bash
   git clone git@github.com:ahmedhan1/easy-german-b1.git && cd easy-german-b1    # or: cd easy-german-b1 && git fetch origin
   git checkout claude/peaceful-hopper-z1wh4p && git pull --ff-only
   git status --short          # expected: no output (the build does not use this tree, but keep it clean)
   ```
3. **Cloudflare login** in the browser, with an account that has access to account `4679bb21…` (Workers, Pages, R2, D1). No token is typed or pasted:
   ```bash
   npx wrangler@4 login
   (cd 05_digital/scale && npx wrangler@4 deployments list --name easygerman-a1 --json | tail -5)   # expected: JSON with "versions"
   ```
4. **Playwright for the behaviour checks**, installed outside the repository:
   ```bash
   npm install --prefix "$HOME/.dabei-release-tools" playwright@1.63.0
   (cd "$HOME/.dabei-release-tools" && npx playwright install chromium)
   export NODE_PATH="$HOME/.dabei-release-tools/node_modules"
   ```
5. **Test accounts.** Only test data is written. Real students' data is never touched.
   - `LIC_A`, `LIC_B`: two **standalone test licences** of the books. Requirements:
     - not bound to a platform account (no `dabei:user:` note), because bound keys cannot be typed in;
     - all books;
     - at least 3 free device slots each.

     Before the check, the script saves both licences' book data (progress of bands 1, 2 and 11–16, and their saved words) and puts it back afterwards.
   - `APP_LOGIN`, `APP_PASSWORD` (optional): a **test student** of the website (`is_test`) with an **A1-only plan**.
   - Enter them without echo, so they stay out of shell history and logs:
     ```bash
     read -rs -p "LIC_A: " LIC_A; echo; read -rs -p "LIC_B: " LIC_B; echo
     read -r -p "APP_LOGIN: " APP_LOGIN; read -rs -p "APP_PASSWORD: " APP_PASSWORD; echo
     export LIC_A LIC_B APP_LOGIN APP_PASSWORD
     ```

## Release

### Step 0: dry run (nothing is uploaded)

```bash
bash 12_ops/release/deploy_release.sh e2fa787f37ed17f38f68e6e24e062e66deac9cd1 --dry-run
```
Expected output (times differ; validated 2026-12-12 16:48 UTC, exit 0):
```
[..] deploy inputs of e2fa787f… are identical to the tested commit 0dc0f7c6
[..] students active in the last 30 min / exams in the last 2 h: 0 0
[..] live before: Worker cb621eba-…, site 62e9bbb9-…, easydeutsch 9eaa4f50-…
[..] explanations/Grammar Compass/videos: 0 source files changed since the live commit (upload: 0)
[..] 1/7 books: build dist from the live book store (read-only) with this commit's patches
files 4351 bands [1, 2, 3, … 27]
[..] book voices: none stored in the bucket (books use the platform voice, as live today)
[..] dist: 4393 files, every book app patched, no book pages or data
[..] dry run complete: nothing uploaded
```
**Stop** on any line starting with `STOP:`:
- `students are active`: deploy later. Use `ALLOW_ACTIVE=1` only after you have checked who is active.
- `… is not on origin/…`, `… does not contain the tested commit …` or `… differs from the tested commit`: wrong commit. Do not override.
- `wrangler cannot read the account`: run `npx wrangler@4 login` again. If it says the API throttles, wait a minute.

### Step 1: deploy and verify (books Worker first, then the website)

With the test accounts exported, the script also runs the behaviour checks (step 7/7):
```bash
bash 12_ops/release/deploy_release.sh e2fa787f37ed17f38f68e6e24e062e66deac9cd1
```
What happens, in order. Each step stops the release when it fails:

| Step | Action | Expected | On failure |
|---|---|---|---|
| guards, activity, `rollback_ids.env` | as in the dry run | as above | stop, nothing uploaded |
| 1/7 | build the books `dist` from the live book store (read-only) | `dist: 4393 files …` | stop, nothing uploaded |
| 2/7 | `wrangler deploy` of the books Worker `easygerman-a1` | `Current Version ID: <new id>` | stop; website untouched |
| 2/7 check | `verify_live.sh --books-only --worker-version <new id>` | `N passed, 0 failed` | **automatic Worker rollback** to the previous version, then stop |
| 3/7 | books Pages mirror `easydeutsch` (same static files) | `Deployment complete` | stop; books Worker live, site unchanged |
| 4/7 | Arcade media: changed files only, private bucket (about 2,600 files are new since the live commit, so this takes some minutes) | `arcade media: N uploaded -> dabei-uploads/arcade/ (…)` | stop; site unchanged (a rerun sends only what is missing) |
| 5/7 | website `dabeideutsch` Pages, `--commit-hash e2fa787f…` | `Deployment complete` | stop |
| 6/7 | full `verify_live.sh` (deploy ids, every fixed defect, pages, refusals, headers) | `44 passed, 0 failed` | second try after 60 s, then **automatic rollback** of Worker and website (`NO_AUTO_ROLLBACK=1` to decide yourself) |
| 7/7 | `live_behaviour.cjs` with the test accounts | `RELEASE LIVE: …` | see the rollback rules below |

The run log is written to `12_ops/release/deploy_<UTC time>.log`. It is git-ignored and contains no credential. Keep it for the report.

### Step 2: behaviour checks (if they did not run in step 7/7)

```bash
node 12_ops/release/live_behaviour.cjs        # uses LIC_A, LIC_B (and APP_LOGIN, APP_PASSWORD) from the environment
echo "exit $?"
```
It takes about 10 minutes.

It checks, on production:
- books 1, 2 and 11–16 open, and every chapter tab renders;
- writing survives a reload: open answer, predictions, notes;
- writing reaches the server copy and appears on a second device;
- the other student sees none of it, on screen or on the server;
- gap exercises are graded and the result is kept;
- offline typing is pushed when the connection returns;
- on a shared browser, A signs out and B signs in: B sees nothing of A, including band-2 course-book answers and saved words; A signs in again and finds everything back;
- band 1, chapter 2, exercise 7, numbered order (CNT-01);
- the test licences' data is put back;
- student app: «add words» buttons only for loadable levels (UI-15).

Exit codes:
- `0`: everything passed.
- `2`: only **KNOWN** pre-existing defects failed (none listed at present). Not a regression.
- `1`: a new failure.

With `ALLOW_TEST_WRITES=1`, the script also clicks one «add words» button for the test student. This writes only to the test student's word list.

### Step 3: manual admin checks

Admin sign-in requires Turnstile, so these are done by hand. Use the `is_test` account only.
1. Open `https://dabeideutsch.com/admin/` and sign in, then open **Students**. The list must open and scroll without freezing (PERF-04; before the fix, 7 s with 451 students).
2. Open the `is_test` student and click «حفظ وتفعيل» without changing the plan. A notice «… اتفعّل …» must appear in the page and stay readable. No browser dialog should appear.
3. Open the browser console on these pages: no red errors.

## Rollback rules

Roll back **at once** (`bash 12_ops/release/rollback.sh`) when any of these happens:
- `verify_live.sh` fails twice. This is automatic in step 6/7.
- A data-isolation check fails: another student sees A's text, answers or words, or A's data is copied to B. These are the `another student …` and `shared browser …` lines.
- A check of a fixed defect fails on production.
- A page answers 5xx, or a protected API answers 200 to a visitor.
- Students report lost work.

Do **not** roll back for a `KNOWN` line (pre-existing, also present in the old version) or for a skipped optional check.

`rollback.sh`:
- **Worker:** `wrangler rollback` to the version recorded in `rollback_ids.env` (default `cb621eba-f771-483e-a0b6-d0e814b8ce22`).
- **Website:** redeploys the previous commit (`2adaf13b817bdf8b8a6cbab63a63677d0d1beb0e`) from a clean worktree.
- **Faster alternative for the website:** in the dashboard, Workers & Pages → `dabeideutsch` → Deployments → `62e9bbb9` → Rollback. For the mirror: `easydeutsch` → `9eaa4f50`.
- **Database and Arcade media:** nothing to do. The release adds tables and files that the old code ignores.

After a rollback, run `bash 12_ops/release/verify_live.sh 2adaf13b817bdf8b8a6cbab63a63677d0d1beb0e --worker-version cb621eba-f771-483e-a0b6-d0e814b8ce22`. The deployment lines must PASS; the fix checks FAIL on the old code, which is expected.

## Known before this release (not regressions)

- **SYNC-03:** fixed in this release (books Worker keeps the newer course-book answers); `live_behaviour.cjs` checks it as a normal check.
- Further limits: `docs/audit/PRODUCTION_READINESS_REPORT.md`. These include Google sign-in, real e-mail delivery, speech recognition and real phones, which none of these checks cover.

## After the release: record in the reports

Record the following in `docs/audit/DEPLOYMENT_REPORT.md` and `PRODUCTION_READINESS_REPORT.md`:
- the times (UTC);
- the new Worker version id;
- both Pages deployment ids, from `npx wrangler@4 pages deployment list --project-name dabeideutsch --environment production --json`;
- the `verify_live` and `live_behaviour` summary lines, with every FAIL or KNOWN line;
- the manual admin results;
- what is still unverified.

Only defects whose live check passed become «Production verified» in `docs/audit/evidence/defect_status.tsv`.
