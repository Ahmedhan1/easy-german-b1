# Video audit

Date: 2026-12-12. Tool: `12_ops/check/video_audit.py`. It asks YouTube's public oEmbed endpoint about every video id the platform shows. The endpoint needs no key or account. It answers 200 for a video that exists and may be embedded, 401 for one that may not be embedded, and 400/404 for one that is gone. The script also compares the video's real title on YouTube with the title we show.

Evidence: `docs/audit/evidence/video_audit.tsv` has one row per place a video is shown.

## Result

| Source | Where it is shown | Places | Available and embeddable | Gone / not embeddable |
|---|---|---|---|---|
| Books: chapter videos | every chapter of all 23 books (`video_id` in the book data) | 597 | 597 | 0 |
| Grammar Compass | `/app/videos.json` (grammar topics, site and books) | 158 | 158 | 0 |
| Fun / series | `/learn/fun.json` (episodes) | 19 | 19 | 0 |
| Job fields (Beruf) | `/learn/beruf.json` (official videos) | 12 | 12 | 0 |
| **Total** | | **786 places, 730 distinct videos** | **786** | **0** |

Every one of the 597 book chapters has a video and a transcript (`books_audit.py`, `BOOK_BY_BOOK_TEST_REPORT.csv`).

### Does the video match its place?

For 758 of the 786 places, our title matches the YouTube title. In the other **28**, the channel renamed the video. In each case the topic is clearly the same, for example:

| Place | Our title | Current YouTube title |
|---|---|---|
| B1.7 Kap 9 | How Do Germans Say No? | How to Say No in Germany \| Easy German 649 |
| B1.7 Kap 15 | Konjunktiv II Explained | Konjunktiv II is Easier Than You Think! |
| B1.7 Kap 3 | Istanbul with Easy Turkish | 48 Hours in Istanbul (German Vlog) |
| fun B1 maus-iss | Ein Tag an Bord der ISS | Ein Tag an Board der ISS \| DieMaus \| WDR |

Of the 28, 22 are in B1.7 and 6 are in fun.json; 2 rows (A1.4 Kap 5 and Kap 8) differ only in invisible characters. No video points to an unrelated topic. Updating our titles to the new YouTube titles is optional editorial work, so I changed nothing.

### Advertised counts

| Claim | Where | Reality | Verdict |
|---|---|---|---|
| "3 videos" in the free trial (EN/DE), "٣ فيديوهات" (AR) | `app/app.js` trial card; `app/learn.js` trial note | The trial opens **3 video topics with 2 videos each = 6 videos** (`learn/lv/trial/videos.json`; `/api/me/videos` filters by it) | **VID-01**: the text under-states what students get. The wording is a business promise, so it is left for the owner. Proposal: "3 video topics (6 short videos)". |
| "0–6 videos per topic" (admin limit) | admin topic editor + `/api/admin/videos` | Enforced in the UI and on the server (400 above 6) | ok |

No other page states a number of videos.

## Playback and controls

These run in the regression with a real browser:

| What | Test |
|---|---|
| Book chapter video plays in the page, transcript follows, jump to a time stamp, scene images | `bookvideos.js`, `booksui.js` |
| Grammar videos inside the book: German subtitles, speed, A–B loop, record and compare | `bookvideos.js` |
| The admin changes a topic's videos and the books show the change | `bookvideos.js` |
| The student app lists only the videos of the student's plan (trial: the 3 trial topics) | `bookvideos.js`, `entitlements.js` |
| Every chapter tab, the video tab included, renders in every book (597 chapters × 6 tabs) | `bookwriting.js` |

## Limits

- **Speech content:** I did not compare the spoken words in the YouTube videos with our transcripts using speech-to-text. The audio of YouTube videos cannot be downloaded within YouTube's terms, and there is no transcription service here. The transcript timings come from `05_digital/scale/timing/` (`align_timing.py`).
- **Playlists:** the 29 playlists in `fun.json` were counted, not opened.
- **Local tests:** headless Chromium in the tests does not play YouTube. The tests stub the player and check the controls, the requests and the page state.
