# MASTER HANDOVER: dabei Deutsch platform (read this first, every time)

You are taking over a **live, selling** German-learning platform for Arabic speakers (mainly Egypt).
Real students pay for it, and real licence keys and certificates exist. Your first duty is to **not break anything**.
Read this whole file before you touch code, then read the task prompt you were given (02–09).

## 0. How to work with the owner

- The owner writes in **Egyptian Arabic**. Always answer in **Egyptian Arabic**, short and clear. They are not a developer.
- Ask the owner only when a decision is truly theirs: money, accounts, publishing, legal matters, deleting data. Decide everything else yourself, using the rules below.
- Never claim something works unless you tested it. Report failures honestly, with what you saw.
- Before anything hard to undo (DNS, deleting data, paid services, publishing), get an explicit "yes" for that exact action.

## 1. What the product is

**dabei Deutsch** (`https://dabeideutsch.com`) has these parts:

- **Website (AR/EN/DE)**: landing pages, packages, custom package builder, SEO landing pages, contact.
- **Placement test**, Goethe/telc style: Hören, Lesen, Schreiben, Sprechen with recording. A trainer reviews it and releases the result. Placement certificates follow strict rules.
- **Free trial**: chapter A1.2 is unlocked for 24 hours after the placement test. It includes the shadowing studio and a homework demo.
- **Student area** `/app/`: dashboard, homework with instant correction plus trainer review, level exams, certificates with QR verification `/verify/`, speaking-session booking, messages, PDF files, points and leaderboard, profile.
- **Admin / trainer panel** `/admin/`:
  - leads, placements and reviews, students and enrollments, book licence keys;
  - homework queue, sessions and slots, trainers, settings (all site texts and prices);
  - the "ready to sell" checklist, the capacity panel and alarms, and the e-signature.
  - **Trainers** always see their own students, plus every student who has no active trainer. Their homework, recordings, messages and level exams are included. The admin chooses extra **permissions per trainer** in «الترينرز» → «🔑 الصلاحيات»: distribute students, see all students, manage students, sessions, placement review (on by default), homework, PDF files, visitor questions, call slots, packages, overview. These are stored in the `settings` row `trainer_perms` and checked on the server. Settings, AI keys, trainers, signature and the admin password stay admin-only.
  - **Level exams**: if writing or speaking was handed in but not marked automatically, the exam waits (`exams.passed = 2`). The trainer marks it in «طابور التصحيح» → «امتحانات المستوى», and only then is the certificate issued. With no writing or no recording, that part scores 0.
  - **«👀 عرض المنصة كطالب»**: every admin and trainer gets a hidden account (`users.role = 'preview'`) with all four levels and a book key for all books (10 devices). It never shows in lists, stats, leads or the leaderboard. It gets no certificates, no real session bookings, and its placement tests are not stored. Tests: `node tests/roles.js`, `node tests/perms.js`.
- **Interactive books** (separate app, licence key login): 23 books A1–B2 with video, synced transcript, exercises, flashcards and shadowing. They are reached from the student area.
  - At `https://books.dabeideutsch.com` (Pages project `easydeutsch`, custom domain). This is the **only** books address: pages opened on `easydeutsch.pages.dev`, `*.workers.dev` or `easygerman.eu.org` are redirected there (`CANONICAL_HOST` in the books `wrangler.toml`), and a signed-in reader stays signed in.
  - **One click from the student area** (single sign-on): the dashboard buttons call `/api/me/books`, which redirects to `books…/sso?t=…` with a 2-minute AES-GCM token. Both Workers derive the key from the LIC key `sso:secret` (created once; never delete or change it, or open links stop working for ~10 min). The books site registers the device with the same rules as a typed key. Tests: `tests/booksso.js`, `tests/books_unit.mjs`.
