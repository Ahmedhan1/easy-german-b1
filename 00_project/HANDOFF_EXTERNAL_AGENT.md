# Prompt for the external agent: Easy German B1 data production

> Copy everything below this line into the external agent (Claude Code or a similar agent) on a machine with a fast, unrestricted internet connection outside Egypt.

---

You are the **data-production agent** for the "Easy German B1" book project (seven B1 textbooks, Band 6–12, built from 218 Easy German YouTube videos).

A second agent, the **editor**, runs in a restricted cloud container. Its own access is limited:
- YouTube blocks its requests (429 / bot check).
- Image downloads are slow and rate-limited.

Your job is to do all the heavy, network-bound and compute-bound work. You will:
- fetch and repair the transcripts,
- extract all video stills,
- fetch all photos,
- draft the remaining chapters,
- review all of it and return clean ZIP packages.

The editor then merges, reviews, improves and publishes the books and the interactive web edition.

Work autonomously and do not stop halfway. Quality matters more than speed, but use the machine's full power: run work in parallel where the rules allow it.

## 0. Hard rules (never break them)

1. **No secrets in files, logs or ZIPs.**
   - The Pixabay key comes only from the environment variable `PIXABAY_KEY`.
   - Never print it.
   - Never commit `.env` files, cookies or tokens.
2. **No cookies, no logged-in browser sessions, no rotating proxies, no CAPTCHA or bot-check bypass, no spoofed user agents for YouTube.**
   - Use normal public access only (yt-dlp defaults, or the official YouTube transcript panel in a normal headless browser).
   - Respect rate limits: back off on 429 and resume later.
3. **Never invent content.**
   - If a word is unclear, mark it (`unc(...)`) or leave it out and log it.
   - Never make up transcripts, results, prices or facts.
4. **Every editorial change to a transcript is logged.** Each log entry records the timestamp, the ASR text, the edited text, the reason and a confidence of high, medium or low.
5. **Advertising is never printed.**
   - This covers sponsor segments (NordVPN, italki, Lingopie, Seedlang, Incogni, Babbel and similar), Easy German membership plugs and promotions for other projects.
   - Ads are cut from transcripts, and no still or photo may show an ad.
6. **Books and images:**
   - No emojis in book content.
   - No clip-art, cartoons or toy figures.
   - No photos with logos or brand advertising.
   - No empty image boxes.
7. **Do not touch production systems.**
   - You do **not** deploy anything.
   - You do not touch Cloudflare, KV namespaces, the Worker or any licences.
   - You produce files only.
8. **Do not change** chapters that are already finished: 001–004, 006–015, 018–033 and 035. You may only report errors you find in them, in the QA report.
9. **Single source of truth:** the GitHub repository `Ahmedhan1/easy-german-b1`, branch `main`. Never force-push and never rewrite history.

## 1. Setup

```bash
git clone https://github.com/Ahmedhan1/easy-german-b1.git && cd easy-german-b1
git checkout -b external-data      # all of your work goes on this branch
python3 -m venv .venv && . .venv/bin/activate
pip install -U yt-dlp faster-whisper rapidocr_onnxruntime pillow pikepdf weasyprint jinja2 qrcode numpy "opencv-python-headless<5" torch
# system tools: ffmpeg, poppler-utils (pdftotext, pdftoppm), git
npm i playwright@1.49.1 && npx playwright install chromium   # only for the transcript-panel fallback
```

The repository is private. The owner gives you access (collaborator or token) and the `PIXABAY_KEY` (environment variable only).

### Important files

| File | What it is |
|---|---|
| `00_project/PROGRESS.md` | Project log (read it first) |
| `00_project/books.json` | Allocation of the 7 books (Band 6: videos 1–25; 7: 26–62; 8: 63–105; 9: 106–146; 10: 147–174; 11: 175–194; 12: 195–218) |
| `01_sources/playlist_metadata/playlist.json` | 218 videos (key `videos`: order, video_id, title, duration_s, url) |
| `01_sources/captions_raw/<id>.panel.json` | Existing transcripts, `{video_id, source, tracks, duration_s, segments:[{start,text}]}`. There are 210; the 8 videos without German captions are listed in `07_qa/MISSING_CAPTIONS.md` (videos 5, 16, 17, 34, 47, 152, 162, 188) |
| `00_project/scripts/chapter_kit.py` | Chapter authoring kit (read the header) |
| `00_project/scripts/align_transcript.py` | Aligns edited utterances to the ASR word timing |
| `00_project/scripts/validate.py` | Chapter validator (must give 0 errors and 0 warnings) |
| `00_project/grammar_library.json` | Grammar points already introduced; reuse them with `grammar_lib`, add new ones with `grammar_new` |
| `02_content/B1/src/ep033.py`, `ep035.py` | Gold-standard chapter sources: copy their style exactly |
| `00_project/scripts/make_photo_plans.py`, `fetch_photos_pixabay.py` | Photo plans and Pixabay candidates (set `PIXABAY_KEY`; the script then calls pixabay.com directly) |
| `00_project/scripts/choose_photos.py` | Contact sheets and choices |
| `00_project/scripts/locate_frames.py` | OCR of the burned-in subtitles in a still → timestamp and segment → `frames.json` |
| `00_project/scripts/transcribe_audio.py` | faster-whisper large-v3 |
| `00_project/scripts/frames_from_videos.py` | Frame extraction from local video files (an older script: it reads `entries`, so adapt it to `videos`) |
| `00_project/scripts/build.py`, `qa_pdf.py` | PDF build (`python3 00_project/scripts/build.py --books 7 --only screen`) and automatic QA |

## 1b. The ready-made pipeline (use it, improve it where needed)

`tools/external/ext_pipeline.py` does all the downloading and extraction. It is resumable: finished files are skipped.

```bash
python3 tools/external/ext_pipeline.py playlist                 # checks the playlist (reports new videos, adds nothing)
python3 tools/external/ext_pipeline.py captions                 # json3: manual German subtitles → captions_json3/manual, ASR → auto; panel.json + words
python3 tools/external/ext_pipeline.py sponsor                  # SponsorBlock segments
python3 tools/external/ext_pipeline.py audio                    # audio for everything without manual subtitles
python3 tools/external/ext_pipeline.py whisper                  # faster-whisper large-v3 (GPU if available)
python3 tools/external/ext_pipeline.py video                    # 720p mp4 + thumbnail (media/, local only)
python3 tools/external/ext_pipeline.py frames --workers 8       # stills: scene change + every 20 s, ads/intro/outro out, OCR ad filter, sharpness/faces → best 12, contact sheets
python3 tools/external/ext_pipeline.py zip                      # ZIPs + MANIFEST + secret scan
# --from N --to N restricts to a range of videos, e.g. one band: --from 26 --to 62
```

