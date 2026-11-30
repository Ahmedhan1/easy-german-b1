// dabei ops – local control panel. Runs only on this computer (127.0.0.1) and opens in the browser.
// Every API call needs the random token of this run, so no web site can use it.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { exec, execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import * as cf from "./cf.mjs";
import * as dep from "./deploy.mjs";
import * as hosting from "./hosting.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = path.resolve(process.env.DABEI_OPS_HOME || path.join(HERE, ".."));
const DATA = path.join(BASE, "data"), BACKUPS = path.join(BASE, "backups"), CONF = path.join(DATA, "config.json");
fs.mkdirSync(DATA, { recursive: true }); fs.mkdirSync(BACKUPS, { recursive: true });
const TOKEN = crypto.randomBytes(18).toString("hex");
const WIN = process.platform === "win32";

const readConf = () => { try { return JSON.parse(fs.readFileSync(CONF, "utf8")); } catch { return {}; } };
const saveConf = (c) => fs.writeFileSync(CONF, JSON.stringify(c, null, 2), { mode: 0o600 });

// ---- background jobs with a log the page polls
const jobs = new Map();
function job(fn) {
  const id = crypto.randomBytes(6).toString("hex"), j = { id, logs: [], done: false, error: null, result: null, progress: null, started: Date.now() };
  jobs.set(id, j);
  const log = (m) => { j.logs.push({ t: Date.now(), m: String(m) }); console.log(String(m)); };
  Promise.resolve().then(() => fn({ log, progress: (p) => { j.progress = p; } }))
    .then((r) => { j.result = r; }).catch((e) => { j.error = e.message || String(e); log("✗ " + j.error); console.error(e); })
    .finally(() => { j.done = true; });
  return id;
}
const busy = () => [...jobs.values()].some((j) => !j.done);

// ---- Windows scheduled daily backup
function schedule(on) {
  return new Promise((resolve) => {
    if (!WIN) return resolve({ ok: false, error: "الجدولة متاحة على ويندوز بس" });
    const bat = path.join(BASE, "backup.bat");
    const args = on ? ["/Create", "/F", "/SC", "DAILY", "/ST", "03:00", "/TN", "dabei-backup", "/TR", `"${bat}"`] : ["/Delete", "/F", "/TN", "dabei-backup"];
    execFile("schtasks", args, { windowsHide: true }, (e, out, err) => resolve(e ? { ok: false, error: (err || e.message).toString().trim() } : { ok: true }));
  });
}
function scheduled() {
  return new Promise((resolve) => { if (!WIN) return resolve(false); execFile("schtasks", ["/Query", "/TN", "dabei-backup"], { windowsHide: true }, (e) => resolve(!e)); });
}

const tokenOf = (b) => b.token || readConf().cfToken || process.env.CLOUDFLARE_API_TOKEN || "";
const serverOf = (b) => ({ host: b.host, port: b.port || 22, user: b.user || "root", password: b.password || "", key: b.keyText || undefined });

