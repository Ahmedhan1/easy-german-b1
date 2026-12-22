// Disaster recovery to a second Cloudflare account (docs/ops/DR_RUNBOOK.md). Run by .github/workflows/dr.yml.
//   node 12_ops/dr/dr.mjs check                 both tokens can do what is needed (prints permissions only)
//   node 12_ops/dr/dr.mjs ensure                backup account: buckets, D1, KV namespaces, Pages project (created once)
//   node 12_ops/dr/dr.mjs backup [--books]      D1 dump + KV (LIC; BOOKS weekly or --books) → private bucket dabei-dr;
//                                               R2 uploads mirrored file by file (with their metadata) → dabei-uploads
//   node 12_ops/dr/dr.mjs mirror-kv [--cap N]   latest KV dumps → the standby KV namespaces (changed keys only, ≤ N writes)
//   node 12_ops/dr/dr.mjs restore-prep [--max-rows N]  latest D1 dump → $OUT/restore.sql + an empty standby D1
//   node 12_ops/dr/dr.mjs verify                standby D1 row counts = the dump's, R2 mirror complete
//   node 12_ops/dr/dr.mjs config                writes the standby wrangler configs (site + books) into $OUT
// Env: CLOUDFLARE_API_TOKEN (primary, read), BK_TOKEN + BK_ACCOUNT (backup account), OUT (work dir).
// Reads the primary account only. Writes only to the backup account. Never prints a token, a value or student data:
// the logs of this public repository show counts and names only.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { client, IDS, pool } from "../ops/cf.mjs";
import { r2s3, s3Keys } from "./s3.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = process.env.OUT || path.join(HERE, "..", "..", "out", "dr"); fs.mkdirSync(OUT, { recursive: true });
const [cmd, ...argv] = process.argv.slice(2);
const flag = (n) => argv.includes("--" + n), opt = (n, d) => { const i = argv.indexOf("--" + n); return i >= 0 ? argv[i + 1] : d; };
const PA = IDS.account, BA = process.env.BK_ACCOUNT;
const P = client(process.env.CLOUDFLARE_API_TOKEN || ""), B = client(process.env.BK_TOKEN || "");
const DR = "dabei-dr", UP = "dabei-uploads", PROJECT = "dabei-standby", BOOKS_WORKER = "dabei-books-standby";
const KVT = { LIC: "dabei-LIC", BOOKS: "dabei-BOOKS" };
const log = (...a) => console.log("[dr]", ...a);
const summary = (s) => { if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, s + "\n"); };
const day = new Date().toISOString().slice(0, 10);
const gz = (b) => zlib.gzipSync(b, { level: 9 }), gunz = (b) => zlib.gunzipSync(b);
const keyPath = (k) => k.split("/").map(encodeURIComponent).join("/");
const need = () => { if (!process.env.BK_TOKEN || !BA) { log("BK_TOKEN / BK_ACCOUNT missing: add the GitHub secrets CF_BACKUP_API_TOKEN and CF_BACKUP_ACCOUNT_ID"); process.exit(3); } };