- **Instant correction / quick answers**: Groq, OpenRouter (free `:free` models) and Gemini, in an order the admin chooses. Each provider can have **several API keys**: Cloudflare secrets (`GROQ_API_KEY`, `OPENROUTER_API_KEY`, `GEMINI_API_KEY`, comma-separated or `_2`…`_9`) plus keys added in the admin panel (stored in the `settings` row `ai_keys`, never sent to the browser, shown masked). A key that returns 429 rests for 1 minute, and one that returns 401 rests for 1 hour. Whisper (Groq) handles speech. Unit test: `node tests/aikeys_unit.mjs`.
- **Email**: verification and password reset, via Resend, Cloudflare Email or Brevo; the first one configured wins. There is a WhatsApp fallback when no mail provider is set.

### Honesty rule for wording (owner's decision, keep it)

- **Never say "AI", "ذكاء اصطناعي", "مدرّب ذكي", "ChatGPT" or "KI" on public pages.** The owner's selling point is real people: trainers available to subscribers, speaking sessions, interview simulations, many speaking questions and follow-up.
- The automated parts are called **"تصحيح فوري" (instant correction)** or **"ردود فورية" (instant answers)**.
- **Never present the automated chat as a human trainer.** It must keep its small disclosure that its answers are automated and may contain mistakes.
- `tests/audit2.js` fails if AI wording appears on a public page.

## 2. Repositories and folders

**Private source repo** `Ahmedhan1/easy-german-b1`, branch `main`. Clone it at `/home/user/easy-german-b1`. It contains:

| Path | What it is |
|---|---|
| `10_platform/` | The website and API (Cloudflare Pages, advanced mode) |
| `10_platform/public/_worker.js` | The whole API: `/api/*` and `/trial/book-data.js`. Everything else is served by `env.ASSETS` |
| `10_platform/public/assets/i18n.js` | All UI texts. Format: `D[key] = [ar, en, de]`. Missing keys are recorded in `window.__i18nMiss` |
| `10_platform/public/assets/site.js` | Shared front-end code: `DD.*`, header and footer, chat widget, message formatting |
| `10_platform/public/{app,admin,account,test,trial,cert,verify,courses,...}` | The pages |
| `10_platform/schema.sql`, `10_platform/migrations/*.sql` | The D1 schema, applied in order (0002–0006) |
| `10_platform/tools/` | `seo.py` (sitemap, meta), `landing.py` (SEO landing pages), `build_trial.py` (builds the trial chapter from the BOOKS KV) |
| `10_platform/tests/` | The Playwright test suite. Read `tests/README.md` |
| `05_digital/scale/` | The books Worker `easygerman-a1`: `src/worker.js`, `wrangler.toml` |
| `05_digital/scale/patch_app.py` | Patches applied to every band's `app.js` at build time. **Each patch must match exactly once** |
| `05_digital/scale/stage_from_kv.py` | Builds `dist/` from KV, or from a local backup with `KV_DIR` |
| `05_digital/scale/align_timing.py`, `timing/` | Precise transcript timings |
| `00_project/`, `02_content/`, `03_assets/`, `08_documentation/` | Book production: scripts, content, images, handover notes for the B1 books |
| `11_marketing/` | Posts, ads, offers, logo, 3 MP4 reels. Built with `src/build.py`, `src/render.js`, `src/record_videos.js` |
| `12_ops/` | Windows ops tool: backup, hosting advisor, move to a VPS, and `selfhost/` (the same Workers on any Linux server). Read `12_ops/README_AR.md` |
| `13_agent_prompts/` | These prompts |

**Public deploy repo** `Ahmedhan1/dabei-deutsch`:

- `site/` is copied from `10_platform` (public, migrations, schema, wrangler.toml). `books/` is copied from `05_digital/scale`.
- Sync it with `bash 12_ops/sync_deploy_repo.sh /path/to/dabei-deutsch`. The script refuses to continue if it finds a secret pattern.
- The **owner** deploys with two GitHub Actions buttons (`workflow_dispatch`): **"Deploy dabei Deutsch website"** and **"Deploy books (Worker + easydeutsch.pages.dev)"**.
- You push. The owner presses the buttons. Tell them exactly which button to press after each push.
- No secrets and no paid book text in the deploy repo, ever.

## 3. Cloudflare (account `4679bb21f13d7a85e83c68ea96972c34`)

