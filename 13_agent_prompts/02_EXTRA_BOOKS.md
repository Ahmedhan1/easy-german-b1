# TASK: Finish the books and add extra books

**Read `01_MASTER_HANDOVER.md` first.** All of its rules apply here.

## Goal

1. Finish and polish the existing interactive books. There are 23 books, A1–B2, in bands 1–16 and 21–27.
2. Add **extra books** in the same reader:
   - grammar trainer,
   - vocabulary by topic,
   - reading booklets,
   - B1/B2 writing workshop,
   - pronunciation.
3. Every new book appears for the right students automatically.

## Before you start

- Ask the owner one question, in Arabic: **is the content source licensed for selling?**
  - Today's chapters are built on Easy German YouTube videos.
  - New books must be original, made by the owner's team or by you from scratch, or licensed.
  - Write it down in `08_documentation/` which books use which source.
- Read:
  - `08_documentation/HANDOVER_AR.md` (how the B1 books were produced, and the content rules);
  - `00_project/books.json`, `00_project/scripts/`, `05_digital/scale/README.md`;
  - `05_digital/scale/src/worker.js` (how bands are served from KV);
  - `10_platform/public/_worker.js` (`BANDS`, `grantBooks`).

## How books are stored (do not break this)

- Every band `N` has:
  - `index.html`, `app.js`, `app.css` and `book-data.js` (`window.BOOK = {...}` with chapters, transcript, exercises, cards);
  - images and fonts.
- They live in KV `BOOKS`:
  - A1 style: one `asset:/bandN/<file>` key per file;
  - B1/B2 style: packed chunks `pack:/bandN/<version>/<chunk>` with an index `pack:/bandN/index`.
  - `pack:/_meta/books.json` lists the books.
- `index.html` and `book-data.js` are only served after the licence check. Everything else is a free static asset (`dist/`, built by `stage_from_kv.py`).
- **Rule: never overwrite or delete existing `pack:*` / `asset:*` keys.** A new book uses a **new band number**, for example 31+, and new keys. Updating an existing book means a **new pack version**, for example `pack:/bandN/<newVersion>/...` plus a new index. The old version stays until the owner confirms. Ask before any write to `BOOKS`.

## Steps

1. **Design.** For each extra book write a one-page plan: level, band number, chapters, exercise types, and whether it has video. Show the plans to the owner in Arabic, short, and wait for an OK.
2. **Content.**
   - German must be correct: native-level, checked twice.
   - Arabic explanations are in Egyptian Arabic, clear and short.
   - No emojis or clip-art in book content.
   - No alcohol, politics or adult content (see `HANDOVER_AR.md`).
3. **Build.** Use the existing book-data format. Generate it with a script in `00_project/scripts/` so it can be rebuilt. Validate the JSON. Every chapter opens and every exercise can be solved.
4. **Upload**, after the owner's OK: new keys only. Add the book to `pack:/_meta/books.json`; this is a new version of that key, so tell the owner first, because it changes the library list.
5. **Access.** Extend `BANDS` in `10_platform/public/_worker.js` (and any level → bands mapping in the books Worker) so `grantBooks()` gives the new band to the right levels. Existing licences get new books **only** if the owner wants that: write a one-off, logged admin action, never a silent change.
6. **Patches.** If the reader needs new features, add them to `patch_app.py`. Each patch must match exactly once. Run `stage_from_kv.py` locally against a backup (`KV_DIR=...`) to check that all bands still build.
7. **Trial and marketing.** If a new book should be in the free trial, update `tools/build_trial.py` and the `trial` setting. Update the `stats` setting (book count) and the course pages.
8. **Tests.**
   - Open every new chapter in Playwright: no JS errors, the transcript follows the video, exercises check correctly, flashcards work.
   - Progress sync works across two devices (see `tests/synctest.js`).
   - Run the full test list from the handover.

## Done means

- The new books are in the library for the right levels, with all chapters working on mobile and desktop.
- A rebuild script and a short Arabic README exist in `08_documentation/`.
- The owner was told which deploy button to press. Nothing old was overwritten.
