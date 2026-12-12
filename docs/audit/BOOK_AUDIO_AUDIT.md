# Book audio audit

## Full-system audit, 2026-12-12

| Check | Result |
|---|---|
| Recorded book voices in the private bucket (`dabei-uploads/build/book-voice/index.json`, read-only) | **missing**: "The specified key does not exist". **BOOK-01/02 stay blocked**: the voices job (Piper, about 3 h) only runs in CI, and CI is blocked by billing (ENV-01). This release therefore ships no book voices; readers keep the platform recording or the browser voice, as before. |
| Exam and listening audio references (every sentence has a recording, no orphan or shared file) | PASS (`audio_refs.mjs`, in the regression) |
| Course-book MP3s (Kursbuch, band 2 locally): track behind the licence, Range requests, ETag/304, versioned URL | PASS (`kursbuch.js`, `books_unit.mjs`) |
| Audio stops when leaving the page; plays limited in exams (2×) | PASS (`levelexam.js`, `mockexam.js`) |
| Speech-to-text comparison of recordings with their text | **Not run in this audit.** There is no STT engine in this environment, and installing Whisper models was not done without approval. The earlier spot check of exam voices is in `docs/qa/AUDIO_DEFECT_REPORT.md` (AU-01/AU-02, owner check). |

Book by book: every chapter of the 23 books has its video and transcript (`BOOK_BY_BOOK_TEST_REPORT.csv`). The 🔊 sentence audio uses the voice sources described below. No audio file was changed in this release.

---


Two kinds of audio exist:

1. **Our own interactive books** (23 books, books.dabeideutsch.com/bandN). The 🔊 button reads a sentence aloud using one of three sources:
   - a book voice sprite per chapter, made by `05_digital/scale/book_voice.py` with Piper; map at `/_dabei/v/band<N>.json`;
   - a platform recording of the exact sentence (DSpeak, `/voice/<hash>`);
   - the browser's own voice.
2. **Course books (Kursbuch)**: the publisher's MP3s, stored in KV `BOOKS` as `dabei:kbaud:<BOOK>:<track>` and attached to an exercise, a page or a unit.

Earlier round: [docs/qa/AUDIO_DEFECT_REPORT.md](../qa/AUDIO_DEFECT_REPORT.md) covers BA-01 (versioned file names) and BA-02 (audio stops when you leave the page), and the exam voices AU-01/AU-02.

## 1. Our books: the recorded voices are not live (BOOK-01, BOOK-02)

| Check (production, read-only) | Result |
|---|---|
| `GET books.dabeideutsch.com/_dabei/v/band1.json` | **404** |
| `GET …/_dabei/v/band21.json` | **404** |
| live `/_dabei/reader.js` vs `05_digital/scale/reader/reader.js` | different; the live file has no `DabeiSay` (book-voice player) and no home bar |

So a reader hears a platform recording where one exists for exactly that sentence, and **the browser's voice everywhere else**. The browser voice's quality and accent depend on the device.

**Root cause (from the GitHub jobs API):**
- The deploy step copies the voices from the `voices` job only when that job succeeded (`needs.voices.result == 'success'`).
- The voices job succeeded in **one** run (47860495001, 172 min). In that same run the full check had 4 failures, so the deploy was skipped.
- Every successful deploy since was site-only, without the voices job.
- The recordings exist only in a 2-day artifact and the 7-day Actions cache.

**Fix path (needs approval and working CI):**
1. Restore CI (ENV-01).
2. Run *Check and deploy* with `deploy: books` once.
3. Better: make the voices job publish its own output so a failing test elsewhere cannot drop it. See the proposal in CLOUDFLARE_DEPLOYMENT_AUDIT.md §7.

Nothing was deployed in this round.

## 2. Course-book audio (KB-01, KB-02)

Inventory (live KV, read-only): 33 documents, 478 units and 791 tracks. Every track key is referenced and no track is used twice.

### 2.1 Is each exercise recording attached to the right exercise?

**Method:**
- All **124** exercise-level recordings (A1 83, A2 26, B1-1 8, B1-2 7) were transcribed with faster-whisper (`small`, CPU, free).
- The script is in the session scratchpad and is described here so it can be run again.
- The publisher starts each track with a spoken announcement, "Kapitel N, Übung X12". This is an authoritative label in the recording itself.

| Result | Tracks |
|---|---|
| Announcement = chapter and exercise it is attached to | **122** |
| No announcement, but title and text match the exercise (A1 2.03 "Die Tagesabläufe von Elli und Marcus"; A2 2.26 "Nachrichten im Radio", K8 A10) | 2 |
| Attached to the wrong exercise | **0** |

The share of printed words heard in the recording is listed per track in [evidence/kursbuch_exercise_audio_check.csv](evidence/kursbuch_exercise_audio_check.csv) (77 ≥ 0.7, 31 between 0.4 and 0.7, 15 < 0.4). Low values are explained by the exercise type, not by wrong audio:
- number and alphabet drills ("0, 2, 3, 4 …"; the printed words are not in the audio);
- "listen and fill in" tasks where the printed text is only the gaps;
- phonetics word lists.

The announcement check is the decisive one.

### 2.2 The 8 printed track numbers without a player (KB-01)

