# UI / UX improvement report

Date: 2026-12-12 · branch `claude/peaceful-hopper-z1wh4p` · earlier findings: UI_UX_AUDIT.md (first round)
Related: DESIGN_SYSTEM_REPORT.md (tokens, states), UI_LIBRARY_EVALUATION.md (no new library), PRODUCT_COMPLETENESS_REPORT.md.

## 1. Approach
The aim was a premium, trustworthy experience for the first paying student, measured rather than restyled:
* **Reference patterns** (from general product knowledge of Duolingo, Babbel, Busuu, Lingoda, Memrise; no live browsing
  was done in this session): one clear next step on the home screen; visible progress and streaks; short, numbered
  practice units with a result you can come back to; exam practice that looks like the real exam; plan benefits
  visible after purchase; quiet, stable pages (no jumping content); full keyboard and screen-reader access.
  dabei already had several of these (the «today» card, streak, points, weekly homework card, learning path). The
  gaps below were the ones that broke the pattern.
* **Measured** with Playwright, the browser's layout-shift API and axe-core. Every fix is guarded by a test.

## 2. What changed for the student

| Area | Before | After | Evidence |
|---|---|---|---|
| Exam practice | one «mock exam» whose content rotated; the student could not tell which exam they had taken | **4 numbered Probeprüfungen per level** with start / continue / best %, «repeat» and «next exam» on the result page, honest «not official» note | mockexam 63/63; `evidence/mockcard_phone.png` |
| Dashboard | the purchased benefits were only in the sales text | **«Your plan includes»**: levels, access end (and grace), each feature with an *Open* button, sessions used/total, the trainer | plancard 15/15; `evidence/plancard_phone.png` |
| Page stability (first visit) | content jumped when the offer bar, the footer and the shop's prices arrived | everything keeps its place | cls 12/12 (below) |
| Loading | the student app showed «…» | skeleton with the shape of the dashboard, marked busy for screen readers | a11y, audit97 |
| Keyboard | form fields' focus ring at 8 % opacity, buttons on the dark navigation without a visible focus | 3 px focus ring everywhere, brighter on dark | DESIGN_SYSTEM_REPORT.md |
| Motion | animations always on | off when the system asks for reduced motion | CSS |
| Package names | a name edited in the admin could show «[object Object]» in English/German | name helper with fallback | plancard; UI-12 |

### Layout shift (CLS) – local, first visit, Chromium (`tests/cls.js`, threshold 0.1)
| Page | Desktop before | Desktop after | Phone before → after | Production Lighthouse before |
|---|---|---|---|---|
| / | 0.082 | 0.004 | 0.024 → 0.000 | (home perf 90) |
| /shop/ | **0.568** | **0.002** | 0.000 → 0.000 | 0.396 |
| /test/ | 0.156 | 0.004 | 0.000 → 0.000 | 0.252 |
| /account/ | 0.056 | 0.029 | 0.000 → 0.000 | 0.133 |

Causes found and fixed: the offer bar was drawn only after `/api/config` on a first visit (41 px; 99 px on phones in
en/de). The footer was added while the page was still short. The shop's price, its five «pills» and the bundle and book
grids had no size before loading. The test fails on the old shop (0.542), so it really guards the fix.
Production numbers will change only after a deploy (needs approval).

### Accessibility (axe-core, WCAG 2.1 A/AA; `tests/a11y.js`)
| Issue | Where | Fix |
|---|---|---|
| A11Y-03 colour contrast (serious): struck-through old price #8a93a6 on white (≈3:1) | shop bundles, phone + desktop | #5D6678 (5.8:1) |
| A11Y-04 image without alt (critical) | admin sign-in logo | alt="dabei Deutsch" |
| A11Y-05 form fields without labels (critical) | admin sign-in e-mail + password | `<label for>` |
| A11Y-06 button without a name (critical): AI-coach button (its text is hidden on phones) and a logo link without a name | student app | aria-label on both |
| A11Y-07 colour contrast (serious): navigation group titles #6F7B96 on #0B1222 (4.4:1 at 11 px) | student app, desktop | #8A96B0 (6.3:1) |

Result (Local verified, 7 pages × phone/desktop):

| Commit | Result |
|---|---|
| `0035dcf1`, before the fixes | 6 passed, 8 failed |
| `30d7309d`, after the fixes | **14 passed, 0 failed** |

The gate is no critical or serious violation. Moderate and minor findings are not gated and were not counted.

## 3. Not changed (and why)
* **Full visual redesign / new component library:** not done. Every candidate library needs React and a build step
  (UI_LIBRARY_EVALUATION.md). The measured problems were fixed in place instead.
* **≈235 inline styles** in the student app: not converted (large mechanical change; needs per-view visual checks).
* **Admin panel:** sign-in fixed for accessibility; the panel itself was not redesigned (staff-only).
* **Registration** was simplified in the first round (4 fields + Google, short onboarding; AUTH_AND_ONBOARDING_AUDIT.md).
  It was not changed again.
* **Book reader:** reader and Kursbuch scripts are now versioned (no stale 4-hour cache) and the course audio
  revalidates (ETag, 304). Its layout was not redesigned.


## Development cycle 3 (2026-12-12)

- Book recorder: «Send to my trainer» uses the reader's existing button style. It shows a clear status for every case
  (sending, sent, no connection, not signed in, no subscription, too long, too many), and the recording is always kept
  for a retry.
- Homework page: a card «Your recordings from the books» built from the existing card and icon components (no new
  library). Status: Sent to the trainer / Trainer answered · grade / Please try again.
- No working screen was redesigned. The books and homework pages were checked in their tests (booksui, bookvideos,
  homework, bookshadow) and in the full run.
