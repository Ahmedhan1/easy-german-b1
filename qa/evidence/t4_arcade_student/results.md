# TEST 4 – Arcade (every game and stage) – part student

Environment: **local** (local copy (wrangler pages dev, local D1/KV/R2)) · finished 2026-12-14T05:34:40.647Z

Passed 11 · Failed 0 · Blocked 0 · Skipped 0 · console errors 36 · failed requests 36

| # | route | who | step | status | reason | evidence |
|---|---|---|---|---|---|---|
| 001 | /arcade/ (flag off) | student@desktop | arcade closed while the feature flag is off (student) | Passed |  | [before](../../../qa/evidence/t4_arcade_student/arcade-flag-off/001-arcade-closed-while-the-feature-flag-is-off-student-before.jpg) [after](../../../qa/evidence/t4_arcade_student/arcade-flag-off/001-arcade-closed-while-the-feature-flag-is-off-student-after.jpg) |
| 002 | /arcade/ | student@desktop | flag on: the hub shows the games of the plan | Passed |  | [before](../../../qa/evidence-private/t4_arcade_student/arcade/002-flag-on-the-hub-shows-the-games-of-the-plan-before.jpg) [after](../../../qa/evidence-private/t4_arcade_student/arcade/002-flag-on-the-hub-shows-the-games-of-the-plan-after.jpg) (private) |
| 003 | /arcade/ | student@desktop | mission not done: a start is refused with the reason, no session used | Passed |  | [before](../../../qa/evidence/t4_arcade_student/arcade/003-mission-not-done-a-start-is-refused-with-the-reason-no-sessi-before.jpg) [after](../../../qa/evidence/t4_arcade_student/arcade/003-mission-not-done-a-start-is-refused-with-the-reason-no-sessi-after.jpg) |
| 004 | /arcade/ | student@desktop | learning mission done (3 learning activities today) → play opens | Passed |  | [before](../../../qa/evidence/t4_arcade_student/arcade/004-learning-mission-done-3-learning-activities-today-play-opens-before.jpg) [after](../../../qa/evidence/t4_arcade_student/arcade/004-learning-mission-done-3-learning-activities-today-play-opens-after.jpg) |
| 005 | /arcade/ last60 c1 | student@desktop | last60 chapter 1: start, level choice, first scene | Passed |  | [before](../../../qa/evidence-private/t4_arcade_student/arcade-last60-c1/005-last60-chapter-1-start-level-choice-first-scene-before.jpg) [after](../../../qa/evidence-private/t4_arcade_student/arcade-last60-c1/005-last60-chapter-1-start-level-choice-first-scene-after.jpg) (private) |
| 006 | /arcade/ last60 c1 | student@desktop | last60: save & exit → hub offers Continue → continue from the checkpoint | Passed |  | [before](../../../qa/evidence-private/t4_arcade_student/arcade-last60-c1/006-last60-save-exit-hub-offers-continue-continue-from-the-check-before.jpg) [after](../../../qa/evidence-private/t4_arcade_student/arcade-last60-c1/006-last60-save-exit-hub-offers-continue-continue-from-the-check-after.jpg) (private) |
| 007 | /arcade/ lieordie s0101 | student@desktop | LIE OR DIE: level map and stage 1 intro open | Passed |  | [before](../../../qa/evidence-private/t4_arcade_student/arcade-lieordie-s0101/007-lie-or-die-level-map-and-stage-1-intro-open-before.jpg) [after](../../../qa/evidence-private/t4_arcade_student/arcade-lieordie-s0101/007-lie-or-die-level-map-and-stage-1-intro-open-after.jpg) (private) |
| 008 | /arcade/ germanlife | student@desktop | BUILD YOUR GERMAN LIFE: not released to students yet → card marked «soon», no play button; released → episode list | Passed |  | [before](../../../qa/evidence-private/t4_arcade_student/arcade-germanlife/008-build-your-german-life-not-released-to-students-yet-card-mar-before.jpg) [after](../../../qa/evidence-private/t4_arcade_student/arcade-germanlife/008-build-your-german-life-not-released-to-students-yet-card-mar-after.jpg) (private) |
| 009 | GET /api/me/arcade | student@desktop | run history and points are kept by the server | Passed |  | [before](../../../qa/evidence/t4_arcade_student/get-api-me-arcade/009-run-history-and-points-are-kept-by-the-server-before.jpg) [after](../../../qa/evidence/t4_arcade_student/get-api-me-arcade/009-run-history-and-points-are-kept-by-the-server-after.jpg) |
| 010 | GET /api/me/arcade | student@desktop | unreleased chapter (last60 c35) refused for a student | Passed |  | [before](../../../qa/evidence/t4_arcade_student/get-api-me-arcade/010-unreleased-chapter-last60-c35-refused-for-a-student-before.jpg) [after](../../../qa/evidence/t4_arcade_student/get-api-me-arcade/010-unreleased-chapter-last60-c35-refused-for-a-student-after.jpg) |
| 011 | /arcade/ (phone) | student@phone | phone: hub fits the screen, controls reachable | Passed |  | [before](../../../qa/evidence-private/t4_arcade_student/arcade-phone/011-phone-hub-fits-the-screen-controls-reachable-before.jpg) [after](../../../qa/evidence-private/t4_arcade_student/arcade-phone/011-phone-hub-fits-the-screen-controls-reachable-after.jpg) (private) |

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
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0104/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0105/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0201/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0103/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0202/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0203/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0204/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0205/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0301/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0302/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0303/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0304/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0305/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0402/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0403/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0401/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0404/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0405/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0501/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0502/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0503/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0504/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0505/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0601/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0602/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0603/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0604/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0605/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0701/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0702/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0703/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0704/sc01a.webp → 404
- student@desktop · /arcade/ lieordie s0101 · GET /arcade/media/lieordie/s0705/sc01a.webp → 404
- student@desktop · GET /api/me/arcade · POST /api/me/arcade/start → 403