These exercises print a CD symbol and number, but have no player:

| Book (band) | Page | Exercise | Printed | What track <printed> actually is (its announcement) | Recording of this exercise in KV? |
|---|---|---|---|---|---|
| A2 (10) | 174 | K6 A29 | 2.12 | K6 A5 "Gefährliche Tiere" | no |
| A2 (10) | 179 | K6 B5 | 2.14 | K6 A22 "Eigenschaften" | no |
| B1-1 (23) | 72 | K3 A1 | 1.11 | K2 A21 "Terminvereinbarung" | no |
| B1-1 (23) | 83 | K3 A24 | 1.15 | K3 A3(10) "Eine Medienrevolution" | no |
| B1-1 (24) | 113 | K4 A18 | 1.18 | K4 A3 "Geschichte der Werbung" | no |
| A1 (3) | 158 | K6 B5 | 2.22 | K6 A21 "Informationen am Bahnhof" | no |
| A2 (8) | 72 | K3 A9 | 1.15 | K2 A31 "Gespräch" | no |
| A2 (9) | 109 | K4 A16 | 1.26 | K3 B2 "Trinkgeld weltweit" | no |

**Conclusion:**
- The printed numbers come from another edition of the CD. In the edition we hold, those numbers belong to other exercises, and they are correctly attached there (checked by announcement).
- The recordings of these 8 exercises are **not among the tracks of these books**.
  - All 791 tracks were scanned for their opening announcement.
  - In the three books concerned (A1, A2, B1-1), 182 of 192 tracks announce a chapter and exercise, and none announces one of the 8.
  - The other 10 are the exam practice tests ("Übungstest … Hören Teil 1–4"), two news items (K8 A20, K8 A10) and one radio piece. None of them fits the 8 exercises.
  - The other series (FIT-A1, MIB-P, NW-A1 and others) have no announcements. They were not needed for this question.
- Nothing is attached wrongly, and nothing was changed.
- **The gap is 8 missing recordings.** The owner can add them if the matching edition's audio is available. Until then the exercises correctly show no player, rather than a wrong one.

### 2.3 Caching (KB-02)

Course-book MP3s are served with `private, max-age=86400` and cached by track number. A replaced recording stays stale for up to a day. Recommendation: add a content hash to the URL, like BA-01 did for the book voices.

## Summary

| ID | Severity | Status |
|---|---|---|
| BOOK-01 book voices not deployed | High | Open: blocked by CI / needs approval |
| BOOK-02 live reader older than the repository | Medium | Open: same deploy |
| KB-01 8 exercises without recording | Medium | Verified: attachments correct; 8 recordings missing from the source material |
| KB-02 course-book audio caching | Low | Open: recommendation |
| BA-01, BA-02 (earlier round) | Medium | Fixed in code, not deployed |

## Development cycle 2 (2026-12-12)

| ID | Change | Commit | Verified |
|---|---|---|---|
| KB-02 / DEP-02 | Course-book audio (`/kba/…`): ETag + `Cache-Control: no-cache` + 304, so a corrected track reaches students at once. Book reader scripts: versioned URLs via `dv()` (`?v=` hash from `tools_stamp_reader.py`, checked by `--check` in fast_check) | `fe533335` | Local: `books_unit` 38/38, `kursbuch` 27/27 |
| BV-01 | The voice recording is its own workflow (`book-voices.yml`). It uploads `<band>.tgz` plus `index.json` to the private R2 bucket `dabei-uploads/build/book-voice/`. The deploy (`deploy.yml`) downloads them and no longer depends on a test in the same run | `943a723a` | actionlint 0 findings. **Not run** (Actions billing) |
| — | Shadowing recorder in the reader (record, play back): works; it does not upload to the trainer (partial, P12) | — | `bookvideos` 35/35 |

`/_dabei/v/band1.json` still returns 404 in production: **voices are not live**. To make them live (owner approval):
1. Actions billing.
2. Run *Book voices* once (~3 h).
3. Run *Deploy* with `books`.


## Development cycle 3 (2026-12-12)

- **Missing recordings (KB-01, 8 exercises):** no new source. All 791 tracks we hold were already scanned. The 8 are
  not among them. They belong to another edition of the publisher's CD, which is copyrighted material we do not hold.
  Nothing was added, invented or substituted. Exercises without a recording keep showing no player.
- **Voice C re-recordings (AU-02)** and **the A1 clip voice (EX-06):** still waiting for the owner's approval. The exact
  change is unchanged: re-record the 36 flagged C lines with `voice_build --fix` (or move C to the «kerstin» voice), and
  switch EX-06 clip 1 to speaker B (5 new recordings). It is ready to run once approved.
- **Stale cache:** book reader files are versioned (DEP-02) and course-book audio revalidates (KB-02). No change.
- **Shadowing:** recordings in the books can now be sent to the trainer (BS-01, BS-02; SHADOWING_RECORDER_REPORT.md).
- **Playback speed for the 🔊 sentence audio:** not added. It needs the book app's speech code (`DabeiSay`, `patch_app.py`)
  and the book content in KV to change, and it cannot be verified locally: the voices are not deployed, and the local
  dist is the unpatched app. The video player already has speed buttons (0.5–1.25×) and A–B repeat.
