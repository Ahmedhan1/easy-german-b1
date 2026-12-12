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

## Development cycle 2 (2026-12-12)

| Layer | How | Result |
|---|---|---|
| Fast check | `12_ops/check/fast_check.sh`: syntax, stamps, unit tests, type check, public-sync safety | PASS, 5–11 s |
| Full regression | 63 tests in 4 balanced shards (`--shard i/4`), each test exactly once | 61/63 at `579be03c`; the 2 failures were re-run at `d9ee8fa9` and pass. **All 63 pass** |
| Accessibility | axe-core WCAG 2.1 AA, 7 pages × phone/desktop (`a11y.js`) | 6/14 → **14/14** |
| Layout shift | `cls.js`: 6 URLs × phone/desktop, CLS < 0.1 | **12/12** (shop 0.568 → 0.002) |
| Types | TypeScript checkJs on the worker | 0 errors; strict ratchet 673 |
| Workflows | actionlint 1.7.7 | 0 findings |

Every result above is **Local verified**. None is CI, staging or production verified (Actions billing; no deploy).

Defects found by the cycle's own tests and fixed before the end:
* UI-13: plan card books button navigated the page (found by `clickall`).
* UI-14: «AI» wording on a student page (found by `audit2`).
* DEP-04: stale asset stamps (found by `assetstamp`).
* A11Y-03..07 (found by `a11y`).
* TST-03: flaky wait (found by `bookvideos`).
* TST-04 (`lod_play`, arcade) is **open**: a contrast finding that did not repeat on the re-run.

### Register: 66 entries

| Severity | Count |
|---|---|
| Critical | 1 |
| High | 19 |
| Medium | 26 |
| Low | 15 |
| Info | 4 |
| Blocker | 1 |

Status: 49 fixed (local), 13 open, 4 info.

Open High and Blocker items, all owner decisions or blocked:

| ID | Item | Waiting for |
|---|---|---|
| ENV-01 | Actions billing | owner (billing) |
| CI-05 | release branch | owner |
| BOOK-01 / BV-01 | book voices not live | CI + a books deploy |
| COM-01 | «24/7 trainers» | wording W8 |
| COM-02 | sessions promised to every buyer | wording W9 |
| SEC-05 / SEC-06 | fixed in the sync; the public history keeps the old files | owner: visibility, rotate the exam questions |

What a human still has to check: as above, plus
1. the wordings W1–W10 (PRODUCT_COMPLETENESS_REPORT.md);
2. a visual pass of the plan card and the 4 mock exams on a real phone
   (screenshots: [evidence/plancard_phone.png](evidence/plancard_phone.png), [evidence/mockcard_phone.png](evidence/mockcard_phone.png)).


## Development cycle 3 (2026-12-12)

| | Cycle 2 end | Cycle 3 end |
|---|---|---|
| Tests in the full regression | 63 | 64 (+bookshadow) |
| Result | 63/63 (local) | 64/64 (local, `1072c7a7`) |
| Defects in the register | 66 | 72 (6 new: BS-01, BS-02, OPS-01, TST-05, SEC-07, GER-01) |
| Fixed | 49 | 57 (FIXED 55 + VERIFIED 2) |
| Strict TypeScript errors | 673 | 644 |

Fixed this cycle: SEC-03, SEC-04, TST-04, BS-01, BS-02, OPS-01, TST-05, SEC-07.
Still open, and why:

| Waiting for | Defects |
|---|---|
| Owner wording | COM-01, COM-02, COM-03 (W8–W10) |
| Owner content approval | AU-02, EX-06 |
| Owner check | GER-01 (Germany figures), AU-01 (manual listening check) |
| Billing | ENV-01 |
| Deploy approval | BOOK-01, BOOK-02, plus everything «not deployed» |
| Third party | PERF-03 |
| Release process | CI-05 |

No defect was closed for being hard to reproduce. Every fix has a test, or a manual smoke run that is named as such.
