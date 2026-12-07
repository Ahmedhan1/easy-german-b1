# BUILD YOUR GERMAN LIFE – performance and load (S01E01)

**Where measured:** a local copy of the site in a 4-CPU cloud container:

- `wrangler pages dev`, with local D1 (SQLite) and local R2;
- the same `_worker.js` that runs in production.

**Status:**

- **Tested locally.** All numbers below come from that local copy.
- **Staging: Blocked.** There is no separate staging deployment.
- **Production: not load-tested, on purpose.** The handoff forbids destructive or load tests on production.

The local numbers show that the code path holds up. They are not Cloudflare edge latency.

## 1. Latency per player action (one player, 5 full play-throughs)

Command: `node tests/life_perf.js`. Raw output: [`perf_local.txt`](../evidence/life/perf_local.txt) and [`perf_local.json`](../evidence/life/perf_local.json).

| What | n | p50 ms | p95 ms | max ms |
|---|---|---|---|---|
| life load (`GET /api/me/arcade/life`) | 5 | 10.8 | 12.4 | 12.4 |
| session start | 5 | 12.5 | 18.5 | 18.5 |
| save: next beat | 68 | 14.6 | 22.7 | 28.9 |
| save: inspect hotspot | 15 | 15.0 | 19.8 | 19.8 |
| save: dialogue choice | 18 | 16.1 | 25.5 | 25.5 |
| save: decision | 5 | 12.5 | 31.7 | 31.7 |
| save: finish episode | 5 | 18.1 | 20.0 | 20.0 |
| episode.json (40 KB, 14 KB gzip) | 1 | 8.4 | – | – |
| picture 1600 px | 20 | 7.0 | 10.4 | 10.4 |
| picture 800 px | 20 | 8.7 | 16.0 | 16.0 |
| voice mp3 | 93 | 6.9 | 14.0 | 16.7 |
| burst: 20 parallel life loads | 60 | 72.4 | 94.6 | 94.6 |
| burst: 20 parallel pictures | 60 | 50.5 | 64.9 | 66.6 |

**Weight of the episode:**

- Pictures: 1.58 MB for desktop, or 0.47 MB for phones.
- Voices: 2.3 MB (93 files, loaded one by one as lines play).
- Player code: life.js 47 KB and life.css 15 KB (before compression).

The phone loads only the 800 px pictures. The next picture is preloaded while the current beat plays.

## 2. Load profile (k6)

Command: `k6 run -e BASE=http://127.0.0.1:8788 tests/life_load.k6.js`. The script refuses production hosts.
Raw output: [`k6_local.txt`](../evidence/life/k6_local.txt) and [`k6_local_summary.json`](../evidence/life/k6_local_summary.json).

Each virtual player does what a device does per beat, with 1–3 s think time:

- loads the life;
- loads the episode file;
- loads one phone picture and one voice line.

| Phase | Virtual players | Duration | p50 ms | p95 ms | p99 ms | max ms |
|---|---|---|---|---|---|---|
| baseline | 5 | 30 s | 18.4 | 33.2 | 60.5 | 85.4 |
| ramp | 0 → 50 | 60 s | 21.2 | 61.8 | 287.8 | 508.2 |
| spike | 150 | 25 s | 72.4 | 620.7 | 780.9 | 887.1 |
| stress | 100 | 65 s | 30.9 | 111.1 | 168.3 | 268.7 |
| recovery | 5 | 30 s | 18.6 | 32.1 | 43.3 | 43.4 |
| soak (short) | 20 | 120 s | 20.1 | 42.7 | 63.8 | 130.6 |

**Totals:**

- 24,583 requests, **0 % failed**.
- 12,291 / 12,291 checks passed.
- All thresholds met: p95 < 800 ms for life and media; per phase p95 < 2 s.
- Recovery returns to baseline latency right after the spike.

**Not in this profile:**

- **Writes under load.** There is one staff life locally, and concurrent writes to one life are refused by design (version check).
- **Write races.** Covered by `life_api.js`: 5 parallel taps → exactly 1 applied.
- **Write latency.** Measured in section 1.

## 3. Not done (needs staging or a real device)

- Lighthouse on a throttled phone profile: Planned.
- The same k6 profile on a staging copy with many real accounts (writes included): Blocked, because there is no staging environment.
  It must never be run on production.
