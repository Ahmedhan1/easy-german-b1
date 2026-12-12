# Design system report

Date: 2026-12-12 · file: `10_platform/public/assets/site.css` (loaded by the public pages, account, student app and
admin) · decision on libraries: UI_LIBRARY_EVALUATION.md (no new library).

## 1. Tokens

### Existing (kept, now documented)
| Token | Value | Use |
|---|---|---|
| `--navy` / `--navy2` / `--deep` | #16213A / #1E2A44 / #0B1222 | brand, primary buttons, app navigation |
| `--gold` / `--gold-soft` | #F2B705 / #FFF4CC | call to action, highlights (offer, current exam) |
| `--red` | #D7263D | errors, wrong answers, offer bar |
| `--ok` / `--ok-soft` | #16834F / #E3F5EC | success, right answers, passed |
| `--bg` / `--card` / `--ink` / `--muted` / `--line` | #F7F8FB / #fff / #141B2D / #5D6678 / #E6E9F0 | surfaces, text, secondary text (5.4:1 on --bg), borders |
| `--r` | 20px | card radius |
| `--sh` / `--sh2` | two-level shadow | cards / dialogs |
| `--f` / `--fl` | IBM Plex Sans Arabic + Inter / Inter first | Arabic-first text / Latin numbers and German |

### Added in this cycle
| Token | Value | Why |
|---|---|---|
| `--s1`…`--s6` | 4 / 8 / 12 / 16 / 24 / 32 px | one spacing scale instead of ad-hoc margins. New components use it; existing inline margins (≈235 `style=` in app.js + learn.js) are left as they are and moved over step by step |
| `--focus` | #2F6FEB (on dark: #8FB4FF) | visible keyboard focus (WCAG 2.4.7) |
| `--warn` / `--warn-soft`, `--info` / `--info-soft`, `--err-soft` | #93370D / #FEF0C7, #1E4FD8 / #E8F0FF, #FDECEE | consistent notice colours (grace period, info, errors) |

## 2. Rules added (all pages)
* **Focus:** `:focus-visible` ring of 3 px on every link, button, field and summary, offset 2 px. Brighter on the
  dark navigation. Form fields: a ring at 38 % opacity instead of 8 % (it was nearly invisible).
* **Motion:** `prefers-reduced-motion` switches off animations and smooth scrolling.
* **Loading state:** `.skel` placeholder (shimmer that keeps the content's space). The student app starts with a
  skeleton marked `aria-busy` instead of «…».
* **Layout stability:** page-level `<main>` fills one screen, so the footer added after loading never jumps. The offer
  bar keeps its space on a first visit. The shop reserves the space of its price, pills, bundle grid and book grid
  (PERF-03).

## 3. Component patterns (existing, now consistent)
| Pattern | Class / element | Notes |
|---|---|---|
| Button | `.btn` + `gold` (main action) / `navy` (secondary) / `soft` (tertiary) / `sm` | one gold button per card. Touch targets ≥ 44 px on new components (plan card lines, mock-exam buttons ≥ 56 px) |
| Card | `.card` | radius `--r`, shadow `--sh` |
| Notice | `.msg` / `.msg.err` | errors in words, never only colour |
| Confirmation | inline `role=alertdialog` card | used for the exam hand-in (no browser `confirm()`) |
| Disclosure | `<details><summary>` | FAQ, model answers, review |
| Icons | `/assets/icons.svg#i-*` sprite, `aria-hidden` | names checked against the sprite (the plan card first used three missing ones; replaced) |

## 4. Accessibility baseline (tested)
`tests/a11y.js` runs axe-core (WCAG 2.1 A/AA) on home, shop, placement test, account, admin sign-in, the student
dashboard and exam training, on a phone and a desktop. Gate: no critical or serious violation.
The first run found 8 failing page/device combinations with 6 distinct issues (5 axe rules). They are listed in UI_UX_IMPROVEMENT_REPORT.md with their fixes.

## 5. Not done (honest)
* The ≈235 inline `style=` attributes in the student app were not converted to classes. That is a large mechanical
  change; each view would need its own visual check.
* No dark mode.
* The admin panel follows the same tokens but was not redesigned.