// ---------------- backup-account objects through the REST API (small files: dumps, manifests)
async function bkPut(key, buf, ct = "application/octet-stream") {
  const r = await B.raw(`/accounts/${BA}/r2/buckets/${DR}/objects/${keyPath(key)}`, { method: "PUT", body: buf, headers: { "Content-Type": ct } });
  if (!r.ok) throw new Error(`put ${key}: HTTP ${r.status}`);
}
async function bkGet(key) {
  const r = await B.raw(`/accounts/${BA}/r2/buckets/${DR}/objects/${keyPath(key)}`);
  if (r.status === 404) return null; if (!r.ok) throw new Error(`get ${key}: HTTP ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
}
async function list(c, acc, bucket, prefix = "") {
  const out = []; let cursor = null;
  do {
    const j = await c.get(`/accounts/${acc}/r2/buckets/${bucket}/objects?per_page=1000${prefix ? "&prefix=" + encodeURIComponent(prefix) : ""}${cursor ? "&cursor=" + encodeURIComponent(cursor) : ""}`);
    out.push(...(j.result || [])); const ri = j.result_info || {}; cursor = ri.is_truncated ? ri.cursor : null;
  } while (cursor);
  return out;
}
async function ids() {
  const f = path.join(OUT, "ids.json");
  if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, "utf8"));
  return ensure(false);
}

// ---------------- check
async function check() {
  need(); const res = [];
  const t = async (label, fn) => { try { await fn(); res.push(["ok", label]); } catch (e) { res.push(["FAIL", `${label}: ${String(e.message).slice(0, 120)}`]); } };
  await t("primary: D1 read", () => P.get(`/accounts/${PA}/d1/database/${IDS.d1}`));
  await t("primary: KV read", () => P.get(`/accounts/${PA}/storage/kv/namespaces/${IDS.kv.LIC}/keys?limit=10`));
  await t("primary: R2 read", () => P.get(`/accounts/${PA}/r2/buckets/${IDS.r2}/objects?per_page=1`));
  await t("backup: account", () => B.get(`/accounts/${BA}`));
  await t("backup: token id (for R2 S3 keys)", async () => { await tokenId(); });
  await t("backup: R2", () => B.get(`/accounts/${BA}/r2/buckets`));
  await t("backup: D1", () => B.get(`/accounts/${BA}/d1/database?per_page=5`));
  await t("backup: KV", () => B.get(`/accounts/${BA}/storage/kv/namespaces?per_page=5`));
  await t("backup: Pages", () => B.get(`/accounts/${BA}/pages/projects`));
  await t("backup: Workers", () => B.get(`/accounts/${BA}/workers/scripts`));
  for (const [s, l] of res) log(s, l);
  summary("### DR token check\n" + res.map(([s, l]) => `- ${s === "ok" ? "✅" : "❌"} ${l}`).join("\n"));
  if (res.some(([s]) => s !== "ok")) process.exit(1);
}
let _tid = null;
async function tokenId() {
  if (_tid) return _tid;
  for (const u of [`/user/tokens/verify`, `/accounts/${BA}/tokens/verify`]) {
    try { const j = await B.get(u); if (j.result && j.result.id) return (_tid = j.result.id); } catch {}
  }
  throw new Error("cannot read the backup token's id (tokens/verify)");
}

// ---------------- ensure (create once, idempotent)
async function ensure(print = true) {
  need(); const o = {};
  const buckets = ((await B.get(`/accounts/${BA}/r2/buckets`)).result.buckets || []).map((b) => b.name);
  for (const b of [DR, UP]) if (!buckets.includes(b)) { await B.post(`/accounts/${BA}/r2/buckets`, { json: { name: b } }); log("created bucket", b); }
  let d1 = ((await B.get(`/accounts/${BA}/d1/database?name=dabei`)).result || []).find((d) => d.name === "dabei");
  if (!d1) { d1 = (await B.post(`/accounts/${BA}/d1/database`, { json: { name: "dabei" } })).result; log("created D1 dabei"); }
  o.d1 = d1.uuid;
  const ns = (await B.get(`/accounts/${BA}/storage/kv/namespaces?per_page=100`)).result || [];
  o.kv = {};
  for (const [k, title] of Object.entries(KVT)) {
    let n = ns.find((x) => x.title === title);
    if (!n) { n = (await B.post(`/accounts/${BA}/storage/kv/namespaces`, { json: { title } })).result; log("created KV", title); }
    o.kv[k] = n.id;
  }
  let pr = null; try { pr = (await B.get(`/accounts/${BA}/pages/projects/${PROJECT}`)).result; } catch {}
  if (!pr) { pr = (await B.post(`/accounts/${BA}/pages/projects`, { json: { name: PROJECT, production_branch: "main" } })).result; log("created Pages project", PROJECT); }
  o.site = "https://" + pr.subdomain;
  let sub = null; try { sub = (await B.get(`/accounts/${BA}/workers/subdomain`)).result.subdomain; } catch {}
  for (let i = 0; !sub && i < 4; i++) {   // a new account has no workers.dev name yet: the standby books Worker needs one
    const want = i ? `dabei-standby-${crypto.randomBytes(3).toString("hex")}` : "dabei-standby";
    try { sub = (await B.put(`/accounts/${BA}/workers/subdomain`, { json: { subdomain: want } })).result.subdomain; log("created workers.dev name", sub); } catch (e) { log("workers.dev name", want, "not available:", String(e.message || e).slice(0, 120)); }
  }
  o.books = sub ? `https://${BOOKS_WORKER}.${sub}.workers.dev` : null;
  fs.writeFileSync(path.join(OUT, "ids.json"), JSON.stringify(o, null, 2));
  if (print) { log("standby site", o.site, "| books", o.books || "(workers.dev subdomain not set yet)"); summary(`### Standby\n- site: ${o.site}\n- books: ${o.books || "workers.dev subdomain not set yet"}`); }
  return o;
}

// ---------------- backup
async function d1Dump() {
  let r = await P.post(`/accounts/${PA}/d1/database/${IDS.d1}/export`, { json: { output_format: "polling" } });
  const bm = r.result.at_bookmark;
  for (let i = 0; r.result.status !== "complete"; i++) {
    if (r.result.status === "error" || i > 150) throw new Error("D1 export failed");
    await new Promise((x) => setTimeout(x, 2000));
    r = await P.post(`/accounts/${PA}/d1/database/${IDS.d1}/export`, { json: { output_format: "polling", current_bookmark: bm } });
  }
  const sql = await (await fetch(r.result.result.signed_url)).text();
  if (!/CREATE TABLE/i.test(sql)) throw new Error("D1 export looks empty");
  return sql;
}
export function tableCounts(sql) {
  const c = {};
  for (const m of sql.matchAll(/^INSERT INTO "?([A-Za-z0-9_]+)"?/gm)) c[m[1]] = (c[m[1]] || 0) + 1;
  for (const m of sql.matchAll(/^CREATE TABLE (?:IF NOT EXISTS )?"?([A-Za-z0-9_]+)"?/gim)) c[m[1]] = c[m[1]] || 0;
  return c;
}
// KV dumps are JSON lines in gzip parts of about 48 MB: a whole namespace in one string is over the JS string limit
const PART = 48 * 1024 * 1024;
let S3 = null;
const s3c = async () => S3 || (S3 = r2s3(BA, s3Keys(await tokenId(), process.env.BK_TOKEN)));
async function bkPutBig(key, buf, ct) {
  const w = await (await s3c()).put(DR, key, buf, { contentType: ct });
  if (!w.ok) throw new Error(`put ${key}: HTTP ${w.status}`);
}
// «backup:» keys (old copies of book files kept before an edit) stay in production: the standby does not need them
async function kvDump(name, prefixes) {
  const id = IDS.kv[name], keys = []; let cursor = null;
  do {
    const j = await P.get(`/accounts/${PA}/storage/kv/namespaces/${id}/keys?limit=1000${cursor ? "&cursor=" + encodeURIComponent(cursor) : ""}`);
    keys.push(...j.result.filter((k) => !k.name.startsWith("backup:"))); cursor = j.result_info && j.result_info.cursor;
  } while (cursor);
  const parts = []; let lines = [], size = 0, n = 0;
  const flush = async () => {
    if (!lines.length) return;
    const b = gz(Buffer.from(lines.join("\n") + "\n")), nm = `part-${String(parts.length + 1).padStart(4, "0")}.jsonl.gz`;
    for (const p of prefixes) await bkPutBig(`${p}/kv-${name}/${nm}`, b, "application/gzip");
    parts.push({ name: nm, keys: lines.length, bytes: b.length }); lines = []; size = 0;
  };
  for (let i = 0; i < keys.length; i += 200) {
    const batch = keys.slice(i, i + 200), out = new Array(batch.length);
    await pool(batch.map((k, j) => async () => {
      const r = await P.raw(`/accounts/${PA}/storage/kv/namespaces/${id}/values/${encodeURIComponent(k.name)}`);
      if (r.status === 404) return; if (!r.ok) throw new Error(`KV ${name}: HTTP ${r.status}`);
      out[j] = { n: k.name, v: Buffer.from(await r.arrayBuffer()).toString("base64"), ...(k.expiration ? { exp: k.expiration } : {}), ...(k.metadata ? { meta: k.metadata } : {}) };
    }), 4);
    for (const e of out) if (e) {   // flushed inside the batch: 200 large book files together are over the JS string limit
      const l = JSON.stringify(e); if (size && size + l.length > PART) await flush();
      lines.push(l); size += l.length; n++;
    }
  }
  await flush();
  const idx = Buffer.from(JSON.stringify({ name, keys: n, parts }));
  for (const p of prefixes) {
    await bkPut(`${p}/kv-${name}.parts.json`, idx, "application/json");
    const keep = new Set(parts.map((x) => `${p}/kv-${name}/${x.name}`));
    for (const o of await list(B, BA, DR, `${p}/kv-${name}/`)) if (!keep.has(o.key)) await B.raw(`/accounts/${BA}/r2/buckets/${DR}/objects/${keyPath(o.key)}`, { method: "DELETE" });
  }
  return { keys: n, parts: parts.length, bytes: parts.reduce((a, x) => a + x.bytes, 0) };
}
async function mirrorR2() {
  const src = await list(P, PA, IDS.r2), dst = new Map((await list(B, BA, UP)).map((o) => [o.key, o]));
  const s3 = await s3c();
  const todo = src.filter((o) => { const d = dst.get(o.key); return !d || +d.size !== +o.size || (o.etag && d.etag && String(d.etag).replace(/"/g, "") !== String(o.etag).replace(/"/g, "")); });
  let done = 0, bytes = 0, failed = 0;
  await pool(todo.map((o) => async () => {
    const r = await P.raw(`/accounts/${PA}/r2/buckets/${IDS.r2}/objects/${keyPath(o.key)}`);
    if (r.status === 404) return; if (!r.ok) throw new Error(`R2 read: HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    const w = await s3.put(UP, o.key, buf, { contentType: (o.http_metadata || {}).contentType, meta: o.custom_metadata || {} });
    if (!w.ok) { failed++; if (failed <= 3) log(`R2 write failed: HTTP ${w.status}`); return; }
    done++; bytes += buf.length;
  }), 4);
  if (failed) throw new Error(`${failed} files could not be copied to the backup bucket`);
  const index = src.map((o) => ({ k: o.key, s: +o.size, e: o.etag, ct: (o.http_metadata || {}).contentType || "", meta: o.custom_metadata || {} }));
  return { total: src.length, copied: done, bytes, index };
}
async function backup() {
  need(); await ensure(false);
  const man = { created: new Date().toISOString(), day, counts: {}, bytes: {} };
  const sql = await d1Dump(), sqlGz = gz(Buffer.from(sql));
  man.tables = tableCounts(sql); man.counts.d1_rows = Object.values(man.tables).reduce((a, b) => a + b, 0); man.bytes.d1 = sql.length;
  man.sha256 = { d1: crypto.createHash("sha256").update(sql).digest("hex") };
  await bkPut(`daily/${day}/d1.sql.gz`, sqlGz, "application/gzip"); await bkPut(`latest/d1.sql.gz`, sqlGz, "application/gzip");
  log(`D1: ${Object.keys(man.tables).length} tables, ${man.counts.d1_rows} rows`);
  // licences: a copy per day; book files (course content, not student data): latest only, to stay inside the free 10 GB
  const names = ["LIC", ...(flag("books") || !(await bkGet("latest/kv-BOOKS.parts.json")) ? ["BOOKS"] : [])];
  for (const n of names) {
    const d = await kvDump(n, n === "LIC" ? [`daily/${day}`, "latest"] : ["latest"]);
    man.counts["kv_" + n] = d.keys; man.bytes["kv_" + n] = d.bytes; log(`KV ${n}: ${d.keys} keys in ${d.parts} part(s)`);
  }
  const r2 = await mirrorR2();
  man.counts.r2 = r2.total; man.counts.r2_copied = r2.copied; man.bytes.r2_copied = r2.bytes;
  await bkPut(`daily/${day}/r2-index.json.gz`, gz(Buffer.from(JSON.stringify(r2.index))), "application/gzip");
  log(`R2: ${r2.total} files, ${r2.copied} copied now`);
  const m = Buffer.from(JSON.stringify(man, null, 2));
  await bkPut(`daily/${day}/manifest.json`, m, "application/json"); await bkPut(`latest/manifest.json`, m, "application/json");
  // keep 35 days of daily copies
  const old = (await list(B, BA, DR, "daily/")).filter((o) => { const d = o.key.split("/")[1]; return d && Date.parse(d) < Date.now() - 35 * 864e5; });
  for (const o of old) await B.raw(`/accounts/${BA}/r2/buckets/${DR}/objects/${keyPath(o.key)}`, { method: "DELETE" });
  summary(`### Backup ${day}\n- D1: ${Object.keys(man.tables).length} tables, ${man.counts.d1_rows} rows\n- KV: ${names.map((n) => `${n} ${man.counts["kv_" + n]}`).join(", ")}\n- R2: ${r2.total} files (${r2.copied} copied now)\n- old daily copies removed: ${old.length}`);
}

// ---------------- KV mirror (free plan: 1,000 KV writes a day per account → changed keys only, capped)
export const kvHash = (e) => crypto.createHash("sha256").update(e.v + "|" + (e.exp || "") + "|" + JSON.stringify(e.meta || null)).digest("hex").slice(0, 32);
export function kvPlan(dump, state, now = Date.now() / 1000) {
  const want = new Map(), put = [], del = [];
  for (const e of dump) {
    if (e.exp && e.exp < now + 120) continue;   // expired or about to: not worth a write
    const h = kvHash(e);
    want.set(e.n, h); if (state[e.n] !== h) put.push({ ...e, h });
  }
  for (const k of Object.keys(state)) if (!want.has(k)) del.push(k);
  return { put, del };
}
export function bulkChunks(put, keys = 100, bytes = 40e6) {
  const out = []; let cur = [], size = 0;
  for (const e of put) { const n = (e.v || "").length + 1000; if (cur.length && (cur.length >= keys || size + n > bytes)) { out.push(cur); cur = []; size = 0; } cur.push(e); size += n; }
  if (cur.length) out.push(cur); return out;
}
async function mirrorKv() {
  need(); const I = await ids(); const rep = [], now = Date.now() / 1000;
  // the free write limit is per account per UTC day, so count the writes of every run of the day
  const usedKey = `state/kv-writes-${day}.json`, used = JSON.parse((await bkGet(usedKey)) || '{"n":0}');
  let cap = Math.max(0, +opt("cap", 900) - used.n); const cap0 = cap;
  for (const n of ["LIC", "BOOKS"]) {   // LIC first: licences matter more than book files
    const pl = await bkGet(`latest/kv-${n}.parts.json`); if (!pl) { rep.push(`${n}: no dump yet`); continue; }
    const sk = `state/kv-${n}.json`, st = JSON.parse((await bkGet(sk)) || "{}"), want = new Set();
    let w = 0, todo = 0;
    const save = () => bkPut(sk, Buffer.from(JSON.stringify(st)), "application/json");
    for (const p of JSON.parse(pl).parts) {   // one part in memory at a time
      const raw = await bkGet(`latest/kv-${n}/${p.name}`); if (!raw) throw new Error(`KV ${n}: part ${p.name} missing`);
      const entries = gunz(raw).toString("utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
      for (const e of entries) if (!(e.exp && e.exp < now + 120)) want.add(e.n);
      const { put } = kvPlan(entries, st, now); todo += put.length;
      for (const group of bulkChunks(put)) {   // a bulk request holds 100 keys and stays well below the 100 MB body limit (HTTP 413)
        if (cap <= 0) break; const chunk = group.slice(0, cap);
        await B.put(`/accounts/${BA}/storage/kv/namespaces/${I.kv[n]}/bulk`, { json: chunk.map((e) => ({ key: e.n, value: e.v, base64: true, ...(e.exp ? { expiration: e.exp } : {}), ...(e.meta ? { metadata: e.meta } : {}) })) });
        for (const e of chunk) st[e.n] = e.h; cap -= chunk.length; w += chunk.length;
        await save();
      }
    }
    const del = Object.keys(st).filter((k) => !want.has(k)); todo += del.length;
    for (let i = 0; i < del.length && cap > 0; i += 100) {
      const chunk = del.slice(i, i + Math.min(100, cap));
      await B.post(`/accounts/${BA}/storage/kv/namespaces/${I.kv[n]}/bulk/delete`, { json: chunk });
      for (const k of chunk) delete st[k]; cap -= chunk.length; w += chunk.length;
      await save();
    }
    const left = todo - w;
    rep.push(`${n}: ${w} written, ${left} left for the next run${left ? " (free KV write limit)" : " – in step"}`);
  }
  used.n += cap0 - cap; await bkPut(usedKey, Buffer.from(JSON.stringify(used)), "application/json");
  rep.push(`writes today: ${used.n} of ${+opt("cap", 900)}`);
  rep.forEach((l) => log("KV mirror", l)); summary("### KV mirror\n" + rep.map((l) => "- " + l).join("\n"));
}

// ---------------- D1 restore into the standby database
async function q(I, sql) { return (await B.post(`/accounts/${BA}/d1/database/${I.d1}/query`, { json: { sql } })).result; }
async function restorePrep() {
  need(); const I = await ids(); const raw = await bkGet("latest/d1.sql.gz"); if (!raw) throw new Error("no D1 dump in the backup bucket yet");
  const sql = gunz(raw).toString("utf8"), rows = (sql.match(/^INSERT /gm) || []).length, max = +opt("max-rows", 90000);
  if (rows > max && !flag("force")) {   // D1 free plan: 100,000 rows written a day per account
    log(`dump has ${rows} rows: more than ${max} (free D1 write limit a day) – restore skipped; run with --force on a paid plan or in an emergency`);
    summary(`### D1 restore skipped: ${rows} rows > ${max} (free daily write limit)`); fs.writeFileSync(path.join(OUT, "restore.skip"), String(rows)); return;
  }
  const tabs = (await q(I, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%'"))[0].results.map((r) => r.name);
  if (tabs.length) await q(I, "PRAGMA defer_foreign_keys = on; " + tabs.map((t) => `DROP TABLE IF EXISTS "${t}";`).join(" "));
  try { await q(I, "DELETE FROM sqlite_sequence"); } catch {}
  fs.writeFileSync(path.join(OUT, "restore.sql"), sql);
  fs.writeFileSync(path.join(OUT, "wrangler.d1.toml"), `name = "dr-restore"\ncompatibility_date = "2025-06-01"\n[[d1_databases]]\nbinding = "DB"\ndatabase_name = "dabei"\ndatabase_id = "${I.d1}"\n`);
  log(`standby D1 emptied (${tabs.length} tables); restore.sql has ${rows} rows`);
}
async function verify() {
  need(); const I = await ids(); const rep = []; let bad = 0;
  const man = JSON.parse((await bkGet("latest/manifest.json")) || "null"); if (!man) throw new Error("no manifest yet");
  if (fs.existsSync(path.join(OUT, "restore.skip"))) rep.push("D1: restore skipped (row limit), not compared");
  else {
    for (const [t, n] of Object.entries(man.tables)) {
      let got = -1; try { got = (await q(I, `SELECT COUNT(*) AS n FROM "${t}"`))[0].results[0].n; } catch {}
      if (got !== n) { bad++; rep.push(`D1 ${t}: standby ${got} ≠ dump ${n}`); }
    }
    if (!bad) rep.push(`D1: all ${Object.keys(man.tables).length} tables match the dump (${man.counts.d1_rows} rows)`);
  }
  const n = (await list(B, BA, UP)).length; if (n < man.counts.r2) { bad++; rep.push(`R2: standby ${n} < primary ${man.counts.r2}`); } else rep.push(`R2: ${n} files in the standby bucket (primary ${man.counts.r2})`);
  rep.forEach((l) => log("verify", l)); summary("### Standby check\n" + rep.map((l) => "- " + l).join("\n"));
  if (bad) process.exit(1);
}

// ---------------- standby configs (same code, the backup account's resources, no custom domains)
async function config() {
  need(); const I = await ids();
  const site = fs.readFileSync(path.join(HERE, "..", "..", "10_platform", "wrangler.toml"), "utf8")
    .replace(/^name = .*$/m, `name = "${PROJECT}"`).replace(/database_id = ".*"/, `database_id = "${I.d1}"`)
    .replace(/(binding = "LIC"\s*\nid = )".*"/, `$1"${I.kv.LIC}"`)
    .replace(/GOOGLE_CLIENT_ID = ".*"/, 'GOOGLE_CLIENT_ID = ""').replace(/TURNSTILE_SITEKEY = ".*"/, 'TURNSTILE_SITEKEY = ""');
  if (!site.includes(I.d1) || !site.includes(I.kv.LIC) || /efae6fd4|17a4d700/.test(site)) throw new Error("standby site config still points at production");
  fs.writeFileSync(path.join(OUT, "wrangler.site.toml"), site + '\n[ai]\nbinding = "AI"\n');
  const books = fs.readFileSync(path.join(HERE, "..", "..", "05_digital", "scale", "wrangler.toml"), "utf8")
    .replace(/^name = .*$/m, `name = "${BOOKS_WORKER}"`).replace(/routes = \[[\s\S]*?\]\n/, "")
    .replace(/database_id = "[^"]*"/, `database_id = "${I.d1}"`)
    .replace(/(binding = "BOOKS", id = )"[^"]*"/, `$1"${I.kv.BOOKS}"`).replace(/(binding = "LIC",\s*id = )"[^"]*"/, `$1"${I.kv.LIC}"`)
    .replace(/CANONICAL_HOST = ".*"/, 'CANONICAL_HOST = ""').replace(/MAIN_URL = ".*"/, `MAIN_URL = "${I.site}"`);
  if (/custom_domain|efae6fd4|300c649d|17a4d700/.test(books)) throw new Error("standby books config still points at production");
  fs.writeFileSync(path.join(HERE, "..", "..", "05_digital", "scale", "wrangler.standby.toml"), books);
  log("standby configs written");
}

const C = { check, ensure, backup, "mirror-kv": mirrorKv, "restore-prep": restorePrep, verify, config };
const main = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (main && C[cmd]) await C[cmd]().catch((e) => { console.error("[dr] FAILED:", String(e.message).slice(0, 300)); process.exit(1); });
else if (main) { console.log("commands: " + Object.keys(C).join(", ")); process.exit(2); }