- **Order:** start with `captions`, `sponsor`, `audio` and `whisper` for all videos. These are small. Then do `video` and `frames` band by band.
- **YouTube requests go one at a time** (the script pauses on its own). Whisper and frames may run in parallel because they are local.
- The script was tested on a test video: the ad frame ("WERBUNG") was rejected automatically, and the json3 conversion produced segments and words correctly.

## 2. Tasks (in this order)

### Task A: Complete transcripts for all 218 videos

1. For every video, fetch the German captions as **json3 with word timing**:
   ```bash
   yt-dlp --skip-download --write-subs --write-auto-subs --sub-langs "de,de-orig" --sub-format json3 --sleep-requests 2 -o "01_sources/captions_json3/%(id)s.%(ext)s" URL
   ```
   - Prefer manual German subtitles (Easy German often uploads them). Use ASR only as a fallback.
   - Record which kind you used.
2. Convert each file into the same `panel.json` format and add word timing:
   - Write `01_sources/captions_raw/<id>.panel.json` with `"source": "yt-dlp manual" | "yt-dlp asr"`.
   - Use the same `segments:[{start,text}]` structure plus an extra field `words:[{t,w}]`.
   - Only overwrite an existing `panel.json` if your version is **better** (manual subtitles beat ASR). Keep the old file as `<id>.panel.old.json`.
3. **For the 8 videos without captions, and for every video that only has ASR**, also download the audio:
   ```bash
   yt-dlp -f bestaudio -x --audio-format m4a
   ```
   Then transcribe it with faster-whisper **large-v3** (language `de`, `word_timestamps=True`, `vad_filter=True`). Output: `01_sources/whisper/<id>.json` with segments and words.
   - For the 8 videos without captions, Whisper becomes the main source and is saved as `<id>.panel.json` with `"source": "whisper-large-v3"`.
4. **SponsorBlock:** for every video, fetch the public segments:
   ```
   https://sponsor.ajay.app/api/skipSegments?videoID=<id>&categories=["sponsor","selfpromo","interaction"]
   ```
   Save them to `01_sources/sponsorblock/<id>.json`. Also detect ads in the text (sponsor names, "Werbung", "Mitglied", "Rabatt", "Code", "Link in der Beschreibung").

### Task B: Cleaned transcripts for every video that has no chapter yet

For each episode without `02_content/B1/epNNN.json`, create `02_content/B1/clean/epNNN.json`:

```json
{"episode": 36, "video_id": "...", "title": "...", "duration_s": 671,
 "source": "yt-dlp manual | asr | whisper",
 "speakers_named": ["Janusch", "Cari"],
 "ads": [[303, 392, "italki …"]],
 "utterances": [{"speaker": "Host|Janusch|Interview|Person 3|…", "text": "…", "t": 25.4, "flag": "unclear", "note": "ASR: '…'"}],
 "log": [{"t": 77, "asr": "…", "edited": "…", "reason": "…", "confidence": "high"}]}
```

Editing rules (exactly as in the finished chapters):
- **Punctuation:** full punctuation and correct capitalisation; split the text into speaker turns.
- **Speakers:**
  - Use a person's name only if the name is said or shown in the video (Janusch, Cari, Manuel, Erik, Sarah …).
  - Otherwise use "Host", "Interview" for the off-screen interviewer, and "Person 1", "Person 2" … in order of first appearance.
  - When a person speaks again, reuse their number.
- **Corrections:** correct obvious recognition errors and log them. Compare ASR with Whisper; where they disagree, decide using the audio.
- **Unclear passages:** mark them with `flag: "unclear"` and a note, or shorten them and log the change. Never invent text.
- **Learner German** (non-native speakers) stays as it was spoken; only punctuation is added.
- **Swear words:** remove insults. Colloquial words like "arschkalt" may stay, but must be logged.
- **Ads:** remove completely (Task A4) and list them under `ads`.
- **Timestamps:** take them from the word timing (±1 s).

### Task C: Video stills (lots of authentic photos from the videos)

For every one of the 218 videos:
1. Download the video in 720p:
   ```bash
   yt-dlp -f "bv*[height<=720][ext=mp4]+ba/b[height<=720]" -o "videos/%(id)s.%(ext)s"
   ```
   The videos themselves stay local; do not put them in any ZIP.
2. Extract candidate scenes:
   - Use scene detection (ffmpeg `select='gt(scene,0.3)'`) plus one frame every 20 s.
   - **Leave out** anything that falls inside an ad or SponsorBlock segment, as well as the intro and outro (logo and membership screens).
3. Choose **8–12 good stills per video**:
   - Sharp, faces visible, eyes open, no motion blur.
   - Variety (different speakers and places).
   - No logos or "WERBUNG" overlays (check with OCR and reject frames containing words like WERBUNG, Rabatt, Code, italki, NordVPN, Lingopie, Seedlang, Incogni or membership).
   - Easy German stills have burned-in subtitles. Save each still as:
     - `03_assets/video_frames/<id>_<n>.jpg` (1280×720, quality 88), with subtitles;
     - `<id>_<n>_clean.jpg`, the top ~68 % of the image without the subtitles, for banners.
4. Also save the thumbnail: `03_assets/authentic_stills/<id>.jpg` (maxresdefault).
5. Run `python3 00_project/scripts/locate_frames.py`. It reads the subtitles by OCR and assigns each still a timestamp and segment in `frames.json`.
   - The script works with the chapter JSONs. For videos without a chapter, use `clean/epNNN.json` (adapt the script).
   - Keep the `match` value. Remove stills with match < 0.3, or mark them as `approx`.
6. Write `03_assets/video_frames/ad_check.tsv` (video_id, frame, status, reason) for every frame you rejected.
7. **Review it yourself visually:**
   - Make contact sheets (one per video, all stills) and look at every one.
   - Reject anything embarrassing, blurred, with closed eyes or showing an ad.

### Task D: Photos (Pixabay) for all chapters