const API = {
  async state() {
    const c = readConf();
    return {
      ok: true, win: WIN, base: BASE, backupsDir: BACKUPS, hasToken: !!c.cfToken,
      server: c.server || {}, domains: c.domains || { site: "dabeideutsch.com", books: "books.dabeideutsch.com" },
      backups: cf.listBackups(BACKUPS).slice(0, 15).map((b) => ({ name: b.name, created: b.manifest.created, counts: b.manifest.counts, bytes: b.manifest.bytes })),
      scheduled: await scheduled(), busy: busy(), checked: hosting.CHECKED, bring: hosting.BRING_BACK,
    };
  },
  async cfCheck(b) {
    const token = (b.token || "").trim() || readConf().cfToken;
    if (!token) return { ok: false, error: "اكتب التوكن الأول" };
    const r = await cf.checkToken(token);
    if (r.ok && b.save) { const c = readConf(); c.cfToken = token; saveConf(c); }
    return r;
  },
  async cfForget() { const c = readConf(); delete c.cfToken; saveConf(c); return { ok: true }; },
  async backup(b) {
    if (busy()) return { ok: false, error: "فيه عملية شغالة، استنى لما تخلص" };
    const token = tokenOf(b); if (!token) return { ok: false, error: "محتاج توكن Cloudflare" };
    const prev = b.reuseBooks ? cf.listBackups(BACKUPS)[0] : null;
    return { ok: true, job: job(async ({ log, progress }) => {
      const r = await cf.backup(token, BACKUPS, { skipBooksFrom: prev && prev.dir, log, progress: (n, d, t) => progress(Math.round((d / t) * 100)) });
      log("✓ النسخة الاحتياطية خلصت: " + r.dir); return { dir: r.dir };
    }) };
  },
  async recommend(b) { return { ok: true, ...hosting.recommend({ students: +b.students || 300, pay: b.pay || "any" }) }; },
  async inspect(b) {
    const c = readConf(); c.server = { host: b.host, port: b.port || 22, user: b.user || "root" }; saveConf(c);
    return { ok: true, info: await dep.inspect(serverOf(b)) };
  },
  async deploy(b) {
    if (busy()) return { ok: false, error: "فيه عملية شغالة، استنى لما تخلص" };
    const site = String(b.site || "").trim().toLowerCase(), books = String(b.books || "").trim().toLowerCase();
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(site) || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(books)) return { ok: false, error: "اكتب الدومينات صح (زي dabeideutsch.com)" };
    let env = null;
    if (b.mode !== "code") {
      env = { ...(b.env || {}) };
      if (!env.ADMIN_PASSWORD || String(env.ADMIN_PASSWORD).length < 8) return { ok: false, error: "باسورد الأدمن لازم يتكتب (8 حروف على الأقل)" };
      env.SECRET = crypto.randomBytes(32).toString("hex"); env.BOOKS_SECRET = crypto.randomBytes(32).toString("hex");
      if (!env.BOOKS_ADMIN_PASSWORD) env.BOOKS_ADMIN_PASSWORD = env.ADMIN_PASSWORD;
    }
    let mode = b.mode, backupDir = null, token = null;
    if (mode === "direct") { token = tokenOf(b); if (!token) return { ok: false, error: "النقل المباشر محتاج توكن Cloudflare – أو اختار «من نسخة على جهازي»" }; }
    if (mode === "upload") {
      const pick = cf.listBackups(BACKUPS).find((x) => x.name === b.backup) || cf.listBackups(BACKUPS)[0];
      if (!pick) return { ok: false, error: "مفيش نسخة احتياطية على الجهاز. اعمل نسخة الأول." };
      backupDir = pick.dir;
    }
    const c = readConf(); c.server = { host: b.host, port: b.port || 22, user: b.user || "root" }; c.domains = { site, books }; saveConf(c);
    return { ok: true, job: job(async ({ log, progress }) => {
      const info = await dep.inspect(serverOf(b));
      if (!info.ok) throw new Error("السيرفر مش مناسب: " + info.problems.join(" | "));
      info.warnings.forEach((w) => log("⚠️ " + w));
      await dep.deploy(serverOf(b), { site, books, email: b.email, env, mode, token, backupDir, tls: b.tls || "auto", restore: mode !== "code" }, { log, progress });
      log(mode === "code" ? "✓ التحديث خلص" : "✓ النقل خلص. الخطوة الجاية: حوّل الدومين (DNS) للسيرفر الجديد.");
      return { ok: true };
    }) };
  },
  async pullServer(b) {
    if (busy()) return { ok: false, error: "فيه عملية شغالة" };
    return { ok: true, job: job(({ log }) => dep.pullServerBackup(serverOf(b), BACKUPS, { log })) };
  },
  async dns(b) {
    const token = tokenOf(b); if (!token) return { ok: false, error: "محتاج توكن Cloudflare فيه صلاحية DNS" };
    if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(String(b.ip || "").trim())) return { ok: false, error: "اكتب IP السيرفر صح" };
    const d = readConf().domains || {}, hosts = [d.site || "dabeideutsch.com", "www." + (d.site || "dabeideutsch.com"), d.books || "books.dabeideutsch.com"];
    const plan = await cf.dnsSwitch(token, b.ip.trim(), hosts, { dry: !b.confirm });
    return { ok: true, applied: !!b.confirm, plan };
  },
  async https(b) { const d = readConf().domains || {}; return { ok: true, ...(await dep.httpsKick(serverOf(b), d.site || "dabeideutsch.com", d.books || "books.dabeideutsch.com")) }; },
  async health(b) { const d = readConf().domains || {}; return { ok: true, checks: await dep.health(b.site || d.site, b.books || d.books) }; },
  async schedule(b) { return schedule(!!b.on); },
  async openFolder() { if (WIN) exec(`explorer "${BACKUPS}"`); return { ok: true, path: BACKUPS }; },
};

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, "http://127.0.0.1");
  const send = (code, body, type = "application/json; charset=utf-8") => { res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store", "X-Frame-Options": "DENY" }); res.end(typeof body === "string" ? body : JSON.stringify(body)); };
  try {
    if (req.method === "GET" && u.pathname === "/") {
      if (u.searchParams.get("t") !== TOKEN) return send(403, "<meta charset=utf-8><p dir=rtl style='font:18px Tahoma'>افتح الأداة من ملف start.bat</p>", "text/html; charset=utf-8");
      return send(200, fs.readFileSync(path.join(HERE, "ui.html"), "utf8").replace("__TOKEN__", TOKEN), "text/html; charset=utf-8");
    }
    if (req.headers["x-token"] !== TOKEN) return send(403, { ok: false, error: "forbidden" });
    if (req.method === "GET" && u.pathname.startsWith("/api/job/")) {
      const j = jobs.get(u.pathname.slice(9)); if (!j) return send(404, { ok: false });
      const from = +u.searchParams.get("from") || 0;
      return send(200, { ok: true, logs: j.logs.slice(from), next: j.logs.length, done: j.done, error: j.error, result: j.result, progress: j.progress });
    }
    const name = u.pathname.replace(/^\/api\//, "");
    if (req.method !== "POST" || !API[name]) return send(404, { ok: false });
    let raw = ""; for await (const c of req) { raw += c; if (raw.length > 1e6) return send(413, { ok: false }); }
    send(200, await API[name](raw ? JSON.parse(raw) : {}));
  } catch (e) { console.error(e); send(200, { ok: false, error: e.message || String(e) }); }
});

const PORT = +(process.env.DABEI_OPS_PORT || 4777);
server.on("error", (e) => {
  if (e.code === "EADDRINUSE") { console.log("الأداة مفتوحة بالفعل في نافذة تانية. اقفلها وافتح start.bat تاني."); process.exit(1); }
  throw e;
});
server.listen(PORT, "127.0.0.1", () => {
  const url = `http://127.0.0.1:${PORT}/?t=${TOKEN}`;
  console.log("dabei ops جاهزة: " + url);
  console.log("سيب النافذة دي مفتوحة طول ما انت شغال. لإغلاق الأداة اقفل النافذة.");
  if (WIN && !process.env.DABEI_OPS_NO_BROWSER) exec(`start "" "${url}"`);
  if (process.env.DABEI_OPS_URL_FILE) fs.writeFileSync(process.env.DABEI_OPS_URL_FILE, url);
});
