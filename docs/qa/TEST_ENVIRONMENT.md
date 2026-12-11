# Test environment

| | Local (this QA round) | CI ("Check and deploy", deploy = none) |
|---|---|---|
| Machine | Linux container, 4 CPU, Node 22, Python 3, Chromium + Playwright 1.63 (pre-installed) | ubuntu-latest, Node 22, Playwright 1.63.0, axe-core 4.14.1 |
| Site | `wrangler pages dev` on 127.0.0.1:8788 with local D1/R2/KV (`10_platform/.wrangler/state`), `.dev.vars` with local-only secrets, `AI_MOCK=1`, `MAIL_MOCK=1` | same, via `12_ops/check/full_check.sh` |
| Books | **not available** (needs `CLOUDFLARE_API_TOKEN` to copy two books from the live KV, read-only) | band 2 + band 21 copied read-only into the local KV |
| Accounts | synthetic only (`*@example.com`, admin password `local-test-pass-123`, preview account) | same |
| Network | sandbox blocks Google (sign-in script), Turnstile, YouTube thumbnails, books.dabeideutsch.com | open |
| Audio checks | Whisper `small` (faster-whisper, CPU int8) over the MP3 files; Piper voices downloadable | — |

Commands:

```
bash 12_ops/check/full_check.sh --no-books --only "levelexam mockexam"   # site tests, no token
node --no-warnings 10_platform/tests/audio_refs.mjs                      # audio references, no server
DUMP=/tmp/s.json node --no-warnings 10_platform/tests/audio_refs.mjs && python3 10_platform/tools/exam_audio_qa.py /tmp/s.json /tmp/qa.csv
```

Known environment effects (not application failures): "gis is not defined" page errors from Google's script, Turnstile console errors, missing YouTube thumbnails. Several admin logins in parallel trip the login rate limit: run browser tests one at a time.

Production is never touched by these tests.
