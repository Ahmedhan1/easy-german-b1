# Deployment report — end-to-end audit release

## Staging on the latest commits (2026-12-15) – release stays NO-GO, production stays on R6

The owner withdrew candidate `a164961e` (not to be released). The complete staging journey (isolated copy: local
D1/KV/R2, read-only book data, AI/mail/Google mocks) ran on the branch head twice:

| Run | Commit | t1 onboarding | t2 learning | t3 exams | t4 arcade | t5 cross-role |
|---|---|---|---|---|---|---|
| [49474361974](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49474361974) | `25305d77` | 28/0 | 98/0 | 20/0 | 52/0 | 28/0 |
| [49486793686](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49486793686) | `5cdbfab1` (latest) | 28/0 | 98/0 | 20/0 | 52/0 | 28/0 |

- **t1 «login with the mobile number (second device)»** (failed once in 49348324042 on `d197cf7c`): passed in both runs
  (1.0–1.3 s). **The cause of that one failure is still unknown** – the failed run's screenshots show the first
  device, and the crash meant no network log was written. It is not called flaky and not closed: the step now creates
  the phone before the step (its screenshots show the phone) and reports the login answer (HTTP status, body,
  on-screen message) if it ever fails again.
- Errors logged by green runs, checked one by one:
  - t2: about 5,260 requests (4,052 different files) for course-book pictures `/bandN/img/…` answered 404 on
    the copy. The copy holds the book data from KV but not the pictures, which live in the books' static Pages files.
    Read-only check on `easydeutsch.pages.dev`: 40 randomly chosen of those files → 40 × HTTP 200. So: a gap in what
    staging covers (pictures inside books are not exercised there), not a product defect.
  - t4: 34 × 404 for LIE OR DIE thumbnails `s0102…s0705/sc01a.webp`. `full_check.sh` loads only stage s0101 of the
    private Arcade media into the local bucket (`ARCADE_ONLY`); the deploy workflow verifies the full bucket before
    the website goes live. Same kind of coverage gap.
  - t4: 2 × 403 on `/api/me/arcade/start` are the suite's own negative checks (start without a mission; locked
    chapter c35). The harness lists them as «unexpected» – a labelling defect in `qa/`, not in the app.
  - t3: one 401 on `/api/me/exam` (the session-expiry step ends the session on purpose) and one 403 on
    `POST /api/me/exam` (the second device's duplicate hand-in, which the suite expects to be refused). Same
    labelling defect.
- t4 takes 32–45 min because it plays every GERMAN LIFE episode through (≈100 s each), not because steps hang.

## GO/NO-GO – release candidate `a164961e` (2026-12-14, waiting for the owner's decision)

**Decision asked:** deploy `a164961e3ecb00a8ed115b55cf3a5f457a0816b6` over R6, Books Worker first, main domain last.
**Recommendation (updated after the staging re-run): NO-GO for now** – re-run 49348324042 was **red** (details below), so
the condition «staging green» is not met. Not a commercial launch either –  the
product-quality verdict (`PRODUCT_QUALITY_RECOVERY.md`) is separate and still «not commercially ready».
Production stays on R6 until the owner approves. Nothing has been deployed.

### 1. Regression (CI run [49318228836](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49318228836), deploy=none)

| Shard | Job | Suites | Checks passed | Failed | Skipped | Time |
|---|---|---|---|---|---|---|
| 1 | [151754355253](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49318228836/job/151754355253) | 25 | 2,256 | 0 | 0 | 1 h 42 |
| 2 | [151754355067](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49318228836/job/151754355067) | 26 | 1,655 | 0 | 0 | 1 h 43 |
| 3 | [151754355016](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49318228836/job/151754355016) | 27 | 4,071 | 0 | 0 | 1 h 48 |
| 4 | [151754355261](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49318228836/job/151754355261) | 32 | 5,774 | 0 | 0 | 2 h 21 |
| **Total** | gate success | **110** | **13,756** | **0** | **0** | |

- Type check (`typecheck`, worker `@ts-check`): PASS (CI and `fast_check.sh`). Asset-version check: PASS.
  Lint: no linter is configured in this repository. Build: none (static site + workers); deploy bundles are built only
  in the deploy job.
- Flaky or intermittent: none in this run, no retries. The previous run (49284909181, `f870bea7`) failed twice: once
  in `books_lang` (a test race, fixed in `27b70087`) and once in `continue` (a **real product bug**: `?lang=` was
  placed after the `#chapter` anchor; fixed in `a164961e`). Both pass now.

### 2. Staging (isolated copy, run [49318251359](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49318251359))

| Suite | Passed | Failed |
|---|---|---|
| t1 onboarding and account (login, register, verify, reset, Google mock, phone layout) | 27 | **1** |
| t2 learning (dashboard, progress, books, words, homework) | 98 | 0 |
| t3 exams (level exam, mock exams, attempts) | 20 | 0 |
| t4 arcade (three games, saves, limits, media) | 52 | 0 |
| t5 cross-role (student, trainer, admin, packages and subscriptions in test mode) | 28 | 0 |

- **The one failure is a test-setup defect, not the release:** the session-expiry step writes `users.signed_out`
  directly. The app creates that column lazily (only in `POST /api/auth/logout-all`), so it is missing on CI's fresh
  database. The same step failed the same way on the previous staging run. Reproduced locally by dropping the
  column; the test now adds the column the way the app does (`d197cf7c`, qa/ only). App code is identical to `a164961e`.
  Re-run: [49348324042](https://github.com/ahmedhan1/easy-german-b1/actions/runs/49348324042) on `d197cf7c`.
- Evidence: artifact `staging-qa-evidence` (results, logs, non-paid screenshots); paid screens are not uploaded.
- **Re-run result (49348324042, `d197cf7c`, 17:29–19:47 UTC): failure.** t2 98/0, t3 20/0, t4 52/0, t5 28/0. The
  session-expiry fix worked (that step passed). t1 failed in one place: «login with the mobile number (second
  device)» did not reach `/app/` within 20 s. The next two steps use that device and failed with it, and the suite's
  clean-up then crashed on the missing device, so the suite printed no summary and wrote no results or network log.
  - Correction (2026-12-15): an earlier note said a second «mail-capture» pass failed differently. That log
    (`qa/evidence/t1_onboarding_mailcap.log`) is old evidence committed in `4c3e0e14`; the artifact uploads all of
    `qa/evidence/`, so it was not part of this run.
  - Cause: **not known yet.** Not reproduced locally (t1 28/0). The login API limits 40 attempts per 15 min per
    address and t1 makes far fewer, so that limit alone does not explain it. No evidence either way, so it is not
    called flaky: the step now records the login answer (status, message) and screenshots of the phone itself, and
    the next staging run on the branch head will show what happened.
- Fixed since (qa/ only, branch head): the clean-up no longer crashes when a device was never created, so one failed
  step cannot hide the rest of the suite's results.
- Found while checking: the QA journey suites still waited for the old phone navigation (side tabs visible). With
  the new bottom bar (recovery P1, not in `a164961e`) every phone persona in t1/t2/t3/t5 would have timed out. The
  suites now open sections the way a student does on that screen (shared helper with `tests/`); t1's phone check now
  asks for the owner's rule (bar with ≤ 5 destinations + Menu, every section reachable, overflow against the visual
  viewport) instead of «more than 3 visible tabs».
- Language switching: `lang_crawl` (412 checks), `langsw`, `books_lang`, `continue` in the regression.

### 3. Production compatibility

- Database: only migration `0012` (`CREATE INDEX IF NOT EXISTS`) and lazily created arcade tables. No change to user,
  subscription, progress or exam-attempt statements; R6 code runs against the same schema.
- Books Worker: the only change since R6 is the `/sso` language parameter (now placed before `#chapter`). It is
  backward-compatible with the R6 main site (unknown parameters are ignored, and the R6 site never sends one).
- R2: the arcade media bucket was verified object-by-object (8,178/8,178). The runtime read of R2 by the new code can
  only be verified after deploy (live check in the deploy job).
- Student data: no deploy step writes to D1/KV. No real account or subscription is touched by tests (production
  checks are read-only).

### 4. Deployment safety

| Component | Live now | Rollback target (verified deployable) | Rollback command |
|---|---|---|---|
| Books Worker `easygerman-a1` | `932fca8e` | `b72d7a74-87dc-46c6-a8bc-9a0925f64199` | `npx wrangler@4 rollback b72d7a74-87dc-46c6-a8bc-9a0925f64199 --name easygerman-a1 -y` |
| Pages `dabeideutsch` (main domain) | `a7ee630f` (R6) | `a7ee630f-766f-45b0-ba80-2f1ca70b5a6a` | Pages API `POST …/pages/projects/dabeideutsch/deployments/a7ee630f-…/rollback`, or `rollback.yml` (mode=rollback, confirm=ROLLBACK), or the dashboard |
| Pages `easydeutsch` | `061634a8` | `03b10609-3c4c-4e68-8261-7dff5f7a2f8b` | same, with `03b10609…` |

- Rollback does not depend on the deploy job: `rollback.yml` is its own workflow, and the wrangler and API commands
  work from any machine with the token.
- Order: Books Worker → verify version → easydeutsch → arcade media (add-only) → **main domain last**. Auto-rollback
  runs if a step fails after the Books Worker. No partially updated experience: the R6 site ignores the Books
  Worker change.

### 5. Known limits (honest)

- `live_smoke.js` expects R6 behaviour on one point: an anonymous `/learn` request now returns 403. The expectation
  needs updating after the release (not a product defect).
- There is no QA account on production. Creating one is a production write, so it is not done without approval.
  The post-deploy live checks are read-only.
- Product UX is **not** approved: 30 open defects (2 High, 12 Medium, 15 Low and one still to reproduce). The High PQ-16
  fix (German Life panel button) is on the branch after `a164961e` (`cdaca568`), **not** in this candidate.

### Decision

| | |
|---|---|
| Technical release `a164961e` | **NO-GO for now**: the staging re-run 49348324042 was red (t1, see above). Needs a green staging run first, then the owner's explicit approval |
| Commercial launch / marketing | **NO-GO** until the recovery acceptance criteria are met |



## Release attempt R7, 2026-12-14 00:21–02:21 UTC: not deployed (CI time-out, no test failure)

- **Production is still on R6** (`8505da8a`). Nothing from 2026-12-13 afternoon onwards is live: the Arcade chapters and the test fixes are not live.
- **Earlier attempts on 2026-12-13:** runs 49117359517, 49122814102 and 49123333314 failed. The Cloudflare KV daily list quota was used up (HTTP 429, code 10048).
- **Run 49184465111** (commit `88d8e4de`, deploy=both) was dispatched once, after the quota reset at 00:00 UTC:
  - shards 2 and 3 passed;
  - shards 1 and 4 were cancelled at the 120-minute job limit, with all their tests passed up to then;
  - the gate failed, so deploy was skipped and production was not touched.
- **Cause:** each of the four shards downloads the live books test data from KV on its own, read-only. This step took 65–100 minutes per shard, compared with roughly 30 minutes in the R6 run. The tests themselves took about 20 minutes per shard.
- **Not dispatched again** (one attempt only, as instructed).
- **Fix options, for the owner to choose:**
  - raise `timeout-minutes` for the check job;
  - download the test data once and share it between shards. While the repository is public, this must not go through Actions cache or artifacts, because they hold paid book content.

## Release R6, 2026-12-13 12:51–13:58 UTC: deployed and verified

- **Commit:** `8505da8a`, run 49111739813, deploy=both.
- **Order (as required):**
  1. Books Worker `b72d7a74`, live at 100 %; the books live check passed.
  2. easydeutsch Pages `03b10609`.
  3. Arcade media: 451 files to the private bucket.
  4. Website dabeideutsch Pages `a7ee630f`.
- **Live checks:** every check `verify_live.sh` makes, by what production serves, passed:
  - each Pages project's production deployment is commit 8505da8;
  - SYNC-01/02, BOOK-03, CNT-01 and DEP-05 in the served book apps;
  - SEC-04 and SEC-08, PERF-03 and PERF-04, UI-15, A11Y-09/10;
  - the visitor refusals and the security headers.
- **After the deploy:** the smoke test and IndexNow 200 passed. The rollback step was skipped, because nothing failed.
- **Checked from the session afterwards (read-only, as a guest):** `lang_crawl.js` on production passed 412/0 (every sitemap page in en, de and ar: language, script errors, broken files, internal links).
- **Data:** no student data was touched; the deploy writes code and static files only.

**Result: not deployed (state at 2026-12-12 16:56 UTC).** The release gates passed. The first deploy (15:55 UTC) was refused by the infrastructure at the first upload step (DEP-06). In the handover cycle (16:20–17:00 UTC) the release was prepared as a guarded, reproducible procedure, and its dry run passed. It could not be run from the cloud session for the same reason: no computer with a Cloudflare login was connected (`list_computer_folders` empty). Production was **not changed**. Read-only checks at 16:55 UTC show Worker `cb621eba` and both Pages projects on commit `2adaf13b81` (deployed 2026-12-06). **No production verification of this release exists yet.**

## Remediation cycle, 2026-12-12 17:10–20:05 UTC

**State: fixed and tested locally; not deployed.** At 20:03 UTC production still runs Worker `cb621eba` (read-only check). GitHub Actions refuses to start jobs for billing (ENV-01: "recent account payments have failed or your spending limit needs to be increased", last refusal 18:01 UTC), and this cloud session cannot upload to Cloudflare (DEP-06). **Nothing in this cycle is production-verified.**

- **Fixes (product code, `f66df7a8`):**
  - SYNC-03: the books Worker keeps the newer course-book answers (`kb`, by its `t` stamp) when the band app writes an older copy.
  - SEC-08: «Sign out on all devices» (`POST /api/auth/logout-all`) ends every session of that student.
  - PERF-03: the account page loads Turnstile only when the registration tab opens.
  - SEC-02: rate limit on Google sign-in now has a regression test.
- **Workflows:** the token is set only on the Cloudflare steps; actions are pinned to commit SHAs; each job gets its own permissions; the ungated `deploy-static-assets.yml` was removed (CI-07). The deploy now records the live versions, checks the live site after each part and rolls back automatically (CI-08). A new «Cloudflare token check» workflow is read-only and prints only pass/fail annotations; its steps passed locally against the account. `actionlint` is clean. **None of this has run on GitHub yet (ENV-01).**
- **Regression (local, not CI):**
  - Full check on `0dc0f7c6`: 63 passed, 6 failed (`evidence/full_check_remediation_0dc0f7c6.md`).
  - 4 of the 6 failed because axe-core is missing in the container. The other 2 clicked the new «Sign out on all devices» button: the test's skip list knew «Log out» but not «Sign out». The test now skips it (`e2fa787f`).
  - Rerun of those 6 on `e2fa787f`: 6 passed (`evidence/full_check_rerun_e2fa787f.md`).
- **Release:** `deploy_release.sh` now uses tested commit `0dc0f7c6`; the release candidate is `e2fa787f` (same deploy inputs, checked by tree hash).

## Handover cycle (2026-12-12 16:20–17:00 UTC)

**Commit relationship (verified with git):**
- `06616237` (tested product code) is an ancestor of `aa7b6f6d` (release candidate), which is an ancestor of `c6d30cd5` (reports). `c6d30cd5` was the head of `origin/claude/peaceful-hopper-z1wh4p`.
- Between `06616237` and `c6d30cd5`, only `docs/audit` (25 files), `10_platform/tests` (1) and `12_ops/check` changed.
- Every deploy input has the same git tree hash in all three commits:
  - `05_digital/scale/{src,reader,pages,patch_app.py,stage_from_kv.py,wrangler.toml,_headers}`
  - `10_platform/{public,wrangler.toml,tools/arcade_r2.sh,arcade_media}`
- All 10,875 site files are tracked in git, so a clean worktree deploys the complete site.
- Evidence: `evidence/release/release_kit_validation.txt`.

**Release kit (`12_ops/release/`):**
- **`deploy_release.sh <sha> [--dry-run]`** has guards:
  - the commit must be on the pushed branch, contain `06616237`, and have deploy inputs identical to `06616237`;
  - the build runs in a fresh clean worktree of that commit, never the operator's working tree;
  - wrangler must be logged in;
  - no student may have been active in the last 30 minutes and no exam handed in during the last 2 hours (read-only D1).

  It records the live ids for rollback, then mirrors `.github/workflows/deploy.yml`:
  1. build the books `dist` (read-only from the live store);
  2. add book voices from the private bucket when stored;
  3. deploy the **books Worker**, then check it live (on failure: automatic `wrangler rollback`, website untouched);
  4. deploy the books Pages mirror;
  5. upload Arcade media;
  6. deploy the **website**;
  7. run the full live checks (on a second failure: automatic rollback of Worker and website);
  8. run the behaviour checks with test accounts.

  The explanations upload (`build_i18n.py --upload`) is opt-in (`UPLOAD_I18N=1`) because `05_digital/scale/i18n` is unchanged since the live commit. The script refuses to skip it if that ever changes.
- **`verify_live.sh`** runs read-only checks of deploy ids, every fixed defect by content, pages, refusals and headers.
- **`live_behaviour.cjs`** runs the book writing and isolation checks with two test licences (books 1, 2, 11–16) and the student-app UI-15 check. It saves and restores the test licences' data.
- **`rollback.sh`** rolls back both the Worker and the website.
- **`RELEASE_PROCEDURE.md`** lists the prerequisites, exact commands, expected output, rollback rules and manual admin checks.

**Validation in the cloud session (nothing uploaded):**

| Check | Time (UTC) | Result |
|---|---|---|
| Guard: older commit `6352ee6a` | 16:45 | `STOP: … does not contain the tested commit 06616237…` |
| Guard: unpushed commit with the same tree as `aa7b6f6d` | 16:45 | `STOP: … is not on origin/claude/peaceful-hopper-z1wh4p` |
| Dry run of `aa7b6f6d` | 16:27 and 16:48–16:54 | exit 0: inputs identical to `06616237`; 0 students active and 0 exams; live ids recorded (Worker `cb621eba`, site `62e9bbb9`, mirror `9eaa4f50`); dist 4,393 files, every book app patched, no book pages or data; no book voices stored (live serves none either: `/_dabei/v/band*.json` 404); `wrangler deploy --dry-run` OK |
| `verify_live.sh` against production (before) | 16:55 | 20 passed, 21 failed; every failure is a deploy id or fix check that the old code cannot pass. The Worker version check passes (`cb621eba` at 100 %). File: `evidence/release/verify_live_production_before.txt` |
| `verify_live.sh` against the local release copy | earlier today | all site and books checks pass except bands 1, 11, 13 and 16 `app.js`, which the local server does not serve; all 23 staged book apps contain the fixes |
| `live_behaviour.cjs` against the local release copy, fresh test licences | 16:42–16:43 | **exit 0**: books 63/0 (bands 1, 2, 11–16: every tab, writing, reload, server copy, second device, other student, gap grading, offline sync, shared browser incl. course-book answers and words, CNT-01); test data restored; UI-15 shows only the A1 button, and a click reports «15 words added» |
| `live_behaviour.cjs`, reused licences | 16:41–16:42 | exit 2: one KNOWN failure, **SYNC-03** (new defect, pre-existing in production) |

**New defect found: SYNC-03 (Medium, pre-existing, not fixed in this release).**
- **What happens:** opening the band-2 book app on a device that holds an older copy of the course-book answers writes that older copy back to the server. The newer answers stay on the device that wrote them and return when the course-book page is opened there again.
- **Cause:** the app's sync merge takes any field outside its own maps (here `kb`) whole from the newer copy.
- **Pre-existing:** the same code is live in `band2/app.js` today.
- **Not fixed now:** a fix would change the tested product code. It is registered for the next cycle (`DEFECT_REGISTER.csv`).
- **Tests:** `bookwriting.js` now checks it separately, and `live_behaviour.cjs` reports it as KNOWN, not as a regression.

Test-side changes in this cycle:
- `bookwriting.js` accepts existing licences (`LIC_A`/`LIC_B`), picks a word the licence has not saved yet, and checks course-book sync before and after opening the book app.
- No product file changed.

**Still to do, on a computer with `wrangler login`:**
- run `RELEASE_PROCEDURE.md`;
- run the behaviour checks with real test licences;
- do the manual admin checks (Turnstile).

**Never verified on production for this release:** every fixed defect, student isolation, book writing, annotations, saved words, offline sync, activation notices, word buttons, books 11–16, plus Google sign-in, e-mail, speech recognition and real phones.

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

## First deploy attempt (2026-12-12 15:55 UTC)

The deploy followed `.github/workflows/deploy.yml` step by step from a clean worktree of the release commit, because GitHub Actions cannot start jobs (ENV-01).

1. `stage_from_kv.py`: built `dist`, 4,351 files, 23 books. Production KV was only read.
2. Book voices: none stored in R2 (BOOK-01/02; the books keep the platform voice).
3. **Books Worker (`wrangler deploy`): failed.** Wrangler found 6 new or changed static files. The asset upload `POST /client/v4/accounts/…/workers/assets/upload` was answered `401 Unauthorized` five times.

   **Cause (DEP-06):** this cloud session reaches the Cloudflare API through a proxy that adds the saved API token to every request to `api.cloudflare.com`. The asset upload must carry the short-lived upload token that Cloudflare issued for this upload session; the proxy replaces it, so Cloudflare refuses the upload. Pages uploads use the same mechanism, so the books Pages project and the website would fail in the same way.
4. The script stopped at step 3, so no further step ran. The Worker version list shows no new version, the live Worker is still `cb621eba`, and both Pages projects are still on `2adaf13b81`. The release worktree and its staged `dist` were deleted.

Not attempted, so as not to change anything without approval: storing the Cloudflare token differently, changing the environment's network settings, making a repository public, or buying Actions minutes.

## How to release this commit

Follow `12_ops/release/RELEASE_PROCEDURE.md` on a computer with `npx wrangler@4 login`:

```bash
bash 12_ops/release/deploy_release.sh aa7b6f6dbc5e32ecd5adc18e4595d6b6d760d2a7 --dry-run
bash 12_ops/release/deploy_release.sh aa7b6f6dbc5e32ecd5adc18e4595d6b6d760d2a7      # with LIC_A/LIC_B exported: includes the behaviour checks
```

The earlier hand-typed command list was replaced, because it built from the operator's checkout. Through GitHub Actions («Deploy validated commit»), the release is possible once ENV-01 is solved; that workflow also needs a `full-check` status that only CI can set. A computer connected to a cloud session would also let Claude run the procedure there.

## After a deploy: live verification

- **Read-only (no login):** `12_ops/release/verify_live.sh`. It checks the deployed Worker version and both Pages commits, every fixed defect by the content production serves (SEC-04, DEP-05, SYNC-01/02, BOOK-03, CNT-01 on bands 1, 2, 11, 13, 16, UI-15, PERF-04, A11Y-09/10), the pages, the refusals for visitors, and the security headers. Expected after the release: `41 passed, 0 failed`.
- **Behaviour (test accounts only):** `12_ops/release/live_behaviour.cjs`.
- **Admin (manual, Turnstile):** checklist in `RELEASE_PROCEDURE.md`.

## Rollback (prepared, not needed so far)

- **Command:** `bash 12_ops/release/rollback.sh`. Worker: `wrangler rollback` to the recorded version, default `cb621eba-f771-483e-a0b6-d0e814b8ce22`. Website: redeploys commit `2adaf13b81` from a clean worktree.
- **Dashboard alternative:** Workers & Pages → `dabeideutsch` → Deployments → `62e9bbb9` → Rollback (mirror `easydeutsch` → `9eaa4f50`).
- **When:** `deploy_release.sh` rolls back automatically when the live checks fail. Roll back by hand for any data-isolation failure or failed fix check in the behaviour run (rules in `RELEASE_PROCEDURE.md`).
- **Database:** needs no rollback. The new tables are additive, and the old code ignores them.

## R7 (2026-12-14): deployment safety check before the website

All IDs read from Cloudflare by the read-only step of workflow «Arcade media» (runs 49283967224 and 49284905135).

| Component | Live now | Commit | Rollback target (R6) |
|---|---|---|---|
| dabeideutsch.com (Pages `dabeideutsch`) | `a7ee630f-766f-45b0-ba80-2f1ca70b5a6a` | 8505da8 (R6) | — (this is R6) |
| easydeutsch.pages.dev | `061634a8-dcee-4710-9899-928e08accdad` | 2ce4430 (R7) | `03b10609-3c4c-4e68-8261-7dff5f7a2f8b` (8505da8) |
| Books Worker `easygerman-a1` | `932fca8e-72d2-4398-9e6c-858125025d35` @ 100 % (since 10:42 UTC) | 2ce4430 (R7) | `b72d7a74-87dc-46c6-a8bc-9a0925f64199` |

History of the attempts:
1. Run 49224829140 (dad6794a): full check failed (flow97c, QA-A11Y-05) → nothing deployed.
2. Run 49243162267 (2ce44307): full check 4/4 passed; books Worker 932fca8e deployed and verified live
   (`verify_live.sh --books-only`), easydeutsch deployed; the job then stopped at its 75-minute limit while uploading
   Arcade media (one wrangler process per file; the manifest was only written at the end). Website not deployed; the
   automatic rollback did not run (time-out = cancelled, not failed — fixed: the rollback now also runs on cancel).
3. Run 49282131984 (72c3e539): cancelled by us during the tests on the owner's instruction (deploy skipped).

### Arcade media in the private bucket (dabei-uploads/arcade/)

Counted from the bucket itself (list → size + MD5 per object), not from a progress file:

| When | Local files | Identical in the bucket | Missing | Different | Run |
|---|---|---|---|---|---|
| after the stopped deploy | 8,178 | 7,726 | 452 | 0 | 49283967224 (status) |
| small test upload (20 files, 2 batches of 10) | 8,178 | 7,746 | 432 | 0 | 49284180571 (20 sent, 20 verified, 0 failed) |
| full upload (2 batches: 300 + 132) | 8,178 | **8,178** | **0** | 0 | 49284474153 (432 sent, 432 verified, 0 failed) |
| independent check | 8,178 | **8,178** | 0 | 0 | 49284905135 — ALL VERIFIED |

Of the ≈5,080 files the stopped deploy had to send, 452 had not arrived; everything else was already in the bucket with
the right content. Nothing was deleted; no existing object was overwritten (0 different objects). The bucket also holds
`arcade/manifest.json` and `arcade/_sync/failed.json` (bookkeeping of the upload tool, not read by the site).

Tool: `10_platform/tools/arcade_r2_sync.py` (tests: `tests/arcade_r2_sync_test.py`, 24 checks against a local stand-in
of the R2 API, in the fast check). The deploy now only verifies the bucket, before anything is deployed.

### Next gates (in this order)
1. Full regression on f870bea7 with `deploy=none` (run 49284909181) — nothing is deployed by it.
2. Deploy of that validated commit (`deploy.yml`): Arcade verify → books Worker → books live check → easydeutsch →
   website → live checks + smoke test; automatic rollback to the recorded targets on any failure or time-out.
3. Production checks by us: `qa/prod/readonly.js`, `tests/live_smoke.js`, journeys with the QA test student.
