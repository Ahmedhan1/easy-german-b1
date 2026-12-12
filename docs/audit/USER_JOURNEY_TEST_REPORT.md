# User journey test report

Date: 2026-12-12. All journeys ran with Playwright (Chromium) against the **local** copy of the site and the books Worker, on synthetic accounts (`*@example.com`) and local test licences. No real customer account, subscription or payment was used or changed. The results per test are in `TEST_EXECUTION_REPORT.md`; this report maps the brief's journeys A–F to the tests that walk them.

Legend: **Tested** = runs in the regression with a browser or HTTP and passes · **Mock** = tested against the local mock of a third party (said so) · **Not tested** = with the reason.

## A. New visitor

| Step | Status | Test |
|---|---|---|
| Home, course pages, guides, exam pages, contact, privacy, 404: 35 public pages × phone 360, tablet 768, laptop 1366: no JS error, no horizontal overflow, every control named | Tested | `pagesweep.js` |
| Every internal link on the public pages answers (27 distinct) | Tested | `pagesweep.js` |
| Contact forms (question, call-back) send and are stored | Tested | `audit97.js`, `clickall.js` |
| Placement test without an account → result → sign-up | Tested | `e2e3.js`, `e2e4.js`, `onboarding.js` |
| Free trial address `/trial/` → sign-up → trial in the app | Tested | `trial.js`, `trialui.js` |
| PDF shop as a guest: catalogue, cart, checkout asks for an account | Tested | `shop.js` |
| SEO basics (titles, canonical, sitemap, robots) | Tested | `seo.js` |

## B. Registration and sign-in

| Step | Status | Test |
|---|---|---|
| Register with e-mail/mobile and password (labels, reasons, validation) | Tested | `onboarding.js`, `e2e3.js` |
| E-mail confirmation: link, resend (old link dies), link works once | Tested; e-mail in mock mode (`MAIL_MOCK=1`, the mail body is read from `mail_log`) | `mailtest.js` |
| Sign in / sign out; wrong password refused | Tested | `mailtest.js`, `audit97b.js`, `clickall.js` |
| Forgotten password: same answer for unknown e-mails, token not in the address bar, mismatched passwords refused, the new password logs out other devices, the link works once | Tested (mail mock) | `mailtest.js` |
| Session expiry: an expired, stretched, re-addressed or junk session cookie is refused; a correctly signed one works | Tested (new) | `apisweep.js` "sessions" |
| Duplicate account (same e-mail / mobile) | Tested | `onboarding.js`, `audit97b.js` |
| Google sign-in, new user → one short step → dashboard; linking to an existing account whose e-mail was never confirmed ends the old password (SEC-01) | **Mock**: the server's local mock (`GOOGLE_MOCK=1`, answers only on 127.0.0.1) | `onboarding.js`, `examattempt.js` |
| **Real Google sign-in and One Tap** | **Not tested.** This needs a real Google account in a real browser; none is available here. One Tap is switched off under automated browsers on purpose (`navigator.webdriver`). I did not count a mock test as real verification. | — |
| Profile (certificate details optional), mobile layout | Tested | `onboarding.js`, `mobile.js` |
| Account linking books ↔ platform (SSO with the licence) | Tested | `booksso.js` |

## C. Free student (registered, no plan / trial)

| Step | Status | Test |
|---|---|---|
| Locked views show the lock card (25 student views × free × phone/laptop) | Tested | `pagesweep.js`, `levellocks.js` |
| The server refuses paid data, also by direct URL: per-level files, videos, homework, exam, files, sessions | Tested | `entitlements.js`, `apisweep.js` (free × 92 routes) |
| Trial opens only the A1.1 sample; the A1.2 chapter is not handed out | Tested | `trial.js`, `entitlements.js` |

## D. Paid student, every plan

| Step | Status | Test |
|---|---|---|
| Plans A1 / A2 / B1 / B2 and combinations: each opens exactly its levels (files, videos, books, homework, exam) | Tested | `entitlements.js`, `plancard.js`, `levellocks.js` |
| "Your plan includes" card from real entitlements | Tested | `plancard.js` |
| Learning area: grammar, reading, listening, words, writing, speaking, fun, job German | Tested | `learn.js`, `learn2.js`, `words.js`, `captest.js` |
| Homework week plan → hand-in → trainer feedback → redo | Tested | `homework.js`, `roles.js` |
| Interactive books from the platform (SSO), all 23 books: writing kept, synced, private | Tested | `booksso.js`, `bookwriting.js` |
| Level exam and mock exams | Tested | `levelexam.js`, `examattempt.js`, `examui.js`, `mockexam.js` |
| Subscription request with InstaPay → receipt → checked by the team → opens | Tested (local; no real payment) | `subscribe.js` |

## E. Returning student

| Step | Status | Test |
|---|---|---|
| "Continue where you left off" from the books' progress | Tested | `continue.js` |
| Second device: same progress, same book writing, same trial end | Tested | `bookwriting.js`, `synctest.js`, `trial.js`, `mailtest.js` |
| Shared browser: the next student sees none of the previous student's book work; it comes back for the first student | Tested (new, SYNC-01) | `bookwriting.js` |
| Exam left open: answers, text, plays and clock survive a reload | Tested | `levelexam.js`, `mockexam.js` |

## F. Expired subscription, grace period

| Step | Status | Test |
|---|---|---|
| Past the end date (+ grace days) no paid feature opens: homework, level exam, files, sessions (ENT-01) | Tested on synthetic accounts whose end date the test sets in the local database | `examattempt.js`, `entitlements.js` |
| Trial end on every device | Tested | `trial.js` |
| Books licence expiry → books closed | Tested | `booksso.js`, `books_unit.mjs` |
| Renewal through the subscription request | Tested | `subscribe.js` |

No real customer subscription was changed for these tests.

## Not covered

- Real Google sign-in / One Tap (see B).
- Delivery of real e-mails by the mail provider (the content and links of each mail are tested in mock mode).
- Real payments (Stripe is not used by the site; InstaPay is a manual transfer that the team checks, simulated locally).
- Real devices (iOS Safari, Android Chrome): the tests emulate phone viewports in Chromium.
