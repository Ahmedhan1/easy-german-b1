// Unit test (no network): Workers AI is the free fallback after Groq and never passes its daily neuron cap.
// Run from 10_platform: node --no-warnings tests/cf_unit.mjs
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const db = new DatabaseSync(":memory:");
for (const f of ["schema.sql", ...fs.readdirSync(path.join(ROOT, "migrations")).sort().map((m) => "migrations/" + m)]) { try { db.exec(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch {} }
const stmt = (sql) => { let args = []; const o = { sel: /^\s*SELECT/i.test(sql), bind: (...a) => { args = a.map((x) => (typeof x === "boolean" ? +x : x)); return o; },
  first: async () => db.prepare(sql).get(...args) ?? null, all: async () => ({ results: db.prepare(sql).all(...args) }), run: async () => { const r = db.prepare(sql).run(...args); return { meta: { changes: r.changes, size_after: 0 } }; } }; return o; };
const DB = { prepare: stmt, batch: async (l) => Promise.all(l.map((s) => (s.sel ? s.all() : s.run()))) };
let groqDown = false, longReplies = false;
globalThis.fetch = async (url) => {
  url = String(url); const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });
  if (url.includes("api.groq.com/openai/v1/chat")) return groqDown ? J({ error: "rate" }, 429) : J({ choices: [{ message: { content: "Hallo von Groq" } }], usage: { total_tokens: 50 } });
  return J({}, 404);
};
const runs = [];
const AI = { run: async (model, input) => { runs.push({ model, input }); return longReplies ? { response: "Hallo ".repeat(1500), usage: { prompt_tokens: 1000, completion_tokens: 1500 } } : { response: "Hallo von Workers AI" }; } };
const W = (await import(path.join(ROOT, "public/_worker.js"))).default;
const env = { DB, AI, SECRET: "x".repeat(32), ADMIN_PASSWORD: "local-test-pass-123", GROQ_API_KEY: "gsk_envkeyone1111111111111", ASSETS: { fetch: () => new Response("") }, UPLOADS: { list: async () => ({ objects: [], truncated: false }) } };
const ctx = { waitUntil: () => {} };
let cookie = "";
const call = async (p, method = "GET", body) => { const r = await W.fetch(new Request("https://dabeideutsch.com" + p, { method, headers: { "Content-Type": "application/json", Cookie: cookie, "CF-Connecting-IP": "1.2.3.4" }, body: body ? JSON.stringify(body) : undefined }), env, ctx);
  const sc = r.headers.get("Set-Cookie"); if (sc) cookie = sc.split(";")[0]; return r.json(); };
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : fail++; console.log((c ? "PASS " : "FAIL ") + n + (x ? " — " + x : "")); };
const used = () => (db.prepare("SELECT n FROM hits WHERE k = ?").get("cfn:" + new Date().toISOString().slice(0, 10)) || { n: 0 }).n;

ok("admin login", (await call("/api/admin/login", "POST", { password: "local-test-pass-123" })).ok);
let r = await call("/api/admin/ai-test", "POST");
ok("Groq answers while it is up; Workers AI is not called", /^groq:/.test(r.provider) && runs.length === 0, r.provider);
groqDown = true;
r = await call("/api/admin/ai-test", "POST");
ok("Groq over its limit: Workers AI answers", /^cf:@cf\//.test(r.provider) && runs.length === 1, r.provider);
ok("the call reserved its neurons", used() > 0 && used() < 200, String(used()));
const ov = await call("/api/admin/overview");
ok("admin overview shows today's neurons and the cap", ov.ai_cf && ov.ai_cf.on === true && ov.ai_cf.neurons_today === used() && ov.ai_cf.cap === 8000, JSON.stringify(ov.ai_cf));

const S = await call("/api/admin/settings");
await call("/api/admin/settings", "PUT", { ai: { ...S.ai, cf_neurons: used() + 1 } });   // room for no further call
const before = runs.length, n0 = used();
r = await call("/api/admin/ai-test", "POST");
ok("over the cap: Workers AI is not called", runs.length === before && !(r.provider || "").startsWith("cf:"), JSON.stringify(r).slice(0, 160));
ok("a refused reservation is given back", used() === n0, `${n0} → ${used()}`);

await call("/api/admin/settings", "PUT", { ai: { ...S.ai, cf_neurons: 99999 } }); longReplies = true;   // ~334 neurons a call
for (let i = 0; i < 400 && used() <= 9500; i++) await call("/api/admin/ai-test", "POST");
ok("the cap never goes above 9,500 of the 10,000 free neurons", used() <= 9500 && used() > 9000, String(used()));
const b1 = runs.length; await call("/api/admin/ai-test", "POST"); ok("at the cap: no further Workers AI call", runs.length === b1);

await call("/api/admin/settings", "PUT", { ai: { ...S.ai, cf_neurons: 0 } });
db.prepare("DELETE FROM hits WHERE k LIKE 'cfn:%'").run();
const b0 = runs.length; await call("/api/admin/ai-test", "POST");
ok("cf_neurons 0 switches Workers AI off", runs.length === b0);

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
