# Deployment optimization report

Date: 2026-12-12 · branch `claude/peaceful-hopper-z1wh4p` · commits `943a723a` (pipeline), `0035dcf1` (a11y gate)

Status legend: **Local verified** = ran in this session's container · **CI verified** = ran on GitHub Actions ·
**Blocked** = could not run (reason given) · **Not tested**.

> GitHub Actions is **blocked** for this private repository since 2026-12-11 (billing: the monthly minutes are used up;
> the last three runs on 2026-12-11 failed within 5 s without starting a job). None of the new workflows below has run on GitHub
> yet. They are **not CI verified**. Each one was checked with `actionlint` 1.7.7 (0 findings) and every script they call
> was run locally.

## 1. What a release cost before (measured on GitHub, read-only API)

| Run | check job | voices job | deploy job | Release done after |
|---|---|---|---|---|
| 47553840474 (2026-12-05, success) | 67.8 min | not run | 3.2 min | ~71 min |
| 47662069851 (2026-12-06, success) | 84.0 min (full check step 4,981 s) | not run | 5.5 min | ~90 min |
| 47860495001 (2026-12-07) | failed after 85 min | **172 min, success** | skipped | never – 172 min of recordings thrown away |

December usage before the block: 2,056 minutes (check 1,707 · voices 174 · pdfs 136 · deploy 35).

The deploy job in detail (run 47662069851):

| Step | Time |
|---|---|
| checkout | 14 s |
| explanations upload (dabei:* keys) | 28 s |
| books static files from KV | 70 s |
| books Worker | 31 s |
| easydeutsch.pages.dev | 12 s |
| Arcade chapter files (R2 sync) | **155 s** |
| website dabeideutsch.com | 12 s |
| IndexNow + smoke test | 2 s |

### Root causes (not guesses)
1. **One job ran every test in sequence.** The local baseline is 84 min of test time. `clickall` alone takes 2,213 s
   (37 min), `audit2` 534 s and `tour` 425 s. The old `--shard` option dealt tests out round-robin, so even a sharded
   run would wait for the shard holding `clickall`.
2. **Deploy waited for the voices job** (`needs: [check, voices]`, up to 170 min of recording). If the check failed,
   the recordings were lost. The live books have **no** book voices at all (`/_dabei/v/band1.json` → 404 on
   books.dabeideutsch.com, checked 2026-12-12); the books fall back to the platform voice.
3. **No fast feedback.** Nothing ran on push. A syntax error showed up only after the 80-minute run.
4. **Every release re-ran the whole suite**, even for a commit that had already passed.

## 2. What was changed (implemented)

| Tier | Workflow / script | What it does | Time |
|---|---|---|---|
| 1 – every push | `.github/workflows/fast-check.yml` → `12_ops/check/fast_check.sh` | syntax of all site/book/test scripts and Python tools, versioned asset URLs, unit tests without a server (public-mirror safety `publicsync`, `books_unit`, `aikeys_unit`, `assetstamp`, `audio_refs`, `books_clean`), Worker type check | **11 s locally** (Local verified); expected 1–2 min on a runner including checkout and the cached npm install (Not CI verified) |
| 2 – full regression | `check-and-deploy.yml` | `plan` → `check` matrix of N shards (`--shard i/N`, input `shards`: 4/6/8/1) → `gate` writes commit status **`full-check`** → `deploy` | see §3 |
| 2 – release | `.github/workflows/deploy.yml` (reusable + manual) | deploys **only** a commit whose `full-check` status is `success`, and only from `ahmedhan1/easy-german-b1` | 3.2–5.5 min (measured deploy job) |
| 3 – long media | `.github/workflows/book-voices.yml` | records the book voices on its own, stores one archive per band + `index.json` in the **private** bucket `dabei-uploads/build/book-voice/` | up to 170 min, no longer blocks a deploy |
| 3 – long media | `pdfs` job (unchanged, opt-in) | PDF edition into the private bucket | unchanged |

Supporting changes:
* `full_check.sh --shard i/N` now shares tests out **by measured time** (longest first onto the least-loaded shard;
  `12_ops/check/durations.tsv`, unknown tests = 30 s). All shards together are still all tests.
* A test entry `name.js@i/N` runs with `PART=i/N`. `clickall.js` was split into 4 parts over its 10 independent units
  (desktop/phone × admin, trainer, student ar/en/de). All 4 parts together = the same clicks as before. No test
  was removed or weakened.
* Playwright browsers are cached between runs; the npm cache is keyed on `tools/typecheck/package-lock.json`.
* Every production workflow has `if: github.repository == 'ahmedhan1/easy-german-b1'`, so a copy in another
  repository cannot deploy. The public-mirror sync also writes a workflow there that refuses to deploy (SEC-05/06).

## 3. Expected times after the change (computed from measured test times; **Not CI verified**)

