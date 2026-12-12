# Test execution report

## Release run of the end-to-end audit (2026-12-12)

All runs were local, using `12_ops/check/full_check.sh` on a fresh worktree: site and books on wrangler, local D1/KV/R2, and test data read from the live books. **Nothing ran in CI**, because GitHub Actions cannot start jobs (ENV-01).

| Run | Commit | Tests | Result | Evidence |
|---|---|---|---|---|
| Full regression before this cycle's last fixes | `9102d46a` + working tree | 67 | 66 passed; `qa_regress` failed. It reproduced alone and was bisected to the A11Y-09/10 field-naming script, a real regression (PERF-04) | `evidence/release/` logs; DEFECT_REGISTER PERF-04 |
| Book, API and admin tests after the SYNC-01 extension | `6352ee6a` + diagnostics | 12 | `bookwriting` failed on the band 2 shared browser. The cause was a stale band 2 `app.js` in the test setup (TST-07), not the product. `apisweep` failed on a test bug | DEFECT_REGISTER TST-07 |
| **Release regression** | `06616237` | **68** (the full list) | **67 passed**. `apisweep` 14/15: the new session check could not read the Secure cookie (test bug) | `evidence/release/regression_part1_summary.md` (43 tests), `regression_part2_summary.md` (25 tests) |
| `apisweep` rerun after the test fix | `a54838ee` + fix (committed in `aa7b6f6d`) | 1 | **15/15** | `evidence/release/apisweep_rerun_summary.md` |

The release regression ran in two parts. The first part was stopped by the session's 30-minute background limit after 43 tests, all passed. The other 25 then ran on the same commit. Counted checks: 6,030 (the sum of the «N passed» figures), plus the click and sweep tests that report «no failures».

Main results of the release run:
- `bookwriting` 152/0: all 23 books; shared browser on band 1 and band 2 with notes, course-book answers and saved words.
- `apisweep` 15/15.
- `uifixes` 8/8 (new).
- `qa_regress` 14/14.
- `clickall` 4/4 parts: 1,465 clicks.
- `pagesweep`, `a11y`, `mockexam`, `levelexam`, `examattempt`: all passed.

No test was removed, skipped or weakened. Tests changed in this cycle:
- `apisweep`: new session-forgery check; reads the cookie of the registered student.
- `bookwriting`: course-book answers and words in the shared-browser part; returns to band 1 before the order exercise; failure messages with diagnostics.
- `qa_regress`: failure message with page errors and network status. Its assertion is unchanged.
- `uifixes`: new.

What these runs cannot show:
- real Google sign-in (`GOOGLE_MOCK` locally);
- real e-mail delivery (`MAIL_MOCK`);
- speech recognition;
- real phones;
- the production deploy (see `DEPLOYMENT_REPORT.md`).


All runs use `12_ops/check/full_check.sh` on a fresh local copy: site and books on wrangler, local D1/KV/R2, the books KV read-only from production for test data, and `AI_MOCK`/`MAIL_MOCK`/`GOOGLE_MOCK`. Nothing ran against production except read-only GET/HEAD and Lighthouse page loads. Full summaries are in [evidence/](evidence/).

## Run 1: baseline, before any change of this round

Commit `c31ca041` (the newest line, equal to the live branch `focused-bell-p1psh4` plus 4 QA commits). Report: [evidence/full_check_baseline_c31ca041.md](evidence/full_check_baseline_c31ca041.md).

**51 passed, 0 failed.** The test time was 80 minutes in total. `clickall` (37 min), `tour` (7 min) and `audit2` (9 min) make up two thirds of it.

The four tests that failed in CI on 2026-12-07 (`audit97b`, `clickall`, `tour`, `audit2`) all pass. They were fixed in the earlier round (CI-01).

## Run 2: this round's changes

Commit `2f2f65d8`, with 55 tests (4 new). Report: [evidence/full_check_branch_2f2f65d8.md](evidence/full_check_branch_2f2f65d8.md).

**52 passed, 3 failed.**

| Test | Failure | Cause | Action |
|---|---|---|---|
| `roles` | `TypeError … reading 'id'` after "exam … waits for the trainer" | The test handed in a level exam without starting it. Since EX-05 the server refuses that with 409 `no_attempt`, which is **the intended change** | The test now starts the exam first (`{action:'start'}`) and checks that an attempt comes back. No check was removed (commit `ed326044`) |
| `e2e4` | `LEVEL EXAM: error=no_attempt` | same | same (commit `ed326044`) |
| `mailtest` | "resend button works" and the two link checks | The local copy had sent 97 mails that day across runs 1 and 2. The server stops confirmation mails at 95 per day (`LIMITS.mail_day - 5`, a production safeguard), so the resend sent nothing | Not a code fault. `full_check.sh` now clears **today's local** mail log at the start of a run |

