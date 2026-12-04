# PROGRESS — Easy German B1
_Last update: 2026-11-27 13:30 UTC_

## Phase 1 — Audit & protection: DONE (no production change)
- Drive folder read: 5 A1 book packages, A1 Cloudflare package, Netzwerk A1.2 PDF, print spec (Arabic), 3 photos.
- A1 editable toolchain (schema, validate.py, build.py, qa_pdf.py, templates, app, Playwright tests) copied into this project as the B1 base. A1 originals untouched (`01_sources/a1_ref/`).
- Cloudflare (connector, account 4679bb21…): Worker `easygerman-a1` bindings verified = brief (LIC 17a4…, BOOKS 300c…, secrets SECRET + ADMIN_PASSWORD present, vars ADMIN_USER/MAX_DEVICES=3). Other workers: `eg-pixabay` (photo relay), `gymio-license-cloud` (unrelated, do not touch).
- **Production Worker backed up** → `05_digital/cloudflare/backup_prod_2026-11-27/` (worker.js, admin.html (Arabic), source map). NOTE: production is NEWER than the Drive zip — all B1 Worker edits must start from this backup.
- Worker changes needed for B1 (confirmed in prod code): `for n<=5` → 12; licence filter `n<=9` → 12; route regex `band(\d)` → `band(\d+)`; library grouping A1/B1; admin "Alle A1/Alle B1".
- Live baseline: `/` 200, `/band1/` 302, `/admin` 401.

