// Cloudflare side: check the token, full backup (D1, KV LIC + BOOKS, R2, code), DNS switch.
// Only reads from Cloudflare, except dnsSwitch() which the user starts and confirms.
import fs from "node:fs";
import path from "node:path";

export const IDS = {
  account: "4679bb21f13d7a85e83c68ea96972c34",
  d1: "efae6fd4-0a6c-4c20-abb7-06e98e42455d",
  kv: { LIC: "17a4d70090de4f6ebdebd0bcf622b5d2", BOOKS: "300c649da8424f6e86522549cb0b89f4" },
  r2: "dabei-uploads",
  zone: "dabeideutsch.com",
  code: "https://codeload.github.com/Ahmedhan1/dabei-deutsch/tar.gz/refs/heads/main",
};
const API = "https://api.cloudflare.com/client/v4";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function client(token, { rate = 3.5 } = {}) {
  let next = 0;
  async function call(method, url, { body, json, raw, headers = {} } = {}) {
    for (let attempt = 0; ; attempt++) {
      const wait = next - Date.now(); next = Math.max(Date.now(), next) + 1000 / rate;
      if (wait > 0) await sleep(wait);
      let r;
      try {
        r = await fetch(url.startsWith("http") ? url : API + url, {
          method, headers: { Authorization: "Bearer " + token, ...(json ? { "Content-Type": "application/json" } : {}), ...headers },
          body: json ? JSON.stringify(json) : body,
        });
      } catch (e) {
        if (attempt < 6) { await sleep(1500 * (attempt + 1)); continue; }
        throw new Error("network: " + e.message);
      }
      if ((r.status === 429 || r.status >= 500) && attempt < 8) { await sleep(Math.min(60000, 2000 * 2 ** attempt)); continue; }
      if (raw) return r;
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === false) {
        const msg = (j.errors || []).map((e) => `${e.code}: ${e.message}`).join("; ") || `HTTP ${r.status}`;
        const err = new Error(msg); err.status = r.status; throw err;
      }
      return j;
    }
  }
  return {
    get: (u, o) => call("GET", u, o), post: (u, o) => call("POST", u, o), put: (u, o) => call("PUT", u, o), patch: (u, o) => call("PATCH", u, o),
    raw: (u, o = {}) => call(o.method || "GET", u, { ...o, raw: true }),
  };
}

// which of the needed permissions the token has
export async function checkToken(token) {
  const c = client(token, { rate: 8 }), A = IDS.account, res = { ok: true, items: [] };
  const t = async (label, fn, need = true) => {
    try { await fn(); res.items.push({ label, ok: true }); }
    catch (e) { res.items.push({ label, ok: false, error: e.message, need }); if (need) res.ok = false; }
  };
  await t("الحساب", () => c.get(`/accounts/${A}`));
  await t("قاعدة البيانات D1 (قراءة)", () => c.get(`/accounts/${A}/d1/database/${IDS.d1}`));
  await t("KV الكتب والتراخيص (قراءة)", () => c.get(`/accounts/${A}/storage/kv/namespaces/${IDS.kv.LIC}/keys?limit=10`));
  await t("R2 الملفات (قراءة)", () => c.get(`/accounts/${A}/r2/buckets/${IDS.r2}/objects?per_page=1`));
  await t("DNS (لتحويل الدومين – اختياري)", async () => { const z = await c.get(`/zones?name=${IDS.zone}`); if (!z.result.length) throw new Error("zone not visible"); await c.get(`/zones/${z.result[0].id}/dns_records?per_page=1`); }, false);
  return res;
}

const pad = (i) => String(i).padStart(6, "0") + ".bin";
const mkdir = (d) => fs.mkdirSync(d, { recursive: true });

