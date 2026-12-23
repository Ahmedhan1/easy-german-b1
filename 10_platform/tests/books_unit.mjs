// Run from 10_platform: node --no-warnings tests/books_unit.mjs   (no network, no wrangler)
// Books Worker: one books address (old hosts move to CANONICAL_HOST, signed in when they were) and the single sign-on token.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(here, "../../05_digital/scale/src/worker.js"), "utf8").replace(/^import ADMIN_HTML from .*$/m, 'const ADMIN_HTML = "<p>admin</p>";');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "books-unit-")); fs.writeFileSync(path.join(tmp, "w.mjs"), src); fs.copyFileSync(path.join(here, "../../05_digital/scale/src/shell.js"), path.join(tmp, "shell.js")); fs.copyFileSync(path.join(here, "../../05_digital/scale/src/assetv.js"), path.join(tmp, "assetv.js"));
const W = (await import(pathToFileURL(path.join(tmp, "w.mjs")).href)).default;
const store = new Map(), kv = { get: async (k, o) => { const v = store.get(k); return v == null ? null : (o === "json" || (o && o.type === "json")) ? JSON.parse(v) : v; }, put: async (k, v) => { store.set(k, v); }, list: async ({ prefix }) => ({ keys: [...store.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })) }) };
const env = { SECRET: "unit-test-secret-at-least-24-chars", ADMIN_PASSWORD: "x", LIC: kv, BOOKS: kv, CANONICAL_HOST: "books.dabeideutsch.com", MAIN_URL: "https://dabeideutsch.com" };
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : fail++; console.log((c ? "PASS " : "FAIL ") + n + (x ? " — " + x : "")); };
const go = (url, init = {}) => W.fetch(new Request(url, { redirect: "manual", ...init }), env, null);
const KEY = "ABCD-EFGH-JKLM-NPQR";
store.set("lic:" + KEY, JSON.stringify({ key: KEY, name: "Unit", note: "manual", books: [1, 2, 3, 4, 5], maxDevices: 3, active: true, devices: [] }));
// without the shared secret nothing breaks: old host goes to the new address (key login there)
let r = await go("https://easydeutsch.pages.dev/a1");
ok("old host, no session → new address, same page", r.status === 302 && r.headers.get("Location") === "https://books.dabeideutsch.com/a1", r.headers.get("Location"));
r = await go("https://www.easygerman.eu.org/b2"); ok("easygerman.eu.org → new address", r.headers.get("Location") === "https://books.dabeideutsch.com/b2");
r = await go("https://easygerman-a1.someone.workers.dev/"); ok("workers.dev → new address", r.headers.get("Location") === "https://books.dabeideutsch.com/");
r = await go("https://easydeutsch.pages.dev/band3/index.html"); ok("book page → new address", r.headers.get("Location") === "https://books.dabeideutsch.com/band3/");
for (const p of ["/band3/app.js", "/api/check", "/api/progress?band=1", "/admin", "/logout"]) { r = await go("https://easydeutsch.pages.dev" + p); ok("not moved: " + p, !(r.headers.get("Location") || "").includes("books.dabeideutsch.com"), r.status + " " + (r.headers.get("Location") || "")); }
r = await go("https://easydeutsch.pages.dev/a1", { method: "POST" }); ok("POST never moved", !(r.headers.get("Location") || "").includes("books.dabeideutsch.com"));
r = await go("https://books.dabeideutsch.com/"); ok("new address itself: login page, no loop", r.status === 200 && (await r.text()).includes('id="k"'));
r = await go("http://127.0.0.1:8797/a1"); ok("local/self-hosted hosts are never moved", !(r.headers.get("Location") || "").startsWith("https://books"));
// signed in on the old host + secret present → moved signed in (encrypted link)
store.set("sso:secret", "unit-sso-secret-value");
r = await go("https://easydeutsch.pages.dev/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: KEY, id: "dev1", hw: "h1" }) });
const cookie = (r.headers.get("Set-Cookie") || "").split(";")[0]; ok("key login on the old host still works", r.status === 200 && cookie.startsWith("egs="));
// the in-memory secret cache: wait is not needed, a missing secret is retried after 60 s; force a fresh read
r = await go("https://easydeutsch.pages.dev/b1", { headers: { Cookie: cookie } });
let loc = r.headers.get("Location") || ""; const m = loc.match(/^https:\/\/books\.dabeideutsch\.com\/sso\?t=([^&]+)&to=%2Fb1$/);
ok("old host with session → signed link to the new address (or plain move while the secret is cached as missing)", !!m || loc === "https://books.dabeideutsch.com/b1", loc.slice(0, 80));
if (m) {
  ok("link does not show the key", !decodeURIComponent(m[1]).includes(KEY) && !Buffer.from(decodeURIComponent(m[1]).split(".")[1], "base64url").toString("latin1").includes(KEY));
  r = await go("https://books.dabeideutsch.com/sso?t=" + m[1] + "&to=%2Fb1"); const h = await r.text();
  ok("/sso page signs the device in by itself", r.status === 200 && h.includes("/api/activate") && h.includes('"/b1"'));
  r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sso: decodeURIComponent(m[1]), id: "dev1", hw: "h1" }) });
  ok("activate with the link → session on the new address", r.status === 200 && (r.headers.get("Set-Cookie") || "").startsWith("egs="));
  ok("same device slot reused", JSON.parse(store.get("lic:" + KEY)).devices.length === 1);
}
r = await go("https://books.dabeideutsch.com/sso?t=AAAA.BBBB&to=%2Fa1"); ok("garbage token → login box, 200", r.status === 200 && (await r.text()).includes('id="k"'));
r = await go("https://books.dabeideutsch.com/sso?t=x&to=https%3A%2F%2Fevil.example"); ok("bad to= ignored", !(await r.text()).includes("evil.example"));
const h = await (await go("https://books.dabeideutsch.com/")).text(); ok("brand + way back to the main site", h.includes("DABEI DEUTSCH") && h.includes("https://dabeideutsch.com/app/") && h.includes("https://dabeideutsch.com/api/me/books"));
// paused licence: the link never opens it
store.set("lic:" + KEY, JSON.stringify({ ...JSON.parse(store.get("lic:" + KEY)), active: false }));
r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: KEY, id: "dev2" }) }); ok("paused licence refused", r.status === 403);
// first sign-in while KV has not reached this location yet: the fresh signed cookie is enough for 10 minutes, not longer
const K2 = "STAL-EKVX-ABCD-EFGH";
store.set("lic:" + K2, JSON.stringify({ key: K2, name: "Stale", note: "manual", books: [1], maxDevices: 3, active: true, devices: [] }));
r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: K2, id: "devS", hw: "hS", name: "Phone" }) });
const c2 = (r.headers.get("Set-Cookie") || "").split(";")[0]; ok("stale-KV: activation gives a cookie", r.status === 200 && c2.startsWith("egs="));
store.set("lic:" + K2, JSON.stringify({ ...JSON.parse(store.get("lic:" + K2)), devices: [] }));   // the read sees the old copy
r = await go("https://books.dabeideutsch.com/api/check", { headers: { Cookie: c2 } }); ok("stale-KV: just signed in → still signed in", r.status === 200, r.status);
r = await go("https://books.dabeideutsch.com/a1", { headers: { Cookie: c2 } }); ok("stale-KV: level page opens, no bounce to login", r.status === 200 && !(await r.text()).includes('id="k"'));
const realNow = Date.now; Date.now = () => realNow() + 11 * 6e4;
r = await go("https://books.dabeideutsch.com/api/check", { headers: { Cookie: c2 } }); ok("stale-KV: after 10 min a device missing from the licence is signed out", r.status === 401 || r.status === 403, r.status);
Date.now = realNow;
const K3 = "PAUS-EDXX-ABCD-EFGH";   // own key: the 60 s licence cache of K2 would hide the change
store.set("lic:" + K3, JSON.stringify({ key: K3, name: "Paused", note: "manual", books: [1], maxDevices: 3, active: true, devices: [] }));
r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: K3, id: "devP", hw: "hP" }) });
const c3 = (r.headers.get("Set-Cookie") || "").split(";")[0];
store.set("lic:" + K3, JSON.stringify({ ...JSON.parse(store.get("lic:" + K3)), devices: [], active: false }));
r = await go("https://books.dabeideutsch.com/api/check", { headers: { Cookie: c3 } }); ok("stale-KV: paused licence is not opened by the grace", r.status !== 200, r.status);
// ---- audit 97: account keys cannot be typed in by hand (#75), the free trial reads 2 chapters only (#49), no Compass in the trial (#85)
const b64u = (u8) => Buffer.from(u8).toString("base64url");
const ssoTok = async (key) => { const k = await crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", new TextEncoder().encode("sso-aes:" + store.get("sso:secret"))), "AES-GCM", false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12)); return b64u(iv) + "." + b64u(new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(JSON.stringify({ k: key, n: "Unit", e: Date.now() + 12e4 }))))); };
const KA = "ACCT-KEYS-BOUN-DXYZ", KT = "TRIA-LKEY-ONLY-A11X";
store.set("lic:" + KA, JSON.stringify({ key: KA, name: "Account", note: "dabei:user:41", books: [1, 2], maxDevices: 3, active: true, devices: [] }));
store.set("lic:" + KT, JSON.stringify({ key: KT, name: "Trial", note: "dabei:user:42:trial", books: [1], maxDevices: 3, active: true, devices: [] }));
r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: KA, id: "devA", hw: "hA" }) });
ok("account key typed by hand → refused with «open from your account»", r.status === 403 && (await r.json()).code === "account");
r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sso: await ssoTok(KA), id: "devA", hw: "hA" }) });
ok("account key through the account link → signed in", r.status === 200 && (r.headers.get("Set-Cookie") || "").startsWith("egs="));
const chs = Array.from({ length: 13 }, (_, i) => ({ kap: i + 1, title_de: "Kapitel-Titel " + (i + 1), title_en: "T" + (i + 1), transcript: [{ de: "GEHEIMTEXT-" + (i + 1) }] }));
store.set("asset:/band1/book-data.js", "window.BOOK = " + JSON.stringify({ book: { no: 1 }, chapters: chs }) + ";");
r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sso: await ssoTok(KT), id: "devT", hw: "hT" }) });
const cT = (r.headers.get("Set-Cookie") || "").split(";")[0]; ok("trial: signed in through the account link", r.status === 200 && cT.startsWith("egs="));
r = await go("https://books.dabeideutsch.com/band1/book-data.js", { headers: { Cookie: cT } }); let js = await r.text();
let BK = null; try { const j0 = js.split("\nwindow.LICENSEE")[0]; BK = JSON.parse(j0.slice(j0.indexOf("{"), j0.lastIndexOf("}") + 1)); } catch {}
ok("trial: book A1.1 sends 2 chapters only", r.status === 200 && BK && BK.chapters.length === 2, BK ? BK.chapters.length : js.slice(0, 80));
ok("trial: the text of chapter 3+ is not sent at all", js.includes("GEHEIMTEXT-2") && !js.includes("GEHEIMTEXT-3") && !js.includes("GEHEIMTEXT-13"));
ok("trial: the book knows 13 chapters and lists the locked ones (titles only)", BK && BK.trial && BK.trial.total === 13 && BK.trial.locked.length === 11 && BK.trial.locked[0].kap === 3);
store.set("dabei:kompass:A1", JSON.stringify({ topics: [] }));
r = await go("https://books.dabeideutsch.com/kompass/a1", { headers: { Cookie: cT } }); ok("trial: Grammar Compass is locked", r.status === 403, r.status);
const cA = await (async () => { const x = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sso: await ssoTok(KA), id: "devA2", hw: "hA2" }) }); return (x.headers.get("Set-Cookie") || "").split(";")[0]; })();
r = await go("https://books.dabeideutsch.com/band1/book-data.js", { headers: { Cookie: cA } }); js = await r.text();
ok("paid licence: the whole book (13 chapters, no trial mark)", js.includes("GEHEIMTEXT-13") && !/"trial"/.test(js));
// (Compass opening for a paid licence is checked in tests/booksui.js against the real book list; here the list is cached empty)
// DEP-02: the reader files are loaded with their content version, and src/assetv.js matches reader/*
{ const AVm = (await import(pathToFileURL(path.join(tmp, "assetv.js")).href)).default, crypto = await import("node:crypto");
  const RD = path.join(here, "../../05_digital/scale/reader"), cur = Object.fromEntries(fs.readdirSync(RD).filter((f) => /\.(js|css)$/.test(f)).sort().map((f) => [f, crypto.createHash("sha256").update(fs.readFileSync(path.join(RD, f))).digest("hex").slice(0, 10)]));
  cur["patch_app.py"] = crypto.createHash("sha256").update(fs.readFileSync(path.join(RD, "../patch_app.py"))).digest("hex").slice(0, 10);
  ok("src/assetv.js matches reader/* (python3 05_digital/scale/tools_stamp_reader.py)", JSON.stringify(cur) === JSON.stringify(AVm), JSON.stringify(cur));
  ok("book pages load /_dabei/reader.js and reader.css with ?v=", src.includes('dv("reader.js")') && src.includes('dv("reader.css")') && !src.includes('src="/_dabei/reader.js"'));
  ok("the Kursbuch page loads kursbuch.js and .css with ?v=", src.includes('dv("kursbuch.js")') && src.includes('dv("kursbuch.css")'));
  ok("book pages load app.js and app.css with the patch_app.py version (?v=)", src.includes('app.js?v=${AV["patch_app.py"]') && src.includes('app.css?v=${AV["patch_app.py"]')); }
