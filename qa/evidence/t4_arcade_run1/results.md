# TEST 4 – Arcade (every game and stage)

Environment: **local** (local copy (wrangler pages dev, local D1/KV/R2)) · finished 2026-12-14T04:18:39.376Z

Passed 47 · Failed 5 · Blocked 0 · Skipped 0 · console errors 36 · failed requests 36

| # | route | who | step | status | reason | evidence |
|---|---|---|---|---|---|---|
| 001 | /arcade/ (flag off) | student@desktop | arcade closed while the feature flag is off (student) | Passed |  | [before](../../../qa/evidence/t4_arcade/arcade-flag-off/001-arcade-closed-while-the-feature-flag-is-off-student-before.jpg) [after](../../../qa/evidence/t4_arcade/arcade-flag-off/001-arcade-closed-while-the-feature-flag-is-off-student-after.jpg) |
| 002 | /arcade/ | student@desktop | flag on: the hub shows the games of the plan | Passed |  | [before](../../../qa/evidence-private/t4_arcade/arcade/002-flag-on-the-hub-shows-the-games-of-the-plan-before.jpg) [after](../../../qa/evidence-private/t4_arcade/arcade/002-flag-on-the-hub-shows-the-games-of-the-plan-after.jpg) (private) |
| 003 | /arcade/ | student@desktop | mission not done: a start is refused with the reason, no session used | Passed |  | [before](../../../qa/evidence/t4_arcade/arcade/003-mission-not-done-a-start-is-refused-with-the-reason-no-sessi-before.jpg) [after](../../../qa/evidence/t4_arcade/arcade/003-mission-not-done-a-start-is-refused-with-the-reason-no-sessi-after.jpg) |
| 004 | /arcade/ | student@desktop | learning mission done (3 learning activities today) → play opens | Passed |  | [before](../../../qa/evidence/t4_arcade/arcade/004-learning-mission-done-3-learning-activities-today-play-opens-before.jpg) [after](../../../qa/evidence/t4_arcade/arcade/004-learning-mission-done-3-learning-activities-today-play-opens-after.jpg) |
| 005 | /arcade/ last60 c1 | student@desktop | last60 chapter 1: start, level choice, first scene | Failed | page.waitForSelector: Timeout 15000ms exceeded. | [before](../../../qa/evidence-private/t4_arcade/arcade-last60-c1/005-last60-chapter-1-start-level-choice-first-scene-before.jpg) [after](../../../qa/evidence-private/t4_arcade/arcade-last60-c1/005-last60-chapter-1-start-level-choice-first-scene-after.jpg) (private) |
| 006 | /arcade/ last60 c1 | student@desktop | last60: save & exit → hub offers Continue → continue from the checkpoint | Failed | page.click: Timeout 30000ms exceeded. | [before](../../../qa/evidence-private/t4_arcade/arcade-last60-c1/006-last60-save-exit-hub-offers-continue-continue-from-the-check-before.jpg) [after](../../../qa/evidence-private/t4_arcade/arcade-last60-c1/006-last60-save-exit-hub-offers-continue-continue-from-the-check-after.jpg) (private) |
| 007 | /arcade/ lieordie s0101 | student@desktop | LIE OR DIE: level map and stage 1 intro open | Failed | page.waitForSelector: Timeout 15000ms exceeded. | [before](../../../qa/evidence-private/t4_arcade/arcade-lieordie-s0101/007-lie-or-die-level-map-and-stage-1-intro-open-before.jpg) [after](../../../qa/evidence-private/t4_arcade/arcade-lieordie-s0101/007-lie-or-die-level-map-and-stage-1-intro-open-after.jpg) (private) |
| 008 | /arcade/ germanlife | student@desktop | BUILD YOUR GERMAN LIFE: episode list opens | Failed | page.waitForSelector: Timeout 15000ms exceeded. | [before](../../../qa/evidence-private/t4_arcade/arcade-germanlife/008-build-your-german-life-episode-list-opens-before.jpg) [after](../../../qa/evidence-private/t4_arcade/arcade-germanlife/008-build-your-german-life-episode-list-opens-after.jpg) (private) |
| 009 | GET /api/me/arcade | student@desktop | run history and points are kept by the server | Failed | runs [] | [before](../../../qa/evidence/t4_arcade/get-api-me-arcade/009-run-history-and-points-are-kept-by-the-server-before.jpg) [after](../../../qa/evidence/t4_arcade/get-api-me-arcade/009-run-history-and-points-are-kept-by-the-server-after.jpg) |
| 010 | GET /api/me/arcade | student@desktop | unreleased chapter (last60 c35) refused for a student | Passed |  | [before](../../../qa/evidence/t4_arcade/get-api-me-arcade/010-unreleased-chapter-last60-c35-refused-for-a-student-before.jpg) [after](../../../qa/evidence/t4_arcade/get-api-me-arcade/010-unreleased-chapter-last60-c35-refused-for-a-student-after.jpg) |
| 011 | /arcade/ (phone) | student@phone | phone: hub fits the screen, controls reachable | Passed |  | [before](../../../qa/evidence-private/t4_arcade/arcade-phone/011-phone-hub-fits-the-screen-controls-reachable-before.jpg) [after](../../../qa/evidence-private/t4_arcade/arcade-phone/011-phone-hub-fits-the-screen-controls-reachable-after.jpg) (private) |
| 012 | deep: l60_chapters.js | - | last60: all 35 chapters played through the API (every beat, checklist, ending) | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/l60_chapters.log) |
| 013 | deep: l60_play.js | - | last60 chapter 2 in the browser (desktop EN, phone AR), axe | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/l60_play.log) |
| 014 | deep: arcade_play.js | - | last60 chapter 1 in the browser to the debrief | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/arcade_play.log) |
| 015 | deep: lod_all.js | - | LIE OR DIE: all 35 stages through the API | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/lod_all.log) |
| 016 | deep: lod_play.js | - | LIE OR DIE stage 1 in the browser (desktop + phone), axe | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/lod_play.log) |
| 017 | deep: life_play.js | - | GERMAN LIFE S01E01 in the browser (desktop + phone), axe | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_play.log) |
| 018 | deep: life_api.js | - | GERMAN LIFE server rules | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_api.log) |
| 019 | deep: life_s01e02.js | - | GERMAN LIFE episode S01E02 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s01e02.log) |
| 020 | deep: life_s01e03.js | - | GERMAN LIFE episode S01E03 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s01e03.log) |
| 021 | deep: life_s01e04.js | - | GERMAN LIFE episode S01E04 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s01e04.log) |
| 022 | deep: life_s01e05.js | - | GERMAN LIFE episode S01E05 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s01e05.log) |
| 023 | deep: life_s02e01.js | - | GERMAN LIFE episode S02E01 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s02e01.log) |
| 024 | deep: life_s02e02.js | - | GERMAN LIFE episode S02E02 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s02e02.log) |
| 025 | deep: life_s02e03.js | - | GERMAN LIFE episode S02E03 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s02e03.log) |
| 026 | deep: life_s02e04.js | - | GERMAN LIFE episode S02E04 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s02e04.log) |
| 027 | deep: life_s02e05.js | - | GERMAN LIFE episode S02E05 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s02e05.log) |
| 028 | deep: life_s03e01.js | - | GERMAN LIFE episode S03E01 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s03e01.log) |
| 029 | deep: life_s03e02.js | - | GERMAN LIFE episode S03E02 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s03e02.log) |
| 030 | deep: life_s03e03.js | - | GERMAN LIFE episode S03E03 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s03e03.log) |
| 031 | deep: life_s03e04.js | - | GERMAN LIFE episode S03E04 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s03e04.log) |
| 032 | deep: life_s03e05.js | - | GERMAN LIFE episode S03E05 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s03e05.log) |
| 033 | deep: life_s04e01.js | - | GERMAN LIFE episode S04E01 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s04e01.log) |
| 034 | deep: life_s04e02.js | - | GERMAN LIFE episode S04E02 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s04e02.log) |
| 035 | deep: life_s04e03.js | - | GERMAN LIFE episode S04E03 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s04e03.log) |
| 036 | deep: life_s04e04.js | - | GERMAN LIFE episode S04E04 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s04e04.log) |
| 037 | deep: life_s04e05.js | - | GERMAN LIFE episode S04E05 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s04e05.log) |
| 038 | deep: life_s05e01.js | - | GERMAN LIFE episode S05E01 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s05e01.log) |
| 039 | deep: life_s05e02.js | - | GERMAN LIFE episode S05E02 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s05e02.log) |
| 040 | deep: life_s05e03.js | - | GERMAN LIFE episode S05E03 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s05e03.log) |
| 041 | deep: life_s05e04.js | - | GERMAN LIFE episode S05E04 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s05e04.log) |
| 042 | deep: life_s05e05.js | - | GERMAN LIFE episode S05E05 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s05e05.log) |
| 043 | deep: life_s06e01.js | - | GERMAN LIFE episode S06E01 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s06e01.log) |
| 044 | deep: life_s06e02.js | - | GERMAN LIFE episode S06E02 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s06e02.log) |
| 045 | deep: life_s06e03.js | - | GERMAN LIFE episode S06E03 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s06e03.log) |
| 046 | deep: life_s06e04.js | - | GERMAN LIFE episode S06E04 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s06e04.log) |
| 047 | deep: life_s06e05.js | - | GERMAN LIFE episode S06E05 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s06e05.log) |
| 048 | deep: life_s07e01.js | - | GERMAN LIFE episode S07E01 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s07e01.log) |
| 049 | deep: life_s07e02.js | - | GERMAN LIFE episode S07E02 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s07e02.log) |
| 050 | deep: life_s07e03.js | - | GERMAN LIFE episode S07E03 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s07e03.log) |
| 051 | deep: life_s07e04.js | - | GERMAN LIFE episode S07E04 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s07e04.log) |
| 052 | deep: life_s07e05.js | - | GERMAN LIFE episode S07E05 played through | Passed |  | [after](../../../qa/evidence/t4_arcade/logs/life_s07e05.log) |

## Console / page errors

- student@desktop · /arcade/ · console: Failed to load resource: the server responded with a status of 403 (Forbidden)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · /arcade/ lieordie s0101 · console: Failed to load resource: the server responded with a status of 404 (Not Found)
- student@desktop · GET /api/me/arcade · console: Failed to load resource: the server responded with a status of 403 (Forbidden)

## Failed requests (not expected by the step)

- student@desktop · /arcade/ · POST /api/me/arcade/start → 403
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0102/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0103/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0104/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0105/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0201/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0202/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0203/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0204/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0205/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0301/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0302/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0303/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0304/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0305/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0401/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0402/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0403/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0404/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0405/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0501/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0502/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0503/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0504/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0505/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0601/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0602/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0605/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0603/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0604/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0701/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0702/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0703/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0704/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0705/sc01a.webp → 404
- student@desktop · GET /api/me/arcade · POST /api/me/arcade/start → 403