export async function backup(token, outRoot, { skipBooksFrom = null, log = console.log, progress = () => {} } = {}) {
  const c = client(token), A = IDS.account;
  const stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 16);
  const out = path.join(outRoot, stamp), tmp = out + ".partial";
  fs.rmSync(tmp, { recursive: true, force: true }); mkdir(tmp);
  const man = { format: 1, source: "cloudflare", created: new Date().toISOString(), counts: {}, bytes: {} };

  // 1) database
  log("قاعدة البيانات: بنجهز التصدير…");
  let r = await c.post(`/accounts/${A}/d1/database/${IDS.d1}/export`, { json: { output_format: "polling" } });
  const bm = r.result.at_bookmark;
  for (let i = 0; r.result.status !== "complete"; i++) {
    if (r.result.status === "error" || i > 120) throw new Error("D1 export failed: " + JSON.stringify(r.result.error || r.result.messages || ""));
    await sleep(2000);
    r = await c.post(`/accounts/${A}/d1/database/${IDS.d1}/export`, { json: { output_format: "polling", current_bookmark: bm } });
  }
  const sql = await (await fetch(r.result.result.signed_url)).text();
  if (!/CREATE TABLE/i.test(sql)) throw new Error("D1 export looks empty");
  mkdir(path.join(tmp, "d1")); fs.writeFileSync(path.join(tmp, "d1", "dabei.sql"), sql);
  man.d1 = "d1/dabei.sql"; man.bytes.d1 = Buffer.byteLength(sql); man.counts.d1_inserts = (sql.match(/^INSERT /gm) || []).length;
  log(`قاعدة البيانات ✓ (${man.counts.d1_inserts} صف)`);

  // 2) KV
  for (const name of ["LIC", "BOOKS"]) {
    const d = path.join(tmp, "kv", name); mkdir(path.join(d, "v"));
    if (name === "BOOKS" && skipBooksFrom && fs.existsSync(path.join(skipBooksFrom, "kv", "BOOKS", "index.json"))) {
      fs.cpSync(path.join(skipBooksFrom, "kv", "BOOKS"), d, { recursive: true });
      man.counts.kv_BOOKS = JSON.parse(fs.readFileSync(path.join(d, "index.json"), "utf8")).length;
      log(`الكتب: اتنسخت من النسخة السابقة (${man.counts.kv_BOOKS} ملف)`); continue;
    }
    const keys = []; let cursor = null;
    do {
      const j = await c.get(`/accounts/${A}/storage/kv/namespaces/${IDS.kv[name]}/keys?limit=1000${cursor ? "&cursor=" + encodeURIComponent(cursor) : ""}`);
      keys.push(...j.result); cursor = j.result_info && j.result_info.cursor;
    } while (cursor);
    log(`${name === "LIC" ? "التراخيص" : "الكتب"}: ${keys.length} مفتاح، بننزلهم…`);
    const idx = []; let bytes = 0, done = 0;
    const work = keys.map((k, i) => async () => {
      const res = await c.raw(`/accounts/${A}/storage/kv/namespaces/${IDS.kv[name]}/values/${encodeURIComponent(k.name)}`);
      if (res.status === 404) return;  // expired between list and get
      if (!res.ok) throw new Error(`KV ${name} ${k.name}: HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer()), f = "v/" + pad(i + 1);
      fs.writeFileSync(path.join(d, f), buf); bytes += buf.length;
      idx[i] = { n: k.name, f, ...(k.expiration ? { exp: k.expiration } : {}), ...(k.metadata ? { meta: k.metadata } : {}) };
      if (++done % 50 === 0) progress(name, done, keys.length);
    });
    await pool(work, 4);
    const list = idx.filter(Boolean);
    fs.writeFileSync(path.join(d, "index.json"), JSON.stringify(list));
    man.counts["kv_" + name] = list.length; man.bytes["kv_" + name] = bytes;
    log(`${name === "LIC" ? "التراخيص" : "الكتب"} ✓ (${list.length} – ${mb(bytes)})`);
  }

  // 3) R2 files (test recordings, uploads, trial chapter)
  {
    const d = path.join(tmp, "r2", IDS.r2); mkdir(path.join(d, "o"));
    const objs = []; let cursor = null;
    do {
      const j = await c.get(`/accounts/${A}/r2/buckets/${IDS.r2}/objects?per_page=1000${cursor ? "&cursor=" + encodeURIComponent(cursor) : ""}`);
      objs.push(...j.result); cursor = j.result_info && j.result_info.is_truncated ? j.result_info.cursor : null;
    } while (cursor);
    log(`الملفات (R2): ${objs.length} ملف، بننزلهم…`);
    const idx = []; let bytes = 0;
    await pool(objs.map((o, i) => async () => {
      const res = await c.raw(`/accounts/${A}/r2/buckets/${IDS.r2}/objects/${o.key.split("/").map(encodeURIComponent).join("/")}`);
      if (res.status === 404) return;
      if (!res.ok) throw new Error(`R2 ${o.key}: HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer()), f = "o/" + pad(i + 1);
      fs.writeFileSync(path.join(d, f), buf); bytes += buf.length;
      idx[i] = { k: o.key, f, ct: (o.http_metadata || {}).contentType || "", meta: o.custom_metadata || {} };
    }), 4);
    const list = idx.filter(Boolean);
    fs.writeFileSync(path.join(d, "index.json"), JSON.stringify(list));
    man.counts.r2 = list.length; man.bytes.r2 = bytes;
    log(`الملفات ✓ (${list.length} – ${mb(bytes)})`);
  }

  // 4) code of the website and books (public deploy repository)
  {
    const res = await fetch(IDS.code);
    if (!res.ok) throw new Error("code download: HTTP " + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100000 || buf[0] !== 0x1f) throw new Error("code download looks wrong");
    mkdir(path.join(tmp, "code")); fs.writeFileSync(path.join(tmp, "code", "dabei-deutsch.tar.gz"), buf);
    man.code = "code/dabei-deutsch.tar.gz"; man.bytes.code = buf.length;
    log(`الكود ✓ (${mb(buf.length)})`);
  }
  fs.writeFileSync(path.join(tmp, "manifest.json"), JSON.stringify(man, null, 2));
  fs.renameSync(tmp, out);
  return { dir: out, manifest: man };
}