1. For every chapter (including the drafts from Task E), run `make_photo_plans.py`.
   - Improve the queries **by hand**: concrete, photographable scenes in English, e.g. "commute train" → "people commuting crowded train platform morning".
   - Abstract words that cannot be photographed get `null` (text-only card).
2. `PIXABAY_KEY=… python3 00_project/scripts/fetch_photos_pixabay.py` (it can resume; at most about 90 requests per minute).
3. **Choose visually:**
   - `python3 00_project/scripts/choose_photos.py sheets <first_ep> <last_ep> 07_qa/photo_sheets/bandN`
   - Look at every contact sheet.
   - Write the choices to `07_qa/photo_choices_epNNN.json` (`{"ep036_v01": 0, "ep036_v05": null, …}`).
   - Rejection criteria:
     - the photo shows the wrong meaning;
     - illustration or clip-art;
     - toy figures;
     - a recognisable logo or brand;
     - a culturally inappropriate scene (e.g. Rio carnival for the Cologne carnival);
     - an ad-like scene;
     - poor quality.
4. `python3 00_project/scripts/choose_photos.py apply 07_qa/photo_choices_*.json` → `03_assets/photos/` plus `photos_meta.tsv` (credits: Pixabay user, page URL, licence).
5. Target: **at least 60 % of the vocabulary items** with a fitting photo, plus every dialogue and culture note.

### Task E: Draft chapters (the biggest task)

For each video without a chapter (that is: 34 with Whisper, 36–62, 63–218), write a chapter source `02_content/B1/src/epNNN.py` using `chapter_kit`. Follow the style of `ep033.py` and `ep035.py` **exactly**:
- `c.U` from `clean/epNNN.json` (utterances, with `unc()` where flagged); `ads=` from your ad list; `c.log(...)` for every important correction.
- **28 vocabulary items:**
  - B1 level, mostly core; `level="extra"` / `"expression"` used sparingly.
  - Each item has: article and plural; `forms` for verbs; `group`; a note where useful; `colloc` where it fits.
  - **`ex` must be a verbatim substring of the transcript, with no "…" inside.**
  - Plus one new, natural example sentence.
- **3 grammar points:**
  - Reuse from `grammar_library.json` (`grammar_lib` with a new note on the context) or add new ones (`grammar_new` with explanation, table, 3 verbatim video examples, 3 new examples, pitfall and a 3-item quick check).
  - Don't give the same grammar point to neighbouring chapters too often; spread them evenly across B1 (Konjunktiv II, Passiv, Relativsätze, Konnektoren, Nominalisierung, Präpositionen with Genitiv, n-Deklination, Partizipien als Adjektive, zweiteilige Konnektoren, Plusquamperfekt, Futur II only lightly, and so on).
  - Use the curriculum matrix: progression from Band 6 to Band 12.
- **The other fields:** `title_de`, `title_en`, `hook`, 5 `outcomes`, `toc`, `meet_episode`, `viewing_tasks` (3 + 5 questions, the second 5 with `t()`), `vocab_map` (4 groups), `pronunciation`, 2 `real_life` dialogues (new, natural), and the 9 exercises in exactly this order:
  1. match
  2. mc (listening)
  3. tf
  4. gap
  5. gap
  6. gap
  7. order
  8. mc (vocabulary)
  9. open, with a model text

  Then `speaking_mission`, `review` (7 quiz questions plus can-do), `sprachmemo` and `culture_note` (factually correct, no invented numbers; if unsure, phrase it more generally).
- **Super Easy German grammar videos** (e.g. video 36 on relative clauses): the chapter is built around the video's grammar topic. The video examples are the transcript sentences.
- Run `python3 02_content/B1/src/epNNN.py`. It must print `OK (… 0 warnings)`.
- **Commit after every chapter:** `Chapter NNN draft (validated)`, on branch `external-data`.
- `grammar_library.json` changes along with the chapters. Commit it too.

### Task F: QA and builds

