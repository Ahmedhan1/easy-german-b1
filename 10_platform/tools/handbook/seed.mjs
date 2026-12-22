// Invented people for the screenshots of the handbooks, in their own empty local database (never the live one):
//   npx wrangler@4 d1 execute dabei --local --persist-to STATE --file schema.sql
//   npx wrangler@4 pages dev --port 8790 --persist-to STATE     then    STATE=… node tools/handbook/seed.mjs
import { execFileSync } from "node:child_process"; import { readFileSync, writeFileSync } from "node:fs";
const L = process.env.BASE || "http://127.0.0.1:8790", STATE = process.env.STATE, D = new URL("../../", import.meta.url).pathname;
if (!/^http:\/\/127\.0\.0\.1:/.test(L) || !STATE) throw new Error("local site and STATE only");
const sql = (q) => { const f = STATE + "/q.sql"; writeFileSync(f, q); return JSON.parse(execFileSync("npx", ["wrangler@4", "d1", "execute", "dabei", "--local", "--persist-to", STATE, "--json", "--file", f], { cwd: D, stdio: ["ignore", "pipe", "ignore"] }).toString()); };
const call = async (p, b, c) => { const r = await fetch(L + p, { method: b ? "POST" : "GET", headers: { "content-type": "application/json", ...(c ? { Cookie: c } : {}) }, body: b ? JSON.stringify(b) : undefined }); return { c: (r.headers.get("set-cookie") || "").split(";")[0], j: await r.json().catch(() => ({})) }; };
const E = (s) => String(s).replace(/'/g, "''"), DAY = 864e5, iso = (t) => new Date(t).toISOString();
const adm = (await call("/api/admin/login", { password: "local-test-pass-123" })).c;
const ok = (x, w) => { if (x.j && x.j.ok === false) throw new Error(w + " " + JSON.stringify(x.j)); return x; };
ok(await call("/api/admin/trainers", { name: "Lena Hoffmann", email: "lena@example.com", password: "trainer-pass-1", phone: "01000000001" }, adm), "trainer"); ok(await call("/api/admin/trainers", { name: "Hany Mahmoud", email: "hany@example.com", password: "trainer-pass-1", phone: "01000000002" }, adm), "trainer");
const P = [["Sara", "Ahmed", ["A1", "A2", "B1", "B2", "C1"], "komplett", 48, 1], ["Omar", "Khaled", ["A1"], "pro", 12, 1], ["Mariam", "Hassan", ["A2"], "pro", 12, 1], ["Youssef", "Ali", ["B1"], "exam", 4, 1], ["Nada", "Samir", ["A1", "A2", "B1"], "ziel", 36, 2], ["Karim", "Adel", ["B2"], "b2", 0, 2]];
const T = sql("SELECT id FROM users WHERE role = 'trainer' ORDER BY id")[0].results.map((x) => x.id), ids = {}, ck = {};
for (const [i, [f, l, lv, pk, n, t]] of P.entries()) { const email = f.toLowerCase() + "@example.com"; sql("DELETE FROM hits"); const r = ok(await call("/api/auth/register", { first_name: f, last_name: l, phone: "0101234560" + i, email, password: "secret123", country: "Egypt", city: "Cairo", birth_date: "1998-05-04", birth_place: "Cairo", lang: "ar" }), "reg"); ck[f] = r.c;
  await call("/api/placement", { goal: "Arbeit", level: lv[0], scores: { label: lv[0], start: lv[0] + ".1", Grammatik: 0.6, Lesen: 0.7, Hören: 0.5, Schreiben: 0.5 }, detail: {}, writing: `Ich heiße ${f} und ich lerne Deutsch für die Arbeit.`, lang: "ar" }, r.c);
  ids[f] = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].results[0].id; ok(await call("/api/admin/students", { id: ids[f], action: "enroll", levels: lv, package: pk, months: 6, sessions: n, trainer_id: T[t - 1] }, adm), "enrol"); }
// two weeks of work: lessons of the real course, in order, with times and marks
const C = JSON.parse(readFileSync(D + "tools/milestones/course.json")), q = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const WORK = { Sara: ["A1", 19, 0], Omar: ["A1", 11, 0], Mariam: ["A2", 12, 1], Youssef: ["B1", 9, 0], Nada: ["A1", 6, 5], Karim: ["B2", 8, 2] };
for (const [f, [lv, n, back]] of Object.entries(WORK)) { const it = C[lv].flatMap((w) => w.items).filter((i) => !i.opt && !["exam"].includes(i.k)).slice(0, n);
  it.forEach((i, x) => { const d = Math.round(back + ((n - 1 - x) / n) * 11), last = d === 0, t = Date.now() - d * DAY - (last ? (n - x) * 11 * 6e4 + 9e5 : (2 + rnd() * 5) * 36e5), s = 80 + Math.round(rnd() * 20);
    if (rnd() < 0.3) q.push(`INSERT INTO course_tries (user_id, level, k, item, created, score) VALUES (${ids[f]}, '${lv}', '${i.k}', '${i.id}', '${iso(t - 5e5)}', ${55 + Math.round(rnd() * 20)})`);
    q.push(`INSERT INTO course_tries (user_id, level, k, item, created, score) VALUES (${ids[f]}, '${lv}', '${i.k}', '${i.id}', '${iso(t)}', ${s})`, `INSERT OR REPLACE INTO course_progress (user_id, level, k, item, best, tries, passed, last) VALUES (${ids[f]}, '${lv}', '${i.k}', '${i.id}', ${s}, 1, '${iso(t)}', '${iso(t)}')`); });
  q.push(`UPDATE users SET last_seen = '${iso(Date.now() - back * DAY - 9e5)}' WHERE id = ${ids[f]}`); }
