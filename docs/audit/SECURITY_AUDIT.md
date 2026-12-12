# Security audit

## Full-system audit, 2026-12-12 (this release)

Non-destructive only. Every attack test ran against the **local** copy with synthetic data. Against production I made only read-only requests: response headers, pages, visitor refusals, and the read-only database checks.

### New findings

| ID | Severity | OWASP | Finding | Status |
|---|---|---|---|---|
| SYNC-01 | High | A01 Broken access control | Books on a **shared browser**: after sign-out, the next student saw the previous student's book notes, course-book answers and saved words. All three were **merged into the next student's account**. | Fixed: licence fingerprint `who` from `/api/progress` and `/api/words`; another licence's copy is parked, never merged. Test `bookwriting.js` (shared browser). |
| SEC-08 | Low | A07 Identification and authentication failures | Student sessions are stateless signed cookies (180 days). Sign-out removes the cookie in that browser only; a copied cookie keeps working until it expires or the password changes. | Open (owner decision; proposal in `DEFECT_REGISTER.csv`). Expired, stretched, re-addressed and junk cookies are refused (new `apisweep.js` check). |

### Checked in this release

| Area (OWASP Top 10 2021) | How | Result |
|---|---|---|
| A01 access control | `apisweep.js`: 92 site routes × 5 roles (579 calls), trainer isolation, permission removal, student data isolation (`?user_id=`), books Worker routes as a visitor | no route open to a lower role |
| A03 injection | SQL-like strings, `../` paths and `<script>` in every route's id and body; stored XSS through a student name into the admin list | no 5xx; users table intact; the name is shown as text |
| A04 insecure design | exam clock on the server, single hand-in, entitlement expiry + grace (`examattempt.js`); price computed on the server (`shop.js`) | ok |
| A05 misconfiguration | CSP and headers on the site and the books (`bookshadow.js` CSP check); live headers after the deploy (`DEPLOYMENT_REPORT.md`) | ok |
| A07 authentication | session expiry and tampering (`apisweep.js`), reset links single-use, the new password ends other sessions (`mailtest.js`), Google linking (SEC-01, mock) | SEC-08 above |
| A08 data integrity | book progress merge per licence (SYNC-01); 31 database integrity checks on production (read-only) | clean |
| Secrets | no token, key or password in commits, reports or screenshots. The test secret in `.dev.vars` is local-only and never committed (gitignored). The Cloudflare token is injected by the proxy and never written to disk. | ok |
| Public repository | nothing synced to `dabei-deutsch` in this release (`publicsync.mjs` keeps blocking paid content and answer keys) | ok |

### Not done

- No destructive or load testing against production (as the brief requires).
- No third-party penetration test or automated scanner (for example ZAP) against production.
- SEC-03 (self-host miniflare advisories) and SEC-05/SEC-06 (public repository contents; the owner will make it private) are unchanged. See below.

## Earlier audit

Scope: `10_platform/public/_worker.js` (all API routes), the account and app pages, production response headers, dependencies, and repository secrets. All tests ran against a local copy with test data. Production was only read with GET/HEAD.

## Findings

| ID | Severity | Finding | Status |
|---|---|---|---|
| SEC-01 | **Critical** | Google sign-in linked to any account with the same e-mail, even one whose e-mail was never verified (account squatting / takeover), and gave staff e-mails a student session | Fixed, test `examattempt.js` |
| ENT-01 | High | Expired enrolments kept access to paid API endpoints | Fixed, test `examattempt.js` |
| EX-05 / EX-08 | High / Medium | Exam time limit only in the browser; double hand-in | Fixed, tests `examattempt.js`, `examui.js` |
| **SEC-05** | **High** | Subscriber-only lesson files, including the interim tests with their answers, are committed in the **public** repository `dabei-deutsch` and downloadable from GitHub, although the site serves them only to subscribers | **Sync fixed (local, `bfbc15bf`)**; public history and visibility: owner (see below) |
| **SEC-06** | **High** | The **level-exam questions with their answer key** (`const EXAM` in `site/public/_worker.js`) are in the public repository. The site never sends them to the browser (`examPublic`), but the source code is public | **Sync fixed (local, `bfbc15bf`)**; recommend rotating the questions once the repo is private |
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

## SEC-05: lesson content in the public deploy repository

| Request | Answer |
|---|---|
| `https://dabeideutsch.com/learn/exams.json` | 403 (subscribers only, `mayRead`) |
| `https://raw.githubusercontent.com/Ahmedhan1/dabei-deutsch/main/site/public/learn/exams.json` | **200** |

**What is exposed.** The files are `site/public/learn/{exams,listening,reading,writing,fun}.json` and `site/public/app/videos.json`, about 330 KB in total. They were committed in `215df2f`. `exams.json` holds the 12 interim tests; its note says "the right option is always the first one", so the answers are readable.

