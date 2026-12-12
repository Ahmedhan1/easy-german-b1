# Responsive test report

Date: 2026-12-12. Chromium (Playwright) with emulated viewports, local copy. Evidence: `docs/audit/evidence/pagesweep.tsv` has one row per page state, with route, size, role, status, errors, overflow, unnamed controls and the control count.

## Viewports

| Name | Size | Used by |
|---|---|---|
| phone | 360 × 740 (also 390 × 844, 412 × 823) | `pagesweep.js`, `mobile.js`, `mockexam.js`, `levelexam.js`, `adminmobile.js`, `booksui.js` |
| tablet | 768 × 1024 (also 820 × 1180) | `pagesweep.js`, `booksui.js` |
| laptop | 1366 × 860 (also 1280 × 860) | `pagesweep.js`, `bookwriting.js`, most flow tests |

## Results

| Area | States | Horizontal overflow | JS errors | Result |
|---|---|---|---|---|
| Public pages (35) × phone / tablet / laptop, visitor | 105 | 0 | 0 | PASS |
| Student app, 25 views × free and paid × phone / laptop | 100 | 0 | 0 | PASS |
| Admin panel, 20 views × phone (side menu through `#mMenu`) / laptop | 40 | 0 | 0 | PASS |
| **Total page sweep** | **245** | **0** | **0** | **PASS** |
| Phone sweep, 360 px, AR (RTL) and EN (LTR): nothing sticks out, tap targets ≥ 32 px | all public pages, all student sections and details, all admin sections | 0 | 0 | PASS (`mobile.js`) |
| Books: sign-in, level choice, library, Grammar Compass, account in EN/AR/DE × phone 360 / tablet 820 / desktop 1366 | | 0 | 0 | PASS (`booksui.js`) |
| Course-book pages (Kursbuch): phone layout, original page beside the electronic page on wide screens | | 0 | 0 | PASS (`kursbuch.js`) |
| Mock exam and level exam on a phone (timer, module tabs, audio, writing) | | 0 | 0 | PASS (`mockexam.js`, `levelexam.js`) |

"Overflow" means the page is wider than the viewport (`scrollWidth > clientWidth`). When it happens, the sweep names the widest element, so a failure points at its cause.

## Limits

- Emulated viewports in Chromium only: no real iOS Safari or Android Chrome, and no Firefox or WebKit run.
- Landscape phones and very large screens (≥ 1920 px) were not swept.
