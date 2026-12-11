# Master QA report

Round of 2026-12-11. One agent. The work was done in this order: inspect → reproduce → fix → test → document.

## How it was tested

| Layer | How | Where |
|---|---|---|
| Regression | `12_ops/check/full_check.sh`: 55 Node/Playwright tests on a fresh local copy of site and books | TEST_EXECUTION_REPORT.md |
| New defects | a test written first that fails on the old code, then the fix | `examattempt.js`, `onboarding.js`, `examui.js`, `assetstamp.mjs` |
| Production (read-only) | `curl -I` headers and caching; GET of public config and catalogue; Lighthouse page loads; KV reads with the saved token | CLOUDFLARE_DEPLOYMENT_AUDIT.md, PERFORMANCE_AUDIT.md, SUBSCRIPTION_ENTITLEMENT_AUDIT.md |
| CI history | GitHub REST API: run and job timings, minutes, failing tests | CLOUDFLARE_DEPLOYMENT_AUDIT.md |
| Audio | faster-whisper transcription (free, CPU) of 124 course-book exercise tracks; announcement scan of all tracks | BOOK_AUDIO_AUDIT.md |
| Static | `tsc --checkJs` (scratch install), `npm audit`, secret scan | CODE_QUALITY_AND_TYPESCRIPT_REPORT.md, SECURITY_AUDIT.md |

Devices and languages: phone 390–412 px and desktop 1280 px; Arabic (RTL), English and German. Roles: anonymous, trial, student, preview, trainer, admin.

## Results

- **Baseline:** 51/51 pass.
- **After the fixes:** 55/55 pass.
  - Run 2 had 3 failures: 2 tests used the old exam API, and 1 hit the local mail cap.
  - All 3 were explained, fixed and re-run green.
- The defect register has 46 entries, including the earlier round:

| Severity | Count |
|---|---|
| Critical | 1 |
| High | 11 |
| Medium | 19 |
| Low | 11 |
| Info | 3 |
| Blocker | 1 |

### Critical, High and Blocker defects

| ID | Severity | Status |
|---|---|---|
| SEC-01 Google sign-in account takeover | Critical | **Fixed**, tested, not deployed |
| ENT-01 expired subscriptions keep API access | High | **Fixed**, tested, not deployed |
| EX-05 exam time only enforced in the browser | High | **Fixed**, tested, not deployed |
| DEP-01 updates reach students 4 h late | High | **Fixed** (versioned asset URLs), tested |
| SEC-05 paid lesson files public in the `dabei-deutsch` repository | High | **Open – owner decision** |
| CI-04 deploy takes 70–172 min | High | Open – proposal; `--shard` implemented |
| CI-05 production runs an unmerged branch | High | Open – owner decision |
| BOOK-01 book voices never deployed | High | Open – blocked by CI and approval |
| ENV-01 GitHub refuses jobs (Actions minutes / billing) | Blocker | Open – owner (billing) |
| EX-01, EX-02, EX-03 (earlier round) | High | Fixed earlier; still pass (`levelexam`) |
| CI-01 (earlier round) | High | Verified |

## What a human still has to check

1. Real Google sign-in and One Tap on production after the deploy (sandbox limitation ENV-02).
2. The deploy checklist in PRODUCTION_READINESS_REPORT.md.
3. Owner decisions:
   - SEC-05, CI-05, ENV-01;
   - SUB-01 to SUB-03 (package texts);
   - EX-06 and AU-02 (exam audio);
   - the 8 missing course-book recordings (KB-01).
