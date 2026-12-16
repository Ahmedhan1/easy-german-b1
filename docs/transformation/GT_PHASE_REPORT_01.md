# Global Transformation Pack: phase report 01 (review, interview studio, games)

Date: 2026-12-16 (UTC). Branch `claude/peaceful-hopper-z1wh4p`. Environment: **local** isolated copy only
(`full_check.sh --no-books --hold`, local D1/KV/R2, AI_MOCK). Nothing here was deployed. Production remains at fb3c68c0.
The pack (8 files, "Dabei_Deutsch_Global_Transformation_Pack") is a plan, not evidence. This report states only what was
changed and measured in this session.

## 1. Scope of this step

The owner asked for: a full review with fixes, a better interview simulator, and better graphics and games. Pack sections:
G (AI interviewer), H (games), L (QA proof), and part of 0 (baseline). Sections B–F and I–K of the pack are large programmes.
Earlier phases already cover parts of them (mastery 80 %, roles, a11y, placement, reading). They need owner decisions or
approvals before any start (see §5).

## 2. Changes (commits)

| Commit | Change | Evidence (local) |
|---|---|---|
| 0e9c4a9c | Interview room: phase chip (interviewer speaking / your turn / next question), live waveform of the student's voice, **interrupt button** that stops the interviewer at once; an interrupted question starts the answer without the 0.7 s pause | `interview_live.js` D: 7 new checks. Measured stop: **0.6–0.9 ms** after the click (same task; audio element paused); answer started **5 ms** after the cut. 52/52; `interview.js` 33/33; `interview_perm.js` 15/15 |
| adbcb537 | Kiez-Kurier pauses itself when the app goes to the background (call, other tab), and the music stops. Door signs der/die/das readable (white on the dark article colour; was white on cream). German Life: ambience suspended in the background | `kurier_play.js` 33/33, `life_play.js` 141/141. Both new checks **fail with the fix removed** (shown) |
| 30e061d5 | Arabic screens: «a / b» counters read left to right (Lie or Die showed «59 / 20» and «6 / 1»); the German stage title is cut at its end | `lod_play.js` 96/96. The new check measures the on-screen order and **fails on the old code** (shown); `arcade_play.js` 58/58 |
| (this commit) | The same counter fix in the learning app: writing word count, vocabulary progress, exam answer counter | regression below |

### Regression on the final code of this step (local, not CI)

mobile_app 42/42 · roles 58/58 · perms 46/46 · course 47/47 · mastery 54/54 · flow97c 56/56 · homework 27/27 ·
e2e4 no JS errors · qa_regress 14/14 · a11y 14/14 · audit2 NO ISSUES (261 page views) · cls 14/14 · langmix 30/30 ·
public_pq 94/94 · tour NO FAILURES · mobile 96/96 · placement_score 29/29 · reading 73/73 · reading_pipeline 47/47 ·
lang_crawl 432/432 · interview_perm 15/15, plus the game and interview suites in the table above.

## 3. Review findings (this session)

| ID | Area | Finding | Status |
|---|---|---|---|
| GT-01 | Interview | No visible phase: the student could not tell whether to speak or wait | Fixed (0e9c4a9c) |
| GT-02 | Interview | The interviewer could not be interrupted (pack G: «allow interruption, stop audio promptly») | Fixed: button. **Voice barge-in is not done**: talking over the interviewer does not stop it. The scripted room plays recorded lines on the same device, and the test microphone cannot tell them apart without echo tests on real phones. |
| GT-03 | Interview | Microphone level was a thin bar | Replaced by a waveform (canvas, 40 bars) |
| GT-04 | Games | Kiez-Kurier kept going / music played when the app was left | Fixed |
| GT-05 | Games | Door labels illegible at distance | Fixed |
| GT-06 | Games | German Life ambience played in the background | Fixed |
| GT-07 | RTL | Counters reversed on Arabic screens (games + app) | Fixed |
| GT-08 | Interview | Mic denial / no device / no camera | Already handled (briefing: «noMic», «needMic», continue without camera); covered by `interview.js` |

## 4. Not done / limits (honest)

- No physical phone was used: all mobile evidence is Chromium device emulation (Pixel 7, Galaxy S9+).
- The interview latency numbers are for the **interrupt action** only. The end-of-turn-to-first-audio latency of the live AI
  interviewer was measured in an earlier phase (GQ2, Groq); it was not re-measured here.
- Pack sections not started in this step: brand directions and redesign (C), C1 course and A1–C1 content audit (E),
  listening centre/video catalogue (F), asset catalogue with rights (I), HR/employer feature (J), cost model at
  100–50,000 learners (K), competitor research (B), ZIP deliverable (M).
- Game asset bibles (pack H) are not written yet.

## 5. Needs the owner

- Deployment of these changes (and the pending books CSP fix 98c312d4): one CI + deploy run, owner's go.
- Repository visibility (paid content and game media stay out of the public repo until it is private).
- Which pack phase next: suggested order is C (design system and directions, needs owner choice of direction), then E (C1
  course gap), then F/I (asset and audio catalogue). Each one is a multi-session programme.
