# UI library evaluation

Date: 2026-12-12 · decision: **no new UI library**. Extend the existing design tokens and use native HTML.

## 1. The actual stack (inspected, not assumed)

| Part | What it is | Size (bytes / gzip) |
|---|---|---|
| Public pages | static HTML + `assets/site.js` + `assets/site.css` + `assets/i18n.js` (ar/en/de) | 23,247 / 9,290 · 20,952 / 6,104 · 32,239 / 12,571 |
| Student app | `app/index.html` + `app/app.js` + `app/learn.js`, views as template strings | 130,617 / 43,557 · 165,268 / 50,179 |
| Admin | one `admin/index.html` with inline script | 148,266 / 42,958 |
| Books | separate Worker, `reader/reader.js` + `reader.css` | – |
| Build step | **none**. Cloudflare Pages serves `10_platform/public` as is; `tools/stamp_assets.py` only versions URLs | – |
| Framework | **none** (no React/Vue/Svelte, no bundler, no `package.json` for the site) | – |

Arabic is the first language. The interface switches RTL ↔ LTR at runtime, and each page carries its own
`i18n` strings.

## 2. Candidates

| Library | Needs | Compatible with this stack? | Accessibility | Licence | Migration effort | Verdict |
|---|---|---|---|---|---|---|
| **shadcn/ui** | React + Tailwind + a bundler (components are copied into a React project) | **No** – there is no React and no build | good (built on Radix) | MIT | rewrite of app, admin and pages (~470 KB of view code) into React + a new build/deploy step | rejected |
| **Radix UI** (Primitives) | React | **No** | very good (WAI-ARIA patterns) | MIT | same as above | rejected |
| **Headless UI** | React or Vue | **No** | good | MIT | same as above | rejected |
| **Tailwind CSS** | a build step (CLI/PostCSS) to generate the CSS; the CDN script is not meant for production | possible, but adds a build step to every deploy and a second styling system next to the existing tokens | neutral (utility classes, a11y is up to the markup) | MIT | rewrite of hundreds of class/inline-style combinations; long period with two systems | rejected for now |
| Web components (e.g. Shoelace / Web Awesome) | a script + CSS, no framework | technically yes | good | MIT | moderate; a second visual language unless themed fully; extra download on every page | not needed for the current gaps |
| Open Props (CSS variables only) | a CSS file | yes | neutral | MIT | low | not needed: the project already has its own token set |
| **ChatKit** | a chat UI kit tied to its vendor's agent backend | evaluated only because there is a chat (the AI coach) | – | – | the coach runs on free Groq/OpenRouter/Gemini keys with its own small UI; ChatKit would add a vendor dependency and possibly paid usage (rule: no paid services without approval) | rejected |

Bundle sizes of the candidates are not quoted as numbers here: none was installed, so none was measured.

## 3. Decision and reasons
1. **Smallest dependency set = zero new dependencies.** Every component library in the brief needs React. Adopting
   one means rewriting the whole front end and adding a build to the deploy. That is the «unnecessary architectural
   rewrite» the rules exclude, and it would put the first paying customer's release at risk.
2. **The real UI gaps were not «missing components».** They were measured problems: layout shifts (shop CLS 0.57),
   missing labels/alt text, low contrast, invisible keyboard focus, loading states that showed «…», promises not
   shown on the dashboard. Each was fixed in place (see UI_UX_IMPROVEMENT_REPORT.md) and guarded by a test
   (`cls.js`, `a11y.js`, `plancard.js`).
3. **Native HTML covers the accessible primitives** a library would bring: `<dialog>` for modals, `<details>` for
   disclosure (already used in the FAQ and mock-exam review), the `popover` attribute for menus, `role=alertdialog`
   for confirmations (already used for the exam hand-in).
4. **Consistency comes from tokens**, not from a library: `site.css` `:root` (colour, radius, shadow, fonts) is now
   extended with spacing, focus and state tokens (DESIGN_SYSTEM_REPORT.md).

## 4. When to revisit
If the owner decides to rebuild the student app as a single-page application (for example for an app-store release),
then Radix Primitives + Tailwind (or shadcn/ui on top of them) is the sensible pairing: maintained, accessible, MIT.
It should be done as its own project, with its own build pipeline, and not mixed into the current pages.
