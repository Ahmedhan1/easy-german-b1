# dabei Deutsch – design system (recovery phase 2)

One layer of tokens and component rules for the public site, the student app and the admin area.

| File | What it holds | Loaded |
|---|---|---|
| `10_platform/public/assets/site.css` | colours, spacing (`--s1`…`--s6`), radius, shadows, fonts, base components (`.btn`, cards, header, footer) | first, on every page |
| page styles (inline `<style>` in `app/`, `admin/`; `arcade/*.css`) | layout of that page only | after `site.css` |
| `10_platform/public/assets/ds.css` | size tokens and the rules every page must keep (control sizes, text minimum, direction) | **last**, on every page that loads `site.css` (50 pages) |

Change a shared value in `ds.css` or `site.css`, never by overriding it inside a page.

## Framework check and library decision

- The platform is plain HTML, CSS and JavaScript served by a Cloudflare Pages worker: no framework, no bundler, no build
  step. Pages render their HTML with template strings.
- Checked open-source options:
  - **Tailwind CSS (MIT):** needs a build step, and every template would have to be rewritten. Rejected.
  - **Pico CSS (MIT):** classless, so it restyles every element at once. It would clash with the existing components.
    Rejected.
  - **Web Awesome / Shoelace (MIT):** web components such as dialogs and tabs. They are heavy, add a runtime, and their
    RTL support needs care. Not now; a candidate only if a component is missing.
  - **Open Props (MIT):** tokens only. Our token set already covers what we use; its sizes and easing values can be
    copied if needed. Optional.
- Decision: keep a small plain-CSS layer (`ds.css`) on top of what exists, and use native HTML elements (`<details>`,
  `<dialog>`, `<button>`). No new dependency, no build step, nothing to download for students.

## Tokens (ds.css)

| Token | Value | Use |
|---|---|---|
| `--tap` | 44 px | smallest primary control (buttons, summaries, fields, menu items, language buttons) |
| `--tap-min` | 24 px | inline text links, check boxes, radios (WCAG 2.5.8) |
| `--fs-xs` | 12 px | smallest text anywhere (`small`, `.small` never go below) |
| `--fs-s` / `--fs-m` / `--fs-l` / `--fs-xl` | 14 / 16 / 20 / 26 px | type scale |

## Rules

1. **Controls:** on phones and touch screens (`max-width: 900px` or `pointer: coarse`), every button, `.btn`,
   `summary`, field and select is at least 44 px high. Check boxes and radios are 24 px.
2. **Text:** nothing under 12 px.
3. **Direction:** pages set `dir` on `<html>`. Latin words and numbers inside Arabic text go in `<bdi>` or `.de` /
   `.ltr-run` (`unicode-bidi: isolate`), so «B2», «(21)» and phone numbers keep their order. Use logical properties
   (`margin-inline-start`, `inset-inline`, `padding-block`), not left/right.
4. **No sideways scroll:** measured against the device width (`visualViewport`), not `innerWidth`. Mobile Chromium
   widens the layout viewport to fit content that is too wide, so a `scrollWidth` vs `innerWidth` check cannot see an
   overflow (PQ-32).
5. **Navigation (student app):** on phones, a bottom bar with at most five destinations plus «Menu» (a grouped sheet).
   On desktop, the side menu. The coach is a menu item, never a layer over the page.
6. **Passing notes (toasts):** never over a control, never catch a tap (`arcade/fx.js` `DDToastPlace`).
7. **Credits and settings:** no technical names (voice models, datasets, raw flags) on student screens. Licence
   credits sit folded behind a plain label.
8. **Digits:** one digit system per screen. Dates, times and prices use Latin digits (`ar-EG-u-nu-latn`, `en-US`),
   because levels, scores, phone numbers and book pages are Latin already (PQ-05).
9. **Tables on phones (admin):** each row becomes a card and each cell a two-column grid
   `34% minmax(0,1fr)`; never a bare `1fr` (its minimum is the content's width, so one wide field pushes the page
   sideways, PQ-30). A cell that holds an open form spans the full card. Inline widths inside cells use
   `min(…, 100%)`.
10. **Names:** every visible button, link and field has a name a screen reader can say (text, `aria-label`, `title`,
   a `<label>`, or an image `alt`). Icon-only controls need `aria-label`.
11. **Empty values:** lists of facts («phone · e-mail · country») skip empty parts instead of leaving «· ·»; scores
   that are not graded yet say so in words instead of «-%».

## Exceptions (documented)

- Google's sign-in button is drawn by Google inside its own frame, and is 40 px at most. The sweep skips it.

## How it is checked

- `tests/ds_sweep.js`: every public page, student-app section and admin section on Pixel 7 (412 px) and 360 px, in
  Arabic and English. Checks sideways scroll, elements outside the screen, controls under 44 px (24 px for inline links
  and boxes), text under 12 px, mixed digit systems and controls without a name. Visibility is asked from the browser
  (`checkVisibility`): Chromium gives hidden content inside a closed `<details>` a box, which made the first probe
  count a hidden link as an unnamed button (PQ-08).
  - First run, before `ds.css`: 0 overflows, **768** controls under the minimum, 12 pieces of 11 px text.
  - After: 0 / 0 / 0, no mixed digits, no unnamed controls.
- `tests/admin_pq.js`: admin on a phone – grading queue list (PQ-26), long e-mails (PQ-27), placement scores (PQ-28),
  enrol form at 360 px and Pixel 7 (PQ-30).
- `tests/appnav.js`: phone navigation and the coach. `tests/a11y.js`: axe. `tests/cls.js`: layout shifts.
