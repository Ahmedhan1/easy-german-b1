# Authentication and onboarding audit

## Ways in

| Path | Route | Notes |
|---|---|---|
| E-mail + password | `POST /api/auth/register`, `/login` | PBKDF2-SHA256 with 20k iterations and a salt; Turnstile on registration; rate limits |
| Google | `POST /api/auth/google` | Google ID token checked with Google's `tokeninfo`, including `aud` = our client ID and `email_verified` |
| Password reset | `/forgot`, `/reset` | e-mailed token; `pw_changed` ends old sessions |
| Trial | `/trial/` → `ddt` cookie | no account needed |
| Staff | `/api/admin/login` | separate `dda` cookie, SameSite=Strict |

## Defects found and fixed

| ID | What a user experienced | Fix | Test |
|---|---|---|---|
| SEC-01 | Signing in with Google could land you in an account someone else had registered with your e-mail; staff e-mails got a student session | Safe linking rules (see SECURITY_AUDIT.md) | `examattempt.js` |
| ONB-01 | Registration asked 9 fields, including country, city, birth date and birth place, before you had an account | Only name, e-mail, phone and password. The phone field explains why it is needed ("For WhatsApp support and your trainer – we never share it"). Certificate details moved to the profile page as optional | `onboarding.js` |
| ONB-02 | After Google sign-in, a blocking form required birth date and country although the server needs only first name, last name and phone | The blocking form asks only those three | `onboarding.js` |
| ONB-03 | Saving a profile form that did not include every field erased the missing fields | Absent fields keep their stored value | `onboarding.js` (birth date survives a name-only save) |
| ONB-04 | No Google One Tap | One Tap (FedCM, `context: signup/signin`, `itp_support`); skipped when `navigator.webdriver` so tests stay stable | code review; One Tap cannot run in the sandbox |
| A11Y-02 | Screen readers could not tie labels to fields | `for`/`id` on all 8 labels; phone hint via `aria-describedby` | `onboarding.js` |

### Where the certificate details went

Both certificates (the level certificate and the placement test certificate) print the birth date at the moment they are issued, so the data is still collected, just later:

- **Profile page:** a section "Certificate details" with country, city, birth date and birth place, all optional.
- **Home screen:** a reminder card (`certCard()`) for enrolled students whose details are missing. It links to the profile.
- **Level exam start card:** warns if the details are missing, so the certificate will not be issued without them.
- **Placement test registration form (`/test/`):** **unchanged** on purpose. Its certificate is issued straight away and needs the data.

### Backward compatibility

- Existing users and stored data are untouched; no field was removed from the database.
- Old clients that still send all fields keep working (the server accepts them as before).
- Three tests (`e2e3.js`, `trial.js`, `coach.js`) filled the removed fields. They now skip those fills, and `e2e3.js` additionally fails if the birth-date field reappears in the registration form. No assertion was removed.

## Test evidence

| Test | Result | Covers |
|---|---|---|
| `tests/onboarding.js` | 29/29 PASS | registration fields (desktop en, phone ar), label ties, profile without data loss, Google short step, reminder card |
| `tests/examattempt.js` | 33/33 PASS | Google linking rules (SEC-01), expired access (ENT-01), exam attempts |
| `e2e3`, `trial`, `coach` | see TEST_EXECUTION_REPORT.md | full registration → app flows with the shorter form |

## Limitations

- The real Google flow (popup, One Tap, FedCM) cannot be completed in the sandbox: there is no Google account, and `gis` is blocked (ENV-02).
- The server path is tested through `GOOGLE_MOCK`, which accepts the token info directly and only on localhost.
- A manual check on production after deploy is listed in PRODUCTION_READINESS_REPORT.md.

## Development cycle 2 (2026-12-12)

The sign-in and registration code was not changed in this cycle. After registration and payment the student now sees what they
bought: the dashboard card «Your plan includes» (SUB-04, SUBSCRIPTION_ENTITLEMENT_AUDIT.md).
Accessibility of the sign-in pages was checked with axe (`tests/a11y.js`): `/account/` had no critical or serious
violation; the admin sign-in had a missing logo alt and labels without `for` (A11Y-04, fixed).
Regression: `onboarding` 29, `subscribe` 18, `flow97c` 50 (Local verified).

Still open from the first round: Turnstile size (third-party), the Google button inserted late (CLS 0.029 locally,
below the 0.1 limit).

## Development cycle 3 (2026-12-12): Google Sign-In verification plan

**Status: Not verified.** No real Google sign-in has completed in any environment we control. The server path is
**Locally tested** with `GOOGLE_MOCK` (`examattempt.js`, `onboarding.js`). Read-only check on production
(2026-12-12): `/api/config` publishes a Google client ID (`google` is set; the client ID is public by design). That proves the
button is configured, **not** that sign-in works.

Steps for the owner (or a tester with a real Google account), on a phone and on a desktop browser, after the next deploy:

| # | Step | Expected | Evidence to keep |
|---|---|---|---|
| 1 | Google Cloud console → OAuth client of the client ID above → «Authorised JavaScript origins» | `https://dabeideutsch.com` (and `https://www.dabeideutsch.com` if used); consent screen **published** (not «Testing», which only lets listed test users in) | screenshot of the origins list, no secrets |
| 2 | Private window → `/account/` → «Continue with Google» with a **new** Google account | account created; short step asks only first name, last name, phone (ONB-02); lands in `/app/` | DB row in `users` with `google_sub` set (admin → students) |
| 3 | Sign out, sign in again with the same Google account | same account (no duplicate); session cookie `dds` | admin: one student only |
| 4 | Register with e-mail + password (do **not** verify), then «Continue with Google» with the same address | the password is removed and old sessions end (SEC-01 rule) | `users.pw_changed` set |
| 5 | Try with a trainer/admin e-mail | refused (403), no student session | screenshot of the message |
| 6 | One Tap on Chrome (signed in to Google) | the One Tap prompt appears; signing in works; dismiss → no prompt again for a while | screenshot |
| 7 | Safari / iPhone (ITP) | the button popup works (`itp_support`) | screenshot |
| 8 | Arabic UI (`?lang=ar`) | button and the short step are RTL and translated | screenshot |

When steps 1–5 pass, set AUTH status to «Production tested» with the date. Nothing in this plan needs a secret: the
client **secret** is not used (ID-token flow); `GOOGLE_CLIENT_ID` is a public value. Do not paste tokens into tickets.