q.push(`INSERT INTO certificates (id, user_id, level, name, score, issued, type, detail, first_name, last_name, birth_date, birth_place) VALUES ('DD-A1-MUSTR-12345', ${ids.Sara}, 'A1', 'Sara Ahmed', 91, '${iso(Date.now() - 2 * DAY)}', 'exam', '{}', 'Sara', 'Ahmed', '1998-05-04', 'Cairo')`);
for (const [f, who, b, m, seen] of [["Sara", "student", "Hallo Lena! Ich verstehe den Unterschied zwischen mir und mich nicht.", 300, 1], ["Sara", "trainer", "Hallo Sara! mich = Akkusativ (Er sieht mich), mir = Dativ (Er hilft mir). Wir üben das in der nächsten Stunde.", 240, 1], ["Sara", "student", "Danke! Jetzt ist es klar.", 180, 0], ["Omar", "student", "Guten Tag, wann ist die nächste Sitzung?", 95, 0]])
  q.push(`INSERT INTO messages (user_id, created, sender, body, seen) VALUES (${ids[f]}, '${iso(Date.now() - m * 6e4)}', '${who}', '${E(b)}', ${seen})`);
const at = (d, h) => { const x = new Date(Date.now() + d * DAY); x.setUTCHours(h, 0, 0, 0); return iso(x); };
for (const [d, h, lv, t, cap] of [[1, 16, "A1", "Sprechen A1: Sich vorstellen", 6], [2, 17, "A1", "Sprechen A1: Fragen stellen", 6], [3, 16, "A2", "Sprechen A2: Etwas gemeinsam planen", 6], [4, 18, "B1", "Prüfungstraining B1: Diskussion", 4], [-3, 16, "A1", "Sprechen A1: Im Café", 6], [-8, 16, "A1", "Sprechen A1: Kennenlernen", 6]])
  q.push(`INSERT INTO slots (starts_at, minutes, kind, capacity, level, title, link) VALUES ('${at(d, h)}', 45, 'session', ${cap}, '${lv}', '${t}', 'https://meet.example.com/dabei')`);
for (const [d, h] of [[1, 12], [1, 13], [2, 12], [2, 14]]) q.push(`INSERT INTO slots (starts_at, minutes, kind, capacity) VALUES ('${at(d, h)}', 20, 'consult', 1)`);
q.push(`INSERT INTO questions (created, name, phone, topic, message) VALUES ('${iso(Date.now() - 5e6)}', 'Huda Mostafa', '01012345699', 'packages', 'هل يمكن أن أبدأ من A2 مباشرة؟')`);
sql(q.join(";\n") + ";"); const S = sql("SELECT id, starts_at FROM slots WHERE kind = 'session' ORDER BY starts_at")[0].results, b = [];
for (const [f, i, a] of [["Sara", 0, 1], ["Sara", 1, 1], ["Sara", 2, 0], ["Omar", 1, 1], ["Omar", 2, 0], ["Mariam", 4, 0], ["Youssef", 5, 0]]) b.push(`INSERT INTO bookings (slot_id, created, name, status, user_id, attended) VALUES (${S[i].id}, '${iso(Date.now() - 9 * DAY)}', '${f}', 'booked', ${ids[f]}, ${a})`, `UPDATE slots SET booked = booked + 1 WHERE id = ${S[i].id}`);
sql(b.join(";\n") + ";");
await call("/api/admin/assignments?level=A1", null, adm); const hw = sql("SELECT id FROM assignments WHERE level = 'A1' ORDER BY id LIMIT 3")[0].results; for (const [f, x, st] of [["Sara", "Ich heiße Sara. Ich bin 27 Jahre alt und komme aus Kairo. Ich arbeite in einem Krankenhaus und lerne jeden Abend Deutsch.", "submitted"], ["Omar", "Liebe Frau Wagner, ich kann morgen nicht kommen, weil ich krank bin. Viele Grüße, Omar", "submitted"]]) if (hw[0]) sql(`INSERT INTO submissions (user_id, assignment_id, created, text, status) VALUES (${ids[f]}, ${hw[0].id}, '${iso(Date.now() - 4e6)}', '${E(x)}', '${st}')`);
console.log("ok", ids, hw.length);