1. Run `python3 00_project/scripts/validate.py 02_content/B1/ep*.json` → 0 errors.
2. For each band, build: `python3 00_project/scripts/build.py --books N --only screen`, then run `python3 00_project/scripts/qa_pdf.py <pdf>`. There must be no empty pages, no template artefacts (None, {{, nan) and no invalid video links.
3. **Visual check:**
   - Render 3 random chapters per band with `pdftoppm -r 40` and look at the pages.
   - Look for overlaps, empty boxes and broken images.
4. Write `07_qa/EXTERNAL_QA_REPORT.md` covering:
   - what you did;
   - statistics (captions manual/ASR/Whisper, stills per video, photo coverage, chapters);
   - every uncertainty;
   - errors you found in finished chapters (list them only, don't fix them).

## 3. Deliverables: ZIP packages

Put the following in `out/`, each ZIP no larger than 1.9 GB (split if needed: `_part1`, `_part2`):

| ZIP | Contents |
|---|---|
| `EGB1_A_transcripts.zip` | `01_sources/captions_raw/*.panel.json`, `captions_json3/`, `whisper/`, `sponsorblock/`, `02_content/B1/clean/*.json` |
| `EGB1_B_frames.zip` | `03_assets/video_frames/` (jpgs, `frames.json`, `ad_check.tsv`), `03_assets/authentic_stills/` |
| `EGB1_C_photos.zip` | `02_content/B1/photo_plan/`, `03_assets/photo_candidates/candidates.json` (no candidate images, only the chosen ones), `03_assets/photos/` (+ `photos_meta.tsv`), `07_qa/photo_choices_*.json` |
| `EGB1_D_chapters.zip` | `02_content/B1/src/ep*.py`, `02_content/B1/ep*.json`, `00_project/grammar_library.json` |
| `EGB1_E_qa.zip` | `07_qa/EXTERNAL_QA_REPORT.md`, contact sheets (small JPGs), the screen PDFs from Task F |

Plus `out/MANIFEST.json`: every file with its SHA-256 and size.

Before zipping, check that no ZIP contains `.env`, `cookies`, `key=`, `PIXABAY`, `token` or the like:

```bash
zipgrep -i "key=\|token\|cookie" out/*.zip
```

### Delivery

1. **GitHub (preferred):**
   - Push branch `external-data`.
   - Then create a release with all ZIPs as assets:
     ```bash
     gh release create data-v1 out/*.zip out/MANIFEST.json --repo Ahmedhan1/easy-german-b1 --target external-data --title "External data v1" --notes-file 07_qa/EXTERNAL_QA_REPORT.md
     ```
   - For later updates use `data-v2`, `data-v3` and so on.
2. **Alternatively or additionally:** upload the ZIPs to the owner's Google Drive folder https://drive.google.com/drive/folders/1k9jPxYHEcQp-A_5qY2UOpsGryQTSOopK.

### Intermediate deliveries

Release **one package per band** as soon as it is ready, so the editor can start working:
- `data-v1`: Band 7 (videos 26–62);
- then Band 8;
- then Band 9;
- and so on.

You don't have to wait until everything is finished.

## 4. Definition of done (per band)

- Every video in the band has a transcript (manual, ASR or Whisper), a clean transcript, 8–12 checked stills and a validated chapter draft.
- ≥ 60 % of the vocabulary items have a checked photo.
- `validate.py`: 0 errors and 0 warnings. `qa_pdf.py`: no errors.
- No ads, no secrets, no invented content. Every change is logged.

---
*Editor (cloud agent):*
- *Merges each release into `main` (rebase, don't overwrite the finished chapters).*
- *Reviews every chapter and improves it where needed.*
- *Builds the print and screen PDFs and connects everything to the interactive web edition (Worker `easygerman-a1`, `/band6`–`/band12`).*
- *Then iDrive e2 and, as the very last step, the domain.*

## Appendix: the full playlist (218 videos)

Playlist: https://www.youtube.com/playlist?list=PLk1fjOl39-53yooogv6RaJAK29mx7nz1d  ·  total 42.9 h  ·  minimum target 164 chapters (75 %), goal 218 (100 %)

Status: **DONE** = finished chapter (don't change it) · **NO-CAP** = no German captions (Whisper) · otherwise *todo*.

| # | Band | Video ID | Title | Duration | Status |
|---|---|---|---|---|---|
| 1 | 6 | `-CHCh4nXwmk` | The Most Stupid Thing You Have Done / Easy German 565 | 14:35 | DONE |
| 2 | 6 | `TaXWJuiITqM` | What Is Your Dream? / Easy German 562 | 14:00 | DONE |
| 3 | 6 | `eFXS0qZ6SFc` | What's Childhood in Germany Like? / Easy German 584 | 14:35 | DONE |
| 4 | 6 | `s4R8XtZXYSM` | How Has Studying Abroad Changed You? / Easy German 586 | 15:05 | DONE |
| 5 | 6 | `G-WTBhyoK7o` | Small Things That Make Germans Happy / Easy German 592 | 14:41 | NO-CAP |
| 6 | 6 | `9RZI_ZKQwRc` | A Day in Berlin with 100€ / Easy German 577 | 27:19 | DONE |
| 7 | 6 | `0DLBdbv1f6A` | What Would Berliners Change About Themselves? / Easy German 593 | 14:20 | DONE |
| 8 | 6 | `DZTTca7DBTk` | How Germans Deal With Their Emotions / Easy German 597 | 13:55 | DONE |
| 9 | 6 | `edDQD2_cFE0` | Flirting & Dating in Germany / Easy German 449 | 14:03 | DONE |
| 10 | 6 | `2oONLoiv9Ng` | First Time You Felt Like an Adult / Easy German 567 | 15:25 | DONE |
| 11 | 6 | `bPy3Fx4VXtU` | Do Germans Give Compliments? / Easy German 401 | 11:38 | DONE |
| 12 | 6 | `UHJ3_4mWock` | What Is Your Biggest Wish? / Easy German 439 | 12:03 | DONE |
| 13 | 6 | `Yydu1FrTYT0` | How Punctual Are Germans? / Easy German 458 | 11:24 | DONE |
| 14 | 6 | `4vriPwOPpSg` | Working in Germany as a Foreigner / Easy German 553 | 17:04 | DONE |
| 15 | 6 | `jOyMwUZAZFU` | 14 German Abbreviations You Should Know / Super Easy German 257 | 14:18 | DONE |
| 16 | 6 | `SxDm2IxtUlY` | Why Most Berliners Don’t Have a Car / Easy German 534 | 14:06 | NO-CAP |
| 17 | 6 | `TAsO1rl0Zlg` | How Germans Define Love / Easy German 536 | 13:52 | NO-CAP |
| 18 | 6 | `HsqV5qmpOQs` | Do Berliners Complain About Their Neighbors? / Easy German 399 | 12:19 | DONE |
| 19 | 6 | `UWuzpMsmxF4` | Are Germans Too Direct ? / Easy German 545 | 15:07 | DONE |
| 20 | 6 | `TIZ074_bL9Y` | Asking Berliners What They Just Thought of / Easy German 542 | 14:51 | DONE |
| 21 | 6 | `gGSaLcD3WEs` | What Foreigners Like and Dislike about Berlin / Easy German 454 | 14:02 | DONE |
| 22 | 6 | `HFfDfQxgJKU` | We Asked People At The Train Station… Where Are You Going? / Easy German 539 | 14:56 | DONE |
| 23 | 6 | `UXe5aZ2eDFY` | Are Germans Paranoid About Privacy? / Easy German 519 | 13:36 | DONE |
| 24 | 6 | `oBXPabBZUKM` | How Do You Spend Your Evenings? / Easy German 375 | 11:30 | DONE |
| 25 | 6 | `JgDYckZCvAQ` | Germans Answer 6 Personal Questions / Easy German 570 | 13:46 | DONE |
| 26 | 7 | `koU6EDBGSQQ` | Where Do Berliners Originally Come From? / Easy German 493 | 10:16 | DONE |
| 27 | 7 | `nMtzEgBuDHk` | Germany’s Friendliest City? / Easy German 485 | 12:24 | DONE |
| 28 | 7 | `K09knvYldj4` | The Weather in Germany / Easy German 177 | 8:13 | DONE |
| 29 | 7 | `nN63KkZwWn0` | How Do Germans Stay in Shape? / Easy German 424 | 11:34 | DONE |
| 30 | 7 | `u0LDBFqqZe4` | 9 Things to See in Dresden / Easy German 482 | 18:16 | DONE |
| 31 | 7 | `DNMQCPywIKk` | Talking to Your Landlord in German / Super Easy German (168) | 7:09 | DONE |
| 32 | 7 | `pkJosHXwvj8` | Do Köln and Düsseldorf Really Hate Each Other? / Easy German 481 | 12:54 | DONE |
| 33 | 7 | `8OBidBDyY3M` | Do Berliners Think They Are Cool? / Easy German 478 | 13:15 | DONE |
| 34 | 7 | `nOAg4xyScmI` | 7 Tips to Better Understand Fast Spoken German / Super Easy German 238 | 17:26 | NO-CAP |
| 35 | 7 | `EIfUd0yKjPg` | Why Germans Love to Pay in Cash / Easy German 474 | 12:50 | DONE |
| 36 | 7 | `XchW3E0kTPk` | How to Build Longer German Sentences with Relative Clauses / Super Easy German 214 | 11:11 | todo |
| 37 | 7 | `ITP1VyDnpQc` | We Asked People in Frankfurt What They Earn / Easy German 527 | 13:44 | todo |
| 38 | 7 | `pw_OFrku4u0` | Waste Separation in Germany / Super Easy German 212 | 16:06 | todo |
| 39 | 7 | `96wZCup1-Ws` | 20 Useful Sentences For Making Phone Calls In German / Super Easy German (157) | 7:40 | todo |
| 40 | 7 | `BPVFfbX2Ew0` | Friendships in Germany / Easy German 404 | 11:56 | todo |
| 41 | 7 | `ELLKtyQVnaQ` | How To Sound More Polite In German / Super Easy German (167) | 7:52 | todo |
| 42 | 7 | `8Vmwekr6WN4` | Weil vs. Denn vs. Da / Super Easy German (166) | 6:51 | todo |
| 43 | 7 | `Md0LHGVgFIY` | Berlin, What Are You Doing Today? / Easy German 390 | 11:38 | todo |
| 44 | 7 | `1fDfskfG3tQ` | German Verbs with the Prefix "AB-"  / Super Easy German (159) | 7:29 | todo |
| 45 | 7 | `rpT7dVgK9oQ` | German Bicycle Vocab / Super Easy German (139) | 5:43 | todo |
| 46 | 7 | `86YgrypWSB0` | Culture Shocks Germans Had Abroad / Easy German 435 | 14:16 | todo |
| 47 | 7 | `91M6rPc4Hqc` | How Much Beer Do Germans Actually Drink? / Easy German 529 | 12:50 | NO-CAP |
| 48 | 7 | `Klbzp6TyKqM` | How to find a room in Germany? / Super Easy German (124) | 4:25 | todo |
| 49 | 7 | `AYglFlnVKWk` | The most common prefixes for "gehen" / Super Easy German (60) | 6:34 | todo |
| 50 | 7 | `tdIarhdlFsU` | Genitive Case in German / Super Easy German (28) | 3:45 | todo |
| 51 | 7 | `4OAuZBHxZag` | Dana tries to pronounce difficult German words / Easy German 88 | 8:59 | todo |
| 52 | 7 | `eodlfm77yks` | Asking "How are you?" in German / Easy German 79 | 9:39 | todo |
| 53 | 7 | `wtLgcx2jQb4` | Easy German Verbs - Irregular Verbs: ie-o-o | 5:46 | todo |
| 54 | 7 | `G3MeDOYgeO4` | Easy German Grammar - Prepositions: in, an, auf, unter, über, vor... | 6:16 | todo |
| 55 | 7 | `AiqSS4XFkSI` | What Do Germans Have on Their Bucket List? / Easy German 501 | 11:10 | todo |
| 56 | 7 | `C2mSJfk7ZPM` | How to find friends in Germany / Easy German 343 | 14:40 | todo |
| 57 | 7 | `I0_3RJsiem4` | What do you need in life? / Easy German 340 | 9:35 | todo |
| 58 | 7 | `5WKBGi5Lqmo` | Would you rather...? / Easy German 270 | 9:26 | todo |
| 59 | 7 | `ffQ0THOm6ek` | What's your dream holiday? / Easy German 336 | 8:16 | todo |
| 60 | 7 | `iyoptTjDtz0` | Jobs and careers / Easy German 18 | 7:06 | todo |
| 61 | 7 | `vkt4gNbE_YE` | What is typical German? (1) / Easy German 20 | 6:43 | todo |
| 62 | 7 | `DEVdK94aXSI` | What is typical German? (2) / Easy German 21 | 5:33 | todo |
| 63 | 8 | `wzolLWz4m6Y` | Dreams and Wishes / Easy German 22 | 8:00 | todo |
| 64 | 8 | `ULqUqU1XubU` | What do Germans like about England? / Easy German 24 | 2:50 | todo |
| 65 | 8 | `pax3jiBaO-Q` | What are you doing today? / Easy German 26 | 6:49 | todo |
| 66 | 8 | `mR_E_DKbX5Y` | What do you do here? / Easy German 30 | 6:20 | todo |
| 67 | 8 | `9SfHFwbVI5A` | How are you? / Easy German 31 | 4:49 | todo |
| 68 | 8 | `7ZIem4SQdFU` | What do you like about Berlin? / Easy German 35 | 4:06 | todo |
| 69 | 8 | `HDhaOtDR4ZA` | The most beautiful Moment in Life / Easy German 38 | 7:28 | todo |
| 70 | 8 | `965wksBvFTY` | German Swearwords (1) / Easy German 41 | 6:36 | todo |
| 71 | 8 | `DJM0wQlcGhc` | German Swearwords (2) / Easy German 42 | 6:33 | todo |
| 72 | 8 | `2awKEgIZq_I` | Favourite Places / Easy German 44 | 6:31 | todo |
| 73 | 8 | `gYxP0QMoU7Q` | What makes you happy? / Easy German 64 | 5:26 | todo |
| 74 | 8 | `KEQ77U0KkWM` | What do you love about Germany? / Easy German 69 | 4:48 | todo |
| 75 | 8 | `_C1A-x10a80` | Which languages are you learning? / Easy German 73 | 8:10 | todo |
| 76 | 8 | `zlYKjYEFgU0` | Student life in Germany / Easy German 99 | 10:41 | todo |
| 77 | 8 | `V9HQJ9hKZQk` | What do Germans think about the USA? / Easy German 104 | 10:08 | todo |
| 78 | 8 | `HxG69OMZ47A` | Finding friends in Germany / Easy German 105 | 8:47 | todo |
| 79 | 8 | `VcKz6Os6Dvg` | In a German Pub  / Easy German 123 | 9:00 | todo |
| 80 | 8 | `VOv9nzPLFGo` | We Crossed the US by Train / Easy German 491 | 27:03 | todo |
| 81 | 8 | `loJO4wLCZIQ` | Learning German with Music / Easy German 124 | 10:20 | todo |
| 82 | 8 | `jA9niNF7WoE` | Easy German Basic Phrases - Hospitality | 4:30 | todo |
| 83 | 8 | `NDaYbhrmLNk` | 4 Mistakes to avoid when starting to learn German / Super Easy German 79 | 8:24 | todo |
| 84 | 8 | `CcWkEP3Dw8E` | German Verbs: Stellen and its Prefix-Combinations / Super Easy German (150) | 6:08 | todo |
| 85 | 8 | `gm2-ptH3SpI` | Easy German - Basic Phrases: Was geht ab? | 4:52 | todo |
| 86 | 8 | `R7DKffk25_g` | Duzen und Siezen / Easy German 133 | 9:55 | todo |
| 87 | 8 | `ZqObBG-NYPI` | How to learn a new language? (with Luca Lampariello) / Easy German 138 | 8:47 | todo |
| 88 | 8 | `FHy2r-PjeWQ` | What do Germans like about Poland? / Easy German 145 | 9:27 | todo |
| 89 | 8 | `0otjfbqcjNE` | What Germans think about art / Easy German 147 | 6:59 | todo |
| 90 | 8 | `KW0egCK5MKc` | What do you think about Facebook? / Easy German 150 | 7:43 | todo |
| 91 | 8 | `NQayzywia-M` | "Hin" and "Her" Explained! / Super Easy German 169 | 10:41 | todo |
| 92 | 8 | `NPbYXYcYCuk` | Easy German Verbs - Machen: To Do | 4:29 | todo |
| 93 | 8 | `NafRXUWieG0` | Things you read in the Streets / Super Easy German (44) | 5:23 | todo |
| 94 | 8 | `iU2aMi4bLNs` | German Road Signs / Super Easy German (61) | 8:03 | todo |
| 95 | 8 | `hR5jz_QQ-NI` | VERBS with "VER-" / Super Easy German (66) | 9:26 | todo |
| 96 | 8 | `9e8fQnRvsug` | What Germans like about other Countries / Easy German 195 | 10:06 | todo |
| 97 | 8 | `qFDZu0CDHYs` | What do you like about your profession? / Easy German 205 | 10:19 | todo |
| 98 | 8 | `OI3JMZjU1mY` | What Germans love & hate about Germany / Easy German 209 | 7:58 | todo |
| 99 | 8 | `EqQQuyTUlMo` | 10 Common Mistakes German Learners Make / Easy German 227 | 18:00 | todo |
| 100 | 8 | `cVs7kCBxanY` | Giving Presents in Germany / Easy German 228 | 8:58 | todo |
| 101 | 8 | `iPTWJus10SA` | 6 Differences between Written and Spoken German / Easy German 234 | 16:53 | todo |
| 102 | 8 | `StEVGj7WthM` | Losing your wallet in Germany / Easy German 249 | 8:38 | todo |
| 103 | 8 | `t3-kExglgdk` | What kind of person are you? / Easy German 255 | 8:53 | todo |
| 104 | 8 | `JwzYaIz6GMc` | What is your profession? / Easy German 266 | 8:32 | todo |
| 105 | 8 | `0BPZXUon3Qw` | How to tip in Germany / Easy German 268 | 8:32 | todo |
| 106 | 9 | `zXYnnXnqtQE` | How Germans get around / Easy German 269 | 9:56 | todo |
| 107 | 9 | `xttZMYQ4HFE` | How to form sentences with "Um... zu" / Super Easy German (93) | 3:14 | todo |
| 108 | 9 | `841N2loTCNw` | Je... desto / Super Easy German (94) | 5:09 | todo |
| 109 | 9 | `sVYX2ODNVnk` | Why did you move to Berlin? / Easy German 278 | 8:04 | todo |
| 110 | 9 | `imzzBUZgQKE` | What do Germans eat? / Easy German 281 | 9:48 | todo |
| 111 | 9 | `Ink_bw4cjQg` | The Berlin Wall / Super Easy German (100) | 5:57 | todo |
| 112 | 9 | `DPAwIfF0lp0` | Things to do around Berlin: Spreewald / Super Easy German (102) | 6:04 | todo |
| 113 | 9 | `mRgJCvcAFQU` | How to make a phone call in German / Super Easy German (107) | 7:26 | todo |
| 114 | 9 | `bE6w6zYYQYU` | 9 Things to Know Before Coming to Germany / SEG (114) | 9:00 | todo |
| 115 | 9 | `hpMgonSs_Zs` | How old are you? / Easy German 288 | 9:09 | todo |
| 116 | 9 | `1aVnjm-K3xQ` | Do you still cook? / Easy German 314 | 10:58 | todo |
| 117 | 9 | `cm9Tfq3D4RQ` | German Verbs with "ENT-"  / Super Easy German (130) | 4:52 | todo |
| 118 | 9 | `QrS408bNC2I` | German Verbs with "ZER-"  / Super Easy German (129) | 5:48 | todo |
| 119 | 9 | `2yFEeFqbVwg` | Recycling in Germany / Super Easy German (128) | 8:33 | todo |
| 120 | 9 | `pR1s7duwLNM` | 15 German expressions you should know! / Easy German 346 | 13:32 | todo |
| 121 | 9 | `etk128eW_84` | German Verbs with "zu" and "um zu" with Emanuel from Your Daily German / Easy German 348 | 7:23 | todo |
| 122 | 9 | `7Q85m9aMFbk` | German Computer Vocabulary / Super Easy German (137) | 5:19 | todo |
| 123 | 9 | `ilMQAW92N14` | German Car Vocabulary / Super Easy German (141) | 5:34 | todo |
| 124 | 9 | `Zx6Yi7c0OQc` | 10 More German Expressions You Should Know! / Easy German 361 | 9:58 | todo |
| 125 | 9 | `dNuLNMfJ-ik` | We Asked 25 Germans for One Piece of Advice / Easy German 365 | 9:32 | todo |
| 126 | 9 | `HOmVMBJrl48` | What's Your Guilty Pleasure? / Easy German 370 | 9:29 | todo |
| 127 | 9 | `s38Ss4uZCuA` | Du vs. Sie - How to address someone in German / Easy German 382 | 12:08 | todo |
| 128 | 9 | `1B1PnLMJKh8` | What Annoys You? / Easy German 392 | 8:58 | todo |
| 129 | 9 | `sSB0o8ew9AM` | Mild Insults In German / Easy German 393 | 7:46 | todo |
| 130 | 9 | `2YrvT07tixI` | Are You Typical German? / Easy German 394 | 11:40 | todo |
| 131 | 9 | `1BSf_BK5o3I` | Finding Excuses in German / Easy German 395 | 10:34 | todo |
| 132 | 9 | `qKmzWk8Ig4o` | Do Germans Argue With Their Parents? / Easy German 397 | 11:55 | todo |
| 133 | 9 | `mPrA1NJ42nw` | What Berliners Like And Dislike About Their Partners / Easy German 403 | 11:38 | todo |
| 134 | 9 | `TLZB7vRqpfU` | We Asked Berliners How Much They Earn / Easy German 406 | 12:13 | todo |
| 135 | 9 | `AKGat5S3a-4` | Why Germans Love Rules / Easy German 409 | 11:58 | todo |
| 136 | 9 | `j6GRUVK_drw` | How's Your Mood Today? / Easy German 412 | 11:03 | todo |
| 137 | 9 | `8-Pc13JxYb8` | What's the Worst Job You Ever Had? / Easy German 433 | 13:18 | todo |
| 138 | 9 | `LifHreI5AwA` | What Did You Do After School? / Easy German 437 | 11:30 | todo |
| 139 | 9 | `e3-JgtjpyGg` | What are Germans proud of? / Easy German 297 | 8:59 | todo |
| 140 | 9 | `DsFcOjFUgBU` | What Berliners like about their apartments / Easy German 298 | 8:20 | todo |
| 141 | 9 | `Ha18hag8N98` | German Adverbs That Intensify A Statement / Super Easy German 205 | 6:49 | todo |
| 142 | 9 | `UEYP6GCxr0k` | German Two-Part Conjunctions / Super Easy German 199 | 7:40 | todo |
| 143 | 9 | `_NIjLMWmIuY` | German Two-Part Conjunctions Part 2 / Super Easy German 202 | 9:44 | todo |
| 144 | 9 | `Rj2_eX1bFcM` | This Trick Helps You Structure German Sentences / Super Easy German 196 | 12:28 | todo |
| 145 | 9 | `EM52x7e6auU` | The 7 Meanings of 'So' in German / Super Easy German 187 | 11:20 | todo |
| 146 | 9 | `LuLvjFYAtEo` | 11 More German Interjections You Hear Every Day / Super Easy German 172 | 8:45 | todo |
| 147 | 10 | `ZRSuMNFfU1c` | Beziehungsweise / Super Easy German (162) | 8:07 | todo |
| 148 | 10 | `oYwGUa2tzL4` | German Verbs With the Prefix "AUS" / Super Easy German 161 | 7:30 | todo |
| 149 | 10 | `QZC5VTwYCLw` | What's your favourite German word? / Super Easy German (92) | 5:48 | todo |
| 150 | 10 | `vLtRQO80Ofk` | How to make small talk in Germany / Easy German 320 | 7:59 | todo |
| 151 | 10 | `wccudohysKY` | Asking Germans what's their best character trait / Easy German 323 | 10:30 | todo |
| 152 | 10 | `Doqh0ekgNeg` | Writing Text Messages in German / Easy German 419 | 13:35 | NO-CAP |
| 153 | 10 | `ZmojDjk_AUs` | Family Relationships in Germany / Easy German 420 | 13:59 | todo |
| 154 | 10 | `wl2uWqiOIL0` | Are Berliners Rude? / Easy German 443 | 13:02 | todo |
| 155 | 10 | `R8G_AZuQ9XI` | Why Germans Love Cycling / Easy German 444 | 14:11 | todo |
| 156 | 10 | `MHZfwTEqw0c` | Do Germans Believe in Astrology? / Easy German 465 | 11:25 | todo |
| 157 | 10 | `_4cxNhUUju4` | Animal Sounds in German / Easy German 467 | 15:53 | todo |
| 158 | 10 | `X6XwtaL_4fE` | OBWOHL vs. TROTZDEM / Super Easy German 200 | 8:48 | todo |
| 159 | 10 | `vQXxjNb7pHA` | 5 Important German Temporal Conjunctions / Super Easy German 210 | 7:10 | todo |
| 160 | 10 | `Xc0l4MaBTEY` | We Asked Berliners What They Pay for Rent / Easy German 513 | 13:13 | todo |
| 161 | 10 | `-T_Ri5BVEW4` | What Locals Like And Dislike About Cologne / Easy German 521 | 12:37 | todo |
| 162 | 10 | `OvPYHKcN2pk` | The Sunniest City in Germany? / Easy German 528 | 13:24 | NO-CAP |
| 163 | 10 | `d_EsGY79Tv0` | What's Faster in Germany? Train or Car? / Easy German 532 | 20:42 | todo |
| 164 | 10 | `vcM2HdKEfaY` | The Untranslatable Meanings of Denn & Etwa (German Modal Particles) / Super Easy German 237 | 11:14 | todo |
| 165 | 10 | `fqtA8nASKRs` | Are You A Good Person? / Easy German 554 | 13:37 | todo |
| 166 | 10 | `ffYy_nNxbPg` | Do Germans Care About the European Union? / Easy German 555 | 15:05 | todo |
| 167 | 10 | `Hjiy_ogekcw` | 14 Verb + Preposition Combinations You Should Know (B1 Level) / Super Easy German 255 | 14:50 | todo |
| 168 | 10 | `rvBAXIr7QaI` | How Much Vacation Do Germans Have? / Easy German 560 | 15:24 | todo |
| 169 | 10 | `f2kTpwah1X4` | Hamburg, What are you doing Today? / Easy German 563 | 13:36 | todo |
| 170 | 10 | `JX7ckCSBD1k` | Germans Explain Their Names / Easy German 598 | 13:52 | todo |
| 171 | 10 | `JOJ2HhNkA_E` | Is This Berlin’s Most Alternative District? / Easy German 600 | 14:02 | todo |
| 172 | 10 | `klP5-rSG3U4` | Do Germans Plan for the Future? / Easy German 602 | 13:03 | todo |
| 173 | 10 | `aOYc-KQOyxI` | Menstruation - A Taboo? / Easy German 603 | 13:51 | todo |
| 174 | 10 | `PLhiZust25w` | Going Back to our Favourite Country (German Vlog) / Easy German 604 | 38:46 | todo |
| 175 | 11 | `m9rk87XbqhY` | Asking Berliners About Their Problems / Easy German 605 | 14:11 | todo |
| 176 | 11 | `Cn0MaMjiRE8` | I Tried Crossing Germany by Bike / Easy German 607 | 33:11 | todo |
| 177 | 11 | `T451mrJR0Sk` | Berliners Discuss Their All-Time Favourite Movies / Easy German 608 | 13:33 | todo |
| 178 | 11 | `CtxKpeYfKvw` | At the Pharmacy in Slow German / Super Easy German 280 | 14:22 | todo |
| 179 | 11 | `jU9GCSgnD8E` | Do You Remember Your First Love? / Easy German 609 | 13:11 | todo |
| 180 | 11 | `HB4qjpbKjRY` | Do Germans Already Think About Retirement? / Easy German 610 | 14:31 | todo |
| 181 | 11 | `OyuXSJ9pG6M` | Is Germany an Attractive Country For Immigration? / Easy German 612 | 13:43 | todo |
| 182 | 11 | `UX4HnJue0fo` | Düsseldorf, What Are You Doing Today? / Easy German 613 | 14:35 | todo |
| 183 | 11 | `2jg3DR3vthU` | One City. Three Countries? / Easy German 614 | 23:38 | todo |
| 184 | 11 | `KnzFnqf7T6Y` | 13 Expressions to Sound More Advanced in German / Super Easy German 277 | 14:22 | todo |
| 185 | 11 | `VsPywMN_rHU` | 5 German Street Foods You Must Try / Easy German 616 | 19:33 | todo |
| 186 | 11 | `VvxnpZ1-1LA` | Do Berliners Feel Lonely? / Easy German 617 | 13:43 | todo |
| 187 | 11 | `eKO7Mop_90I` | Are Berliners Spontaneous? / Easy German 618 | 12:42 | todo |
| 188 | 11 | `qBdc_xMNRuE` | 7 Mistakes I Still Make After 40 Years of Learning German / Easy German Podcast 595 | 33:48 | NO-CAP |
| 189 | 11 | `fex6ZtZNoSE` | When Not To Use Articles in German / Super Easy German 286 | 24:04 | todo |
| 190 | 11 | `iTgbAxWZWt8` | 24 Hours on the German Autobahn / Easy German 624 | 18:55 | todo |
| 191 | 11 | `xx197BBwx6Q` | What Berliners Pay for Rent in 2025 / Easy German 625 | 14:09 | todo |
| 192 | 11 | `oPnV44cZMPQ` | What Makes Germans Happy? / Easy German 628 | 15:03 | todo |
| 193 | 11 | `g_h1DtGIAfQ` | Do Germans Like to Work? / Easy German 636 | 13:58 | todo |
| 194 | 11 | `o_GKTemLIfU` | How Much of Germany Can You See in One Day? / Easy German 637 | 23:20 | todo |
| 195 | 12 | `YEjnqLtuLCA` | Leipzig, What Are You Doing Today? / Easy German 638 | 14:56 | todo |
| 196 | 12 | `b2dsUi67cAw` | I Took Europe's Longest Train (German Vlog) / Easy German 639 | 27:15 | todo |
| 197 | 12 | `srGx0oAtkYg` | 48 Hours in Istanbul (German Vlog) | 24:04 | todo |
| 198 | 12 | `m6tfDzQIMwI` | What Are Your Plans for 2026? / Easy German 641 | 14:35 | todo |
| 199 | 12 | `hI5lVq7l9bE` | What Would You Tell Your Younger Self? / Easy German 642 | 14:37 | todo |
| 200 | 12 | `jUjV9oxd_AE` | What Does Winter in Berlin Feel Like? / Easy German 644 | 14:33 | todo |
| 201 | 12 | `fqjkVG4Ffas` | Which Book Are You Currently Reading? / Easy German 645 | 13:56 | todo |
| 202 | 12 | `KcOqqF-4OHI` | Do You Remember Your Dreams? / Easy German 648 | 13:43 | todo |
| 203 | 12 | `NgWov1ntSh4` | How to Say No in Germany / Easy German 649 | 13:35 | todo |
| 204 | 12 | `Lfoai_nP7lc` | How Important Is Money to You? (German Street Interview) | 13:38 | todo |
| 205 | 12 | `tjHVSxXGfbU` | Germans Talk About Music & Instruments (Intermediate Level Street Interviews) | 14:14 | todo |
| 206 | 12 | `dkvBJernuKE` | Why Is It So Hard to Make Friends in Germany? | 15:20 | todo |
| 207 | 12 | `_PAuIE14B7s` | Understand Real German from the Streets of 🇩🇪 Halle | 15:48 | todo |
| 208 | 12 | `gw_BUDk610w` | Real German Conversations: Funny Stories & Everyday Humor (B1) | 13:41 | todo |
| 209 | 12 | `uMlagwZP9dw` | Konjunktiv II is Easier Than You Think! | 22:18 | todo |
| 210 | 12 | `EhOONXEZRTA` | Everyday German Conversations About Hobbies (B1 Level) | 14:25 | todo |
| 211 | 12 | `T-AtG9BvwHg` | "Ach" Explained / Super Easy German (126) | 4:59 | todo |
| 212 | 12 | `uqhNQ7fiQSQ` | NA JA - Explained / Super Easy German (125) | 4:57 | todo |
| 213 | 12 | `yv5ZHXAeN00` | How to Start a Conversation in German | 13:13 | todo |
| 214 | 12 | `zI8IEutHHD4` | Germans Describe Their Best Friend (B1 Listening Comprehension) | 14:15 | todo |
| 215 | 12 | `QSl-n50nrKM` | How to Actually Remember German Vocabulary | 14:53 | todo |
| 216 | 12 | `RbtIMGCizu0` | We Asked Native Speakers About Their Experience with German Learners | 15:38 | todo |
| 217 | 12 | `-4o4S6M6QcE` | Inside Germany’s Unique Apprenticeship System | 20:55 | todo |
| 218 | 12 | `aiFJ11GY7sE` | Everything You Need to Know About the German Drivers License | 16:24 | todo |
