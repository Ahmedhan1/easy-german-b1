// Query plans of the site Worker's SQL (QA-DB-01). No server: builds the D1 schema in memory (schema.sql + migrations/*.sql)
// with Node's built-in SQLite, runs EXPLAIN QUERY PLAN on every SELECT/UPDATE/DELETE with a WHERE in public/_worker.js and
// fails when a statement reads a whole table that grows with the number of students, unless it is listed in ALLOW with a reason.
// Run: node --no-warnings tests/query_plans.mjs   (part of 12_ops/check/fast_check.sh)
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), plat = path.join(here, '..');
const db = new DatabaseSync(':memory:');
const files = ['schema.sql', ...fs.readdirSync(path.join(plat, 'migrations')).filter((f) => f.endsWith('.sql')).sort().map((f) => 'migrations/' + f)];
for (const f of files) for (const st of fs.readFileSync(path.join(plat, f), 'utf8').replace(/--[^\n]*/g, '').split(';')) { if (st.trim()) try { db.exec(st); } catch {} }   // as full_check does: each file once; a repeat ALTER may fail
const src = fs.readFileSync(path.join(plat, 'public', '_worker.js'), 'utf8');
// tables the Worker creates on first use (not in schema/migrations) are created the same way here
for (const m of src.matchAll(/prepare\("((?:CREATE (?:TABLE|INDEX) IF NOT EXISTS|ALTER TABLE \w+ ADD COLUMN)[^"]*)"\)/g)) try { db.exec(m[1]); } catch {}
// tables that grow with students, attempts or traffic: a full read of these on a request path does not scale
const GROW = new Set(['xp_events', 'user_vocab', 'reading_progress', 'course_progress', 'course_tries', 'course_override', 'users', 'mail_log', 'submissions', 'bookings', 'enrollments', 'exams', 'points', 'arcade_runs', 'learn_progress', 'shop_orders', 'email_tokens', 'exam_attempts', 'messages', 'leads', 'audit', 'life_log', 'l60_log', 'downloads']);
// statements that may read a whole table, with the reason (matched by their start)
const ALLOW = [
  ["SELECT id, name FROM users WHERE role = 'trainer'", 'admin panel only: trainer list'],
  ["SELECT id, name, phone, email FROM users WHERE role = 'trainer'", 'admin panel only: trainer list'],
  ["SELECT id, name, phone, email, status, (SELECT COUNT(*) FROM users s WHERE s.trainer_id", 'admin panel only: trainers with student counts'],
  ["SELECT * FROM users WHERE role = 'preview' AND note", 'admin preview login, rare'],
  ["SELECT id FROM users t WHERE role = 'trainer' AND status = 'active' ORDER BY (SELECT COUNT(*) FROM users s WHERE s.trainer_id", 'admin approving a plan with a personal trainer: the least busy trainer (counts by the users_trainer index)'],
  ['SELECT user_id FROM submissions WHERE audio_key = ?1 UNION ALL SELECT user_id FROM exams WHERE json_extract', 'the exams half reads exams by a JSON field; only when an audio file is not a homework file (trainer playing an exam recording)'],
  ['SELECT id FROM leads WHERE speaking_key', 'placement speaking file served to staff, rare'],
  ['SELECT b.id, b.slot_id, b.user_id, b.attended, u.name, u.phone FROM bookings b', 'admin sessions list (upcoming bookings)'],
  ['DELETE FROM hits WHERE exp', 'cleanup, 2 % of limited calls; hits holds only counters'],
  ['SELECT f.*, (SELECT COALESCE(SUM(n),0) FROM downloads', 'admin file list; downloads holds one row per file and day'],
];
const qs = [...new Set([...src.matchAll(/prepare\("((?:SELECT|UPDATE|DELETE)[^"]*WHERE[^"]*)"\)/g)].map((m) => m[1]))];
let pass = 0, fail = 0; const bad = [], allowed = [];
for (const q of qs) {
  let plan; try { plan = db.prepare('EXPLAIN QUERY PLAN ' + q).all().map((r) => r.detail); } catch (e) { fail++; bad.push(`cannot explain: ${e.message} | ${q.slice(0, 120)}`); continue; }
  const scans = plan.map((d) => /^SCAN (\w+)/.exec(d)).filter((m) => m && !/USING (COVERING )?INDEX/.test(m.input)).map((m) => m[1]);
  // aliases (FROM bookings b): map back to the table name
  const real = scans.map((a) => (new RegExp(`(?:FROM|JOIN)\\s+(\\w+)\\s+${a}\\b`).exec(q) || [, a])[1]).filter((t) => GROW.has(t));
  if (!real.length) { pass++; continue; }
  const ok = ALLOW.find(([start]) => q.startsWith(start));
  if (ok) { pass++; allowed.push(`${real.join(',')}: ${ok[1]}`); } else { fail++; bad.push(`full read of ${real.join(',')}: ${q.slice(0, 140)}`); }
}
for (const b of bad) console.log('FAIL', b);
console.log(`${qs.length} statements explained; ${allowed.length} allowed full reads (admin/rare)`);
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
