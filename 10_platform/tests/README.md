# Tests (Playwright, against a local copy)

## Everything at once

`12_ops/check/full_check.sh` does the whole setup below, loads the test data from the live books (read-only), starts the three local servers, runs every test and writes `12_ops/check/report/summary.md`. See `12_ops/check/README.md`.

## Setup

Run these from `10_platform/`:

```bash
cat > .dev.vars <<'E'
SECRET=local-only-secret-at-least-24-characters-long
ADMIN_PASSWORD=local-test-pass-123
AI_MOCK=1
MAIL_MOCK=1
E
for f in schema.sql migrations/*.sql; do npx wrangler@4 d1 execute dabei --local --file "$f"; done   # first time only
npx wrangler@4 pages dev --port 8788 --ip 127.0.0.1
```

`.dev.vars` is git-ignored. Never put real keys in it. `AI_MOCK=1` and `MAIL_MOCK=1` keep the tests offline: the instant correction returns fixed answers, and emails are stored in `mail_log` instead of being sent.

## Run

Run each test in a second terminal, for example `node tests/qa_regress.js`.

| Test | What it checks | Expected |
|---|---|---|
| `aikeys_unit.mjs` | No network: several Groq keys, OpenRouter fallback, keys masked and never in settings or config | `15 passed, 0 failed` (run with `node --no-warnings`) |
| `clickall.js` | Clicks every page and almost every button of the admin panel, the trainer panel (set `TR_LOGIN=` to a trainer email, password `TR_PW`, default `trainerpass123`) and the student area (AR/EN/DE, desktop + mobile), and checks the language switch in the student area. Fails on JS errors, 5xx, the red error note, and pages that stay empty. Prints buttons whose click changed nothing (check them by hand) | `NO FAILURES` |
| `roles.js` | Admin, two trainers and three students (one without a trainer): who sees which homework, recording, message and level exam; recordings play for the right trainer only; grading needs a grade; exams with unmarked writing/speaking wait for the trainer; changing a trainer keeps the subscription; a stopped trainer's students show up for the others | `56 passed, 0 failed` |
| `perms.js` | Trainer permissions chosen by the admin (distribute students, manage students, sessions, overview …), and «عرض المنصة كطالب» for admin and trainer: every level and the books, no certificates, no real bookings, never in lists or stats; password change ends old trainer sessions | `45 passed, 0 failed` |
| `keys.js` | Pasting many correction keys at once (admin and trainers), provider recognised from the key, duplicates/unknown refused, trainers manage only their own keys | `12 passed, 0 failed` |
| `qa_regress.js` | Regression tests for the QA reports: book keys, certificate rules, in-page dialogs, rank, readiness | `14 passed, 0 failed` |
| `mailtest.js` | Email verification, password reset, WhatsApp fallback | `20 passed, 0 failed` |
| `e2e3.js`, `e2e4.js` | Student journey: placement, trainer review, homework, level exam, certificates, verification, Excel export | `JS ERRORS: none` |
| `audit2.js` | Every page (desktop + mobile) in AR, EN and DE: overflow, missing translation keys, raw keys, CSP, Arabic left on EN/DE pages, and **AI wording on public pages** | `NO ISSUES` (the Google sign-in "origin is not allowed" message is ignored on localhost only) |
| `langsw.js` | The language switch applies without a manual refresh | every line `OK` |
| `captest.js` | Capacity panel, alarm email (once a day), quick questions pause at 90 % tokens, homework correction keeps working | Read the printed lines |
| `synctest.js` | Book progress sync between two devices: upload, merge without losing anything, reload, push a few seconds after a change, beacon when the page is left. Needs band 21 served on :8799 (`12_ops/check/full_check.sh` does this) | `7 passed, 0 failed` |
| `live_smoke.js` | Read-only check of production after a deploy (no sign-in, nothing written): books sign-in page in EN / AR / DE on three sizes, protected pages redirect, 404 page, security headers; platform app, learning data amounts, reading pictures and recorded voices served. |
| `booksui.js` | Pages of the books site around the books (sign-in, levels, library, Grammar Compass, account, 403/404) in EN / AR / DE on 360 / 820 / 1366 px: page language from the browser and the switch (remembered), wrong key / device limit / no network messages in the page language, failed attempts blocked after 20 (successful sign-ins are not counted), locked books, compass contents, copy key, remove device, sign out, page sizes, security headers. Needs the books Worker on :8797 |
| `learn2.js` | Learning area overhaul: amounts per level (reading, listening, writing, speaking, grammar), audio for every line, grammar / speaking / writing / vocabulary pages in AR (phone), EN, DE (phone), progress saved on the server |
| `shop.js` | PDF shop: catalog and bundles, cart (a bundle replaces its single books), sign-in at checkout, server-side prices, InstaPay panel, WhatsApp message with the admin link, receipt upload, admin approves from `#order=`, download only after approval, reject with a reason, prices edited in the admin (needs the local `pdf/` objects that full_check.sh puts in R2) |
| `access.js` | Who may open the learning area: logged-out visitors and registered students who have not subscribed are refused the content files by the server and see the sections locked (what is inside, package prices, subscribe on WhatsApp); «Books & prices» tab inside the app with PDF bundles, every book and the same cart as /shop/; after enrolment everything opens (phone + desktop) |
| `social.js` | Social pages: Facebook/Instagram/TikTok/YouTube links typed in the admin settings show under «Follow us» in every footer; links to other sites are not saved; empty shows nothing (also checks the settings save sends the links and alert e-mail) |
| `seo.js` | Search and answer engines: every sitemap page has a title, description, canonical, the site icons (/favicon.ico, .svg, 48/96 px PNG, apple-touch-icon), valid JSON-LD, an `<h1>` before JavaScript, a 1200×630 share image and no "AI" wording; organisation logo, shop product/FAQ data, llms.txt. `BASE=https://dabeideutsch.com node tests/seo.js` checks the live site |
| `booksso.js` | One click from the student area into the books (books.dabeideutsch.com): signed and encrypted 2-minute link, no key typing, same device slot, forged/expired links refused, paused students get no link, logged-out visitors go to the login page first. Needs the books Worker on :8797 (`cd ../05_digital/scale && npx wrangler@4 dev --port 8797 --ip 127.0.0.1 --local --persist-to ../../10_platform/.wrangler/state`, with a `.dev.vars` holding `SECRET`, `ADMIN_PASSWORD`, `MAIN_URL=http://127.0.0.1:8788` and an empty `CANONICAL_HOST=`, because local wrangler dev reports the custom-domain host) | `18 passed, 0 failed` |
| `bookvideos.js` | Books: English by default (also for an Arabic browser), switch EN / ع / DE, German without English, choice remembered; native-speaker videos in every linked grammar box; player with German subtitles, speed, A–B loop, record while the sentence plays, compare; Grammar Compass in three languages with videos; admin removes / restores a video and the book shows the change (after the one-minute cache; `VID_WAIT=1000` skips the wait when the books Worker was just restarted); broken ids refused; student app «grammar videos» per level; no overflow, no AI wording, no JS errors. Same setup as `booksso.js`, plus the `dabei:*` keys in the local KV (`build_i18n.py --out DIR`, then `wrangler kv key put --local`) | `35 passed, 0 failed` |
| `learn.js` | Learning area of the student app: every word of every reading text has a dictionary entry, questions/tests/writing/video data complete; then in AR (360 px), EN (desktop) and DE (360 px): «today» card on home, nav groups, learning path (11 steps) with streak and daily goal, reading (tap a word → sheet with Arabic/English, save word, listen, questions), progress saved on the server, dictation (word-by-word check), speaking practice (fake recogniser: word-by-word, capitals ignored), vocabulary trainer (level words, flashcards, typing), saving video words, writing (phrases, word count, live self-check, model answer, correction, send to the trainer), exam training (parts, official Goethe/telc links, periodic test), videos inside the platform with words and questions, playlists with a subtitle switch (DE/AR/EN/off), listening dialogues with two recorded voices (transcript, words, questions), reading played sentence by sentence with natural recorded voices, every sentence has a recording, Anki export, progress on the path, a second device gets the progress from the server, the phone Back button steps back inside the app, no overflow, no JS errors | `158 passed, 0 failed` |
| `continue.js` | Student dashboard: «continue where you left off» from the books' saved progress (last opened, unfinished chapter; one click opens that chapter in the book), Grammar Compass card, «Germany step by step» (8 steps, checklist remembered) and «Watch & learn» in AR/EN/DE, no overflow at 360 px, no AI wording. Same setup as `booksso.js` | `19 passed, 0 failed` |
| `books_unit.mjs` | No network: the books Worker moves old addresses (easydeutsch.pages.dev, workers.dev, easygerman.eu.org) to books.dabeideutsch.com and keeps the student signed in; the link never shows the key | `22 passed, 0 failed` (run with `node --no-warnings`) |
| `trial.js`, `coach.js` | Free trial chapter and the instant-answer chat | `JS ERRORS: none` |

