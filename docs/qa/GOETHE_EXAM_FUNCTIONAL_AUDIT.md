# Goethe-format exams: functional audit

Scope: level exam (A1–B2), mock exam / Probeprüfung (A1–B2), placement test. Method: code review of `app.js exam()`, `learn.js mockExam()`, `test/test.js`, `_worker.js /api/me/exam`; automated runs of `tests/levelexam.js` (new), `tests/mockexam.js`, `tests/e2e3.js`, `tests/e2e4.js`, `tests/audio_refs.mjs` (new); Whisper over every exam recording (`tools/exam_audio_qa.py`).

The exams are **original items in the Goethe/telc format** (see `test/bank.js` header and `exams.json` note), not licensed Goethe papers, so "authoritative mapping" = the platform's own content files. Answer keys, audio text and scoring were not changed.

## Journey results (local, 2026-12-11)

| Step | Level exam | Mock exam | Evidence |
|---|---|---|---|
| Open, instructions | ✅ start screen; locked states explained | ✅ | levelexam, mockexam |
| Start attempt | ✅ | ✅ | |
| Enter each section | ✅ one page, 5 parts | ✅ module tabs | |
| Play listening | ✅ max 2, one at a time (fixed EX-04) | ✅ max 2, one at a time | levelexam #3–5 |
| Answer, change answers | ✅ | ✅ | levelexam "changed answer is saved" |
| Previous / Next | n/a (no per-question paging, as built) | ✅ modules | mockexam |
| Saved / refresh | ✅ after fix (EX-01) | ✅ | levelexam, mockexam |
| Leave and resume | ✅ after fix (EX-03) | ✅ | |
| Timer persistence | ✅ after fix (EX-02); server does not check (EX-05) | ✅ per module | |
| Network interruption | answers kept locally; hand-in failure shows the error and keeps the attempt | local only | code review |
| Submit | ✅ server marks MC; writing/speaking by AI or trainer | ✅ client marks | levelexam, e2e4 |
| Results, review | ✅ score per part + certificate | ✅ per module + answer review | e2e4, mockexam |
| Previous attempts | status (last score, waiting time); no per-question review of past level exams (as built) | last result only | |

## Audio-to-exam mapping

- Every listening clip's text is stored next to its questions (same object), so a clip cannot be played for the wrong task; the player keys each sentence to its own file (`voice/<voice><fnv32>.mp3`).
- `audio_refs.mjs`: 8 level-exam clips, the placement clips and 80 listening tasks; all sentences recorded, none shares a file, per-level files identical to the master file, answer indexes in range — 33/33 PASS.
- Whisper: see `GOETHE_AUDIO_MAPPING_AUDIT.csv` and `AUDIO_DEFECT_REPORT.md`.
- Possible source of the reported "random" audio: a sentence **without** a recording falls back to the browser's own voice, which differs per device and sounds unrelated. The new check now fails CI if an exam sentence has no recording. Today there are none.

## Open

EX-05 (server-side time) and EX-06 (voice for "Tom") need the owner's decision. The speaking recording is still lost if the page is reloaded before hand-in (documented).

## UX and accessibility (round 1)

Screenshots (phone 390 px and desktop 1280 px, English UI, B1): `evidence/exams/` — level exam start, running, hand-in question; mock exam Lesen and Hören.
- Fixed: hand-in now asks first and names open questions (EX-07); writing box labelled (A11Y-01).
- axe-core 4.14.1 (WCAG 2 A/AA) on those 5 screens × 2 sizes: **0 violations** after the fixes.
- Still to improve (proposals, not done): the level exam is one very long page on a phone (≈ 5,700 px) with the clock only at the top; a sticky clock + "answered x / y" bar, and part tabs like the mock exam, would make it calmer and closer to the real exam.
