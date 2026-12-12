# Code quality and TypeScript strategy

## What the code is

| Area | Files | Lines | Notes |
|---|---|---|---|
| `10_platform/public` (site, app, admin, API worker) | 15 JS | 6,703 | vanilla JS; no build step, no framework, no npm runtime dependencies |
| of which `_worker.js` (whole API) | 1 | 2,564 | one file; 106 lines are longer than 300 characters; 35 empty `catch {}` |
| `05_digital/scale/src` (books Worker) | 2 | 991 | |
| `05_digital/scale/reader` (book reader) | 2 | 932 | |
| `10_platform/tests` | 65 | 4,845 | Playwright + Node; run by `12_ops/check/full_check.sh` |
| `10_platform/tools`, `12_ops` | 39 | 4,026 | Python/Bash build and ops tools |

There is no TypeScript today. The brief asks for a TypeScript strategy, and the rules forbid needless rewrites. So I measured what checking the existing JavaScript would cost instead of converting files.

## Measured: TypeScript's checker on the existing files

I ran `tsc --noEmit --allowJs --checkJs --target es2022 --lib es2022,dom`. TypeScript was installed only in the scratch folder, not in the repository.

| File | Lines | Errors | Kind |
|---|---|---|---|
| `_worker.js` | 2,564 | **8** | all false positives: tuple destructuring inferred as `string \| number` (lines 1830, 1980, 2249) and `{}` defaults (1077, 1352) |
| `app/app.js` | 564 | 174 | mostly `document.querySelector()` results used without a null check, and `HTMLElement` vs `HTMLInputElement` |
| `assets/site.js` | 205 | 25 | same kind |
| `test/test.js` | 210 | 12 | same kind |

The worker is close to type-clean as it stands. The browser files need DOM typing, which is a few hours of JSDoc casts, not a rewrite.

## Recommendation: gradual checking, no conversion

1. Add `// @ts-check` to `_worker.js` and fix the 8 inference spots with JSDoc (`/** @type {[number,string,string,number][]} */`).
2. Add `10_platform/jsconfig.json` (`checkJs`, `strict: false`, `types: @cloudflare/workers-types`) so editors show errors.
3. Add a test `tests/typecheck.mjs` to the full check. It runs `npx tsc -p 10_platform` and passes at 0 errors, so the check only grows as files are fixed.
4. Then the browser files one at a time (`site.js`, `test.js`, then `app.js`), with JSDoc helpers such as `/** @returns {HTMLInputElement} */ const $i = (s) => document.querySelector(s)`.
5. Only if the team wants it later: move `_worker.js` to `.ts`. Wrangler compiles TypeScript natively, so the deploy would not change.

None of this changes runtime behaviour or deploys, which is why it is safe for a live product. I did not add it in this round because the priority was the defects that affect students.

## Other quality observations

- **One 2,564-line worker.**
  - Routes are `if (p === ...)` chains in the main handler and four functions (`studentApi`, `staffApi`, `shopApi`, `arcadeApi`).
  - It works and is well covered by tests. Splitting it into modules (`auth.js`, `exam.js`, `shop.js`) is possible with Wrangler's bundler, but it is a refactor with deployment risk. Recommended only together with step 1 above.
- **Empty `catch {}` (35).** Most guard optional JSON parsing, which is fine. Recommendation: log the others with `console.warn`, which shows in Workers logs, so that silent failures can be seen.
- **Very long lines.** These are dense one-line handlers that make diffs hard to review. A formatter (Prettier, free) would help but would touch every line. Do it once, in a separate commit, after the open branches are merged, to avoid conflicts.
- **Tests.**
  - The full check judges each test by a printed line ("N passed, 0 failed"), which is simple and works.
  - Its weak point is time: 55 tests one after another take 85 minutes. `--shard N/4` (added in this round) lets CI run them in parallel; see CLOUDFLARE_DEPLOYMENT_AUDIT.md.
- **Lazy migrations.**
  - New tables are created with `CREATE TABLE IF NOT EXISTS` on first use.
  - `migrations/*.sql` are the record. `0011_exam_attempts.sql` follows that pattern; it is additive and rollback is `DROP TABLE exam_attempts`.

## Development cycle 2 (2026-12-12): gradual type checking in place (CQ-01, `58404d59`)

* `10_platform/tools/typecheck/`: TypeScript 5.9.3 + `@cloudflare/workers-types` (pinned, `package-lock.json`).
  These are dev-only tools: nothing is added to the site and there is no build step.
* `tsconfig.json`: `checkJs`, `allowJs`, `noEmit`, non-strict, for `public/_worker.js` (the API and all money, entitlement
  and exam code).
* **0 errors** in checkJs mode after 6 small JSDoc fixes. One of them was a real bug class: `isoWeek` did arithmetic on
  `Date` objects; it now uses `getTime()`.
* Strict mode: 673 errors (498 are TS7006 «parameter implicitly any»). This is recorded as a **ratchet**:
  `strict_baseline.txt`. The test fails if the count rises, so new code cannot add untyped parameters to the total.
* `tests/typecheck.mjs` is in `fast_check.sh` and in the full check (2/2, Local verified).

No conversion to `.ts` files, as recommended above: the worker is deployed as-is, and a conversion would add a build
step to a working pipeline for no user benefit.

Next steps:
1. Add JSDoc types to the D1 row shapes.
2. Lower the strict baseline file by file.
3. Extend `include` to `app/learn.js` and `app/app.js`.


## Development cycle 3 (2026-12-12)

**Result:** the strict-mode errors went from **673 to 644** (−29), and checkJs still has **0** errors. The ratchet
(`tools/typecheck/strict_baseline.txt`) is lowered to 644, so the number cannot go back up (`tests/typecheck.mjs`, Locally tested).

What was done:
- One JSDoc typedef `Env` lists every binding and setting the worker reads (D1 `DB`, R2 `UPLOADS`, KV `LIC`, `ASSETS`, the
  optional mail, Google, Turnstile and AI settings). AI provider keys are read by name (`GROQ_API_KEY_2` …), so the typedef
  also has an index signature `[name: string]: unknown`. That is not `any`: a value read this way must be checked
  (the code already does `String(env[n] || "")`).
- 36 functions got `@param {Env} env` / `@param {D1Database} DB`. Annotations were kept **only where they add no new
  check failure**, done with a script that drops an annotation when an error appears in its function.

What we learned (why not more):
- Typing `env` everywhere adds **107** checkJs errors. Almost all of them are D1 rows: once `env.DB` is typed, `.first()`
  and `.all()` return `Record<string, unknown>`, and the code reads `row.levels`, `row.id`, … without a row type.
  That is real untyped business data, not noise.
- The right fix is a typedef per table (`User`, `Enrollment`, `Assignment`, `Submission`, …) and
  `.first<Enrollment>()` in each query, about 100 queries. That is a careful refactor of the business logic, not a quick
  win. It is planned, not started (brief: no risky rewrite).

Next steps, in order:
1. Row typedefs for `users`, `enrollments`, `assignments`, `submissions` (the subscription and homework logic), then
   annotate `enrollment()` and `assignmentsFor()`. Estimate: 1 day, −80 to −120 strict errors.
2. Callback parameters `x` / `k` in helpers (52 + 24). Estimate: ½ day.
3. `req: Request`: `req.json()` becomes `unknown`, so it needs a small `body()` schema per route. Later.