`clickall.js`, `captest.js` and `audit2.js` sign in as the test student `nour1795978591827@example.com`. `tests/fixture.js` creates that student (registered, placement sent, enrolled in A1) on a fresh local database, so they also run on a new setup. Set `ST_LOGIN`/`ST_PW` to use another account. `captest.js` sets the token meter to 93 % itself and removes it afterwards.

Set `BASE=...` to test another address. Screenshots and downloads go to the temp folder, or to `OUT=...`.
Clear the rate-limit table between long runs:

```bash
npx wrangler@4 d1 execute dabei --local --command "DELETE FROM hits"
```

The self-hosted server (`12_ops/selfhost`) passes the same tests. Start it with `DABEI_TEST=1`; it then answers `/__test/sql` and `/__test/kv` on localhost only, and the tests can use those instead of wrangler.
| `words.js` | My word bank: ☆ on every word card and «save all words of this chapter», 🧠 review in the book (meaning hidden until shown, Arabic meaning, listen, speak, YouGlish, DWDS, keys Space/1/2/3, «again» comes back), Anki export (tab-separated, with tags), saved per licence and seen on a second device, removing a word syncs, «My words» card in the student app (totals, due, one click opens the review), the bank never appears in «continue», API guards. Same setup as `booksso.js` | `31 passed, 0 failed` |
| `kursbuch.js` | Kursbuch (the licensed course books Begegnungen A1+/A2+/B1+ and Erkundungen B2, page by page, inside our bands): 📘 button in the book, units per Kapitel/Teil, page images only behind the licence and only of the own band, original page next to the electronic page (button on the phone), exercises with number, instruction and its English/Arabic translation, gap fields, «My answers», «done» counter, answers kept after a reload and on a second device (field `kb` of the band progress), a selected word goes to «My words», three interface languages, the publisher's recording under the exercise (ranges, only tracks of the own band), the publisher's solution folded at the end of the exercise, the publisher's online exercises of the Kapitel, no sideways scrolling on a phone. Same setup as `booksso.js`; the seed copies the `dabei:kb*` keys of band 2 (with its recordings) from the live KV | `26 passed, 0 failed` |
| `library.js` | Library books (bands 101–110: Netzwerk neu A1/A2 Kurs- und Übungsbuch, Fit fürs Goethe A1, Prüfungstraining A2, Spektrum B1+/B2, Zertifikat B1 neu, Menschen im Beruf Pflege B1): listed under «Weitere Bücher» on the level page, open with any book of the same level and closed (book, data, progress) for other levels, original page images, the publisher's tracks on their page (range requests, speed), done + notes per page kept and synced, Fit A1 lists its 73 tracks, phone layout. Setup: `build_kursbuch.py --out DIR`, then `12_ops/check/seed_library.py DIR WORK DRIVE`, load `kv_lib_books.json` / `kv_lib_lic.json` with `wrangler kv bulk put --local`, books Worker on :8797 (licence `TEST-LIBR-ARYA-BCDE`) | `17 passed, 0 failed` |
| `library_extras.js` | Writing on the original page (tap a spot → field there, kept in place after reload, counter per page); Menschen im Beruf – Pflege B1 (band 109) with the publisher's companion material (`05_digital/scale/kursbuch/kb_extras.py`): word list with the learner's own meaning per word (kept), der/die/das trainer (feedback, wrong ones repeated, best score kept), solutions per exercise, transcript under each track, phone + desktop. Setup: band 109 from `kv_kursbuch.json` merged with `kb_extras.py merge`, a local licence owning band 109 (`TEST-PFLE-GEBI-ONEB`) | `29 passed, 0 failed` |
