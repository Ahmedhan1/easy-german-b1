# Dabei Deutsch: code audit, student journeys and end-to-end QA (2026-12-14)

The scope was the platform at https://dabeideutsch.com and the repo `ahmedhan1/easy-german-b1`, on branch `claude/peaceful-hopper-z1wh4p`.

Every result below says where it ran:

- **LOCAL** is a local copy started by `12_ops/check/full_check.sh --hold`. It runs the Pages worker in workerd with a local D1, KV and R2. Its book data was downloaded read-only from the live books KV.
- **PRODUCTION** means read-only checks against https://dabeideutsch.com: GET requests as an anonymous visitor only.
- **STAGING** does not exist. Nothing in this report ran on a staging environment.

None of this was CI-tested. Every suite was run by hand in this session.

**Nothing from this round is deployed.** Production is still release R6 (`8505da8a`). The fixes listed below are in the branch only.

## 1. Tools

These tools were installed outside the repo, in the session scratchpad. They are free and nothing was added to `package.json`:

- Playwright with the preinstalled Chromium
- axe-core 4.x
- Lighthouse 12.8.2
- k6 0.54.0
- OWASP ZAP 2.16.1 (Automation Framework, passive only)

Not installed:

- **Playwright MCP and Chrome DevTools MCP.** Playwright is used directly, and the MCP wrappers add nothing for scripted runs.
- **Lighthouse CI server.** `qa/perf/lighthouse.sh` runs the Lighthouse CLI three times per page and takes the median.

## 2. Code inspection and inventory

- `12_ops/check/inventory.py` reads the code and generates `FULL_SYSTEM_INVENTORY.md` and `ROUTE_COVERAGE_MATRIX.csv`. It covers:
  - 101 API routes
  - 52 static pages
  - 26 app views
  - 20 admin views
  - 17 Books Worker routes
  - 33 D1 tables
- Every route is named by at least one test (`--check` gives rc=0). The test list now includes `qa/suites` and `qa/prod`.
- Several areas are covered by the existing tests, run again in the final regression (§7):
  - **Dead buttons and missing handlers:** `clickall.js`, which clicks every button in the admin, trainer and student areas.
  - **Broken links:** `qa/prod/readonly.js`, which checks every link on all 41 sitemap pages, desktop and phone.
  - **Console errors:** every journey step records console and network output.
  - **Authorization:** `apisweep.js`, which tries every route as every role.
- **UI → API → DB trace.** Each journey checks the database row behind a UI action. Examples:
  - The verification token in `mail_log`.
  - `users.signed_out` after "log out everywhere".
  - The homework grade in `submissions`.
  - Arcade runs and the session counter.
  - Progress in `learn_progress`, checked on a second device.
- **DB query plans:** see §6.4.

## 3. The five journeys (LOCAL)

- Harness: `qa/lib/h.js`. Runner: `bash qa/run.sh`.
- All accounts are synthetic `*@example.com` students and trainers.
- Each suite refuses to run against anything except the local copy.
- Every step is recorded as Passed, Failed, Blocked or Skipped, with its reason, in `qa/evidence/<suite>/results.md`, together with:
  - before and after screenshots
  - `console.json`
  - `network.json`

