# UI / UX audit

Method:
- Playwright on desktop (1280 px) and phone (390–412 px), in Arabic (RTL), English and German.
- Screenshots were checked by eye, and the main checks are automated in tests: `mobile.js`, `langmix.js`, `clickall.js`, `tour.js`, `audit2.js` (260 page views), plus the new `onboarding.js` and `examui.js`.
- Lighthouse accessibility scores are in PERFORMANCE_AUDIT.md.

## Changed in this round

| ID | Screen | Problem a student had | Change | Evidence |
|---|---|---|---|---|
| UX-01 | Level exam | Clock and progress scroll away. On a phone a sticky bar would hide under the 115 px app menu: the first version did, and a screenshot showed it | Sticky bar under the menu with time, "x / y answered", "✓ saved" and part links 1–5 | `examui.js`: `elementFromPoint` finds the bar on top, desktop and phone |
| ONB-01 | Registration | 9 fields before the first lesson | 4 fields plus a reason for the phone number | `onboarding.js` |
| ONB-02 | First visit after Google | Blocking form with birth date and country | 3 fields: first name, last name, phone | `onboarding.js` |
| — | Home | No hint that certificate details are missing until the exam | Reminder card linking to the profile (enrolled students only) | `onboarding.js` |
| — | Exam hand-in | Confirmation did not say answers become final | Adds "After handing in you cannot change any answer" (ar/en/de) | `examui.js` |
| A11Y-02 | Account | Labels not tied to fields | `for`/`id`, `aria-describedby` | `onboarding.js`, Lighthouse "label" |

## Found, not changed (recommendations)

| ID | Screen | Finding | Recommendation |
|---|---|---|---|
| PERF-01 | Shop | Page jumps when prices and books load (CLS 0.40); 4 MB of covers | reserve heights; WebP covers |
| PERF-02 | Placement test | Footer jumps (CLS 0.25) | min-height for the test area |
| PERF-03 | Account | Form jumps when the Google button arrives (CLS 0.12) | reserve 44 px |
| — | Books vs. app | Books close on the end date, the app 7 days later | align (SUBSCRIPTION_ENTITLEMENT_AUDIT.md) |
| BOOK-01 | Books | 🔊 uses the browser's own voice for most sentences because the recorded book voices were never deployed | deploy (blocked by CI) |

## Checked and in order

- RTL layout in Arabic on phone and desktop: `mobile.js` and `langmix.js` (baseline run in TEST_EXECUTION_REPORT.md).
- Every button in the app opens something without a JS error: `clickall.js`.
- No mixed-language strings in a page: `langmix.js`.
- Admin on a phone: `adminmobile.js`.

## Screenshots

`examui.js` saves `examui_bar_phone.png` and `examui_bar_desktop.png` to `$OUT` (the full check sets `OUT` to `report/files`). The screenshots show only local test data.