## Phase 2 — Playlist & captions: IN PROGRESS
- 218 videos, 42.9 h. 75 % = 164 chapters.
- yt-dlp from this container: blocked by YouTube (429 / bot check). Not worked around.
- **Working route:** Cloudflare Browser Rendering (owner's account, free plan) opens the YouTube page and reads the public "Show transcript" panel, sequentially. ~6 s/video. Free quota 10 browser-min/day → ~90 videos/day.
- Fetched: 5/218 (ep1–4, ep6; ep5 retry pending). All German auto-generated (ASR) → full editorial pass required.
- Auto-resume scheduled 2026-11-28 00:15 UTC (trigger trig_01TZfMfpQJTv8MRPoexpeP1x).
- Scripts: `br_transcript_script.js`, `import_br_batch.py` (raw kept, sha256, resumable `_state.json`).

## Phase 2 — Draft book split (playlist order, balanced by duration ~6 h/book)
B1.1 ep1–25 (25) · B1.2 ep26–62 (37) · B1.3 ep63–105 (43) · B1.4 ep106–146 (41) · B1.5 ep147–174 (28) · B1.6 ep175–194 (20) · B1.7 ep195–218 (24)
Open: page budget (see owner question) before books.json is final.

## Research on captions (2026-11-27, owner asked for alternatives)
- yt-dlp from this container: tried node JS runtime + EJS solver, curl_cffi, clients web_embedded/mweb/tv/web_safari/android_vr → always 'no subtitles' / bot check. IP is flagged. Cookies, spoofing and PO-token generators are NOT used (brief + safety rules).
- Working, legitimate route remains Cloudflare Browser Rendering → YouTube transcript panel (full transcript, first to last line). Free: ~90 videos/day. Option for the owner: Workers Paid ($5/month, 10 browser-hours) would fetch all 218 in one run – needs owner approval.
- Video stills: i.ytimg.com maxresdefault + maxres1-3 (1280x720) reachable. Every still is checked for ads (ep1 maxres2 = WERBUNG Lingopie → rejected, logged in 03_assets/video_frames/ad_check.tsv). Next: storyboard frames (many per video) via the Browser Rendering batch.

## Phase 3/4 — Pilot chapter: DONE (v0.1)
- 02_content/B1/ep001.json (source: 02_content/B1/src/ep001.py): 130 transcript segments aligned to captions (94 % word match), 41 editorial-log entries, 14 unclear flags, 28 vocab, 3 grammar points (Relativsatz mit was, Perfekt/Präteritum, reflexive Verben), 9 exercises. validate.py: OK, 0 warnings.
- Toolchain parametrised (LEVEL=B1, 3-digit episode ids), recoloured to Deep Violet / Warm Amber, Tabler icons (MIT) recoloured, 2-column compact transcript (fixes A1 float/flex overlap).
- Pilot screen PDF 24 pages, qa_pdf: no near-empty pages, no artefacts, 191 valid links. Sent to owner.
- Pixabay relay key saved via secure form; photo fetch for ep1 running (07_qa/pixabay_fetch.log).

## Not started (by design): e2 (Phase 7), deploy (Phase 8), domain (Phase 10).

## Update 13:55 UTC
- ep001 photos: 26 items fetched (Pixabay relay), visually reviewed on contact sheets, 18 chosen / 8 rejected (wrong meaning, toy figures, Rio carnival for a Cologne note). Choices: 07_qa/photo_choices_ep001.json. Page count unchanged (24) after adding photos.
- Pilot PDF v0.2 (2.1 MB) sent to owner.
- br_transcript_script.js v2: captures the transcript network response (faster, ~2x videos/day) + storyboard spec for more video stills.
- Resume trigger updated (2026-11-28 00:15 UTC): fetch captions → import → continue authoring ep002+.

## 2026-11-27 18:50 UTC — CAPTION ROUTE SOLVED (GitHub Actions)
- Repo: github.com/Ahmedhan1/easy-german-b1 (private). Project pushed (branch main).
- yt-dlp + youtube-transcript-api on GitHub runners: blocked (RequestBlocked) → workflow captions.yml kept but not used. NOTE: its _gh_state.json marked 8 videos "no_de" wrongly – ignore that file.
- WORKING: .github/workflows/panel.yml → tools/panel_fetch.js (Playwright on the runner reads the public transcript panel, sequential, 8 s pause per 5 videos, resumable, commits 01_sources/captions_raw/<id>.panel.json). ~12 s/video, no daily cap.
- Test run: 5/6 ok (G-WTBhyoK7o = ep5 has no transcript button → likely no captions; to be confirmed).
- Full run dispatched: run 46052690157. After it finishes: `git pull`, then check counts.
- Cloudflare Browser Rendering route remains as backup (trigger trig_01TZfMfpQJTv8MRPoexpeP1x).

## 2026-11-27 19:40 UTC — TRANSCRIPTS: 210/218 (96.3 %)
- GitHub Actions panel run 46052690157: success. 210 transcript files in 01_sources/captions_raw/*.panel.json (committed).
- 8 videos without transcript button → 07_qa/MISSING_CAPTIONS.md (owner can supply audio for Whisper).
- Chapters done & validated: ep001, ep002, ep003, ep004, ep006 (ep005 = no captions).

## 2026-11-27 — speed-up (single agent kept)
- 00_project/scripts/chapter_kit.py: shared builder (alignment, timestamps, logging, validation in one call) → chapter source files ~40 % shorter.
- 00_project/grammar_library.json: reusable B1 grammar topics; recycled topics are marked 'Wiederholung und Vertiefung (zuerst in Video N)'.
- Chapters done & validated: 1, 2, 3, 4, 6, 7, 8, 9 (8 chapters). ep009 captions are poor → many 'unclear' flags for human review.
- Update: chapters done & validated: 1–4, 6–15 (14 chapters). Next: ep018 (ep016, ep017 have no captions). chapter_kit now exits non-zero on validation errors.

## 2026-11-27 (evening)
- Band 6 content complete (ep001–025 minus 5,16,17), screen PDF built (432 pp, 19.5 MB), qa_pdf: no errors; sent to owner (without Pixabay photos yet).
- Video stills: maxres1–3 for all Band 6 videos; 8 ad/promo frames rejected (03_assets/video_frames/rejected, ad_check.tsv); frames located with locate_frames.py (rapidocr).
- Photo plans auto-generated (make_photo_plans.py); Pixabay fetch running (relay ~12 s per search; 3 threads, resumable).
- Band 7: ep026–033 done (validated). Next: ep035 (34 has no captions).
- Rule: no "…" inside vocab/grammar example quotes – examples must be verbatim substrings.

## Owner-supplied subtitles (B1.rar)
- Imported 210 json3 files into 01_sources/captions_json3/: 208 auto-generated (de-orig) and 2 human-made (manual) subtitle tracks: Rj2_eX1bFcM (video 144, TeKaMoLo) and R8G_AZuQ9XI (video 155, cycling).
- The auto tracks have the same text as the transcript-panel captions already used, so chapters written so far stay unchanged.
- No new coverage: videos 5, 16, 17, 34, 47, 152, 162 and 188 have no captions in either source (99 is covered by the panel only).
- New scripts/caption_source.py: chapter_kit and align_transcript now prefer the human-made subtitles when they exist, and the source note in the editorial log says so.

## Final build – 2026-11-28
- All 210 chapters written and validated (8 videos without captions excluded, see 07_qa/MISSING_CAPTIONS.md).
- 7 books (Band 6–12, B1.1–B1.7) built in four editions: print PDF + cover wrap, screen PDF, editable package, interactive web.
- QA: qa_pdf on all 14 PDFs – no invalid links; 2 notes-only overflow pages (Band 6); "None" hits are real answer options. webtest (Band 6, 9, 12, desktop + phone): no errors, no horizontal overflow.
- Photos: 170 culture photos (Pixabay, reviewed); cards without a suitable photo stay text-only. Frames reviewed, rejects logged in ad_check.tsv.
- Delivery assembled in 06_exports/DELIVERY (1.6 GB). B1 Worker prepared locally in 05_digital/server (NOT deployed; needs owner approval).
- Open: Worker deploy (approval), iDrive e2 upload (credentials), domain (last).

## 2026-12-04 – Learning area and project close-out
- Student app learning area: learning path (10 steps), 12 reading texts with tap-word dictionary (936 entries), dictation, speaking practice, My words (Leitner review), 16 exam-style writing tasks with self-check and send-to-trainer, Goethe/telc exam training with 12 periodic tests, 19 embedded videos, streak and daily goal.
- Progress on the server (`/api/me/learn`, table `learn_progress`), summary in the admin/trainer student list; Back button inside the app.
- Kursbuch B1-2 (bands 25–27) live; books reader: review button always gets its handler.
- Full check green, deployed with «Check and deploy»; PRs merged into main. Status and handover: `08_documentation/PROJECT_STATUS_AR.md`.
