# Audio defect report

Date 2026-12-11. Scope: every sentence that the level exams, the placement test and the 80 listening tasks (learning area + mock exam "Hören") play: 1,411 sentence uses, 1,378 distinct recordings. Book audio: code only (books data not available here).

## Method

1. `tests/audio_refs.mjs` (now part of the full check): uses the player's own `split()`/`key()` and checks that each sentence has a file, that no two different sentences share a file, that `voice.json` and `public/voice/` agree, and that tasks are well formed. **33/33 PASS.**
2. `tools/exam_audio_qa.py`: faster-whisper `small` (CPU, int8, beam 1) writes down every recording; letters compared with the text after the recorder's own rewrites and numbers written out. Results per file: `GOETHE_AUDIO_MAPPING_AUDIT.csv`.

## Results

| Exam / content | Recordings | Heard as written (≥ 0.85) | Below |
|---|---|---|---|
| Level exams A1–B2 (8 clips) | 39 | 39 | 0 |
| Placement test | in total below | all | 0 |
| Listening tasks (80) | rest | | 99 |
| **All** | **1,378** | **1,279 (92.8 %)** | **99** |

- **No recording belongs to another sentence or task.** No exam clip plays unrelated audio; nothing is chosen at random (the mock exam picks its tasks deterministically from the attempt number and stores them with the attempt).
- Of the 99 below the threshold, 63 are lines under 5 words ("Gern.", "Gut.", "Hm.", "Und du?"), where a small ASR model is unreliable. They are marked `LISTEN (short line, ASR unreliable)` for a human to listen to.

### AU-02 — the voice "C" (ramona-low) seemed unclear · re-checked: not confirmed

| Speaker (voice) | Sentences ≥ 5 words | Misheard |
|---|---|---|
| A (kerstin) | 305 | 1.0 % |
| B (thorsten) | 235 | 1.7 % |
| N (thorsten narrator) | 64 | 3.1 % |
| D (karlsson-low) | 171 | 1.2 % |
| **C (ramona-low)** | **192** | **13.0 %** |

Examples: "Wie weit sind Sie mit der Arbeit?" → heard "Die Weihzinsinzine der Arbeit"; "Muss ich für die Rücksendung etwas bezahlen?" → "…für ihre Xenomatopoeie zahlen"; "Herr Rahimi, schön, dass Sie da sind." → "Er reinigt schön…". In a listening exam this means a student can fail a question because the recording is unclear, which matches the owner's report that the audio "seems unrelated to the task".

**Re-check 2026-12-12 (owner chose "re-record the 36 unclear lines").** `voice_build.py --fix` listened to all 36 flagged lines (all speakers, ≥ 5 words) again with Whisper `medium` (beam 5) before re-recording: 29 were heard correctly (the `small` model had misheard them), and the other 7 differ only in how numbers are written ("0173 456892" for "null eins sieben drei…", "6,80 Euro" for "sechs Euro achtzig"). For those 7, three slower re-recordings each did not score higher, so the originals were kept. **Result: 0 files changed; AU-02 not confirmed** — the higher error rate of voice C was mostly the small model. Evidence: `evidence/au02_whisper_medium_recheck.jsonl`. A human listen to voice C is still worthwhile, since it is the least clear voice for an ASR model and possibly for learners.

Original proposal: run `tools/voice_build.py --qa` + `--fix` on the 36 flagged C sentences (re-recorded slower, up to 3 tries, best kept by Whisper `medium`), or move speaker C's lines to the clearer kerstin voice. Text, questions and answers stay unchanged.

### AU-01 — short lines need a human ear · Info

63 short lines listed in the CSV.

### EX-06 — "Hallo, hier ist Tom" in a woman's voice (A1 level exam clip 1) · Low

See defect register.

### Book audio

BA-01 and BA-02 fixed in code (see defect register). A per-book/per-chapter inventory (`BOOK_AUDIO_INVENTORY.csv`) needs the books data from the live KV (Cloudflare token) or a CI run; **not done**.
