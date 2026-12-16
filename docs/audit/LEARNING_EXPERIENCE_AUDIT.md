# Learning experience audit and course structure (phase 1 + first phase 3 change)

Date: 2026-12-16. Scope: the student's learning journey (course structure, guidance, lessons, homework, progress) measured against the brief «Full platform quality, content & learning experience transformation». This builds on the earlier audits in this folder (route, API, page, accessibility, exam and book sweeps); they are not repeated here.

Everything below was checked on a local copy (`12_ops/check/full_check.sh --no-books --hold`: own D1/KV/R2, synthetic accounts) in Chromium at 360 px (Pixel 7, Arabic) and 1366 px (English/Arabic). Production was not touched.

## 1. What a subscriber had before this change

Screenshot: `qa/evidence-private/lx/before_desk_learn.png` (and `before_phone_learn.png`).

- The «learning path» (`/app/#learn`) was 13 boxes, one per skill: book, Grammar Compass, grammar 0/10, vocabulary 0/11, reading 0/15, listening 0/20, writing 0/10, speaking 0/8, dictation 0/15, series 0/4, revision, periodic tests 0/3, exam training.
- The student chose among about 100 items with no modules, no week, no «lesson 3 of 7», and no previous/next on a lesson page.
- Homework had a week-by-week plan (`hwplan.json`, 8 weeks for A1 and 12 for A2–B2) in a separate view, unconnected to the lessons.
- The learning path and the Home «today» card suggested two different next steps, chosen by different rules.

## 2. Content inventory (measured, `public/learn/*.json`)

| Per level | A1 | A2 | B1 | B2 |
|---|---|---|---|---|
| Weeks in the package (`tools/hw_plan.py`) | 8 | 12 | 12 | 12 |
| Grammar topics (rule, forms, mistakes, 6 exercises, 2 videos) | 10 | 8 | 8 | 6 |
| Reading texts (questions, key words, dictation) | 15 | 15 | 15 | 15 |
| Listening dialogues (recorded voices, transcript, ≥4 questions) | 20 | 20 | 20 | 20 |
| Writing tasks (points, phrases, checklist, model answer) | 10 | 10 | 10 | 10 |
| Speaking units (task, phrases, model, recording) | 8 | 8 | 8 | 8 |
| Series / video episodes with questions | 4 | 4 | 10 | 1 |
| Periodic tests | 3 | 3 | 3 | 3 |
| Mock exams (numbered) + level exam | 4 + 1 | 4 + 1 | 4 + 1 | 4 + 1 |

Questions in total:

| Kind | Count |
|---|---|
| Reading | 447 |
| Listening | 320 |
| Grammar | 192 |

Videos:

- Grammar videos: 62 different YouTube videos, 2 per topic, embedded with youtube-nocookie.
- Playlists: 29.

Books (separate Worker):

- 23 interactive books, 597 chapters.
- 33 course-book documents, 791 audio tracks.

## 3. Findings register

| ID | Severity | Area | Finding | How to see it | Status |
|---|---|---|---|---|---|
| LX-01 | High | Course structure | No course: no modules, weeks or lessons; the path is sorted by skill only | `/app/#learn` as an A1 subscriber (screenshot above) | **Fixed** (section 4) |
| LX-02 | Medium | Guidance | Two different «next step» suggestions: the path alternated skills, the Home card used the same rule but showed separately | path card vs Home «today» | **Fixed**: one next step, the next open lesson of the course, on both |
| LX-03 | Medium | Lesson navigation | A lesson page did not say where it sits; there was no previous/next and no way back to the outline | open any grammar/reading/listening item | **Fixed**: «A1 course · Week 1 · Lesson 1 of 7», previous/next, outline |
| LX-04 | Medium | Content | 12-week levels have fewer speaking (8) and writing (10) tasks than weeks. In A2–B2, weeks 9–12 have no speaking homework and weeks 11–12 no writing homework | `hwplan.json` A2: 12 reading + 12 listening + 10 writing + 8 speaking + 1 mock | Open: 4 speaking + 2 writing tasks per level (A2–B2), written and checked by a teacher |
| LX-05 | Medium | Content | Grammar topics A1 10, A2 8, B1 8, B2 6: in 12-week levels some weeks bring no new grammar topic | course outline A2–B2 | Open: about 4 topics more for A2/B1 and 6 for B2 (same format: rule, forms, mistakes, 6 exercises, 2 checked videos) |
| LX-06 | Low | Video | B2 has 1 episode in «Series» (B1 has 10) | `fun.json` | Open: research and check B2 videos (official embeds only) |
| LX-07 | Medium | Admin | Learning content is static JSON built by tools. There is no admin editor for courses, modules or lessons, and no draft/publish, scheduling or versioning in the panel | `/admin/` | Open: needs new database tables (needs owner approval) |
| LX-08 | Low | Learning UX | No bookmarks / «saved lessons» in the app (the books have bookmarks) | — | **Fixed**: «Save lesson» on every course lesson; saved lessons listed on the course page; kept with the progress on the server (key `bm`), so they follow to other devices; removable |
| LX-09 | Low | Video | Video watch position is not kept; an episode counts as done when the student marks it | series page | Open |
| LX-10 | Info | Devices | Checked in Chromium phone emulation only; no real Android device is reachable from this environment (AD1) | — | Open: check on a real Android phone |
| LX-11 | Low | Navigation | On a phone, a grammar lesson opened from the course lights up «Menu» in the bottom bar (grammar lives in the menu) rather than «Learning path» | phone screenshot below | Open (cosmetic) |