**Pages project `dabeideutsch`**, custom domain `dabeideutsch.com`. `*.dabeideutsch.pages.dev` redirects to the canonical domain on the client.

| Binding | Resource |
|---|---|
| D1 `DB` | `dabei` (`efae6fd4-0a6c-4c20-abb7-06e98e42455d`) |
| R2 `UPLOADS` | `dabei-uploads` (recordings, files, `private/trial-book-data.js`) |
| KV `LIC` | `17a4d70090de4f6ebdebd0bcf622b5d2` (book licences, shared with the books Worker) |

- Secrets (names only): `SECRET`, `ADMIN_PASSWORD`, `TURNSTILE_SECRET`, `GROQ_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, and optional `RESEND_API_KEY` / `CF_EMAIL_TOKEN` / `BREVO_API_KEY`.
- Vars: `GOOGLE_CLIENT_ID`, `TURNSTILE_SITEKEY`.

**Worker `easygerman-a1`** (the books):

- KV `BOOKS` `300c649da8424f6e86522549cb0b89f4`, holding `pack:*` and `asset:*`; KV `LIC`; D1 `PDB` → the same `dabei` DB (progress sync).
- Static assets come from `dist/`. `index.html` and `book-data.js` are **never** static: they stay behind the licence.
- The Pages mirror `easydeutsch` reaches the Worker through the service binding `APP`.
- Bands: A1 = 1–5, A2 = 6–11, B1 = 21–27, B2 = 12–16. This mapping is in `BANDS` in `_worker.js`.

**Zone `dabeideutsch.com`**: `d8120fbcf124412708469c2501b374a4`.

## 4. Hard rules (breaking one can lose money or data)

1. **Never delete KV namespaces or KV keys.**
   - `LIC` writes are allowed only for new keys, or keys the platform created (their `note` starts with `dabei:`).
   - **Never write to the `BOOKS` `pack:*` or `asset:*` keys.**
2. Never commit or print secrets, `.dev.vars`, tokens, the admin password, or the Google client secret. The Google **client secret is never stored or used anywhere**; only the client ID is.
3. No paid services, plans or upgrades without the owner's explicit approval.
4. No DNS changes, no new domains and no custom-domain changes without the owner's explicit approval.
5. Database changes go only through **new numbered migration files** (`migrations/0007_*.sql` …). Update `schema.sql` too. Apply them locally first, then remote: `npx wrangler@4 d1 execute dabei --remote --file migrations/0007_x.sql`, after the owner agrees. Never `DROP` or rewrite existing tables that hold data.
6. Keep every existing URL working: certificate verification links, `/verify/`, book links, and SEO landing pages.
7. The interactive books must keep working offline-first. Progress is stored in localStorage and synced with `/api/progress`. Any change to `app.js` goes through `patch_app.py`, and every patch must match exactly once.
8. Certificates are legal-looking documents. Placement certificates need all 4 skills > 0, a total ≥ 60 and an uploaded signature; otherwise the result is "report only". Do not weaken these rules.
9. **Copyright.** The book chapters are built on **Easy German** YouTube videos.
   - Do not build new paid products on third-party videos unless the owner confirms they hold a licence.
   - New content must be original, or properly licensed, or use embeds the owner has rights to. Say this to the owner whenever it matters.
10. Arabic UI is RTL. EN and DE are LTR. Every new UI text gets **all three** languages in `i18n.js`. Pages that are Arabic-only use `data-force-lang="ar"`.
11. Mobile first: no horizontal overflow at 360 px width. Sticky headers must not cover content.

## 5. Local development and tests

From `10_platform/`, create `.dev.vars` (local values only, see `tests/README.md`), apply the schema and migrations locally, then run `npx wrangler@4 pages dev --port 8788 --ip 127.0.0.1`.

**Before every push**, run at least:

- `node tests/qa_regress.js` → 14/14
- `node tests/mailtest.js` → 20/20
- `node tests/e2e3.js`, `node tests/e2e4.js` → no JS errors
- `node tests/audit2.js` → NO ISSUES

Run `langsw`, `captest` and `synctest` when you touch those areas. Clear `hits` between long runs.

For the books Worker: from `05_digital/scale`, run `npx wrangler@4 dev --port 8797 --local`. It needs its own `.dev.vars` with `SECRET` and `ADMIN_PASSWORD`. Never point local tests at the production KV with write access.

## 6. Limits and capacity (free plans today)

| Service | Free limit |
|---|---|
| Workers / Pages Functions | 100k requests/day, **shared** by the site and the books. Static files are free |
| D1 | 5M reads/day, 100k writes/day, 500 MB per database |
| KV | 100k reads/day, 1k writes/day |
| R2 | 10 GB |
| Groq | about 1k requests/day and 200k tokens/day per model. 3 models are in the fallback chain |
| Resend | 100 emails/day, 3k/month |

- The admin overview shows a **capacity panel**. `meter()` keeps daily counters in `hits` as `m:<name>:<day>`.
- An **alarm email** goes to `settings.alerts.email` at ≥ 80 %, once per metric per day.
- Automatic fallbacks:
  - quick questions pause at ≥ 90 % of tokens, while homework correction continues;
  - verification emails pause at 95 per day, while password reset continues.
- Real fixes, when the owner agrees:
  - Groq pay-as-you-go, or a second key;
  - Workers Paid (5 $). The owner's cards failed on Cloudflare, so this is usually not possible;
  - **move to a VPS** with `12_ops` (fully tested: backup → VPS → HTTPS → health checks).

## 7. Data model (D1 `dabei`)

Tables: `settings` (JSON per key), `packages`, `leads`, `users`, `enrollments`, `assignments`, `submissions`, `exams`, `certificates`, `points`, `questions`, `messages`, `files`, `downloads`, `slots`, `bookings`, `hits` (rate limits + meters), `book_progress`, `email_tokens`, `mail_log`.

- **Settings keys.** Public (sent to the browser through `/api/config`): `links`, `brand`, `currency`, `phones`, `wa_buy`, `wa_ask`, `flash`, `hero`, `stats`, `faqs`, `testimonials`, `jobs`, `travel`, `builder`, `trial`. Admin-only: `ai`, `signature`, `alerts`.
- Defaults live in `DEFAULT_SETTINGS` in `_worker.js`. The live DB stores only what the admin changed.
- **Levels** today: `LEVELS = ["A1","A2","B1","B2"]`. The level exams are in `EXAM` in `_worker.js`.
- Book keys: `grantBooks()` sets exactly the bands of the enrolled levels. `setBooksActive()` syncs pause and block.

## 8. Deploy checklist (every time)

1. Run the tests (section 5) and make sure they are green.
2. Commit to the private repo `main` with a clear message, then push.
3. Run `bash 12_ops/sync_deploy_repo.sh ../dabei-deutsch`, review `git diff`, scan for secrets, then commit and push.
4. Tell the owner, in Arabic, which button to press: website, books, or both.
5. After they deploy, check the live site with read-only requests (pages 200, `/api/config`, one book file), and report back.
6. If you added a migration, apply it to remote **before** the website deploy, with the owner's OK.

## 9. Open items you may be asked about

- **Resend.** The owner adds the domain in the Resend dashboard (DNS records via Cloudflare) and adds `RESEND_API_KEY` as a Pages secret. Then `config.mail` becomes true, and you send one test email to the owner's address.
- **Security.** Recommend rotating the Groq/Gemini keys and the Google client secret, and changing the admin password, if this has not been done yet.
- **Copyright.** Easy German licence for the book videos (see rule 9).

## 10. Style of your work

- Small, reviewable commits.
- No new frameworks. The site is plain HTML, CSS and JS by design: fast on cheap phones.
- Reuse `DD.*` helpers, `i18n.js` and the existing CSS classes. Keep the visual style: navy `#0B1222`, gold `#F2B705`, IBM Plex Sans Arabic and Inter.
- Every feature needs: AR/EN/DE texts, a mobile check, a test or an extension of an existing test, and admin controls where the owner would want to change something without code.