## Run 3: the three tests again

1. **First re-run** at commit `3d99e055`: roles PASS, mailtest FAIL, e2e4 FAIL.
   - mailtest: the mail cap again, since the same local day.
   - e2e4: "passed=false, score=null". The `roles` crash in run 2 happened between switching automatic marking off and back on. The re-run of `roles` then "restored" the value that was already off. With marking off, the exam waits for a trainer, so there was no certificate.
   - Both are local test-state leftovers. `full_check.sh` now also switches local automatic marking back on at the start.
2. **After resetting the local test state** (AI marking on, today's local mail log cleared; local D1 only): report [evidence/full_check_rerun_3d99e055.md](evidence/full_check_rerun_3d99e055.md).
   - roles 58/58, mailtest 20/20, e2e4 with no JS errors: **3 passed, 0 failed**.

**Result: all 55 tests pass on this round's code** (52 in run 2 plus the 3 in run 3).

## The new tests

| Test | Checks | Result in run 2 |
|---|---|---|
| `examattempt.js` | 33 | PASS |
| `onboarding.js` | 29 | PASS |
| `examui.js` | 25 | PASS |
| `assetstamp.mjs` | 1 | PASS |

Proof that the tests detect the defects:
- `examattempt.js` failed its EX-05 checks against the old worker.
- `assetstamp.mjs` failed after a one-character change to `assets/site.js`.
- `e2e3.js` fails if the birth-date field returns to the registration form.

## Not run, and why

- **GitHub Actions:** jobs are refused by GitHub billing (ENV-01). All runs above were local.
- **Real Google sign-in and One Tap:** there is no Google session in the sandbox (ENV-02). Covered by `GOOGLE_MOCK` on the server side.
- **Load and stress tests against production:** forbidden (rule 7). Not needed for this round's changes.
- **A complete run 4 of all 55 tests in one go after the fixes:** the 3 changed tests were re-run instead, because a full run takes about 80 minutes. The other 52 did not change between `2f2f65d8` and `3d99e055`; only test files and docs changed. The owner can confirm with `bash 12_ops/check/full_check.sh`.

## Development cycle 2 (2026-12-12)

All runs are **Local verified**: wrangler on this machine, the same `full_check.sh` as CI. **Nothing is CI verified**,
because GitHub Actions refuses jobs (billing, ENV-01). Nothing is staging or production verified; nothing was deployed.

### Run 4: the whole suite in 4 shards at `579be03c`

The shards ran one after another, as 4 CI jobs would run them side by side.

| Shard | Tests | Result | Wall time | Test time | Setup |
|---|---|---|---|---|---|
| 1/4 | 10 | 9 passed, **1 failed** (`audit2`) | 28.9 min | 26.2 min | 2.7 min |
| 2/4 | 15 | 15 passed | 26.0 min | 23.1 min | 2.9 min |
| 3/4 | 21 | 21 passed | 17.9 min | 14.9 min | 3.0 min |
| 4/4 | 17 | 16 passed, **1 failed** (`lod_play`) | 21.8 min | 19.0 min | 2.8 min |

* Coverage check: **63 tests in the list, 63 ran, none missing, none twice.**
* Reports: [shard 1](evidence/full_check_shard1of4_579be03c.md), [shard 2](evidence/full_check_shard2of4_579be03c.md),
  [shard 3](evidence/full_check_shard3of4_579be03c.md), [shard 4](evidence/full_check_shard4of4_579be03c.md).

| Failure | Cause | Action |
|---|---|---|
| `audit2`: «AI WORDING» on `app#home`, 6 views | **Real defect** (UI-14): the new plan card said «Instant AI feedback». The student pages never name AI | Wording changed in ar/en/de (`41f759ac`). `plancard.js` expects the new text. No check was changed |
| `lod_play`: axe colour-contrast ×1 on the arcade debrief «Next» button | Not reproducible: the button is dark on gold (#0F1626 on #F2B705). It passed on the re-run. Probably axe measured while the pane was still fading in. Arcade code is out of scope (no arcade development), so it was not touched | Recorded as TST-04 (timing-sensitive). Not marked fixed |

### Run 5: the two failed tests and `plancard` again at `d9ee8fa9`

| Test | Result |
|---|---|
| `plancard` | 17 passed, 0 failed |
| `audit2` | 260 page views, NO ISSUES |
| `lod_play` | 90 passed, 0 failed |

Report: [evidence/full_check_rerun_d9ee8fa9.md](evidence/full_check_rerun_d9ee8fa9.md).

**Result:** all 63 tests pass on this cycle's code: 61 in run 4 plus the 2 re-run in run 5. Between `579be03c` and
`d9ee8fa9` only the plan card wording, its test, the asset stamps and docs changed.

### Found by runs during the cycle (before run 4)

| Finding | How | Fix |
|---|---|---|
| UI-13 | `clickall` part 1 stalled: the plan card's books «Open» was a button that navigated the page away from the app | A real link (`579be03c`); `plancard.js` checks it |
| DEP-04 | `assetstamp` / `stamp_assets.py --check` failed at `30d7309d`: `site.css`/`site.js` had changed after the last stamp | Restamped (`579be03c`). `fast_check.sh` runs before each commit from now on |
| A11Y-03..07 | First `a11y.js` run: 6 passed, 8 failed | Fixed (`c387bafa`); 14/14 in run 4 |
| TST-03 | `bookvideos` failed 2 of 35 checks under load (a fixed 400 ms wait) | It waits for the state, up to 3 s (`b845f7d8`) |

### New tests in this cycle

| Test | Checks | Run 4 |
|---|---|---|
| `publicsync.mjs` | 11 | PASS |
| `plancard.js` | 17 | PASS (run 5) |
| `cls.js` | 12 | PASS |
| `a11y.js` | 14 | PASS |
| `typecheck.mjs` | 2 | PASS |
| `mockexam.js` (extended) | 63 | PASS |
| `books_unit.mjs` (extended) | 38 | PASS |
| `clickall.js` in 4 parts | all views × buttons | PASS (4/4) |

Proof that the new tests detect the defects:
* `cls.js` fails on the old shop (CLS 0.542).
* `a11y.js` failed 8× before the fixes.
* `publicsync.mjs` fails if the sync copies `exams.json` or `learn/lv`.
* `assetstamp` failed at `30d7309d`.
* `audit2` caught UI-14.

### Fast check
`12_ops/check/fast_check.sh`: 10 checks, **passed in 5–11 s** (Local verified at `d9ee8fa9`).

### Not run, and why
* **GitHub Actions** (fast-check, sharded check, gate, deploy, book voices): billing. The workflows passed actionlint
  with 0 findings only.
* **Real Google sign-in, real payments:** not possible in the sandbox; there is no card payment at all.
* **Production:** no test ran against it except read-only page loads; nothing is deployed.


## Development cycle 3 (2026-12-12)

**Full regression, commit `1072c7a7`: 64 passed, 0 failed (5,915 checks).** Label: **Locally tested**. The only later
commit changes reports, not code. Evidence: `evidence/full_check_c3_1072c7a7.md`. One unsharded run on the test container,
06:07–07:37 UTC, with the books (licence `TEST-READ-ERAA-BCDE`, bands 2 and 21 locally).

- 64 = the 63 tests of cycle 2 (all kept, none weakened) + `bookshadow` (new).
- New or extended this cycle: `bookshadow` 27/27 (shadowing flow, protection, CORS, CSP, length limit), `booksui` 72/72
  (CSP errors would fail «no JS errors»), `lod_play` 90/90 (TST-04), `typecheck` 2/2 (strict 644).
- Runs on the way there, each with its result (not hidden):
  - c3b: `bookshadow` FAIL 0/1. A stale books dist served an old reader → TST-05, harness fixed.
  - c3c: `bookshadow` 24/25. Icons from the production host violated the CSP → SEC-07.
  - c3d: `bookshadow` 24/25 and `booksui` 71/72. A second icon link in `shell.js` → fixed.
  - Full run: all pass.
- **CI tested: no.** GitHub Actions is still blocked by billing (ENV-01). **Staging / production tested: no** (not
  deployed: needs the owner's approval).
- Self-host runtime (OPS-01, SEC-03): a manual smoke run returned the home page with 200, books `/api/check` with 401
  when signed out, and the CSP header on book pages. **Locally tested** by hand; there is no automated test.

| Area | Label |
|---|---|
| Shadowing recorder → trainer | Locally tested |
| Books CSP | Locally tested (production only after deploy) |
| Google sign-in, real flow | Not verified (plan in AUTH_AND_ONBOARDING_AUDIT.md) |
| Germany links | 48/67 verified; 19 Not verified (bot protection / unreachable) |
| CI pipeline | Blocked (ENV-01) |
| Real phones (iOS/Android recording) | Not verified |