**Why they are still there.** `12_ops/sync_deploy_repo.sh` now excludes these files. But `rsync --exclude` never deletes files that are already committed, so they stayed. The script's own guard now refuses every sync until they are removed. This is also why I did not sync this round's fixes into `dabei-deutsch`.

**Options. Each needs the owner's decision.**
1. `git rm` the files in `dabei-deutsch`. This stops further exposure of updates, but the old copies stay in git history. The public repo's *Deploy dabei Deutsch website* workflow would then deploy a site without lesson content, so the site must be deployed only from `easy-german-b1`. That is already the case for the per-level files (`learn/lv/*`), which were never public.
2. Make `dabei-deutsch` private as well. This is allowed (it is not making a private repo public), but its Actions minutes would then count against the account (ENV-01).
3. Rewrite the public history to remove the files. This is destructive, and copies may already exist in forks or clones.

I did nothing here because each option changes either the deploy path or a public repository.

## Development cycle 2 (2026-12-12): SEC-05 / SEC-06 resolved in the sync

The owner decided: no rewrite of the public history in this cycle; the owner makes `dabei-deutsch` private; until then
it is treated as exposed; production deploys only from `easy-german-b1`.

What changed in `12_ops/sync_deploy_repo.sh` (commit `bfbc15bf`):
* every subscriber-only file is **removed** from the mirror's tree (`git rm --cached` + delete), not only excluded:
  `site/public/app/videos.json`, every `site/public/learn/*.json` except `voice.json`, every `learn/lv/*` except `teaser`.
  The script stops if any remains;
* the level-exam block `const EXAM = {…}` is replaced by an empty object in the mirror's `_worker.js`. The script
  stops if the block is not found or if a known exam question is still present;
* the mirror gets a `deploy-site.yml` that **refuses** to deploy (production comes only from the private repository).
  All production workflows in `easy-german-b1` also check `github.repository`.

Test `tests/publicsync.mjs` (11/11, local, no network): in a temporary git repo it checks that the stripped EXAM is
in the mirror while the private source keeps it, that only `voice.json` remains among the learn files, that the
pre-committed `exams.json` is deleted, that `lv` holds only `teaser`, that there is no `videos.json`, `.dev.vars`,
i18n or kursbuch data, and that the refusing workflow is present.
A dry run into a throwaway clone of `dabei-deutsch` removed the 6 exposed files. **Nothing was pushed to
`dabei-deutsch`.**

Still exposed until the owner acts: everything already in the public history (lesson JSON of commit `215df2f`, the
EXAM block of every published `_worker.js`). After the repository is private: consider rotating the level-exam
questions (content decision, needs a verified source).

Other checks in this cycle:
* Paid content through direct URLs and APIs: `/learn/lv/<level>/*.json` 403 without entitlement (levellocks),
  `/learn/*.json` admin/preview only, mock exams read only the entitled level's content (mockexam), plan card
  only for paid enrollments (plancard).
* The book voices set is stored in the **private** bucket `dabei-uploads/build/book-voice/`, not in a public path or artifact.
* The type check found no security defect. The 8 errors were typing gaps (signature settings, AI result object, shop
  books tuple, ISO week arithmetic).


## Development cycle 3 (2026-12-12)

| ID | Change | Status |
|---|---|---|
| SEC-03 | self-host dependencies: `undici`, `ws` and `sharp` pinned to patched versions via `overrides`; `npm audit` reports 0 | FIXED (local) |
| SEC-04 | books Worker sends a Content-Security-Policy on every HTML page: scripts/images/media/connections only from self, the platform and YouTube; `object-src 'none'`; `frame-ancestors 'self'`. `'unsafe-inline'` is still needed by the book app | FIXED (local), not deployed |
| SEC-07 | book and library pages linked icons on the hard-coded production host: now relative | FIXED (local) |
| BS-01 | new cross-site route for book shadowing. CORS with credentials **only** for `https://books.<host>` and **only** on `/api/upload` and `/api/me/shadow`; other origins get 403 on the preflight; other routes are not opened. Hand-in requires the subscription, checks the recording's owner (R2 metadata), 409 on a duplicate, 20 a day | FIXED (local), not deployed |

Student recordings are personal data. They stay in the private bucket, playback goes through the trainer permission
check (`hwfile`), the student list is `private, no-store`, and the privacy text in the books says when a recording
leaves the device. **Owner decision:** how long recordings are kept (SHADOWING_RECORDER_REPORT.md §5).

Not changed (brief §13): DNS, secrets, production infrastructure, repository visibility. Nothing was pushed to the
public repository `dabei-deutsch`. The public mirror rules (`publicsync.mjs`) still pass. No paid content is synced.
