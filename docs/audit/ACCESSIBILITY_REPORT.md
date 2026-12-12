# Accessibility report

Date: 2026-12-12. Standard: WCAG 2.1 A/AA as checked by axe-core, plus our own checks. Everything ran locally in Chromium; the Lighthouse accessibility scores of the live pages after the deploy are in `PERFORMANCE_AUDIT.md`.

## Checks and results

| Check | Scope | Result |
|---|---|---|
| **Every control has an accessible name** (button, link, field, select, textarea: label `for`, `aria-label`, `aria-labelledby` or text) | `pagesweep.js`: 35 public pages × 3 sizes, 25 student views × free/paid × phone/laptop, 20 admin views × phone/laptop. **245 page states, 25,357 controls** | **0 unnamed** (after A11Y-09 and A11Y-10) |
| axe-core WCAG 2.1 A/AA, gate: no critical or serious violation | `a11y.js`: home, shop, placement test, account, student dashboard, exam training and mock exams, admin sign-in; phone and desktop | PASS (see `TEST_EXECUTION_REPORT.md`) |
| Tap targets ≥ 32 px, nothing off-screen, Arabic RTL and English LTR | `mobile.js`: public pages, every student section, every admin section at 360 px | PASS |
| Book pages: German tables and examples stay left-to-right inside Arabic pages; language switch keeps `lang`/`dir` | `booksui.js` | PASS |
| Keyboard focus visible, contrast of prices and navigation titles | fixed in cycle 3 (A11Y-03, A11Y-07, A11Y-08), still covered by `a11y.js` | PASS |
| Book exercises: every open answer box is named "Ihre Antwort"; gaps "Satz n, Lücke k"; feedback in an `aria-live` region | book app (`exBlock`), exercised by `bookwriting.js` in all 23 books | ok |

## Fixed in this release

| ID | Where | Problem | Fix | Test |
|---|---|---|---|---|
| A11Y-09 | `/contact.html` | 7 fields of the two forms (#qf, #bf) without a linked label | `for`/`id` on each field | `pagesweep.js` |
| A11Y-10 | admin views: groups, assign (25 fields), files, placements (10), slots, settings, signature, account | labels placed before generated fields without `for` | `nameFields()` links an unlinked preceding label (or sets `aria-label` from it), also for content drawn later (MutationObserver); explicit labels for the signature file and the testimonials box | `pagesweep.js` admin, `adminmobile.js`, `a11y.js`, `adminstudents.js` |

## Earlier fixes, still guarded

A11Y-01 (exam writing box label), A11Y-02 (account labels), A11Y-03 (old price contrast), A11Y-04 (logo alt), A11Y-05 (sign-in field labels), A11Y-06 (AI coach button name), A11Y-07 (navigation title contrast), A11Y-08 (focus ring).

## Limits

- No screen-reader session with a person (NVDA, VoiceOver, TalkBack). Accessible names and roles are checked automatically, not the spoken experience.
- The book app comes from the publisher's files (patched, not rewritten). Its colour contrast was not audited with axe in this release.
- The 154 book chapters without "Before you watch" questions (books 11–16, BOOK-03) now show an empty list instead of crashing; the content gap is for the owner.
