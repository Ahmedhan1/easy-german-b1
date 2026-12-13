# Production readiness report

## 2026-12-13 (afternoon): state after release R6

- **Production state:** production runs release R6 (`8505da8a`), deployed through CI and verified live; see DEPLOYMENT_REPORT and CHANGELOG.
- **Rollback:** the workflow records the live ids before every deploy and restores them on any failed step; the R5 ids are the previous targets.
- **Waiting for deploy:** German Life season 2 (S02E01–S02E05), run 49117359517.
- **Open, needing the owner:**
  - human German review of the lines the QA report flags;
  - the voice verdict;
  - making the repository private again (Phase 2) and the CI-only public mirror (Phase 3).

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

## Deployment handover, 2026-12-12 16:20–17:00 UTC

**Verdict (unchanged in substance).** Release `aa7b6f6d` passed the release gates. It now has a guarded, reproducible release procedure (`12_ops/release/RELEASE_PROCEDURE.md`), and the procedure's dry run passed at 16:27 and at 16:48–16:54 UTC. The release is **not deployed**: this cloud session cannot upload to Cloudflare (DEP-06), no computer with a Cloudflare login was connected, and CI cannot run (ENV-01).

At 16:55 UTC production still runs Worker `cb621eba` and Pages commit `2adaf13b81` on both projects (`evidence/release/verify_live_production_before.txt`). **Nothing of this release is production-verified.** The release is not live until `verify_live.sh` and `live_behaviour.cjs` pass on production.

| Item | State |
|---|---|
| Deploys exactly the tested code | Yes, by guard. `aa7b6f6d` descends from `06616237`, and all deploy inputs have the same tree hash. The script builds from a clean worktree of the commit and refuses other commits (refusals shown at 16:45 UTC) |
| Order | Books Worker first, checked live (automatic Worker rollback on failure), then the books mirror, Arcade media and the website. Stops at the first failure |
| Live checks prepared | `verify_live.sh`: 41 read-only checks, all 41 expected to pass after the release; 20/21 today on the old code. `live_behaviour.cjs`: test accounts only; 63/0 plus UI-15 on the local release copy at 16:42 UTC; restores the test data |
| Rollback | `rollback.sh` with recorded ids (Worker `cb621eba`, site `62e9bbb9` = `2adaf13b81`, mirror `9eaa4f50`). Automatic after failed live checks; dashboard one-click alternative |
| New finding | **SYNC-03** (Medium, pre-existing in production): opening a band-2 book app on a device holding older course-book answers puts the older answers back on the server; the newer ones stay on the writing device. Not a regression; deliberately not fixed in this release |
| Still unverified on production | every fixed defect below, student isolation, book writing and annotations, saved words, offline sync, admin activation notice (manual, Turnstile), word buttons, books 11–16; plus the rows of «Not verified anywhere» |

## End-to-end audit, 2026-12-12

**Verdict.** Commit `aa7b6f6d` passed every release gate, and it is ready to deploy once a working deploy path exists. It is **not deployed**: the deploy from this session was refused at the asset upload (DEP-06), and CI cannot run (ENV-01). Nothing in this report is production-verified. The fixes are verified locally only.

### What the release would fix for students and staff

| Defect | Who notices | Local evidence |
|---|---|---|
| SYNC-01 (High) | Two students on one browser: the second one saw, and could save into their own account, the first one's book notes, course-book answers and saved words | `bookwriting` 152/0 |
| BOOK-03 (High) | Books 11–16: the Start tab crashed in 154 chapters | `bookwriting` (94/6 before, 148/0 and 152/0 after) |
| SYNC-02 (Medium) | Text typed offline reached the server only after a reload | `bookwriting` |
| CNT-01 (Medium) | A numbered-order exercise rejected the right answer | `bookwriting` |
| DEP-05 (Medium) | A fixed book app reached students only after up to 4 hours of browser cache | `books_unit` |
| UI-15 (Medium) | «Add words» buttons that did nothing | `uifixes` |
| A11Y-09/10 (Medium) | Unnamed controls for screen readers | `pagesweep`/`a11y`; PERF-04 fixed the freeze this fix introduced |

These also stay undeployed: everything from the earlier cycles on this branch (`2adaf13b81..aa7b6f6d`) — mock exams, plan card, shadowing to trainer, CSP on books, layout-shift fixes and the others in `CHANGELOG.md`.

### Risks of the release, and how they are covered

