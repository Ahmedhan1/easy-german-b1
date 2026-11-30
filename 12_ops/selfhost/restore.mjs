// Load a backup (made by the Windows tool or by backup.sh's export) into the local storage.
// Usage: node restore.mjs <backup-folder> [--skip-books] [--keep-db]
// Stop the service first (install.sh does this): two processes must not open the same storage.
import fs from "node:fs";
import path from "node:path";
import { loadEnv, makeMiniflare } from "./lib.mjs";

const dir = path.resolve(process.argv[2] || "");
const has = (f) => process.argv.includes(f);
if (!process.argv[2] || !fs.existsSync(path.join(dir, "manifest.json"))) { console.error("usage: node restore.mjs <backup-folder>  (manifest.json missing)"); process.exit(2); }
const man = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8"));
const env = loadEnv();
const mf = makeMiniflare(env);
await mf.ready;
const log = (...a) => console.log("[restore]", ...a);

// ---- SQL splitting: statements end with ";" outside quotes and comments
export function splitSql(sql) {
  const out = []; let cur = "", q = null;
  for (let i = 0; i < sql.length; i++) {
    const c = sql[i], n = sql[i + 1];
    if (q) { cur += c; if (c === q) { if (n === q) { cur += n; i++; } else q = null; } continue; }
    if (c === "-" && n === "-") { const j = sql.indexOf("\n", i); i = j < 0 ? sql.length : j; cur += "\n"; continue; }
    if (c === "/" && n === "*") { const j = sql.indexOf("*/", i + 2); i = j < 0 ? sql.length : j + 1; continue; }
    if (c === "'" || c === '"' || c === "`") { q = c; cur += c; continue; }
    if (c === "[") { const j = sql.indexOf("]", i); cur += sql.slice(i, j + 1); i = j; continue; }
    if (c === ";") { if (cur.trim()) out.push(cur.trim()); cur = ""; continue; }
    cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

if (man.d1 && !has("--keep-db")) {
  const db = await mf.getD1Database("DB", "site");
  const sql = fs.readFileSync(path.join(dir, man.d1), "utf8");
  const all = splitSql(sql).filter((s) => !/^PRAGMA\b/i.test(s) && !/^\S+\s+\S+\s+"?(_cf_|sqlite_stat)/i.test(s));
  const isSeq = (s) => /^INSERT\s+INTO\s+"?sqlite_sequence/i.test(s);
  const st = all.filter((s) => !isSeq(s)), seq = all.filter(isSeq);
  const old = (await db.prepare("SELECT type, name FROM sqlite_master WHERE type IN ('table','view','trigger') AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%'").all()).results;
  for (const t of old.filter((x) => x.type !== "table")) await db.prepare(`DROP ${t.type.toUpperCase()} IF EXISTS "${t.name}"`).run();
  for (const t of old.filter((x) => x.type === "table")) await db.prepare(`DROP TABLE IF EXISTS "${t.name}"`).run();
  // tables and indexes first, then rows in batches
  const ddl = st.filter((s) => /^CREATE\s/i.test(s)), rows = st.filter((s) => !/^CREATE\s/i.test(s));
  for (const s of ddl.filter((s) => /^CREATE\s+TABLE/i.test(s))) await db.prepare(s).run();
  for (let i = 0; i < rows.length; i += 100) await db.batch(rows.slice(i, i + 100).map((s) => db.prepare(s)));
  for (const s of ddl.filter((s) => !/^CREATE\s+TABLE/i.test(s))) await db.prepare(s).run();
  // AUTOINCREMENT counters, so deleted ids are never handed out again
  for (const s of seq) await db.prepare(s.replace(/^INSERT\s+INTO/i, "INSERT OR REPLACE INTO")).run().catch((e) => log("note: counter not restored:", e.message));
  const n = (await db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE type = 'table'").first()).n;
  log(`database: ${n} tables, ${rows.length} rows`);
}

async function kv(name, binding, worker) {
  const d = path.join(dir, "kv", name), idx = path.join(d, "index.json");
  if (!fs.existsSync(idx)) return log(`kv ${name}: not in backup, skipped`);
  const ns = await mf.getKVNamespace(binding, worker), now = Date.now() / 1000;
  let n = 0, skipped = 0;
  for (const k of JSON.parse(fs.readFileSync(idx, "utf8"))) {
    if (k.exp && k.exp < now + 60) { skipped++; continue; }
    const v = fs.readFileSync(path.join(d, k.f));
    await ns.put(k.n, v, { ...(k.exp ? { expiration: k.exp } : {}), ...(k.meta ? { metadata: k.meta } : {}) });
    n++;
  }
  log(`kv ${name}: ${n} keys${skipped ? ` (${skipped} expired skipped)` : ""}`);
}
await kv("LIC", "LIC", "site");
if (!has("--skip-books")) await kv("BOOKS", "BOOKS", "books");

{
  const d = path.join(dir, "r2", "dabei-uploads"), idx = path.join(d, "index.json");
  if (fs.existsSync(idx)) {
    const b = await mf.getR2Bucket("UPLOADS", "site"); let n = 0;
    for (const o of JSON.parse(fs.readFileSync(idx, "utf8"))) {
      await b.put(o.k, fs.readFileSync(path.join(d, o.f)), { httpMetadata: o.ct ? { contentType: o.ct } : undefined, customMetadata: o.meta || undefined });
      n++;
    }
    log(`files (R2): ${n}`);
  }
}

// the website's "books" link points to the books on this server
if (env.BOOKS_PUBLIC_URL) {
  const db = await mf.getD1Database("DB", "site");
  const r = await db.prepare("SELECT value FROM settings WHERE key = 'links'").first().catch(() => null);
  const v = { ...(r ? JSON.parse(r.value) : {}), books: env.BOOKS_PUBLIC_URL };
  await db.prepare("INSERT INTO settings (key, value) VALUES ('links', ?1) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(JSON.stringify(v)).run();
  log("books link:", env.BOOKS_PUBLIC_URL);
}
await mf.dispose();
log("done");
