# TASK: Language exam preparation (Goethe, telc, ÖSD, TestDaF, DTB)

**Read `01_MASTER_HANDOVER.md` first.**

## Goal

A real exam-prep product for the official exams students take from Egypt:

- **Goethe-Zertifikat** A1 (Start Deutsch 1), A2, B1, B2, C1;
- **telc** Deutsch A1–B2 and telc C1 Hochschule;
- **ÖSD**;
- **TestDaF / DSH**, for university;
- **DTB / telc Beruf**, for work.

**Ask the owner** which exams matter first. Most likely Goethe B1/B2 and telc B1/B2.

The platform already has:
- the builder add-on `exam` ("Goethe / telc exam preparation");
- Goethe-style level exams (`EXAM` in `_worker.js`);
- the landing page `/goethe-telc/`.

## Rules

- **Never copy real exam papers or official model tests.** Write **original** practice tests that follow the **published format**:
  - parts, timing, task types and scoring;
  - use the official "Prüfungsziele / Testbeschreibung" documents as the reference;
  - link to the official free model tests (Modellsätze) instead of copying them.
- Mock results are "estimated level", never "you will pass".
- Certificates from mocks are **not** issued. A mock gives a **report**, with points per part, strengths and what to train. The existing "report only" flow is the model.

## Product

- **Mock exams** per exam and level: a full timed simulation of all four parts.
  - **Hören** uses audio. Recorded voices from the owner or trainers are best. Text-to-speech must be labelled as a computer voice.
  - **Schreiben** is graded with the official criteria (Erfüllung, Kohärenz, Wortschatz, Strukturen): instant correction plus trainer review.
  - **Sprechen**: recording plus a trainer review in a session. For Goethe B1, include the partner task (planning together) as a trainer session.
- **Part trainers**: drills per part, for example Goethe B1 Lesen Teil 1–5, with explanations in Arabic.
- **Exam calendar and tips**: where to register in Egypt (Goethe-Institut Kairo/Alexandria, telc partners), with links only. Fees and dates change, so do not copy them.
- **Score tracking**: a mock history chart in `/app/` and a recommendation of the next drills.

## Platform work

- Reuse the placement/level-exam engine (`test/` and the `EXAM` structure) and generalise it to an `exam_mocks` set. Add a migration for mock attempts if needed (or reuse `exams` with a type column).
- Timer behaviour must match the real exam. Use the fixed timer logic in `test/test.js`: the clock is found on every tick.
- Admin: review queue for Schreiben and Sprechen (reuse the homework queue), and results per student.
- Package or add-on wiring, a landing page per exam (3 languages, SEO), and links from the course pages.

## Steps

1. Arabic plan with the exams, the order and the price question. Get an OK.
2. Build one complete mock (for example Goethe B1) end to end, and test it with the owner.
3. Add more mocks and drills.
4. Tests: timed sections, auto-submit at time-out, scoring per part, report (no certificate), review queue, and an audit for 3 languages and mobile.

## Done means

- At least one complete official-format mock and the part drills are live, with honest reports.
- All tests are green.
