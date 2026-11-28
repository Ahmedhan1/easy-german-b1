var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/worker.js
import ADMIN_HTML from "./admin.html";
var SESSION_DAYS = 30;
var enc = new TextEncoder();
var b64u = /* @__PURE__ */ __name((buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64u");
var b64uStr = /* @__PURE__ */ __name((s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64uStr");
var unb64uStr = /* @__PURE__ */ __name((s) => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))), "unb64uStr");
async function hmac(env, s) {
  const k = await crypto.subtle.importKey("raw", enc.encode(env.SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(await crypto.subtle.sign("HMAC", k, enc.encode(s)));
}
__name(hmac, "hmac");
function safeEq(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
__name(safeEq, "safeEq");
var esc = /* @__PURE__ */ __name((s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), "esc");
var normKey = /* @__PURE__ */ __name((k) => String(k || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/(.{4})(?=.)/g, "$1-"), "normKey");
function newKey() {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", b = crypto.getRandomValues(new Uint8Array(16));
  let s = "";
  for (const x of b) s += A[x % A.length];
  return normKey(s);
}
__name(newKey, "newKey");
var maxDev = /* @__PURE__ */ __name((env) => +env.MAX_DEVICES || 3, "maxDev");
var H = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "SAMEORIGIN" };
var json = /* @__PURE__ */ __name((o, status = 200, extra = {}) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", ...H, ...extra } }), "json");
var html = /* @__PURE__ */ __name((s, status = 200, extra = {}) => new Response(s, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", ...H, ...extra } }), "html");
var cookies = /* @__PURE__ */ __name((req) => Object.fromEntries((req.headers.get("Cookie") || "").split(";").map((c) => c.trim().split("=")).filter((p) => p[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join("="))])), "cookies");
var TYPES = { html: "text/html; charset=utf-8", js: "application/javascript; charset=utf-8", css: "text/css; charset=utf-8", jpg: "image/jpeg", png: "image/png", svg: "image/svg+xml", ttf: "font/ttf", json: "application/json" };
async function asset(env, path) {
  const v = await env.BOOKS.get("asset:" + path, "arrayBuffer");
  if (!v) return new Response("Not found", { status: 404 });
  return new Response(v, { headers: { "Content-Type": TYPES[path.split(".").pop()] || "application/octet-stream", "Cache-Control": "private, max-age=3600", ...H } });
}
__name(asset, "asset");
var getLic = /* @__PURE__ */ __name(async (env, key) => {
  const v = await env.LIC.get("lic:" + normKey(key));
  return v ? JSON.parse(v) : null;
}, "getLic");
var putLic = /* @__PURE__ */ __name((env, lic) => env.LIC.put("lic:" + lic.key, JSON.stringify(lic)), "putLic");
async function allLics(env) {
  const out = [];
  let cursor;
  do {
    const r = await env.LIC.list({ prefix: "lic:", cursor });
    for (const k of r.keys) {
      const v = await env.LIC.get(k.name);
      if (v) out.push(JSON.parse(v));
    }
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor);
  return out;
}
__name(allLics, "allLics");
async function log(env, ev, data) {
  await env.LIC.put(`log:${(/* @__PURE__ */ new Date()).toISOString()}:${Math.random().toString(36).slice(2, 7)}`, JSON.stringify({ at: (/* @__PURE__ */ new Date()).toISOString(), ev, ...data }), { expirationTtl: 90 * 86400 });
}
__name(log, "log");
async function recentLog(env) {
  const r = await env.LIC.list({ prefix: "log:" });
  const keys = r.keys.slice(-200).reverse();
  return Promise.all(keys.map(async (k) => JSON.parse(await env.LIC.get(k.name) || "{}")));
}
__name(recentLog, "recentLog");
async function makeSession(env, key, dev) {
  const p = b64uStr(JSON.stringify({ k: key, d: dev, e: Date.now() + SESSION_DAYS * 864e5 }));
  return p + "." + await hmac(env, p);
}
__name(makeSession, "makeSession");
async function readSession(env, req) {
  const c = cookies(req).egs;
  if (!c) return null;
  const [p, s] = c.split(".");
  if (!p || !s || !safeEq(await hmac(env, p), s)) return null;
  const o = JSON.parse(unb64uStr(p));
  if (o.e < Date.now()) return null;
  const lic = await getLic(env, o.k);
  if (!lic || !lic.active) return null;
  if (lic.expires && Date.parse(lic.expires) < Date.now()) return null;
  const dev = lic.devices.find((d) => d.id === o.d);
  if (!dev) return null;
  return { lic, dev };
}
__name(readSession, "readSession");
async function adminOk(env, req) {
  const h = req.headers.get("Authorization") || "";
  if (!h.startsWith("Basic ")) return false;
  const [u, ...pw] = atob(h.slice(6)).split(":");
  return safeEq(await hmac(env, u + ":" + pw.join(":")), await hmac(env, (env.ADMIN_USER || "admin") + ":" + env.ADMIN_PASSWORD));
}
__name(adminOk, "adminOk");
async function rateLimited(env, ip) {
  const k = "rl:" + ip + ":" + Math.floor(Date.now() / 9e5);
  const n = +(await env.LIC.get(k) || 0) + 1;
  await env.LIC.put(k, String(n), { expirationTtl: 1800 });
  return n > 20;
}
__name(rateLimited, "rateLimited");
var page = /* @__PURE__ */ __name((title, inner) => `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<style>body{margin:0;font:17px/1.5 system-ui,sans-serif;background:#F4F7F2;color:#111}header{background:#0E3909;color:#fff;padding:22px 20px}h1{margin:0;font:900 30px/1 Impact,sans-serif;letter-spacing:.02em}
main{max-width:1100px;margin:0 auto;padding:22px 16px}.card{background:#fff;border-radius:12px;padding:20px;box-shadow:0 2px 12px rgba(0,0,0,.08);max-width:460px;margin:30px auto}
input{font:inherit;width:100%;box-sizing:border-box;padding:12px;border:2px solid #A8C2A4;border-radius:8px;letter-spacing:.08em;text-transform:uppercase}button{font:inherit;background:#2F6B26;color:#fff;border:0;border-radius:8px;padding:12px 18px;font-weight:700;cursor:pointer;margin-top:12px;width:100%}
.err{color:#B3261E;font-weight:600}.muted{color:#666;font-size:14px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:20px}
.bk{display:block;text-decoration:none;color:inherit;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,.12)}.bk img{width:100%;aspect-ratio:210/297;object-fit:cover;display:block}.bk b{display:block;padding:10px 12px}
</style></head><body><header><h1>EASY GERMAN</h1></header><main>${inner}</main></body></html>`, "page");
var LOGIN_JS = `<script>
function devId(){let id=null;try{id=localStorage.getItem('eg-device')}catch(e){}if(!id){id=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now());try{localStorage.setItem('eg-device',id)}catch(e){}}return id}
async function fp(){const s=[navigator.userAgent,navigator.platform,navigator.language,screen.width+'x'+screen.height,screen.colorDepth,Intl.DateTimeFormat().resolvedOptions().timeZone,navigator.hardwareConcurrency||0,navigator.maxTouchPoints||0].join('|');const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}
function devName(){const u=navigator.userAgent;const t=/iPad|Tablet|Android(?!.*Mobile)/i.test(u)||(navigator.maxTouchPoints>1&&/Mac/.test(u))?'Tablet':/Mobi|iPhone|Android/i.test(u)?'Handy':'Computer';const b=/Edg\\//.test(u)?'Edge':/Chrome\\//.test(u)?'Chrome':/Firefox\\//.test(u)?'Firefox':/Safari\\//.test(u)?'Safari':'Browser';return t+' \xB7 '+b}
document.getElementById('f').onsubmit=async e=>{e.preventDefault();const m=document.getElementById('m');m.textContent='\u2026';
const r=await fetch('/api/activate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:document.getElementById('k').value,id:devId(),fp:await fp(),name:devName()})});
const j=await r.json();if(j.ok)location.href='/';else{m.className='err';m.textContent=j.error}}
<\/script>`;
async function books(env, req) {
  const out = [];
  for (let n = 1; n <= 12; n++) {
    const s = await env.BOOKS.get(`asset:/band${n}/book-data.js`);
    if (s) {
      const m = s.match(/"book": (\{[^}]*\})/);
      out.push(m ? JSON.parse(m[1]) : { no: n, label: "Band " + n, code: n <= 5 ? "A1." + n : "B1." + (n - 5), subtitle: "" });
    }
  }
  return out;
}
__name(books, "books");
var worker_default = {
  async fetch(req, env) {
    const u = new URL(req.url), p = decodeURIComponent(u.pathname), ip = req.headers.get("CF-Connecting-IP") || "0";
    if (!env.SECRET || env.SECRET.length < 24 || !env.ADMIN_PASSWORD) return new Response("Server not configured: set SECRET and ADMIN_PASSWORD.", { status: 500 });
    if (p === "/api/activate" && req.method === "POST") {
      if (await rateLimited(env, ip)) return json({ ok: false, error: "Zu viele Versuche. Bitte sp\xE4ter erneut versuchen. / Too many attempts." }, 429);
      const b = await req.json().catch(() => ({}));
      const lic = await getLic(env, b.key);
      if (!lic || !lic.active) {
        await log(env, "activate_fail", { ip });
        return json({ ok: false, error: "Ung\xFCltiger Lizenzschl\xFCssel. / Invalid licence key." }, 403);
      }
      if (lic.expires && Date.parse(lic.expires) < Date.now()) return json({ ok: false, error: "Lizenz abgelaufen. / Licence expired." }, 403);
      const dev = { id: String(b.id || "").slice(0, 64), fp: String(b.fp || "").slice(0, 64), ua: (req.headers.get("User-Agent") || "").slice(0, 200), name: String(b.name || "").slice(0, 60) };
      let d = lic.devices.find((x) => x.id === dev.id) || dev.fp && lic.devices.find((x) => x.fp === dev.fp && x.ua === dev.ua);
      let added = false;
      if (!d) {
        if (lic.devices.length >= (lic.maxDevices || maxDev(env))) {
          await log(env, "device_limit", { ip, key: lic.key, name: lic.name });
          return json({ ok: false, error: `Diese Lizenz ist bereits auf ${lic.maxDevices || maxDev(env)} Ger\xE4ten aktiv. Bitte wende dich an den Verlag. / This licence is already active on ${lic.maxDevices || maxDev(env)} devices.` }, 403);
        }
        d = { ...dev, first: (/* @__PURE__ */ new Date()).toISOString() };
        lic.devices.push(d);
        added = true;
      }
      d.id = dev.id;
      d.last = (/* @__PURE__ */ new Date()).toISOString();
      await putLic(env, lic);
      await log(env, added ? "device_added" : "device_login", { ip, key: lic.key, name: lic.name, device: d.name });
      return json({ ok: true }, 200, { "Set-Cookie": `egs=${await makeSession(env, lic.key, d.id)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}` });
    }
    if (p === "/logout") return new Response(null, { status: 302, headers: { Location: "/", "Set-Cookie": "egs=; Path=/; Max-Age=0" } });
    if (p.startsWith("/admin")) {
      if (!await adminOk(env, req)) return new Response("Admin login required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Easy German Admin"' } });
      if (p === "/admin" || p === "/admin/") return html(ADMIN_HTML);
      if (p === "/admin/api/state") return json({ licences: await allLics(env), books: await books(env, req), defaultMax: maxDev(env), log: await recentLog(env) });
      if (p === "/admin/api/create" && req.method === "POST") {
        const b = await req.json();
        const lic = {
          key: newKey(),
          name: String(b.name || "").slice(0, 80),
          email: String(b.email || "").slice(0, 120),
          note: String(b.note || "").slice(0, 200),
          books: (b.books || []).map(Number).filter((n) => n >= 1 && n <= 12),
          maxDevices: Math.max(1, Math.min(10, +b.maxDevices || maxDev(env))),
          expires: b.expires || null,
          active: true,
          created: (/* @__PURE__ */ new Date()).toISOString(),
          devices: []
        };
        await putLic(env, lic);
        await log(env, "licence_created", { key: lic.key, name: lic.name });
        return json(lic);
      }
      if (p === "/admin/api/update" && req.method === "POST") {
        const b = await req.json(), lic = await getLic(env, b.key);
        if (!lic) return json({ error: "not found" }, 404);
        if ("active" in b) lic.active = !!b.active;
        if (b.removeDevice) lic.devices = lic.devices.filter((d) => d.id !== b.removeDevice);
        if (b.resetDevices) lic.devices = [];
        if (b.books) lic.books = b.books.map(Number);
        if (b.maxDevices) lic.maxDevices = Math.max(1, Math.min(10, +b.maxDevices));
        if ("expires" in b) lic.expires = b.expires || null;
        await putLic(env, lic);
        await log(env, "licence_updated", { key: lic.key, name: lic.name, change: Object.keys(b).join(",") });
        return json(lic);
      }
      return new Response("Not found", { status: 404 });
    }
    const s = await readSession(env, req);
    if (p === "/api/check") return json({ ok: !!s, name: s && s.lic.name }, s ? 200 : 401);
    if (p === "/" || p === "/index.html") {
      if (!s) return html(page("Easy German \u2013 Login", `<div class="card"><h2>Interaktive Ausgabe</h2><p>Bitte gib deinen pers\xF6nlichen Lizenzschl\xFCssel ein.<br><span class="muted">Please enter your personal licence key. One key works on up to ${maxDev(env)} of your devices.</span></p>
        <form id="f"><input id="k" placeholder="XXXX-XXXX-XXXX-XXXX" autocomplete="off" required><button>Aktivieren \xB7 Activate</button></form><p id="m" class="muted"></p></div>${LOGIN_JS}`));
      const all = await books(env, req);
      const card = (b) => `<a class="bk" href="/band${b.no}/"><img src="/band${b.no}/img/cover.jpg" alt=""><b>${esc(b.label)} \xB7 ${esc(b.code)}<br><span class="muted">${esc(b.subtitle)}</span></b></a>`;
      const mine = all.filter((b) => s.lic.books.includes(b.no));
      const grp = (t, xs) => xs.length ? `<h2>${t}</h2><div class="grid">${xs.map(card).join("")}</div>` : "";
      const grouped = grp("A1", mine.filter((b) => b.no <= 5)) + grp("B1", mine.filter((b) => b.no >= 6));
      const list = all.filter((b) => s.lic.books.includes(b.no)).map((b) => `<a class="bk" href="/band${b.no}/"><img src="/band${b.no}/img/cover.jpg" alt=""><b>${esc(b.label)} \xB7 ${esc(b.code)}<br><span class="muted">${esc(b.subtitle)}</span></b></a>`).join("");
      return html(page("Easy German \u2013 Bibliothek", `<p>Lizenziert f\xFCr <b>${esc(s.lic.name)}</b> \xB7 ${esc(s.dev.name)} \xB7 <a href="/logout">Abmelden</a></p>${grouped || "<p>Keine B\xFCcher in dieser Lizenz.</p>"}`));
    }
    const m = p.match(/^\/band(\d{1,2})(\/.*)?$/);
    if (m) {
      const n = +m[1];
      let rest = m[2] || "/";
      if (!s) return new Response(null, { status: 302, headers: { Location: "/" } });
      if (!s.lic.books.includes(n)) return new Response("Dieses Buch ist nicht in deiner Lizenz enthalten. / This book is not part of your licence.", { status: 403 });
      if (rest === "/") rest = "/index.html";
      if (rest === "/book-data.js") {
        const js = await env.BOOKS.get(`asset:/band${n}/book-data.js`);
        if (!js) return new Response("Not found", { status: 404 });
        return new Response(js + `
window.LICENSEE=${JSON.stringify({ name: s.lic.name, device: s.dev.name })};
`, { headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store", ...H } });
      }
      return asset(env, `/band${n}${rest}`);
    }
    return new Response("Not found", { status: 404 });
  }
};
export {
  worker_default as default
};
