# Changelog

## 2026-12-11 — audit and fix round (branch `claude/peaceful-hopper-z1wh4p`, not deployed)

### Security
- **SEC-01 (critical):** Google sign-in no longer joins an account registered by someone else with the same, never-verified e-mail. When it links, the old password is removed and old sessions end. Staff e-mails are refused.
- **SEC-02:** rate limit on `/api/auth/google` (40 per 15 min per IP).

### Subscriptions
- **ENT-01:** a subscription past its end date + grace days no longer opens homework, files, sessions or the level exam through the API.

### Level exam
- **EX-05:** the 60-minute limit is enforced by the server.
  - New table `exam_attempts`: migration `0011_exam_attempts.sql`, also created on first use.
  - A hand-in more than 10 minutes late keeps the answers but scores 0 in Schreiben/Sprechen and does not pass.
- **EX-08:** the same attempt cannot be handed in twice (409 `duplicate`).
- **UX-01:** sticky exam bar with time, answered count, save mark and part links, placed under the phone menu.
- The hand-in confirmation says answers become final. The start card warns when certificate details are missing.

### Registration and profile
- **ONB-01/02:** registration asks for name, e-mail, phone and password only. The first-visit form after Google asks for names and phone only.
- Certificate details (country, city, birth date, birth place) are optional on the profile page, with a reminder card on the home screen.
- **ONB-03:** saving the profile keeps fields the form did not send.
- **ONB-04:** Google One Tap.
- **A11Y-02:** labels tied to their inputs.

### Deployment
- **DEP-01:** every page loads its scripts and stylesheets with a content version (`tools/stamp_assets.py`), so a deploy reaches students at once instead of after Cloudflare's 4-hour browser cache.
- `full_check.sh --shard N/M` runs every M-th test, for parallel CI jobs. It is verified to cover all 55 tests once.
- `full_check.sh` enables `GOOGLE_MOCK` in the local `.dev.vars`; it works only on localhost.

### Tests
- New: `examattempt.js` (33 checks), `onboarding.js` (29), `examui.js` (25), `assetstamp.mjs`. All are in the full check.
- `e2e3.js`, `trial.js` and `coach.js` no longer fill the removed registration fields. `e2e3.js` now also fails if the birth-date field comes back.

- `roles.js` and `e2e4.js` start the level exam before handing it in, as the app does since EX-05. Their checks are unchanged.
- `full_check.sh` starts each run with today's *local* mail log cleared and local automatic marking switched on (TST-01, TST-02).

### Documentation
- `docs/audit/`: the 17 reports of this round, the defect register and the test coverage matrix.

Earlier rounds: see `docs/qa/` (EX-01–EX-07, A11Y-01, BA-01/02, CI-01–03) and the git history.