## 4. Change: the course of a level, week by week (LX-01, LX-02, LX-03)

Screenshots: `qa/evidence-private/lx/after_desk_course.png`, `after_desk_course_week1.png`.

Code: `10_platform/public/app/learn.js`. The functions are `course()`, `courseHtml()` and `courseNav()`, plus the hooks in `views.learn`, `todayCard` and the lesson views. No new content, no new storage, no server or database change.

**What a subscriber sees on the learning path of a level in their plan:**
- An overview: goals (CEFR can-do, own wording), the grammar of the level, prerequisites, duration (8 or 12 weeks, about 1 h a day suggested) and how to complete the course. The pass rule comes from the server (`examPassed`): average ≥ 60 % and no part < 40 %. The exam opens when all required homework is handed in (`examStatus`).
- Progress over the core lessons, the current week, and «Start the course» / «Continue here» on the next open lesson.
- The weeks as modules:
  - The current week is open.
  - Each lesson has its kind, title and a tick when done.
  - Each week has its required-homework count and a link to the week's homework.
  - Extra practice is folded.

**How the lessons are placed:**
- Week *w* holds the homework items of week *w* (reading, listening, writing and speaking item *w* of the level, as in `hw_plan.py`), so the course and the homework always agree.
- The vocabulary of the week's text comes before the reading.
- Grammar topics and videos are spread evenly over the weeks.
- Other texts, dictations and listening items are «extra».
- A periodic test closes each third of the course.
- The last week ends with the mock exam and the level exam.

**Every lesson** reached from the course shows «A1 course · Week 1 · Lesson 1 of 7», with previous/next through the core lessons and «Course outline». Home «today» names the same next lesson.

**Unchanged:**
- The skill library below the course (the 13 sections), the sequential lock inside each skill, trial accounts (they keep their taster path), the homework view and the exams.

Screenshot of a lesson on a phone: `qa/evidence-private/lx/after_phone_lesson.png`.

### Tests

`10_platform/tests/course.js` (new, in `full_check.sh` and the tests README) passed 40 of 40 locally, Arabic phone and English desktop. It checks:
- 8 weeks for A1.
- Overview content.
- The skill library still below the course.
- Current week open, extras folded.
- Every week holds exactly that week's homework items from `hwplan.json`.
- Every grammar topic is placed.
- The last week ends with the mock exam and the level exam.
- German titles right-aligned in RTL.
- No horizontal overflow.
- «Start» opens lesson 1 of *n*; next and previous; back to the outline.
- Progress saved from another device ticks the lesson and moves «continue»; Home names the same lesson.
- A lesson can be saved, appears on the course page and on a second device, and can be removed again.
- No JS errors.

The test was shown to catch the defect: with the course switched off (`canCourse` returning false) it fails.

The existing tests of the learning area were rerun locally after the change (section 6).

## 5. Acceptance criteria of the brief: where we stand (honest)

| # | Criterion | Status |
|---|---|---|
| 1 | Every published course has a coherent structure | A1–B2: yes, week by week (this change). C1 has no platform course (Train to Hire C1 units exist as a separate course) |
| 2 | Every lesson has objectives and instructions | Lessons have instructions; per-lesson objectives exist only at course level (overview) |
| 3 | Exercises work and give feedback | Yes for grammar, reading, listening, dictation, vocabulary, writing checklist/model, speaking check (earlier sweeps + `learn.js`, `learn2.js`) |
| 4 | Listening has verified audio and correct questions | Audio files: every line is checked for a recording (`learn2.js`). Whisper check of the newest voices: not run |
| 5 | Videos valid and organised by lesson | Grammar videos sit with their topic; the URL check runs in `/api/admin/videos/check`; B2 has few series (LX-06) |
| 6 | Homework persists | Yes (`homework.js`; drafts survive reloads) |
| 7 | Progress accurate and persistent | Yes, server-backed (`learn.js` second-device test, `course.js`) |
| 8 | Students always have a clear next step | Yes on the course, lesson pages and Home (this change) |
| 9 | Admins can manage the complete learning content | **No** (LX-07) |
| 10 | Trainer workflows | Covered by earlier tests (`TRAINER_WORKFLOW_AUDIT.md`); no change here |
| 11 | Important buttons and links tested | Earlier sweeps (`clickall`, `pagesweep`) + this change |
| 12 | No critical mobile/RTL defects | None known in the course; cosmetic LX-11 |
| 13 | Performance measured | Earlier reports; the course adds no request beyond the files the path already loaded, plus one `/api/me/assignments` call |
| 14 | Security and entitlements intact | The course shows only levels the plan opens (`isOpen`); no server change |
| 15 | Full regression | Runs in CI before any deploy |
| 16 | Real Android journeys | **Not done** (LX-10) |

## 6. Evidence

Screenshots are in `qa/evidence-private/lx/` (local copy, synthetic account). That folder is not committed: the screens show paid lessons, and the repository is still public. Test logs are in the CI run of the commit that adds this report.