Full test time 84 min (62 entries incl. the 4 `clickall` parts). Simulation of the balancing with the measured
durations (`12_ops/check/durations.tsv`):

| Shards | Longest shard (tests) | + setup per job (~3–4 min: runner ~50 s + local copy/seed/servers 2.7–3.0 min, measured locally) | Full regression wall time | Billed minutes (approx.) |
|---|---|---|---|---|
| 1 (old) | 83 min | 4 min | ~87 min | ~87 |
| 4 (default) | 20.8 min | 4 min | **~25 min** | ~99 |
| 6 | 14.9 min | 4 min | **~19 min** | ~107 |
| 8 | 14.9 min | 4 min | **~19 min** (floor: `clickall` part 1, 14.9 min) | ~115 |

**Measured, locally (run 4 in TEST_EXECUTION_REPORT.md, `579be03c`).** All 4 shards ran one after another on this
machine and took 28.9, 26.0, 17.9 and 21.8 min, which includes 2.7–3.0 min of setup each.
* As 4 parallel jobs, the full regression would take about **29 min + runner start**.
* The split was less even than the simulation, because the 4 `clickall` parts were estimated at 20 min each. Measured,
  they take 15, 12, 4 and 8.5 min.
* The table above uses the times measured in that run (`durations.tsv` updated). With them, 4 shards come out at
  20.8 min of test time, and 6 or more shards cannot go below the longest part.

Every test still runs: 63 listed, 63 ran, none twice. **Not CI verified.**

| Path | Before | After |
|---|---|---|
| Feedback on a code change | none until a manual 80-min run | **fast check on push: ~1–2 min** |
| Release of a new commit (full regression + deploy) | 71–90 min, up to ~3 h with voices | **~22–30 min** (4–6 shards + 3–5 min deploy) |
| Release of an already validated commit | 71–90 min (everything re-run) | **3–5 min** (`Deploy validated commit`) |
| Book voices | blocked every book deploy for up to 172 min | own workflow; deploys use the last stored set |

**Trade-off (owner decision):** parallel shards make releases faster, but each shard repeats ~4 min of setup, so
billed minutes per full run rise from ~88 to ~100 (4 shards) or ~108 (6 shards). The default is 4. On top of that,
the fast check costs ~1–2 billed minutes per push.

**The ~3–4 min target** is met by the fast check (tier 1) and by the deploy of a validated commit. A full regression
cannot run in 3–4 min without removing tests: its floor is the longest single test (`clickall` part 1, 14.9 min) plus setup.

## 4. Not done / needs the owner
* **GitHub Actions billing** (blocked since 2026-12-11): add minutes, set a spending limit, or wait for the monthly
  reset. The repository's visibility was **not** changed (rule). Until then, nothing here is CI verified.
* **Arcade sync takes 155 s of each deploy.** The work rule excludes arcade work, so it was not touched.
  Recommendation: skip that step when no file under the arcade sources changed since the last deployed commit.
* After the first `Book voices` run, deploy the books once to get natural voices live. Today they are not live.
* Measure the new pipeline on GitHub once Actions runs again, and update `durations.tsv` with the per-test times
  from the shard reports.


## Development cycle 3 (2026-12-12)

**Measured locally** (same machine, same commit, `full_check.sh`; times from the run logs):

| Step per run / shard | Before | With the download cache | Run logs |
|---|---|---|---|
| Test data from the live books (read-only KV downloads + i18n build) | 89 s (c3b, cache off) · 93 s (c3c, cache filling) | **7–8 s** (c3d, c3full: cache warm) | `c3b`, `c3c`, `c3d`, `c3full` |
| Setup until the first test (schema, data, local puts, servers) | ~2 min 15 s | **51–55 s** | same |

How it works:
- `seed_test_data.py` keeps the KV downloads in a private folder **outside** the repository (default `~/.cache/dabei-kv`,
  mode 700) for 20 h (`DABEI_KV_CACHE_HOURS`). The script refuses a folder inside the repository.
- The cache holds only read-only test data from the books KV. No tokens.
- To switch it off: `DABEI_KV_CACHE=`.

What this means for CI (**not measured**, because GitHub Actions is still blocked by billing, ENV-01):
- Each of the 4 regression shards spends ~90 s on this step.
- With `actions/cache` on `~/.cache/dabei-kv` (keyed by the date), ~80 s per shard should go. That is an expectation, not a
  measurement.
- The workflow was **not** changed: it would be an unmeasured claim, and the cache contents (subscriber book data)
  must not end up in a cache that a public fork could read. The authoritative repository is private, so that is
  fine there, but it should be checked when CI runs again.

Other fix: `full_check.sh` refreshes the reader files in an existing books dist. A stale `reader.js` from an interrupted
run made book tests test old code (TST-05).

The 3–5 minute target for the fast gate holds: `fast_check.sh` takes 6–7 s locally. The full regression is still
sharded ×4 (see above). No minutes were bought and no billing setting was changed.
