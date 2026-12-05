# Scaling easygerman-a1 on the free plan (static assets)

## What changes
- Images, fonts, app.js and app.css of all bands (A1 1–5, A2 6–11, B2 12–16, B1 21–27) are served as
  **Workers Static Assets**. These requests are free, unlimited, and never start the Worker or read KV.
- `index.html` and `book-data.js` are never uploaded as assets. They stay behind the licence check.
- Worker (`src/worker.js` = live version 4029a718 plus two changes):
  - The licence is cached in memory for 60 s per isolate. Admin changes clear the cache in the same isolate;
    other isolates pick up a revocation within 60 s at most.
  - Packed `index.html` and `book-data.js` slices are cached in memory (24 MB LRU), so most book opens skip the 10 MB KV chunk read.
- `app.js`: the licence ping drops from "on load + every 5 min" to "every 30 min".
  This is safe because `book-data.js` already checks the licence on every open.
- If the assets are ever missing, the old KV path still serves everything, so nothing breaks. No KV keys were deleted.

## Deploy (GitHub Actions; my sandbox could not upload assets)
1. Repo → Settings → Secrets → Actions: add `CLOUDFLARE_API_TOKEN`. It needs Workers Scripts Edit and Workers KV Storage Read.
2. Actions → "Deploy Worker with static assets" → Run.
   - `stage_from_kv.py` rebuilds `dist/` from KV (read-only).
   - `wrangler deploy` uploads the Worker and the assets. The existing secrets are kept.
3. Every later Worker deploy (including from the B2 project) must use this `wrangler.toml` `[assets]` block.
   Otherwise the assets are dropped, and the site falls back to the slower KV path.

## Domain (one books address)
- `https://books.dabeideutsch.com` is the only address. With `CANONICAL_HOST` set (wrangler.toml), page requests
  (`/`, `/a1`…`/b2`, `/bandN/`) on `*.pages.dev`, `*.workers.dev` or `easygerman.eu.org` get a 302 there; a reader with a session is
  moved signed in (`/sso` link). Static files, `/api/*` and `/admin` are never redirected.
- Single sign-on from dabeideutsch.com: `/sso?t=…&to=…` accepts a 2-minute AES-GCM token made by the website from the LIC key `sso:secret`;
  `/api/activate` also takes `{ sso }` instead of `{ key }` (same device rules). `MAIN_URL` is the main site (back link, sign-in button).
- Old notes:
- `easygerman.eu.org` + `www` are attached as Worker Custom Domains (zone `65b4793528e6179119a885b01f9f5cc5`,
  nameservers `cass.ns.cloudflare.com` / `cullen.ns.cloudflare.com`, eu.org request `20261129111237-arf-49455`).
- DNS, certificate, Always-HTTPS, TLS ≥ 1.2 are already set; the site goes live by itself once eu.org delegates the name.
- `workers.dev` stays on as well. Keep the `routes` block in every deploy so the domain is not dropped.

## Temporary link: easydeutsch.pages.dev
- Pages project `easydeutsch`. It has a service binding `APP` to `easygerman-a1`.
- `pages/_worker.js` forwards every request to the Worker.
- `src/shell.js`: the pages around the books (sign-in, levels, library, Grammar Compass, account, 403/404) – one design, one language at a time (EN / ع / DE in the header, cookie `bl`), right-to-left for Arabic. Tested by `10_platform/tests/booksui.js`.
- `pages/_routes.json` keeps img/fonts/app.js/app.css as free static files (served from the same `dist/`).
- It is deployed by the same GitHub workflow. The token needs **Cloudflare Pages: Edit** as well.

## Login (licence key)
- A session lasts 365 days and renews by itself. When it is older than 7 days, any visit issues a fresh 365-day cookie.
  A customer who keeps studying never re-enters the key on the same device.
- Old 30-day cookies are upgraded on the next visit.
- The level page shows the customer's own key with a copy button, so they can use it on their other devices (device limit unchanged).
- Devices: a device is recognised by its id (per browser) or by a browser-independent hardware id
  (OS, screen, time zone, CPU cores, touch points). Another browser, cleared data or a browser update on the same device does not use a new slot.
