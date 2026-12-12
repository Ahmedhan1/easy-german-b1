# System inventory (QA phase 1)

Inspected on branch `claude/focused-bell-p1psh4` (PR #8), 2026-12-11. Out of scope in this phase: the three arcade games (`/arcade/`, `/api/me/arcade/*`, `content/arcade/`, `tests/arcade_*`, `lod_*`, `life_*`).

## Stack

| Part | What it is | Where |
|---|---|---|
| Platform (dabeideutsch.com) | Static HTML/JS + one Cloudflare Pages Worker (`_worker.js`, ~2,500 lines, all API) | `10_platform/public/` |
| Database | Cloudflare D1 (SQLite), additive migrations | `10_platform/schema.sql`, `migrations/` |
| Files | R2 bucket `dabei-uploads` (recordings, receipts, PDFs, level files); KV `LIC` (book licences) | `wrangler.toml` |
| Interactive books (books.dabeideutsch.com) | Separate Worker serving 23 book apps from KV; our reader extensions (`reader.js`, `kursbuch.js`) and a build-time patch (`patch_app.py`) | `05_digital/scale/` |
| Audio | 10,405 pre-recorded MP3s (Piper voices, file name = FNV-1a hash of voice + sentence) played by `DSpeak` (`public/test/speak.js`); browser voice only as fallback. Books: one MP3 per chapter + sentence map (`book_voice.py`) | `public/voice/`, `public/learn/voice.json` |
| UI framework | None (vanilla JS, one CSS file per area). Not React/Tailwind, so shadcn/ui does not apply without a rewrite | |
| Tests | 61 Playwright/Node scripts run by `12_ops/check/full_check.sh` on a local copy; CI = Actions "Check and deploy" | `10_platform/tests/` |

## Roles

anonymous visitor · trial student (`/api/me/trial`) · subscribed student (levels A1–B2, package) · trainer (own students only, permissions per trainer) · admin (password) · preview (admin/trainer viewing the student area; nothing is recorded).

## Routes

**Public (29 pages):** `/`, `/test/` (placement test), `/contact`, `/privacy`, `/account/` (+ `/account/reset/`), `/courses/a1|a2|b1|b2/`, `/goethe-telc/`, `/german-for-work/`, `/german-online-egypt/`, `/german-for-nursing/`, `/ausbildung-germany/`, `/german-family-reunion/`, `/learn-german-from-zero/`, 6 × `/guide/…`, `/trial/` (free chapter, with `#k1/video|grammatik`, `shadowing`, `homework`), `/shop/`, `/shop/checkout/`, `/shop/orders/`, `/cert/`, `/verify/`.

**Student area `/app/` (24 views):** home, learn, gram, read, hear, words, write, speak, watch, fun, prep (Prüfungstraining + **mock exam / Probeprüfung**), beruf, hw (homework), **exam (level exam)**, sess (speaking sessions), msgs (trainer chat), files, certs, rank, germany, placement, acct, profile, shop.

**Admin `/admin/` (20 views):** overview, students, queue (marking), inbox, groups (sessions), assign (homework), placements, questions, slots, shop, packages, builder, videos, files, trainers, settings, ai, keys, signature, account.

**API:** 97 endpoints in `_worker.js` (`/api/auth/*` 7, `/api/me/*` 30 of which 10 arcade, `/api/admin/*` 33, shop 7, other 20). Full list: `grep -oE 'p === "/api/[^"]+"' 10_platform/public/_worker.js`.

## Exams (the three "Goethe-format" experiences)

| Exam | Where | Audio | State | Scoring |
|---|---|---|---|---|
| **Level exam** (A1–B2), unlocks after the level's homework; pass ≥ 60 % → certificate | `/app/#exam`, `app.js` `exam()`, data `EXAM` in `_worker.js`, POST `/api/me/exam` | 2 clips per level from `EXAM[lv].h[].lines`, max 2 plays | **Was in memory only** → now kept in localStorage (EX-01..04) | Server: MC keys compared on the server; writing/speaking by AI or trainer |
| **Mock exam / Probeprüfung** (Lesen, Hören, Schreiben, Sprechen) | `/app/#prep` → mock, `learn.js` `mockExam()` | 2 listening tasks from `listening.json`, max 2 plays per task | localStorage (answers, per-module end time, plays, module) | Client: Lesen/Hören auto, Schreiben/Sprechen self-rated |
| **Placement test** (Einstufungstest) | `/test/`, `test.js`, items `test/bank.js` | listening clips per level | one sitting | Client + trainer review |

Navigation model: see `EXAM_NAVIGATION_STATE_MODEL.md`. There is no question-by-question Previous/Next in any exam: each exam part is one scrollable page; the mock exam has module tabs + Previous/Next module.

## Audio-enabled content

| Content | Count | Source of truth |
|---|---|---|
| Listening tasks (learning + mock exam) | 80 (20 per level) | `content/learn/listening*.txt` → `public/learn/listening.json` |
| Level-exam clips | 8 (2 per level) | `EXAM` in `_worker.js` |
| Placement-test clips | in `test/bank.js` | |
| All recorded sentences/words | 10,405 | `voice.json` (built by `tools/voice_build.py`) |
| Book chapters | 23 books | live books KV (not in git); recordings by `05_digital/scale/book_voice.py` in CI |

## Not inspectable from here

- The book apps themselves (`index.html`, `book-data.js` per band) live only in the books KV; reading them needs `CLOUDFLARE_API_TOKEN`, which this session does not have. Book audio (phase 2) is therefore audited from the code (`reader.js`, `book_voice.py`) only.
- Production data, logs and Cloudflare analytics (no access, and not needed for a local audit).
- GitHub Actions currently refuses to start jobs (account billing), so CI results after commit f4204da4 are not available.
