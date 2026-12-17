// Database setup replay (audit AR-1, "migrations replay stops at the duplicate ai column"). No server.
// full_check.sh and tests/README.md build a local D1 by running schema.sql and then every file in migrations/ statement by
// statement. schema.sql already holds the result of the early migrations, so those statements meet columns and tables that
// exist and fail with "duplicate column" / "already exists" – harmless, and the reason a whole-file run stops. Any other
// error was hidden in setup.log. This check replays the same way and fails on:
//   1. an error that is not "the thing is already there" (a broken migration);
//   2. a table, column or index a migration declares that the replayed database does not have;
//   3. a replay of only the migrations after the last one folded into schema.sql (an upgrade path) that errors.
// Run: node --no-warnings tests/migrations_replay.mjs   (part of 12_ops/check/fast_check.sh)
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), plat = path.join(here, '..');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const migs = fs.readdirSync(path.join(plat, 'migrations')).filter((f) => f.endsWith('.sql')).sort();
const stmts = (f) => fs.readFileSync(path.join(plat, f), 'utf8').replace(/--[^\n]*/g, '').split(';').map((s) => s.trim()).filter(Boolean);
const HARMLESS = /duplicate column name|already exists/i;

const db = new DatabaseSync(':memory:'), other = [], skipped = {};
for (const st of stmts('schema.sql')) try { db.exec(st); } catch (e) { other.push(`schema.sql: ${e.message}`); }
for (const f of migs) for (const st of stmts('migrations/' + f)) {
  try { db.exec(st); } catch (e) { if (HARMLESS.test(e.message)) skipped[f] = (skipped[f] || 0) + 1; else other.push(`${f}: ${e.message} :: ${st.slice(0, 80)}`); }
}
ok('schema.sql + every migration: the only errors are «already there» (no broken statement hidden in setup.log)', !other.length, other.slice(0, 3).join(' | '));

const tables = new Set(db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map((r) => r.name));
const indexes = new Set(db.prepare("SELECT name FROM sqlite_master WHERE type = 'index'").all().map((r) => r.name));
const cols = (t) => new Set(db.prepare(`PRAGMA table_info(${t})`).all().map((r) => r.name));
const missing = [];
for (const f of migs) { const s = fs.readFileSync(path.join(plat, 'migrations', f), 'utf8');
  for (const [, t] of s.matchAll(/CREATE TABLE IF NOT EXISTS (\w+)/gi)) if (!tables.has(t)) missing.push(`${f}: table ${t}`);
  for (const [, t, c] of s.matchAll(/ALTER TABLE (\w+) ADD COLUMN (\w+)/gi)) if (!cols(t).has(c)) missing.push(`${f}: ${t}.${c}`);
  for (const [, i] of s.matchAll(/CREATE (?:UNIQUE )?INDEX IF NOT EXISTS (\w+)/gi)) if (!indexes.has(i)) missing.push(`${f}: index ${i}`); }
ok('every table, column and index the migrations declare is in the replayed database', !missing.length, missing.slice(0, 5).join(' | '));

// the migrations whose statements all applied cleanly start after the last file that schema.sql already contains
const folded = migs.filter((f) => skipped[f]), last = folded.length ? folded[folded.length - 1] : '';
const after = migs.filter((f) => f > last);
const up = new DatabaseSync(':memory:'), upErr = [];
for (const st of stmts('schema.sql')) up.exec(st);
for (const f of after) for (const st of stmts('migrations/' + f)) try { up.exec(st); } catch (e) { upErr.push(`${f}: ${e.message}`); }
ok(`upgrade path: schema.sql then ${after[0] || '–'} … ${after[after.length - 1] || '–'} applies without any error`, after.length > 0 && !upErr.length, upErr.slice(0, 3).join(' | '));
console.log(`   (folded into schema.sql: ${folded.join(', ') || 'none'}; applied on top: ${after.join(', ')})`);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
