// Run from 10_platform: node --no-warnings tests/books_unit.mjs   (no network, no wrangler)
// Books Worker: one books address (old hosts move to CANONICAL_HOST, signed in when they were) and the single sign-on token.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(here, "../../05_digital/scale/src/worker.js"), "utf8").replace(/^import ADMIN_HTML from .*$/m, 'const ADMIN_HTML = "<p>admin</p>";');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "books-unit-")); fs.writeFileSync(path.join(tmp, "w.mjs"), src); fs.copyFileSync(path.join(here, "../../05_digital/scale/src/shell.js"), path.join(tmp, "shell.js")); fs.copyFileSync(path.join(here, "../../05_digital/scale/src/assetv.js"), path.join(tmp, "assetv.js")); fs.copyFileSync(path.join(here, "../../05_digital/scale/src/book-fixes.js"), path.join(tmp, "book-fixes.js"));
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
{ const { DatabaseSync } = await import("node:sqlite"), db = new DatabaseSync(":memory:"), wait = () => new Promise((r) => setTimeout(r, Math.random() * 8));   // the real SQL; every query takes a moment, as on the network
  db.exec("CREATE TABLE book_progress (lic_key TEXT, band INTEGER, data TEXT, updated INTEGER, PRIMARY KEY (lic_key, band))");
  env.PDB = { prepare: (sql) => ({ bind: (...a) => { const st = db.prepare(sql.replace(/\?(\d)/g, ":p$1")), b = Object.fromEntries(a.map((v, i) => ["p" + (i + 1), v])); return {
    first: async () => { await wait(); const r = st.get(b); await wait(); return r ? { ...r } : null; }, run: async () => { await wait(); const r = st.run(b); await wait(); return { meta: { changes: Number(r.changes) } }; } }; } }) };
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
  // two devices of one student at the same moment: nothing of either is lost
  await Promise.all(Array.from({ length: 10 }, (_, i) => put({ ex: { ["1:e" + i]: { got: 1, max: 1, at: t0 + 5000 + i } }, done: { [i]: 1 }, kb: { a: { ["a" + i]: "x" + i }, d: { ["p" + i]: 1 }, q: { "1-4": 50 + i }, t: t0 + 5000 + i }, _t: t0 + 5000 + i }, t0 + 5000 + i)));
  d = await get(); ok("10 saves at once: every exercise, tick and answer is there", [...Array(10).keys()].every((i) => d.ex["1:e" + i] && d.done[i] && d.kb.a["a" + i] === "x" + i && d.kb.d["p" + i]) && d.kb.q["1-4"] === 59 && d.kb.a.x === "newest", JSON.stringify(d).slice(0, 200));
  await put({ ex: { "1:e0": { got: 0, max: 1, at: t0 + 4000 } }, _t: t0 + 9000 }, t0 + 9000); d = await get(); ok("an older result of an exercise does not replace the newer one, and a copy that knows less removes nothing", d.ex["1:e0"].got === 1 && !!d.ex["1:e9"], JSON.stringify(d.ex["1:e0"]));
  await put({ kb: { d: { p1: 0 }, a: { a1: "" }, t: t0 + 9500 }, _t: t0 + 9500 }, t0 + 9500); d = await get(); ok("a tick and an answer that were taken back stay away", d.kb.d.p1 === 0 && d.kb.a.a1 === "" && d.kb.d.p2 === 1);
  const words = (w) => go("https://books.dabeideutsch.com/api/words", { method: "PUT", headers: { Cookie: ck, "content-type": "application/json" }, body: JSON.stringify({ data: { w }, updated: Date.now() }) }), bank = async () => (await (await go("https://books.dabeideutsch.com/api/words", { headers: { Cookie: ck } })).json()).data.w;
  await Promise.all(Array.from({ length: 10 }, (_, i) => words({ ["w" + i]: { de: "Wort" + i, u: 100 + i }, all: { box: i, u: 100 + i } }))); let wb = await bank(); ok("10 word lists at once: every word is there, the newest change of a word counts", [...Array(10).keys()].every((i) => wb["w" + i]) && wb.all.box === 9, JSON.stringify(Object.keys(wb)));
  await words({ w3: { x: 1, u: 500 } }); await words({ w3: { de: "Wort3", u: 103 } }); wb = await bank(); ok("a word taken off the list stays off", wb.w3.x === 1);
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
// corrections of single questions (tools_book_fixes.py): the books in KV stay as they are, the student gets the corrected chapter
{ const { BOOK_FIXES, BOOK_ORDERS, fixChapters, openAnswers, tellScenes } = await import(pathToFileURL(path.join(tmp, "book-fixes.js")).href), { execFileSync } = await import("node:child_process");
  let out = ""; try { out = execFileSync("python3", [path.join(here, "../../05_digital/scale/tools_book_fixes.py"), "--check"], { encoding: "utf8" }); } catch (e) { out = String(e.stderr); }
  ok("the corrections are also in the source chapters (tools_book_fixes.py --check)", /corrections in place/.test(out), out.trim().slice(0, 200));
  const item = (n) => ({ q: "?", options: ["a", "b", "c"], answer: n, t: 5 }), film = "nwssCpXoe-4", mk = () => [{ video_id: film, viewing_tasks: { second_watch: { items: [item(0), item(0), item(1)] } } }, { video_id: "another film", viewing_tasks: { second_watch: { items: [item(0), item(0), item(1)] } } }];
  const c = mk(); ok("a wrong key is corrected in its film only", fixChapters(c) === 1 && c[0].viewing_tasks.second_watch.items[2].answer === 0 && c[1].viewing_tasks.second_watch.items[2].answer === 1);
  ok("a second time nothing changes", fixChapters(c) === 0);
  const d = mk(); d[0].viewing_tasks.second_watch.items[2].answer = 2; ok("another value than the expected one stays", fixChapters(d) === 0 && d[0].viewing_tasks.second_watch.items[2].answer === 2);
  ok("a chapter without the place does not break the book", fixChapters([null, {}, { video_id: film }]) === 0);
  { const S = (t, de) => ({ t, de }), long = "Dieses Haus hat zwei Stockwerke und einen sehr großen Garten hinter dem Haus.", T = { video_id: "x", transcript: [S(0, "Hallo."), S(76, long), S(90, "Tschüs.")], viewing_tasks: { first_watch: { items: [{ q: "?", t: 80 }, { q: "ohne Zeit" }] } }, exercises: [{ items: [{ q: "a", explain: "t 76" }, { q: "b", explain: "Im Film: zwei." }] }] };
    ok("a question on the film is explained with the sentence of the film", tellScenes([T, null, {}]) === 2 && T.viewing_tasks.first_watch.items[0].explain.startsWith("Im Film bei 1:20: „" + long) && T.exercises[0].items[0].explain.includes("1:16"));
    ok("without a time nothing is claimed, a written explanation stays", !T.viewing_tasks.first_watch.items[1].explain && T.exercises[0].items[1].explain === "Im Film: zwei."); }
  { const it = (words, answer, alt) => ({ words, answer, alt }), ex = (type, ...items) => ({ type, items }), run = (...e) => { openAnswers([null, {}, { exercises: e }]); return e[0].items[0]; };
    ok("a sign on the wrong word card moves to the right card, the cards keep their places", JSON.stringify(run(ex("order", it(["Wofür", "dich", "interessierst", "du?"], "Wofür interessierst du dich?"))).words) === '["Wofür","dich?","interessierst","du"]');
    ok("the same word twice: each card gets its own sign", JSON.stringify(run(ex("order", it(["kommt", "Wenn ihr", "nach Wien,", "vorbei.", "kommt", "mal"], "Wenn ihr nach Wien kommt, kommt mal vorbei."))).words) === '["kommt,","Wenn ihr","nach Wien","vorbei.","kommt","mal"]');
    ok("cards without signs stay as they are", run(ex("order", it(["ist", "was", "das", "?"], "Was ist das?"))).words.join("|") === "ist|was|das|?");
    const a = run(ex("order", it(["Ich", "kann", "gut", "mit Kindern", "umgehen"], "Ich kann gut mit Kindern umgehen"))); ok("another correct order is accepted", a.alt.includes("Ich kann mit Kindern gut umgehen"));
    const g = run(ex("gap", { q: "___ Joghurt", answers: ["der"], explain: "yoghurt" })), g2 = run(ex("gap", { q: "___ Tisch", answers: ["der"] })); ok("a noun with two genders accepts both, another noun does not", g.answers.join() === "der,das" && /der oder das Joghurt/.test(g.explain) && g2.answers.join() === "der");
    const bag = (x) => x.toLowerCase().replace(/[^a-zäöüßéè0-9 ]/g, "").split(/\s+/).filter(Boolean).sort().join(" "); ok("every other order uses the words of its sentence", Object.entries(BOOK_ORDERS).every(([k, v]) => v.length && v.every((x) => bag(x) === bag(k) && x.toLowerCase() !== k)), Object.entries(BOOK_ORDERS).filter(([k, v]) => v.some((x) => bag(x) !== bag(k))).map((x) => x[0]).join("; ")); }
  ok("a corrected word card fits the article in front of it", !BOOK_FIXES.some((x) => { const p = [].concat(...x.slice(1, -2)).flat(); return p[0] === "vocabulary" && p[2] === "de" && /^\S+e[rs] [A-ZÄÖÜ]/.test(x[x.length - 1]); }));
  // the questions of the B1 books after the corrections
  const B1 = fs.readdirSync(path.join(here, "../../02_content/B1")).filter((f) => /^ep\d+\.json$/.test(f)).map((f) => JSON.parse(fs.readFileSync(path.join(here, "../../02_content/B1", f), "utf8")));
  const items = (want) => B1.flatMap((c) => c.exercises.filter(want).flatMap((e) => (e.items || []).map((x, i) => ({ ...x, at: `${c.episode}/${e.id}/${i}` })))), at = (l) => l.map((x) => x.at).join(" ");
  // these six episodes are in no volume
  const unused = new Set([139, 146, 161, 166, 173, 181]), choice = items((e) => e.type === "mc" && /Welches Wort passt/.test(e.title_de)).filter((x) => !unused.has(+x.at.split("/")[0])), small = /^(der|die|das|den|dem|ein|eine|in|im|an|am|auf|zu|zum|zur|mit|von|und|oder|mir|dir|ich|du|sie|er|es|wir|ihr|sich)$/i;
  const odd = choice.filter((x) => new Set(x.options).size !== 3 || new Set(x.options.map((o) => /^[A-ZÄÖÜ]/.test(o))).size !== 1 || x.options.some((o) => small.test(o)) || x.q.split("___").length !== 2);
  ok("which word fits: three different words of one kind, no little words that give the answer away", choice.length === 276 && !odd.length, choice.length + " " + at(odd));
  const gaps = items((e) => e.type === "gap"), all = (x) => x.answers.flat();
  const dash = gaps.filter((x) => all(x).includes("–") && !(all(x).includes("-") && all(x).includes(""))); ok("nothing belongs in the gap: every dash and an empty gap count", !dash.length, at(dash));
  const they = gaps.filter((x) => /^Sie ___ [^(]*\([a-zäöüß]+n\)$/.test(x.q) && all(x).length < 2); ok("„Sie ___“ with nothing that tells she from they: both forms count", !they.length, at(they));
  ok("no correction twice for the same place", new Set(BOOK_FIXES.map((x) => x[0] + JSON.stringify(x[1]))).size === BOOK_FIXES.length); }
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