- Full limit: a device unused for 60 days is replaced automatically. The customer can also remove a device on the start page (max 2 per 30 days).
- Last use is written once a month per device (KV-write friendly).
- Lost key: look it up in /admin by name or email. Leaked key: deactivate it, reset its devices, or create a new one.

## app.js patches (patch_app.py, applied to every band at build time)
- Transcript follows the video correctly. The line position is measured inside the transcript box, it only scrolls when the line is out of view,
  and it pauses 8 s whenever the reader scrolls or touches the transcript. Browser-tested: the active line was visible 26/26 (it was 6/26 before).
- The licence ping runs every 30 min.
- `window.__eg` exposes `B, CH, S, save, route, nav` so the reader layer can draw the page again; the YouTube note names the right level (A1/A2/B1/B2-Playlist).

## Reader layer (`reader/reader.js`, `reader/reader.css` → `/_dabei/*`)
The books Worker adds both files to every book page (index.html) and changes the logo to «DABEI DEUTSCH» and the privacy line
(progress is synced with the licence). The book data in KV is never changed. What the layer adds:
- **Explanation language EN | ع | DE** in the top bar of every book. **English is always the default** (the browser language does not
  change it); the choice is saved in the browser, `?lang=en|ar|de` also works. ع = Egyptian Arabic, DE = everything in German.
  Chapter titles, goals, grammar explanations and pitfalls, and word meanings switch. Texts come from `/bandN/dabei.json`
  (KV key `dabei:/bandN`, licence only). A grammar point without its own translation yet shows the Grammar Compass text of its topic in
  that language, marked «short explanation of the topic» – so every book from A1.1 to B2.5 works in all three languages today.
- **Native-speaker videos at every grammar rule**: under each grammar box, 1–2 videos by native German teachers (Benjamin – Der
  Deutschlehrer, Easy German, Hallo Deutschschule, Lingster Academy, Dein Sprachcoach, Learn German with Anja, Deutsch mit Rieke …),
  158 videos for the 80 Compass topics, every one checked to allow embedding. They play inside the page with German subtitles on and
  shadowing tools: speed 0.5–1.25×, 5 s back, mark a sentence A–B and repeat it, record yourself while the sentence plays, play your
  voice, compare (original sentence, then you). Recordings stay in the browser. Once per topic and chapter; further boxes of the same
  topic point to it. The admin changes the videos in the platform (🎬 فيديوهات القواعد, D1 `settings.videos`); the books read that
  row (cached one minute) and merge it into `dabei.json`.
- **Weiter / Zurück bar** under every tab: next tab, next chapter, and at the end of a book the next book in course order
  (A1.1 … A2.6, B1.1 … B1.7, B2.1 … B2.5).
- **YouGlish** link on every word (opens youglish.com in a new tab; a link, not an embed).
- **Grammar Compass** link on every grammar box whose topic is known (`/kompass/a1` … `/kompass/b2`, page rendered by the Worker
  from `dabei:kompass:<LEVEL>`, in EN / ع / DE with the topic's videos). The level page shows a Compass card when the key exists.

## Library books (bands 101–110, `kursbuch/plan/<BOOK>.txt` with `lib=`, `kursbuch/kb_lib.py`)
Further licensed books from the owner's Drive (used with the publishers' written permission), shown page by page in the Kursbuch
reader: the original page (1100 px webp), the publisher's tracks on the page where the book prints them (speed 1/0.8/0.65), a «done»
box and notes per page, synced like the course books. The scanned text is not shown (too poor for a text layer).
- 101 Netzwerk neu A1 KB · 102 Netzwerk neu A1 ÜB · 103 Fit fürs Goethe A1 · 104 Netzwerk neu A2 KB · 105 Netzwerk neu A2 ÜB ·
  106 Prüfungstraining A2 · 107 Spektrum B1+ · 108 Zertifikat B1 neu · 109 Menschen im Beruf Pflege B1 · 110 Spektrum B2.
