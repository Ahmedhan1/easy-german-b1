// Command line entry for the scheduled daily backup (backup.bat). Keeps the newest 10 backups;
// the books content is copied from the previous backup on weekdays and fetched fresh on Fridays.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as cf from "./cf.mjs";

const BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BACKUPS = path.join(BASE, "backups"), LOG = path.join(BACKUPS, "backup-log.txt");
fs.mkdirSync(BACKUPS, { recursive: true });
const log = (m) => { const l = `${new Date().toISOString()} ${m}`; console.log(l); fs.appendFileSync(LOG, l + "\n"); };
let token = process.env.CLOUDFLARE_API_TOKEN;
try { token = token || JSON.parse(fs.readFileSync(path.join(BASE, "data", "config.json"), "utf8")).cfToken; } catch {}
if (process.argv[2] !== "backup") { console.log("usage: node ops/cli.mjs backup"); process.exit(2); }
if (!token) { log("no saved Cloudflare token: open start.bat, save the token, then try again"); process.exit(1); }
try {
  const prev = new Date().getDay() !== 5 ? cf.listBackups(BACKUPS)[0] : null;
  const r = await cf.backup(token, BACKUPS, { skipBooksFrom: prev && prev.dir, log });
  log("OK " + r.dir);
  for (const old of cf.listBackups(BACKUPS).slice(10)) { fs.rmSync(old.dir, { recursive: true, force: true }); log("removed old " + old.name); }
} catch (e) { log("FAILED " + e.message); process.exit(1); }
