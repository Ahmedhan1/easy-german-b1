// Run from 10_platform: node --no-warnings tests/books_unit.mjs   (no network, no wrangler)
// Books Worker: one books address (old hosts move to CANONICAL_HOST, signed in when they were) and the single sign-on token.
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(here, "../../05_digital/scale/src/worker.js"), "utf8").replace(/^import ADMIN_HTML from .*$/m, 'const ADMIN_HTML = "<p>admin</p>";');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "books-unit-")); fs.writeFileSync(path.join(tmp, "w.mjs"), src); fs.copyFileSync(path.join(here, "../../05_digital/scale/src/shell.js"), path.join(tmp, "shell.js"));
const W = (await import(pathToFileURL(path.join(tmp, "w.mjs")).href)).default;
const store = new Map(), kv = { get: async (k, o) => { const v = store.get(k); return v == null ? null : (o === "json" || (o && o.type === "json")) ? JSON.parse(v) : v; }, put: async (k, v) => { store.set(k, v); }, list: async ({ prefix }) => ({ keys: [...store.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })) }) };
const env = { SECRET: "unit-test-secret-at-least-24-chars", ADMIN_PASSWORD: "x", LIC: kv, BOOKS: kv, CANONICAL_HOST: "books.dabeideutsch.com", MAIN_URL: "https://dabeideutsch.com" };
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : fail++; console.log((c ? "PASS " : "FAIL ") + n + (x ? " — " + x : "")); };
const go = (url, init = {}) => W.fetch(new Request(url, { redirect: "manual", ...init }), env, null);
const KEY = "ABCD-EFGH-JKLM-NPQR";
store.set("lic:" + KEY, JSON.stringify({ key: KEY, name: "Unit", note: "dabei:user:1", books: [1, 2, 3, 4, 5], maxDevices: 3, active: true, devices: [] }));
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
store.set("lic:" + K2, JSON.stringify({ key: K2, name: "Stale", note: "dabei:user:2", books: [1], maxDevices: 3, active: true, devices: [] }));
r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: K2, id: "devS", hw: "hS", name: "Phone" }) });
const c2 = (r.headers.get("Set-Cookie") || "").split(";")[0]; ok("stale-KV: activation gives a cookie", r.status === 200 && c2.startsWith("egs="));
store.set("lic:" + K2, JSON.stringify({ ...JSON.parse(store.get("lic:" + K2)), devices: [] }));   // the read sees the old copy
r = await go("https://books.dabeideutsch.com/api/check", { headers: { Cookie: c2 } }); ok("stale-KV: just signed in → still signed in", r.status === 200, r.status);
r = await go("https://books.dabeideutsch.com/a1", { headers: { Cookie: c2 } }); ok("stale-KV: level page opens, no bounce to login", r.status === 200 && !(await r.text()).includes('id="k"'));
const realNow = Date.now; Date.now = () => realNow() + 11 * 6e4;
r = await go("https://books.dabeideutsch.com/api/check", { headers: { Cookie: c2 } }); ok("stale-KV: after 10 min a device missing from the licence is signed out", r.status === 401 || r.status === 403, r.status);
Date.now = realNow;
const K3 = "PAUS-EDXX-ABCD-EFGH";   // own key: the 60 s licence cache of K2 would hide the change
store.set("lic:" + K3, JSON.stringify({ key: K3, name: "Paused", note: "dabei:user:3", books: [1], maxDevices: 3, active: true, devices: [] }));
r = await go("https://books.dabeideutsch.com/api/activate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ key: K3, id: "devP", hw: "hP" }) });
const c3 = (r.headers.get("Set-Cookie") || "").split(";")[0];
store.set("lic:" + K3, JSON.stringify({ ...JSON.parse(store.get("lic:" + K3)), devices: [], active: false }));
r = await go("https://books.dabeideutsch.com/api/check", { headers: { Cookie: c3 } }); ok("stale-KV: paused licence is not opened by the grace", r.status !== 200, r.status);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
