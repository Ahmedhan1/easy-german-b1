# Production readiness report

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