// ---- SYNC-03: a book app's write never puts older course-book answers ("kb") back on the server ----
{ const rows = new Map();   // minimal D1 stand-in: book_progress (lic_key, band) → { data, updated }
  env.PDB = { prepare: (sql) => ({ bind: (...a) => ({
    first: async () => { const r = rows.get(a[0] + "|" + (/band = 0/.test(sql) ? 0 : a[1])); return r ? { ...r } : null; },
    run: async () => { const band = /VALUES \(\?1, 0,/.test(sql) ? 0 : a[1], key = a[0] + "|" + band, data = band === 0 ? a[1] : a[2], upd = band === 0 ? a[2] : a[3], cur = rows.get(key);
      if (!cur || band === 0 || upd >= cur.updated) rows.set(key, { data, updated: upd }); return {}; } }) }) };
  const K3 = "SYNC-THRE-EKBX-TEST"; store.set("lic:" + K3, JSON.stringify({ key: K3, name: "Sync", note: "manual", books: [1, 2], maxDevices: 3, active: true, devices: [] }));
  const ra = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: K3, id: "sync3", hw: "s3" }) });
  const ck = (ra.headers.get("Set-Cookie") || "").split(";")[0];
  const put = (data, updated) => go("https://books.dabeideutsch.com/api/progress?band=2", { method: "PUT", headers: { Cookie: ck, "content-type": "application/json" }, body: JSON.stringify({ data, updated }) });
  const get = async () => (await (await go("https://books.dabeideutsch.com/api/progress?band=2", { headers: { Cookie: ck } })).json()).data;
  const t0 = Date.now() - 50000;
  let r = await put({ notes: { 1: "n" }, kb: { a: { x: "old" }, d: {}, t: t0 } }, t0); ok("SYNC-03: first write stored", r.status === 200, String(r.status));
  r = await put({ notes: { 1: "n" }, kb: { a: { x: "new" }, d: {}, t: t0 + 1000 } }, t0 + 1000);   // course-book page: newer answers
  r = await put({ notes: { 1: "n2" }, opened: { 1: 1 }, kb: { a: { x: "old" }, d: {}, t: t0 } }, t0 + 2000);   // book app with its older copy, newer _t
  let d = await get(); ok("SYNC-03: a book app with an older copy keeps the newer course-book answer", d && d.kb && d.kb.a.x === "new" && d.notes[1] === "n2", JSON.stringify(d && d.kb));
  r = await put({ notes: { 1: "n3" } }, t0 + 3000);   // a copy without course-book answers
  d = await get(); ok("SYNC-03: a write without course-book answers keeps the stored ones", d && d.kb && d.kb.a.x === "new" && d.notes[1] === "n3", JSON.stringify(d && d.kb));
  r = await put({ notes: { 1: "n3" }, kb: { a: { x: "newest" }, d: {}, t: t0 + 4000 } }, t0 + 4000);
  d = await get(); ok("SYNC-03: newer course-book answers replace the stored ones", d && d.kb && d.kb.a.x === "newest");
  delete env.PDB; }
