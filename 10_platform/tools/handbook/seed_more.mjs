// Second part of the demo data (after seed.mjs): a live lesson that starts soon with its trainer, a note after a past one, a
// parent account with one child, today's magazine topic. Same rules: local site and STATE only, invented people.
import { execFileSync } from "node:child_process"; import { writeFileSync } from "node:fs";
const L = process.env.BASE || "http://127.0.0.1:8790", STATE = process.env.STATE, D = new URL("../../", import.meta.url).pathname;
if (!/^http:\/\/127\.0\.0\.1:/.test(L) || !STATE) throw new Error("local site and STATE only");
const sql = (q) => { const f = STATE + "/q.sql"; writeFileSync(f, q); return JSON.parse(execFileSync("npx", ["wrangler@4.176.0", "d1", "execute", "dabei", "--local", "--persist-to", STATE, "--json", "--file", f], { cwd: D, stdio: ["ignore", "pipe", "ignore"] }).toString()); };
const call = async (p, b, c) => { const r = await fetch(L + p, { method: b ? "POST" : "GET", headers: { "content-type": "application/json", ...(c ? { Cookie: c } : {}) }, body: b ? JSON.stringify(b) : undefined }); return { c: (r.headers.get("set-cookie") || "").split(";")[0], j: await r.json().catch(() => ({})) }; };
const iso = (t) => new Date(t).toISOString(), now = Date.now(), room = "https://meet.google.com/abc-defg-hij";
const lena = sql("SELECT id FROM users WHERE email = 'lena@example.com'")[0].results[0].id, sara = sql("SELECT id FROM users WHERE email = 'sara@example.com'")[0].results[0].id;
const S = sql(`SELECT s.id, s.title FROM slots s JOIN bookings b ON b.slot_id = s.id WHERE b.user_id = ${sara} AND s.kind = 'session' ORDER BY s.starts_at`)[0].results, last = S[S.length - 1], past = S[S.length - 2];
sql(`UPDATE slots SET link = NULL, host = ${lena}, week = 1 WHERE kind = 'session'; UPDATE slots SET starts_at = '${iso(now + 50 * 6e4)}' WHERE id = ${last.id}; UPDATE slots SET starts_at = '${iso(now - 2 * 864e5)}' WHERE id = ${past.id};
  INSERT OR REPLACE INTO service_state (k, v, at) VALUES ('room:${lena}', '${room}', '${iso(now)}'); INSERT OR REPLACE INTO live_rooms (slot_id, started) VALUES (${last.id}, '${iso(now)}');
  INSERT OR REPLACE INTO live_rooms (slot_id, note) VALUES (${past.id}, 'Neue Wörter: die Speisekarte, bestellen, die Rechnung\nBitte üben: „Ich hätte gern …“'); INSERT OR IGNORE INTO live_visits (slot_id, user_id, joined) VALUES (${last.id}, ${sara}, '${iso(now)}');
  UPDATE bookings SET attended = 1 WHERE slot_id = ${past.id}; DELETE FROM hits;`);
if (!sql("SELECT id FROM users WHERE phone = '01098765432'")[0].results.length) {
  const p = await call("/api/auth/register", { first_name: "Mona", last_name: "Adel", phone: "01098765432", password: "mona-pass-1", kind: "parent", as: "parent", lang: "ar" }); if (p.j.ok === false) throw new Error(JSON.stringify(p.j));
  const c = await call("/api/me/family", { act: "child", name: "Adam", age: 9, login: "adam2027", password: "adam-12" }, p.c); if (!c.j.ok) throw new Error("child " + JSON.stringify(c.j));
  const k = await call("/api/auth/login", { login: "adam2027", password: "adam-12" }), day = (n) => iso(now - n * 864e5).slice(0, 10);
  await call("/api/me/learn", { data: { kids: { "k1-hallo": { st: { words: 90, story: 100 }, done: now } }, days: { [day(0)]: 3, [day(1)]: 2, [day(3)]: 4 } } }, k.c); }
const s = await call("/api/auth/login", { login: "sara@example.com", password: "secret123" }); const r = await call("/api/me/reading", null, s.c); await fetch(L + "/api/cron/tick", { method: "POST", headers: { "X-Tick": sql("SELECT v FROM service_state WHERE k = 'tick_key'")[0].results[0].v } }); console.log("ok", last.title, (r.j.items || []).length);
