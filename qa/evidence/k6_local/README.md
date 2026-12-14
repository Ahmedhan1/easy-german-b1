# k6 progressive load: LOCAL copy only (not production)

- Ran on 2026-12-14 against `http://127.0.0.1:8788` (one local workerd process with a local SQLite D1, on this test container).
- Load: 200 synthetic students made by `qa/perf/make_users.js` (enrolled A1).
- Each virtual student, per iteration:
  - 6 reads: app shell, `/api/me`, progress, an A1 grammar file, homework, arcade state.
  - 1 progress write.
  - A sleep of 1–2 s.
- Steps: 10, 25, 50, 100 and 200 VUs, 45 s each.
- Script: `qa/perf/platform_load.k6.js`. Raw output: `run.txt` and `summary.json`.

| VUs | requests | failed | p95 | p99 | threshold p95 < 1.5 s |
|---:|---:|---:|---:|---:|---|
| 10 | 2093 | 0 % | 85 ms | 245 ms | passed |
| 25 | 4991 | 0 % | 139 ms | 487 ms | passed |
| 50 | 9296 | 0 % | 374 ms | 825 ms | passed |
| 100 | 11900 | 0 % | 1.79 s | 2.34 s | **failed** |
| 200 | 14427 | 0 % | 3.53 s | 3.89 s | **failed** |

- Totals: 42,707 requests, 0 errors, 6,101 of 6,101 progress writes saved. The throughput ceiling was about 170 requests/s.

## How to read this

- **The ceiling is this test machine, not Cloudflare.**
  - The copy runs in one local process, with k6 on the same CPU.
  - Throughput stopped growing at about 170 req/s, and from then on latency rose with load.
  - That is CPU saturation of the single local process.
- **Production is not limited this way.** It runs as Cloudflare Pages Functions: many isolates, with D1 behind them.
- **The real production limits are plan quotas.** These come from the admin overview:
  - Workers Free allows 100,000 requests a day.
  - D1 allows 500 MB.
- **This test does not prove production capacity.**
  - It shows the code paths stay correct under concurrency: 0 failed requests and no lost progress writes.
  - It shows no request path collapses.
  - Per the rules, no comparable load was sent to production. The production smoke was anonymous, 1–5 VUs.