- **Database:** additive only; new tables are created on first use. Rollback = redeploy the recorded deployments; no data change is needed.
- **Students already signed in on a shared browser:** a copy from before the release has no owner tag. The first licence that opens it after the release adopts it, as it does today. From then on, copies are kept per student.
- **Big change set:** 70+ commits since the live version. All 68 tests passed on the product code (one test bug fixed and rerun).

### Not verified anywhere (needs the owner or other access)

| Area | Why |
|---|---|
| Real Google sign-in and One Tap | Only `GOOGLE_MOCK` locally; needs a real Google account on the live site |
| Real e-mail delivery | `MAIL_MOCK` locally |
| Book voices (BOOK-01/02) | The voices job needs CI; no voices stored in R2 |
| Speech recognition | No STT service in this environment |
| Real phones and tablets | Emulated viewports only |
| Production behaviour of this release | Not deployed (DEP-06, ENV-01); checks prepared in `12_ops/release/` |
| Marketing promises COM-01..03, VID-01 | Owner wording; not changed, by instruction |
| CNT-02/03, SEC-08 | Owner decisions |


**Verdict:** the fixes on `claude/peaceful-hopper-z1wh4p` are ready for a **staged** deploy, once the owner approves it and the conditions below are met. Nothing from this round is deployed. Production still runs the code from `claude/focused-bell-p1psh4`.

## What is ready (tested locally)

| Change | Evidence | Risk |
|---|---|---|
| SEC-01 Google linking | `examattempt.js` 33/33 | Low: affects only sign-ins that would have joined an unverified password account or a staff e-mail |
| ENT-01 expired access | `examattempt.js` | Medium: students past end + 7 grace days lose homework, files and sessions in the API. The app already hid them. The owner can switch the rule off with the `access.enforce_end` setting |
| EX-05 / EX-08 server exam attempt | `examattempt.js`, `examui.js` 25/25 | Medium, see "During the deploy" below |
| Onboarding, One Tap, labels | `onboarding.js` 29/29, e2e3/trial/coach | Low |
| DEP-01 asset versions | `assetstamp.mjs` | Low: only changes script URLs (`?v=`) |
| Full regression | TEST_EXECUTION_REPORT.md | — |

## Conditions before deploying

1. **CI.** GitHub Actions is blocked (ENV-01, Actions minutes; see CLOUDFLARE_DEPLOYMENT_AUDIT.md). Either the owner restores billing, or deploys use the existing `dabei-deutsch` workflows after a local full check at the same commit.
2. **Branches (CI-05).** `focused-bell-p1psh4` (live) plus this branch should be reviewed and merged to `main` first, so that `main` is what runs.
3. **Database.** No manual migration is needed. `exam_attempts` is created on first use. To create it ahead of time:
   ```
   npx wrangler d1 execute dabei --remote --file 10_platform/migrations/0011_exam_attempts.sql
   ```
   The migration is additive and touches no existing row.
4. **Time of day.** Deploy when no student is in the middle of a level exam (check the admin dashboard). A tab opened before the deploy runs the old exam page: it sees no questions until reload, and its hand-in gets 409 `no_attempt`. The answers stay in that browser's local storage, and the new page continues from them after a reload.

## Checks right after deploying (manual, about 10 minutes)

1. `curl -I https://dabeideutsch.com/app/` and confirm the HTML references `app.js?v=…`.
2. Sign in as the test student (`test_account` workflow or an existing demo account) and:
   - open the exam (start card);
   - check the profile page has the optional "Certificate details".
3. On a new private window, open `/account/?mode=register` and confirm 4 fields and the Google button.
4. Google sign-in with a real Google account. This could not be tested in the sandbox (ENV-02).
5. `GET /api/me/assignments` as an active student returns 200.

## Rollback

- **Site.** `wrangler pages deploy` of the previous commit, or *Rollback* in the Cloudflare Pages dashboard (one click; deployments are kept).
- **Database.** `exam_attempts` can stay; the old code ignores it. Exam results in `exams` are not changed by either version.
- **Data.** No data is deleted by this round. ENT-01 closes access; renewing an enrolment reopens it.

## Known open items (not blockers for this deploy)

