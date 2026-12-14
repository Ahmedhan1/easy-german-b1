# Product transformation — Phase 1 baseline (2026-12-14)

Status words used in this program: **existing+verified**, **improved+verified**, **new**, **planned**, **blocked**.
Every claim below comes from the code at commit 72c3e539 or from a read-only production request on 2026-12-14.
Local test results are local; CI results name the run; production results say "production".

## 1. Release and repository state

| Item | State |
|---|---|
| Repository `ahmedhan1/easy-german-b1` | **public** (owner restores private after the R7 release is verified; nothing protected is added while public) |
| Production website | R6 `8505da8a` |
| Books Worker (books.dabeideutsch.com) | R7 `932fca8e` (deployed + verified live by run 49243162267, step "Books live check") |
| easydeutsch.pages.dev | R7 (run 49243162267) |
| R7 attempt 49243162267 | full check 4/4 passed; deploy stopped at its 75-min limit in the Arcade upload (≈5,080 files, one wrangler per file); website not deployed; automatic rollback did not run (cancel ≠ failure) |
| Fixes for the next attempt (72c3e539) | Arcade upload by curl to the R2 REST API in batches of 300 with the manifest saved per batch; deploy limit 150 min; rollback also on cancel/time-out; books follow the site language |
| R7 attempt 2 | run 49282131984 (in progress) |
| Rollback targets (R6) | books Worker `b72d7a74-87dc-46c6-a8bc-9a0925f64199`, Pages dabeideutsch `a7ee630f…` (= 8505da8a), easydeutsch `03b10609…` — in `12_ops/release/rollback.sh` |

## 2. Architecture (unchanged, measured)

- One Cloudflare Pages site with an advanced-mode Worker `public/_worker.js` (≈297 KB, 94 `/api/*` routes), D1 `dabei`,
  KV (books, licences), R2 `dabei-uploads` (private: recordings, PDFs, Arcade media).
- Books: a separate Worker `easygerman-a1` (`05_digital/scale/src/worker.js`) on books.dabeideutsch.com with its own
  login (licence key, single sign-on from the site through `/api/me/books`).
- Front end: semantic HTML pages (52), plain JS modules (`app/app.js` 135 KB, `app/learn.js` 169 KB,
  `app/interview.js` 42 KB, `assets/site.js`, `assets/i18n.js`), one stylesheet with design tokens (`assets/site.css`).
  Worker type-checked with `@ts-check` (tests/typecheck.mjs). No framework, no build step for the site.
- Tests: 120 files in `10_platform/tests`, full check in 4 CI shards (~2 h 20 min), fast check on every push, QA
  journey suites in `qa/` with evidence.

## 3. Findings against the program (first pass)

### 3.1 Language (program §7)
- Central i18n exists: `assets/i18n.js` (`dd_lang` in localStorage, `?lang=` override, RTL/LTR, bfcache reload,
  single-language SEO pages redirect to their twin via `hreflang`). Production read-only check today: home →
  English → every internal course/level link (desktop + phone) stayed English. **existing+verified (production)**
- **Defect I18N-BOOKS-01 (fixed in 72c3e539, not deployed):** the books site (another address) keeps its own
  language (cookie `bl`, else the browser language) and never received the language chosen on the site, so a student
  with an Arabic browser who chose English opened Arabic books. Fix: i18n.js adds `lang` to every link to the books,
  `/api/me/books` passes it to the books `/sso`, which keeps it and sets `bl`. New test `tests/books_lang.js`
  (en → ar → en round trip, in the full check). Local: 9/9 site-side checks pass; the books-side checks need the
  books server and run in CI.
- Still to test (planned, suite G): logout/login, new tabs, back/forward on every app view, admin/trainer pages.

### 3.2 SEO / favicon (program §10)
- Production today: `/favicon.ico` (16/32/48 px), `/favicon-48x48.png`, `/favicon-96x96.png`, `/favicon.svg`
  (square 512 viewBox), `/apple-touch-icon.png` 180×180, manifest icons 192/512, Organization `logo` 512×512 — all 200,
  stable URLs, also for the Googlebot and Googlebot-Image user agents; robots.txt allows them.
- They were added on 2026-12-05 (commit a0b67b1e). Google refreshes the favicon on its own schedule (often weeks).
  **Owner action:** Search Console → URL inspection → `https://dabeideutsch.com/` → Request indexing. No claim that
  the icon shows immediately.

### 3.3 Entitlements and usage limits (program §6)
- One enrolment per student: levels (A1–B2) + package + end date (+ grace days); trial pass; preview role.
  Sections per package are admin-configurable (`plan_access`). Purchased levels are never removed: an ended
  subscription closes access but deletes nothing.
- AI: one **global** daily cap (`ai.daily_cap`), provider order groq → openrouter → gemini (keys in secrets/admin).
- Per-student limits exist but are **fixed numbers per feature, not per plan** (e.g. interview `iv:` 60/day,
  submissions `sub:` 40/day, shadowing `shd:` 20/day, messages `msg:` 40/day). No quota ledger, no usage dashboard
  for the student. → Phase 4: plan × feature quota matrix with an idempotent ledger (proposal first; prices unchanged).

### 3.4 Interview simulator / House of Jobs (program §3, §4)
- Existing: `app/interview.js` — interviews (call centre, Ausbildung, embassy, airport, university), briefing,
  camera self-view only on the device (never recorded/sent), microphone answers per question with a time limit,
  Whisper transcript, recruiter scores and tips, model answers; drawn interviewer, our recorded voices.
- Existing: section `beruf` (job German) per level.
- Gaps vs. the program: modes (practice / real / pressure / final), follow-up questions from the answer, the remote-work
  and visa-appointment tracks, occupation paths per level with distinct objectives, replay of the student's own
  answers, a deterministic rubric next to the AI estimate. → Phase 3 (content is protected: built and committed only
  after the repository is private).

### 3.5 Capacity (program §11)
- Local measurement (single process, not production): 0 % errors up to 200 virtual users; p95 > 1.5 s from 100 VUs;
  ceiling ≈170 req/s on one local process. This says nothing about production capacity.
- Planned: read-only Cloudflare analytics (requests, D1 rows read/written, R2/KV operations, cache ratio) through a CI
  job with the existing token; a per-student request budget model; staging load tests only (never production).

## 4. Order of work after the release

1. Owner: repository private → verify 404 for anonymous access.
2. Phase 2: language suite G on every route/role; quota ledger design; D1 indexes on production (created lazily by the
   first admin action — to verify read-only).
3. Phase 3–5 as in the program, each feature with its tests, evidence and status word.
