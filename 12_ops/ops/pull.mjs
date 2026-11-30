// Runs ON THE NEW SERVER: takes the backup straight from Cloudflare (much faster than uploading
// it from home). The token is read from stdin and never written to disk.
// Usage: echo "$TOKEN" | node pull.mjs <out-root>
import { backup } from "./cf.mjs";
import readline from "node:readline";

const out = process.argv[2];
const rl = readline.createInterface({ input: process.stdin });
const token = await new Promise((res) => rl.once("line", (l) => { rl.close(); res(l.trim()); }));
if (!token) { console.log("DABEI_FAIL step=pull: no token"); process.exit(1); }
try {
  const r = await backup(token, out, { log: (m) => console.log(m), progress: (n, d, t) => { if (d % 200 === 0) console.log(`   ${n}: ${d}/${t}`); } });
  console.log("DABEI_BACKUP " + r.dir);
} catch (e) { console.log("DABEI_FAIL step=pull: " + e.message); process.exit(1); }