- BOOK-01 / BOOK-02: books voices and newer reader not deployed. This needs the books deploy and is independent of this round.
- KB-01: 8 course-book exercises have no recording in the source audio. All 124 attached exercise recordings were verified correct (BOOK_AUDIO_AUDIT.md).
- SUB-01 to SUB-03: package texts vs. features (owner decisions).
- PERF-01 to PERF-03: layout shifts on shop, test and account pages.
- SEC-03, SEC-04: self-host dependencies; books CSP.
- EX-06, AU-02: audio content decisions.

## Development cycle 2 (2026-12-12): readiness for the first paying customer

**Verdict: not yet production ready.** The code on `claude/peaceful-hopper-z1wh4p` (`d9ee8fa9` and later docs commits)
passes every local check: all 63 regression tests, the fast check, accessibility 14/14 and layout shift 12/12. Release-critical
steps are still **blocked** or **need approval**, so I do not claim production readiness.

### Release-critical, blocked or waiting

| # | Item | State | Who |
|---|---|---|---|
| 1 | CI cannot run (Actions billing, ENV-01). Nothing is CI verified | Blocked | Owner: billing or spending limit |
| 2 | Production deploy of this branch | Needs approval | Owner |
| 3 | Marketing texts that promise more than a level package gives: «24/7 trainers» (COM-01), sessions for every buyer (COM-02), «217 video lessons» unverified (COM-03) | Needs approval of wordings W8–W10. The texts are in the production DB; they were not changed | Owner |
| 4 | Public repository still holds the old exam answer key and subscriber lessons in its history (SEC-05/06) | The sync is fixed. Visibility is the owner's own task; afterwards rotate the level-exam questions | Owner |
| 5 | Release branch (CI-05): production runs `focused-bell-p1psh4` | Merge, then release only from this repository | Owner |

### Ready once approved (Local verified)

| Change | Evidence | Risk |
|---|---|---|
| 4 mock exams per level (SUB-01) | `mockexam` 63/63 | Low: new screens. An exam in progress before the deploy continues as exam 1 (same browser storage key); the last result per level (`B1`) is still written, and best results per exam are new keys (`B1#1`…) |
| «Your plan includes» (SUB-04, UI-12/13/14) | `plancard` 17/17, `audit2`, `clickall` | Low: read-only card |
| Layout shift fixes (PERF-01..03) | `cls` 12/12 | Low: CSS + placeholders |
| Accessibility fixes (A11Y-03..08) | `a11y` 14/14 | Low: colours, labels, focus ring |
| Book reader versioning, course-book audio revalidation (DEP-02, KB-02) | `books_unit` 38/38, `kursbuch` 27/27 | Low. **Needs a books deploy** (separate Worker) |
| Public sync safety (SEC-05/06) | `publicsync` 11/11 | None for students |
| Pipeline (DEP-03): `deploy.yml` refuses commits without a green `full-check` | actionlint; local runs of the same scripts | Medium: first real run will be the first CI run. Watch it |

### Deploy order (when approved)
1. Restore Actions, push. Confirm `fast-check` and the sharded `check` are green and the gate has set `full-check`.
2. Run *Deploy* for the site with that commit.
   - No database migration is new in this cycle.
   - The checks under «Checks right after deploying» above still apply.
   - Also open the dashboard as a paying student (plan card) and the training page (4 mock exams).
3. Books:
   - run *Book voices* once (about 3 h; it uses runner minutes);
   - run *Deploy* with `books`;
   - check `/_dabei/v/band1.json` returns 200.
4. Change the marketing texts to the approved wordings in the admin (packages and settings). They are data in D1, so no deploy is needed.

### Rollback
As above: Cloudflare Pages *Rollback* to the previous deployment. This cycle deletes and migrates no data. Mock-exam best
results are stored under new keys (`B1#1`…); the old code ignores them and still reads the last result (`B1`).


## Development cycle 3 (2026-12-12)

**Not production-ready to claim.** Everything below is **Locally tested** only.

Before a deploy, the owner needs to:
1. Approve the deploy of the site and the books Worker (shadowing, CSP, recorder limit).
2. Fix GitHub Actions billing (ENV-01), so that CI can confirm the 64 tests.
3. Approve the wording W8–W10.
4. Decide how long student recordings are kept (privacy text).
5. Run the Google sign-in plan after the deploy.

After the deploy, check by hand:
- the books send the CSP, with no console errors on the library, a book with videos and the course book;
- a real phone records and sends a shadowing clip, and it appears in the trainer queue;
- Google sign-in steps 1–5.

No DNS, secret, infrastructure or repository-visibility change was made. Nothing was pushed to `dabei-deutsch`.