export async function pool(tasks, n) {
  let i = 0, err = null;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < tasks.length && !err) { const t = tasks[i++]; try { await t(); } catch (e) { err = e; } }
  }));
  if (err) throw err;
}
export const mb = (b) => (b / 1048576).toFixed(b < 10485760 ? 2 : 0) + " MB";

export function listBackups(root) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root).filter((d) => !d.endsWith(".partial") && fs.existsSync(path.join(root, d, "manifest.json")))
    .sort().reverse().map((d) => ({ name: d, dir: path.join(root, d), manifest: JSON.parse(fs.readFileSync(path.join(root, d, "manifest.json"), "utf8")) }));
}

// point dabeideutsch.com (+ www, + the books host) at the new server. DNS only (grey cloud),
// so the server gets its own free HTTPS certificate.
export async function dnsSwitch(token, ip, hosts, { log = console.log, dry = false } = {}) {
  const c = client(token, { rate: 4 });
  const z = await c.get(`/zones?name=${IDS.zone}`);
  if (!z.result.length) throw new Error("zone not found");
  const zone = z.result[0].id, plan = [];
  for (const h of hosts) {
    const recs = (await c.get(`/zones/${zone}/dns_records?name=${encodeURIComponent(h)}&per_page=100`)).result;
    plan.push({ host: h, remove: recs.filter((r) => ["A", "AAAA", "CNAME"].includes(r.type)).map((r) => ({ id: r.id, type: r.type, content: r.content })) });
  }
  if (dry) return plan;
  for (const p of plan) {
    for (const r of p.remove) await c.raw(`/zones/${zone}/dns_records/${r.id}`, { method: "DELETE" });
    await c.post(`/zones/${zone}/dns_records`, { json: { type: "A", name: p.host, content: ip, proxied: false, ttl: 300, comment: "dabei ops: self-hosted server" } });
    log(`DNS ✓ ${p.host} → ${ip}`);
  }
  return plan;
}
