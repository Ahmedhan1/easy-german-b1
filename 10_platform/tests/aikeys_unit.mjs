// Unit test (no network): several Groq keys, OpenRouter fallback, keys never leak.
// Run from 10_platform: node --no-warnings tests/aikeys_unit.mjs
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const db = new DatabaseSync(":memory:");
for (const f of ["schema.sql", ...fs.readdirSync(path.join(ROOT, "migrations")).sort().map((m) => "migrations/" + m)]) { try { db.exec(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch {} }
const stmt = (sql) => { let args = []; const o = { sel: /^\s*SELECT/i.test(sql), bind: (...a) => { args = a.map((x) => (typeof x === "boolean" ? +x : x)); return o; },
  first: async () => db.prepare(sql).get(...args) ?? null, all: async () => ({ results: db.prepare(sql).all(...args) }), run: async () => { const r = db.prepare(sql).run(...args); return { meta: { changes: r.changes, size_after: 0 } }; } }; return o; };
const DB = { prepare: stmt, batch: async (l) => Promise.all(l.map((s) => (s.sel ? s.all() : s.run()))) };
const calls = [];
globalThis.fetch = async (url, init = {}) => {
  url = String(url); const auth = (init.headers || {}).Authorization || (init.headers || {})["x-goog-api-key"] || ""; calls.push(url.replace(/https:\/\/([^/]+).*/, "$1") + " " + auth.slice(-6));
  const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });
  if (url.endsWith("/openai/v1/models")) return auth.includes("BAD") ? J({}, 401) : J({ data: [] });
  if (url.endsWith("/api/v1/key")) return J({ data: {} });
  if (url.endsWith("/api/v1/models")) return J({ data: [{ id: "x/free-model:free", name: "Free", context_length: 8000, pricing: { prompt: "0", completion: "0" } }, { id: "x/paid", pricing: { prompt: "0.001", completion: "0.002" } }] });
  if (url.includes("api.groq.com/openai/v1/chat")) return auth.includes("AAAAAA") || globalThis.ALL_GROQ_DOWN ? J({ error: "rate" }, 429) : J({ choices: [{ message: { content: "Hallo von Groq" } }], usage: { total_tokens: 50 } });
  if (url.includes("openrouter.ai/api/v1/chat")) return J({ choices: [{ message: { content: "Hallo von OpenRouter" } }] });
  return J({}, 404);
};
const W = (await import(path.join(ROOT, "public/_worker.js"))).default;
const env = { DB, SECRET: "x".repeat(32), ADMIN_PASSWORD: "local-test-pass-123", GROQ_API_KEY: "gsk_envkeyone1111111111111,gsk_envkeytwo2222222222222", ASSETS: { fetch: () => new Response("") }, UPLOADS: { list: async () => ({ objects: [], truncated: false }) } };
const ctx = { waitUntil: () => {} };
let cookie = "";
const call = async (p, method = "GET", body) => { const r = await W.fetch(new Request("https://dabeideutsch.com" + p, { method, headers: { "Content-Type": "application/json", Cookie: cookie, "CF-Connecting-IP": "1.2.3.4" }, body: body ? JSON.stringify(body) : undefined }), env, ctx);
  const sc = r.headers.get("Set-Cookie"); if (sc) cookie = sc.split(";")[0]; return r.json(); };
let pass = 0, fail = 0; const ok = (n, c, x = "") => { c ? pass++ : fail++; console.log((c ? "PASS " : "FAIL ") + n + (x ? " — " + x : "")); };
ok("admin login", (await call("/api/admin/login", "POST", { password: "local-test-pass-123" })).ok);
const KA = "gsk_AAAAAAAAAAAAAAAAAAAAAAAAAAAA", KB = "gsk_BBBBBBBBBBBBBBBBBBBBBBBBBBBB", KOR = "sk-or-v1-CCCCCCCCCCCCCCCCCCCCCCCC";
ok("bad key refused", !(await call("/api/admin/ai-keys", "POST", { provider: "groq", key: "gsk_BADBADBADBADBADBADBADBAD" })).ok);
ok("add groq key A", (await call("/api/admin/ai-keys", "POST", { provider: "groq", key: KA, label: "A" })).ok);
ok("add groq key B", (await call("/api/admin/ai-keys", "POST", { provider: "groq", key: KB, label: "B" })).ok);
ok("duplicate refused", !(await call("/api/admin/ai-keys", "POST", { provider: "groq", key: KB })).ok);
ok("add openrouter key", (await call("/api/admin/ai-keys", "POST", { provider: "openrouter", key: KOR })).ok);
const list = await call("/api/admin/ai-keys");
ok("list masked, env keys counted", list.keys.groq.length === 2 && list.env.groq === 2 && !JSON.stringify(list).includes(KA) && !JSON.stringify(list).includes("envkeyone"), JSON.stringify(list.keys.groq.map((k) => k.masked)));
ok("settings never show keys", !JSON.stringify(await call("/api/admin/settings")).includes("gsk_") && !JSON.stringify(await call("/api/config")).includes("gsk_"));
ok("overview counts keys", JSON.stringify((await call("/api/admin/overview")).ai_ready) === '{"groq":4,"openrouter":1,"gemini":0,"mock":false}', JSON.stringify((await call("/api/admin/overview")).ai_ready));
const free = await call("/api/admin/openrouter-free"); ok("free model list", free.models.length === 1 && free.models[0].id === "x/free-model:free");
const S = await call("/api/admin/settings"); await call("/api/admin/settings", "PUT", { ai: { ...S.ai, order: ["groq", "openrouter", "gemini"], openrouter_model: "x/free-model:free" } });
let provs = new Set(); for (let i = 0; i < 12; i++) { calls.length = 0; const r = await call("/api/admin/ai-test", "POST"); provs.add(r.provider); }
ok("groq answers even when key A is rate-limited", [...provs].every((p) => /^groq:/.test(p)), [...provs].join(","));
globalThis.ALL_GROQ_DOWN = true; calls.length = 0; const r2 = await call("/api/admin/ai-test", "POST");
ok("all groq keys down → OpenRouter takes over", /^openrouter:x\/free-model:free$/.test(r2.provider || ""), r2.provider || r2.error);
const cap = await call("/api/admin/capacity"); const tok = (cap.items || cap.caps || cap).find ? (cap.items || cap.caps || cap).find((c) => c.key === "tok") : null;
ok("token capacity grows with keys (3 models × 4 keys × 200k)", tok && tok.limit === 3 * 4 * 200000, tok && String(tok.limit));
const id = list.keys.groq[0].id; await call("/api/admin/ai-keys", "PATCH", { provider: "groq", id, on: false });
ok("key can be paused", (await call("/api/admin/ai-keys")).keys.groq.find((k) => k.id === id).on === false);
await call("/api/admin/ai-keys", "DELETE", { provider: "groq", id }); ok("key can be deleted", (await call("/api/admin/ai-keys")).keys.groq.length === 1);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