| Suite | What a real user does in it | Final run |
|---|---|---|
| T1 onboarding/account | Registers (invalid, then valid, then a duplicate). Verifies the e-mail link, which works only once. Logs in by e-mail and by phone, logs out, enters a wrong password, resets a forgotten password. Uses Google sign-in (mock), the profile, the language switch, session expiry, log-out-everywhere, the placement test. Desktop, tablet and phone. | see §7 |
| T2 learning | Opens all 11 learning tabs at every level, checking content, media and keyboard access. Writing progress survives a reload, a new login and a second device. Opens all 23 books through SSO: every chapter × tab renders and every media file answers (local gaps checked against the live index). A book note syncs to a second device. | see §7 |
| T3 exams | Takes the level exam on a phone with the device clock 2 h fast (the server clock wins). Covers question types, the counter, moving between parts, reload, session expiry, a second device, the hand-in confirmation, a second hand-in (refused) and a late hand-in (late, not passed). Also the mock exam B1 and the placement test. Exam screens are private. | see §7 |
| T4 arcade | The flag is off, then on. A komplett student: the daily mission gate, the "costs one session" question ("Später" uses no session), save & exit / continue, LIE OR DIE stage 1, the unreleased German Life "soon" card, run history, the session cap, the phone hub. Deep part: every Last-60 chapter, all 35 LOD stages, every German Life episode, play tests with axe (42 test files). | student part: see §7. Deep part: 42/42 passed in run 1 (`t4_arcade_run1`) |
| T5 cross-role | The admin adds 2 trainers and enrols 2 students. A student hands in homework and sends a message. The trainer sees only their own queue (403 on the other trainer's student), must give a grade (400 without one), then grades 85 with feedback and replies. The student sees both. The admin pauses the student (data kept) and reactivates them. Permissions for visitor, student and trainer. Two devices at once. The shop catalog (mocked payment, nothing charged). Plus 11 deep tests: roles, perms, students, subscribe, shop, bookshadow, sessions, homework, apisweep, entitlements, plan access. | see §7 |

### What the first runs found in the tests (test code, not the product)

- **T1:** the verify link points to the absolute production URL. The test now reads the redirect instead of following it.
- **T2:**
  - The «fun» jump button scrolls the page, so the page signature now includes scrollY.
  - The «watch» videos sit inside closed topics. The test now opens the topic first, as a student would.
- **T4 run 1:** 5 student-part steps did not expect the "costs one session" question or the "soon" card. Run 1 is kept unchanged in `qa/evidence/t4_arcade_run1/`, and the corrected part ran again.
- **T5:** on tablet and phone the admin menu sits behind ☰. The test now opens it.
- **T1, first final-regression run:** the day's earlier local suites had sent 96 mails, so the product's daily mail cap paused verification mails. That run is kept in `qa/evidence/t1_onboarding_mailcap/`; it was a real product limit, not a code fault, and is filed as QA-CAP-01. The T1 fixture now moves the day's earlier local test mails to an old date. Nothing is deleted and the cap logic is untouched.

No assertion was removed, skipped or weakened. Every change opens the same thing in the way a user would.

## 4. Defects found and fixed (all Fixed, not deployed)

Full rows, with reproduction, root cause, fix and regression test, are in `DEFECT_REGISTER.csv`.

| ID | Sev | What | Fix | Regression test |
|---|---|---|---|---|
| QA-A11Y-02 | High | 15 reading, series and playlist cards in the app could not be reached or opened with the keyboard (WCAG 2.1.1). | role=button + tabindex, Enter/Space, focus ring | T2 keyboard steps (fail on the old code: 15) |
| QA-A11Y-01 | Medium | WhatsApp buttons had contrast 3.1:1, found by axe on production /contact. | #15803D (5.0:1) | `qa/prod/readonly.js` axe |
| QA-A11Y-03 | Medium | 39 of 52 pages had no main landmark. | `site.js` wraps the page content in role=main without a layout change | readonly.js «one main landmark» (production with the old code: 0) |
| QA-A11Y-04 | Low | /contact headings went h1 → h3. | h2 at the same size | readonly.js «no skipped heading level» (production: h1→h3) |
| QA-SEC-01 | Low | No HSTS on API answers (found by ZAP). | HSTS in the worker's common headers | ZAP local |
| QA-DB-01 | Medium | Login, registration and Google sign-in read the whole users table (partial indexes unusable); the mail cap and homework audio also used full reads. | 7 lookup indexes (migration + created on the first admin action) | `tests/query_plans.mjs` in fast_check (17 failures on the old schema) |
| QA-SEC-02 | Low | CDN scripts (qrcode, xlsx) had no SRI. | integrity + crossorigin; hashes checked against the files | ZAP local: cross-domain alert gone; adminstudents export |

### Open, with reasons

- **QA-CAP-01:** verification mails pause after 95 a day. This is the free mail plan. It needs an owner decision on a larger plan; billing is not changed here.
- **QA-PERF-01:** /shop/ weighs 4.3 MB. The full-size covers come from the books domain, and thumbnails need a Books Worker deploy.
- **QA-PERF-02:** a render-blocking Google Fonts stylesheet adds about 0.8 s to the home page LCP of 3.7 s on mobile. Changing it is a visual change on every page and needs the owner to look at it.

### Checked and accepted (not defects)

- **ZAP "no anti-CSRF tokens":** the session cookies are SameSite Lax (students) or Strict (admin), so another site's form post does not carry them. There is no separate Origin check on POSTs. That is defence in depth worth adding later, but no attack path was found.
- **CSP `unsafe-inline`:** a known residual risk, because pages use inline scripts.
- **Expected answers in the logs:** the 401 on `/api/me` for visitors is the login probe. The 401/403 answers in T3/T4/T5 are negative tests.

## 5. Production, read-only

- **`qa/prod/readonly.js`:** 41 sitemap pages, desktop and phone, as an anonymous visitor. **87 passed / 1 failed.** The failure was the /contact contrast issue, which led to QA-A11Y-01; the fix is not deployed yet. Also checked:
  - security headers
  - private APIs refused
  - paid arcade and learning files refused
  - /app and /admin redirect to login
- **Lighthouse,** mobile, median of 3 good runs (`qa/evidence/lighthouse_production/summary.md`):

  | Page | Perf | LCP |
  |---|---|---|
  | / | 82 | 3.7 s |
  | /courses/b1/ | 85 | |
  | /guide/german-job-ads/ | 85 | |
  | /german-for-work/ | 94 | |
  | /shop/ | 98 | |
  | /account/, /contact, /test/ | 99 | |

  - Accessibility is 100 on every page except /contact (98, heading order, now fixed).
  - SEO is 100 on all pages.
- **ZAP passive** (183 URLs): 0 High. Medium: the CSRF and CSP items above. Low: HSTS on the API and cross-domain JS, both now fixed.
- **k6 smoke,** anonymous, 1–5 VUs, public pages only: 0 % failed, p95 115 ms.
- **The structure check was run against production on purpose, as a counter-check.** It confirms that the new regression test catches QA-A11Y-03 and -04 on the deployed code.

## 6. Performance, security and load (LOCAL)

### 6.1 Local visitor check

`qa/prod/readonly.js` with BASE set to local, including the new structure checks: **88 passed / 0 failed.**

### 6.2 ZAP passive

0 High. The remaining items are the accepted CSRF/CSP ones. No cross-domain-script alert and no HSTS alert remain.

### 6.3 k6 progressive load

`qa/evidence/k6_local/README.md` has the full numbers. 200 synthetic students; each iteration does 6 reads and 1 progress write.

| VUs | Requests | Errors | p95 |
|---|---|---|---|
| 10 | 2093 | 0 % | 85 ms |
| 25 | 4991 | 0 % | 139 ms |
| 50 | 9296 | 0 % | 374 ms |
| 100 | 11900 | 0 % | 1.79 s |
| 200 | 14427 | 0 % | 3.53 s |

- Over 42,707 requests there were no errors and no lost progress write.
- The ceiling of about 170 req/s belongs to this one local process, which shared the CPU with k6. It is not a Cloudflare limit.

### 6.4 DB query plans: one real defect found and fixed

**Finding (QA-DB-01).** `EXPLAIN QUERY PLAN` was run over all 179 WHERE statements in the Worker. Login, registration, Google sign-in and trainer login read the **whole users table** every time. The verification-mail cap read the whole of `mail_log`, and homework audio checks read the whole of `submissions`.

**Cause.** The email and phone indexes are partial (`WHERE email <> ''`). SQLite never uses a partial index for `email = ?1`, because it cannot prove that the query implies the index's condition.

**Fix.** `migrations/0012_lookup_indexes.sql` adds 7 plain lookup indexes. The change is additive.
- Production applies no migrations by itself. `adminTables()` therefore creates the same indexes on the first admin action after a deploy, following the existing pattern of creating schema on first use.
- Rollback is `DROP INDEX`.

**Result.** Every hot path now shows `SEARCH … USING INDEX` (or MULTI-INDEX OR).

**Regression test.** `10_platform/tests/query_plans.mjs`, now part of fast_check.
- It builds the schema in memory and explains every statement.
- It fails on a full read of a growing table unless the statement is allow-listed with a reason. The 8 allow-listed statements are all admin or staff only.
- Without the migration it reports 17 failures; with it, 179 of 179 pass.

## 7. Final regression (LOCAL, 2026-12-14, after every fix in this report)

### Journey suites

| Suite | Passed | Failed | Blocked | Skipped | Time |
|---|---|---|---|---|---|
| T1 onboarding/account | 28 | 0 | 0 | 0 | 54 s |
| T2 learning (all 11 tabs, all 23 books) | 98 | 0 | 0 | 0 | 145 s |
| T3 exams | 20 | 0 | 0 | 0 | 57 s |
| T4 arcade, student part | 11 | 0 | 0 | 0 | 23 s |
| T4 arcade, deep part (42 test files) | 42 | 0 | 0 | 0 | run 1, same arcade code; not repeated |
| T5 cross-role (incl. 11 deep tests) | 28 | 0 | 0 | 0 | 250 s |

The T4 deep part was not run again after the last changes. Those changes touched no arcade code, only site.js (public pages), the contact page and the DB indexes.

### Existing regression tests

| Test | Result |
|---|---|
| fast_check (12 checks, including the new `query_plans`) | passed |
| `tests/a11y.js` (axe WCAG 2.1 AA, student/admin journeys) | 14 / 0 |
| `tests/pagesweep.js` (every page × viewports, buttons, forms) | 4 / 0 |
| `tests/apisweep.js` (every route × every role) | 15 / 0 |
| `tests/lang_crawl.js` (AR/EN/DE, every link) | 412 / 0 |
| `tests/cls.js` (layout shift) | 12 / 0 |
| `tests/adminmobile.js` | 17 / 0 |
| `qa/prod/readonly.js` against local (visitor, 41 pages × 2 devices, incl. the structure checks) | 88 / 0 |
| `inventory.py --check` (every route named by a test) | passed |

adminmobile first failed (0/1) because the admin login was rate-limited: 13 attempts in 15 minutes after all the suites. This is the intended protection. After resetting the local counters it passed 17/0. In the first a11y run, axe was not on the path; the rerun with axe passed 14/0.

### Earlier failed runs (kept as evidence, not hidden)

- `qa/evidence/t4_arcade_run1/`: 5 failed steps caused by the test code, plus the 42 deep tests that passed.
- `qa/evidence/t1_onboarding_mailcap/`: 2 failed steps caused by the mail cap (QA-CAP-01).
- First final run of T2: 1 failed step caused by the test code (the «watch» video sat inside a closed topic).

## 8. 10,000 registered vs 10,000 concurrent students

**10,000 registered students** is a data-size question.

- A student's rows (user, progress, homework, exam attempts, arcade runs) take a few KB.
- 10,000 students come to well under 100 MB of the 500 MB D1 limit.
- After QA-DB-01, every lookup on a student request path uses an index (§6.4). Before the fix, every login read the whole users table.
- **Conclusion: fine.**
- **Watch two plan quotas:**
  - **Requests.** The Workers Free plan has 100,000 requests a day. A student who studies for 30 minutes makes about 60–150 requests. That is roughly 700–1,500 active students a day before the quota.
  - **Mail.** 95 verification mails a day (QA-CAP-01).

**10,000 concurrent students** is not proven by anything in this round.

- Cloudflare Pages Functions scale out across many isolates, so the worker itself is not a single process like the local copy.
- The real limits would be:
  - **D1.** A single database executes queries one at a time, so writes such as progress saves queue up. This is the first bottleneck to test.
  - **The free plan's daily quota.** It would be exhausted in minutes.
- Load of that size was deliberately not sent to production (rule: no destructive or high-volume tests on production).
- **To prove it:**
  1. Use a separate Cloudflare staging project with its own D1.
  2. Put it on a paid plan for the test window. This is the owner's decision; no purchase was made.
  3. Run `qa/perf/platform_load.k6.js` in steps up to the target.
- **Honest statement:** the code paths are correct under concurrency (local: 0 errors, no lost writes up to 200 VUs). Capacity at 10,000 concurrent is unverified.

## 9. Production readiness

- **Ready to deploy after review:**
  - All seven fixes are small; each touches one file or one additive migration.
  - Each has a regression test that fails on the old code.
  - The full local regression is green (§7).
- **Deploy order (unchanged):** Books Worker first (no change this round), then Pages.
- **Rollback:** the previous Pages deployment R6 (`8505da8a`) stays available.
- **Blockers outside the code:**
  - The repository is still **public**. The owner wants to make it private.
  - CI deploy: the earlier deploy attempt hit the 120-min timeout. The owner has not answered whether to raise it to 180.
- **Not verified here:**
  - The books domain from this environment (proxy CONNECT 502).
  - A human German review of the arcade chapters.
  - Capacity at 10,000 concurrent (§8).
- The platform is **not claimed to be bug-free.** The open items are listed in §4.

## 10. Evidence and privacy

- **`qa/evidence/<suite>/` (committed):** screenshots of non-paid screens with synthetic accounts, plus results, console and network logs.
- **`qa/evidence-private/` (git-ignored, local only):**
  - screens of paid content and exams
  - all Playwright traces and videos, which can hold session cookies and snapshots of paid pages
- No secret, token or real student data appears in any report. The tokens and cookies used were those of local synthetic accounts on the local copy.