- Access: `canOpen()` in the Worker – a licence that holds any band of the same level opens them (no licence is changed).
  The level page lists them under «Weitere Bücher»; `/band10x/` opens the reader directly.
- Build: `extract.py` (all pages), `rotate.py` for a scan on its side (Prüfungstraining A2), plan files by hand from the table of
  contents, `build_kursbuch.py --books … --upload`, audio `kb_lib.py upload DRIVE` (track lists in `kursbuch/audio/lib/`).
- Audio placement: Netzwerk (`ocr`): track numbers read on the pages, the rest spread between them; Menschen im Beruf (`lesson`):
  lesson in the file name; Spektrum, Fit A1 (`list`): a «Hörtexte» unit. Prüfungstraining A2 and Zertifikat B1 came without audio.

## Arabic and German explanations, Grammar Compass, videos (private sources, `i18n/`)
`i18n/` holds our own texts and is **never** copied to the public deploy repo (the sync script stops if it finds it):
- `ar/band1.txt` … `band5.txt`: Arabic (Egyptian, simple) for every chapter title, goal and grammar point of A1. Format `T kap ¦ …`,
  `O kap:i ¦ …`, `G kap:gid ¦ title ¦ explanation ¦ pitfall`.
- `ar/vocab_A1.tsv`: Arabic meaning of every A1 word (`de<TAB>en<TAB>ar`).
- `de/band<N>.txt` and `de/vocab_<L>.tsv`: the same for German explanations (T and O lines optional – the books have German titles and
  goals). `de/band1.txt` … `band5.txt` cover every grammar point of A1.
- For A2–B2 each grammar point shows the text of its Compass topic (AR/DE, marked "short explanation"). Points that fit no topic
  (situations, set phrases, „so“, „ach“ …) have their own lines in `ar/band<N>.txt` and `de/band<N>.txt`. `build_i18n.py -v` lists
  points without a topic; full per-point files for the other books can be added book by book.
- `kompass/<L>.de.txt`: the German explanation and tip of every Compass topic (`id ¦ Erklärung ¦ Tipp ¦ Hinweis`).
- `videos.txt`: `topic ¦ YouTube id ¦ channel ¦ title ¦ length`. The build also writes the public list
  `10_platform/public/app/videos.json` (topic names and video ids only, no book content) for the student app and the admin page.
- `kompass/A1.txt` … `B2.txt`: the Grammar Compass (A1 22 topics, A2 21, B1 20 incl. **n-Deklination**, B2 17 incl.
  **Funktionsverbgefüge**): explanation EN + AR, table, examples, pitfall, self-check questions, and a pattern that links every grammar
  point of the books to its topic (A1 161, A2 396, B1 539, B2 222 points linked).
- Build, check and upload (only `dabei:*` keys are written; the script refuses any other key):
  `CLOUDFLARE_API_TOKEN=… python3 i18n/build_i18n.py --books /tmp/bk --fetch --upload`
  (`--fetch` downloads the book data into a temporary folder to check every key against the books; delete the folder afterwards).

## My word bank (`reader/reader.js` + `/api/words`)

- ☆ on every word card and «save all words of this chapter»; 🧠 button in the header with the number of words due.
- Review dialog: German word (article, plural), 🔊 listen (browser voice, de-DE), 🎙 say it (speech recognition where the browser has it), YouGlish and DWDS links, meaning in the chosen language (Arabic from the overlay), example sentence. Grades: again (10 minutes) / good / easy, Leitner boxes 1–64 days. Keys: Space, 1, 2, 3, Esc.
- Export for Anki: tab-separated file with tags `dabei-deutsch BandN KapN`.
- Saved in the browser and per licence key in `book_progress` with `band = 0` (all books together, up to 5000 words). Each device merges word by word, so the newest change of each word wins; removed words are kept as a small marker so the removal syncs.
- The student app shows «My words» (total, learned, due) and opens the review with `/bandN/?review=1` through the signed link; `/api/me/continue` ignores band 0.
