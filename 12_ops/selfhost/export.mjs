// Write a backup of this server in the same format as the Windows tool's Cloudflare backup,
// so it can be restored on any other server with restore.mjs.
// Usage: node export.mjs <out-folder>   (stop the service first, backup.sh does this)
import fs from "node:fs";
import path from "node:path";
import { loadEnv, makeMiniflare } from "./lib.mjs";

const out = path.resolve(process.argv[2] || "");
if (!process.argv[2]) { console.error("usage: node export.mjs <out-folder>"); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const mf = makeMiniflare(loadEnv());
await mf.ready;
const man = { format: 1, source: "selfhost", created: new Date().toISOString(), counts: {} };
const pad = (i) => String(i).padStart(6, "0") + ".bin";

const lit = (v) => v === null || v === undefined ? "NULL" : typeof v === "number" ? (Number.isFinite(v) ? String(v) : "NULL")
  : v instanceof ArrayBuffer || ArrayBuffer.isView(v) ? "X'" + Buffer.from(v instanceof ArrayBuffer ? v : v.buffer).toString("hex") + "'"
  : "'" + String(v).replace(/'/g, "''") + "'";
{
  const db = await mf.getD1Database("DB", "site");
  const objs = (await db.prepare("SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' ORDER BY CASE type WHEN 'table' THEN 0 ELSE 1 END").all()).results;
  const lines = ["PRAGMA defer_foreign_keys=TRUE;"]; let rows = 0;
  for (const o of objs.filter((o) => o.type === "table")) {
    lines.push(o.sql + ";");
    let off = 0;
    for (;;) {
      const r = (await db.prepare(`SELECT * FROM "${o.name}" LIMIT 500 OFFSET ${off}`).all()).results;
      for (const row of r) lines.push(`INSERT INTO "${o.name}" (${Object.keys(row).map((k) => `"${k}"`).join(",")}) VALUES(${Object.values(row).map(lit).join(",")});`);
      rows += r.length; off += r.length;
      if (r.length < 500) break;
    }
  }
  for (const o of objs.filter((o) => o.type !== "table")) lines.push(o.sql + ";");
  fs.mkdirSync(path.join(out, "d1"), { recursive: true });
  fs.writeFileSync(path.join(out, "d1", "dabei.sql"), lines.join("\n") + "\n");
  man.d1 = "d1/dabei.sql"; man.counts.d1_rows = rows;
}
for (const [name, binding, worker] of [["LIC", "LIC", "site"], ["BOOKS", "BOOKS", "books"]]) {
  const ns = await mf.getKVNamespace(binding, worker), d = path.join(out, "kv", name);
  fs.mkdirSync(path.join(d, "v"), { recursive: true });
  const idx = []; let cursor;
  do {
    const l = await ns.list({ cursor, limit: 1000 });
    for (const k of l.keys) {
      const v = await ns.get(k.name, "arrayBuffer"); if (v === null) continue;
      const f = "v/" + pad(idx.length + 1); fs.writeFileSync(path.join(d, f), Buffer.from(v));
      idx.push({ n: k.name, f, ...(k.expiration ? { exp: k.expiration } : {}), ...(k.metadata ? { meta: k.metadata } : {}) });
    }
    cursor = l.list_complete ? null : l.cursor;
  } while (cursor);
  fs.writeFileSync(path.join(d, "index.json"), JSON.stringify(idx));
  man.counts["kv_" + name] = idx.length;
}
{
  const b = await mf.getR2Bucket("UPLOADS", "site"), d = path.join(out, "r2", "dabei-uploads");
  fs.mkdirSync(path.join(d, "o"), { recursive: true });
  const idx = []; let cursor;
  do {
    const l = await b.list({ cursor, limit: 1000, include: ["httpMetadata", "customMetadata"] });
    for (const o of l.objects) {
      const g = await b.get(o.key); if (!g) continue;
      const f = "o/" + pad(idx.length + 1); fs.writeFileSync(path.join(d, f), Buffer.from(await g.arrayBuffer()));
      idx.push({ k: o.key, f, ct: (o.httpMetadata || {}).contentType || "", meta: o.customMetadata || {} });
    }
    cursor = l.truncated ? l.cursor : null;
  } while (cursor);
  fs.writeFileSync(path.join(d, "index.json"), JSON.stringify(idx));
  man.counts.r2 = idx.length;
}
fs.writeFileSync(path.join(out, "manifest.json"), JSON.stringify(man, null, 2));
await mf.dispose();
console.log("[export]", out, JSON.stringify(man.counts));
