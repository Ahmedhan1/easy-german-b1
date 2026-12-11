# Security audit

Scope: `10_platform/public/_worker.js` (all API routes), the account and app pages, production response headers, dependencies, and repository secrets. All tests ran against a local copy with test data. Production was only read with GET/HEAD.

## Findings

| ID | Severity | Finding | Status |
|---|---|---|---|
| SEC-01 | **Critical** | Google sign-in linked to any account with the same e-mail, even one whose e-mail was never verified (account squatting / takeover), and gave staff e-mails a student session | Fixed, test `examattempt.js` |
| ENT-01 | High | Expired enrolments kept access to paid API endpoints | Fixed, test `examattempt.js` |
| EX-05 / EX-08 | High / Medium | Exam time limit only in the browser; double hand-in | Fixed, tests `examattempt.js`, `examui.js` |
| SEC-02 | Low | `/api/auth/google` had no rate limit | Fixed (40 / 15 min / IP) |
| SEC-03 | Medium | `12_ops/selfhost` (miniflare 4.20260730) → sharp, undici, ws: 4 high npm advisories | Open; self-host runtime only, not production. Upgrade is breaking (miniflare 5) |
| SEC-04 | Low | books.dabeideutsch.com has no CSP | Open (recommendation) |
| — | Info | Exam listening transcript reaches the client (audio file name = hash of the sentence) | Accepted limitation (documented earlier) |
| — | Info | PBKDF2-SHA256 with 20,000 iterations | Accepted: Workers CPU limit; the rate limits below compensate |

### SEC-01 in detail

**Before:**
```
SELECT * FROM users WHERE google_sub = ? OR email = ? LIMIT 1   -- then: set google_sub, sign in
```
If someone registered `victim@gmail.com` with a password and never verified it, the real owner's Google sign-in landed in that account. The squatter's password stayed valid, so both shared one account. A trainer or admin e-mail used with Google got a student session on the staff record.

**After:**
- An exact `google_sub` match wins.
- Staff roles are refused with 403.
- Linking by e-mail to an unverified password account removes the password and sets `pw_changed`, which ends every existing session.
- Verified accounts link normally.

**Test:** `tests/examattempt.js` signs in through `GOOGLE_MOCK`, which only works when `.dev.vars` sets `GOOGLE_MOCK=1` and the request host is 127.0.0.1 or localhost. It checks that:
- the old password is rejected afterwards;
- old sessions get 401;
- the trainer e-mail gets 403;
- a returning Google user keeps their account.

## Checked and found in order

- **Cookies:**
  - `dds` (student) and `ddt` (trial): `HttpOnly; Secure; SameSite=Lax`.
  - `dda` (admin): `SameSite=Strict`.
  - All of them are HMAC-signed with `SECRET` and carry an expiry.
- **CSRF:** state-changing routes are POST/PUT/DELETE and rely on SameSite cookies. A cross-site POST does not carry the `dds` cookie (Lax) or the `dda` cookie (Strict).
- **Rate limits** (`limited()`, a D1 `hits` table): login 40 / 15 min, admin login 10 / 15 min plus a lock after 60 failures, register 40/h, forgot password 10/h, reset 20/h, AI routes per day plus an AI budget, uploads 60/h, current-password check 10 / 15 min, and now Google sign-in.
- **Production headers:** HSTS (1 y, includeSubDomains), CSP with `object-src 'none'`, `frame-ancestors 'self'`, `base-uri 'self'`, `form-action 'self'`; XFO SAMEORIGIN; nosniff; Referrer-Policy; Permissions-Policy (camera, geolocation, payment and usb off; microphone self only); COOP.
- **Residual risk:** the CSP has `script-src 'unsafe-inline'` because many pages carry inline scripts. Removing it means moving them into files, which is a larger change and is recommended for later.
- **Secrets:**
  - `git grep` for Groq, Cloudflare, OpenRouter, Google, Resend, Brevo and GitHub token patterns and private keys finds only the fake keys in `tests/aikeys_unit.mjs`, which are fixtures.
  - `12_ops/sync_deploy_repo.sh` runs the same scan before every sync to the public repository.
  - The Cloudflare token used here is injected by the session proxy. It is not in any file, log or commit.
- **Dependencies:**
  - `npm audit --omit=dev` in `12_ops`: 0 vulnerabilities.
  - `10_platform` has no runtime npm dependencies (vanilla JS on Workers).
  - Self-host: see SEC-03.
- **Mock switches:** `AI_MOCK`, `MAIL_MOCK` and `GOOGLE_MOCK` are read only from `.dev.vars` (git-ignored, local). `GOOGLE_MOCK` also requires a localhost hostname, so a variable set by mistake in production cannot be used from the internet.

## Not done (and why)

- No penetration or load test against production (rule 7).
- No change to the CSP or Cloudflare security settings (would need approval). SEC-04 is a recommendation.