// recordings of our own (R2, bucket dabei-uploads, book/) behind the same licence check as the publisher's (KV)
{ store.set("dabei:kb:/band101", JSON.stringify({ units: [{ id: "NWU-A1-001", book: "NWU-A1", pages: [{ n: 1, p: 1, els: [], aud: ["1.02", "1.03", "1.04"] }] }] }));
  store.set("dabei:kbaud:NWU-A1:1.03", new TextEncoder().encode("publisher").buffer); const asked = [];
  env.AUDIO = { get: async (k) => { asked.push(k); return k === "book/NWU-A1/1.02.mp3" || k === "book/NWU-A1/1.09.mp3" ? { arrayBuffer: async () => new TextEncoder().encode("own recording").buffer } : null; } };
  store.set("lic:AUDI-EFGH-JKLM-NPQR", JSON.stringify({ key: "AUDI-EFGH-JKLM-NPQR", name: "Unit", note: "manual", books: [1, 101], maxDevices: 3, active: true, devices: [] }));
  const lg = await go("http://127.0.0.1:8797/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: "AUDI-EFGH-JKLM-NPQR", id: "dev9", hw: "h9" }) }), ck = (lg.headers.get("Set-Cookie") || "").split(";")[0];
  const a = (t, c = ck, x = {}) => go(`http://127.0.0.1:8797/band101/kba/NWU-A1/${t}.mp3`, { headers: { ...(c ? { Cookie: c } : {}), ...x } });
  let r = await a("1.02"); ok("own recording: from R2 when the KV has none", r.status === 200 && (await r.text()) === "own recording" && /private/.test(r.headers.get("Cache-Control")), String(r.status));
  r = await a("1.02", ck, { Range: "bytes=4-6" }); ok("own recording: a part of it (seeking)", r.status === 206 && (await r.text()) === "rec", String(r.status));
  r = await a("1.03"); ok("publisher's recording comes first, R2 not asked", (await r.text()) === "publisher" && !asked.includes("book/NWU-A1/1.03.mp3"));
  r = await a("1.04"); ok("no recording anywhere: 404", r.status === 404); r = await a("1.09"); ok("a track that is not printed in the book: 404", r.status === 404);
  const n = asked.length; r = await a("1.02", ""); ok("own recording: closed without a licence", r.status !== 200 || !(await r.text()).includes("own recording"), String(r.status)); ok("own recording: R2 not asked without a licence", asked.length === n); delete env.AUDIO; }
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
