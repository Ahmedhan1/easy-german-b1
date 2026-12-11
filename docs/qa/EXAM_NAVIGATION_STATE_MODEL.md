# Exam navigation and state model

Determined from the implementation (no separate exam-rule configuration exists in the repo). Rules marked **(as built)** are the current product behaviour; any change to them is a product decision for the owner.

## Level exam (`/app/#exam`, `app.js` `exam()`)

States: `locked` (homework open / waiting period / passed / pending review — from GET `/api/me/exam` status) → `ready` (start screen) → `running` → `submitting` → `result` | `pending` (trainer marks writing/speaking) | `preview`.

| Item | Rule (as built) | After this QA round |
|---|---|---|
| Layout | All 5 parts on one page (Sprachbausteine, Lesen, Hören, Schreiben, Sprechen); no per-question Previous/Next. Moving back = scrolling; every answer can be changed until hand-in | unchanged |
| Time | 60 minutes; at 0 the exam is handed in automatically | end time saved; reload or leaving does not restart it (EX-02) |
| Listening | each clip max 2 plays | plays saved; one recording at a time (EX-04) |
| Persistence | none (DOM only) | localStorage `dd_lexam_u<user>_<level>`: answers, text, plays, end; cleared after the server accepts the hand-in (EX-01, EX-03) |
| Leave/return | attempt lost | start screen says "Continue the exam" |
| Browser Back/Forward | hash routing inside `/app/`; leaves the view | safe: the attempt is kept |
| Speaking recording | in memory | **still lost on reload** (a recording cannot be kept in localStorage; it is uploaded on hand-in). Documented limitation |
| Integrity | client-side time | server does not check time (EX-05, proposed) |

## Mock exam / Probeprüfung (`/app/#prep`, `learn.js` `mockExam()`)

State object in localStorage `dd_mock_<level>_u<user>`: `{ mod, items, ans, end{module}, plays{task}, text, chk, done }`.

- Modules: Lesen → Hören → Schreiben → (Sprechen). Tabs and Previous/Next move between modules at any time (as built). All questions of a module are on one page.
- Each module has its own clock, started the first time the module is opened, and it keeps running while the student is elsewhere (as built). When it runs out the module is read-only and the exam moves to the next module; earlier modules stay viewable.
- Listening: 2 plays per task, counted when Play is pressed, saved; all Play buttons are disabled while one plays.
- Reload, leaving and returning: everything restored from the state object (covered by `tests/mockexam.js`, 47 checks).
- Hand-in: confirmation panel that names unanswered questions; result per module + review with the right answers; result saved in the learning progress.

## Placement test (`/test/`)

One sitting; parts in fixed order; "Next" moves on and stops audio (`DSpeak.stop()`); returning to earlier parts is not offered (as built, adaptive test).

## Autosave ordering

All three exams save synchronously to localStorage on every change (no network autosave), so a stale network response cannot overwrite a newer answer. The level-exam hand-in is the only network write; on failure the attempt stays saved and the button is enabled again.
