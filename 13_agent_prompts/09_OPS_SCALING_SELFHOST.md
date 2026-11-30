# TASK: Operations, scaling, backups and moving to the owner's own server

**Read `01_MASTER_HANDOVER.md` first.**

## What exists (tested end to end)

`12_ops/` is a Windows tool. `start.bat` opens a local control panel in the browser. Its parts:

| File | What it does |
|---|---|
| `ops/cf.mjs` | Read-only Cloudflare backup: D1 export, KV LIC + BOOKS, R2 objects, the code tarball from the public deploy repo. Also token check and DNS switch |
| `ops/deploy.mjs` | SSH (ssh2, pure JS): inspects the server, uploads the program and the data, runs `selfhost/install.sh`, HTTPS kick after DNS, health checks, server → PC export |
| `ops/app.mjs`, `ops/ui.html` | The local panel. Bound to 127.0.0.1; every call needs the random token of the run |
| `ops/hosting.mjs` | Hosting advisor for Egyptian payment methods (Fawry, Vodafone Cash, InstaPay). The prices carry a "checked" date and must be re-checked |
| `selfhost/` | Runs the **same** `_worker.js` and books `worker.js` on Linux with Miniflare. Local D1/KV/R2 live in `/opt/dabei/data` |

More `selfhost/` details:
- `static.mjs` serves files the way Pages does: pretty URLs, `_headers`, 404.
- Caddy provides HTTPS, systemd runs the `dabei` service, and cron makes a daily backup.
- `restore.mjs` and `export.mjs` use the same backup format as the Cloudflare backup.
- `install.sh` has two steps: `prepare` (Node 22, Caddy) and `deploy <backup>`. It is idempotent, and it saves a safety copy before it replaces data.

Modes of the move:
- **direct**: the server pulls the data from Cloudflare;
- **upload**: from a local backup;
- **code**: update the code only, from GitHub.

When self-hosted, the capacity panel shows the server's disk (`SELF_HOSTED` and the `HOST` binding).

## Rules

- Never run a move, a DNS switch or a server change for the owner unless they asked for it.
  - The tool is built so **they** press the buttons.
  - If you operate it yourself, confirm every step in Arabic.
- Never store server passwords.
  - Secrets go only into `/opt/dabei/.env` (chmod 600) on the server.
  - The Cloudflare token is stored locally only if the owner ticks "save".
- Keep the backup format stable (`manifest.json`, `d1/dabei.sql`, `kv/<NS>/index.json + v/*.bin`, `r2/dabei-uploads/index.json + o/*.bin`, `code/dabei-deutsch.tar.gz`). The Windows tool, `restore.mjs`, `export.mjs` and `install.sh` all depend on it.
- After any change to `_worker.js` or the books Worker, also check that the self-hosted version still works. Start `selfhost/server.mjs` with `DABEI_TEST=1` and a restored backup, and run the test suite with `BASE` pointing at it. Remember the Host and Origin routes; see `lib.mjs`.

## Typical tasks

1. **Keep the hosting data fresh.** Re-check the providers' payment methods and prices (official sites), update `hosting.mjs` and its `CHECKED` date, and cite the sources to the owner.
2. **Scale on Cloudflare.**
   - Watch the capacity panel and the alarms. Reduce Worker requests: more static files, caching, fewer API polls.
   - Explain the options to the owner in Arabic, with numbers: Groq paid tier, a second key, Resend plan, Workers Paid.
3. **Self-hosted operations.**
   - Updates go through "تحديث الكود بس" (code only) after pushing to the deploy repo.
   - Restore drill: weekly archive first, then the daily on top.
   - Disk alarms.
   - OS updates: `apt-get upgrade` in a quiet hour, then a health check.
4. **Move between servers**: "نزّل نسخة من السيرفر" (download a copy from the server), then "نقل كامل من نسخة على جهازي" (full move from a backup on my computer) to the new server, then DNS, then "فعّل HTTPS" (enable HTTPS).
5. **Monitoring** (optional, free): an external uptime check (for example UptimeRobot free) on `/api/config` and the books domain. Ask before creating accounts.

## Testing changes to the tool

- Create a local sshd test target (Ubuntu 24.04): port 2222, root password login, inside your own container only.
- Run `inspect`, `deploy` (upload, direct and code), `httpsKick`, `pullServerBackup`.
- Do a browser test over HTTPS with Caddy `tls internal` (set `TLS_MODE=internal` in `install.env`) and host-resolver rules.
- Also drive the UI with Playwright (`ops/ui.html`).
- After changes, rebuild `12_ops/dabei-ops-windows.zip` (exclude `data/`, `backups/`, `runtime/` and `selfhost/node_modules`; include the root `node_modules` with ssh2).
- Batch files must stay ASCII with CRLF line endings.
