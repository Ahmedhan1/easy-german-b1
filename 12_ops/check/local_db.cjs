// The local copy of the database for the test suites, without starting wrangler for every statement: that took 2 seconds each,
// thousands of times in a full check. The file is the one the local site writes to; fixture.js has long done the same.
//   node local_db.cjs "DELETE FROM hits"          (from full_check.sh)
//   require('./local_db.cjs').answer(command)     the output of «wrangler d1 execute dabei --local --command "…"», or null
// Whatever is not understood here, or fails, is left to wrangler: null means that nothing was changed.
const fs = require('fs'), path = require('path');
const DIR = path.resolve(__dirname, '../../10_platform/.wrangler/state/v3/d1/miniflare-D1DatabaseObject');
let db = null;
function open() {
  if (db) return db;
  const { DatabaseSync } = require('node:sqlite');
  for (const file of fs.readdirSync(DIR).filter((name) => /^[0-9a-f]{64}\.sqlite$/.test(name))) {
    const one = new DatabaseSync(path.join(DIR, file));
    try { one.prepare('SELECT 1 FROM users LIMIT 1').all(); db = one; break; } catch { one.close(); }
  }
  if (db) db.exec('PRAGMA busy_timeout = 8000');
  return db;
}
/** The statements of a command; a semicolon inside quotes belongs to the text. */
function statements(sql) {
  const list = []; let quote = '', from = 0;
  for (let i = 0; i < sql.length; i++) {
    if (quote) { if (sql[i] === quote) quote = ''; } else if (`'"\``.includes(sql[i])) quote = sql[i];
    else if (sql[i] === ';') { list.push(sql.slice(from, i)); from = i + 1; }
  }
  return [...list, sql.slice(from)].map((one) => one.trim()).filter(Boolean);
}
// The running server carries the statements out itself (platform/scripts/local-worker.ts): a second process that writes into a
// file the server has open can lose its changes, which made suites fail now and then (market_plan: counters that had been
// emptied were full again). The file is used only when no such server answers. undefined: no server; null: it refused.
const DOOR = `http://127.0.0.1:${process.env.LOCAL_DB_PORT || 8788}/__local/sql`;
function askServer(all) {
  const { status, stdout } = require('child_process').spawnSync('curl', ['-s', '-m', '30', '--noproxy', '*', '-w', '\n%{http_code}', '-H', 'Content-Type: application/json',
    '--data-binary', '@-', DOOR], { input: JSON.stringify(all), maxBuffer: 1 << 28 });
  if (status === 7) return undefined;   // nobody listens
  const text = String(stdout), cut = text.lastIndexOf('\n'), code = text.slice(cut + 1);
  if (code === '200') { try { return JSON.parse(text.slice(0, cut)); } catch { return undefined; } }
  return code === '400' ? null : undefined;
}
// The steps of the stories are counted with the life of a student, everything else in «hits»: whoever empties the counters
// means both.
const STEP_COUNTERS = ['life_state', 'l60_state'].map((table) => `UPDATE ${table} SET state = json_remove(state, '$.trail.uses') WHERE json_extract(state, '$.trail.uses') > 0`);
function run(sql) {
  let all = statements(sql);
  if (all.length === 1 && /^delete from hits$/i.test(all[0])) all = [...all, ...STEP_COUNTERS];
  const base = open();
  // triggers contain semicolons, a pragma or a transaction of its own does not belong into this one, comments could hide a quote
  if (!base || !all.length || all.some((one) => !/^(select|insert|update|delete|replace|with)\b/i.test(one)) || /--|\/\*/.test(sql)) return null;
  const answered = askServer(all);
  if (answered !== undefined) return answered;
  const isWriting = all.some((one) => !/^select\b/i.test(one));
  base.exec(isWriting ? 'BEGIN IMMEDIATE' : 'BEGIN');
  try {
    const answer = all.map((one) => ({ results: base.prepare(one).all(), success: true, meta: { duration: 0 } }));
    base.exec('COMMIT');
    return answer;
  } catch { try { base.exec('ROLLBACK'); } catch {} return null; }
}
/** What the shell makes of the text between double quotes; null when it would put something in. */
function unquoted(text) {
  if (/(^|[^\\])(\\\\)*[$`]|\\\n/.test(text)) return null;
  return text.replace(/\\([$`"\\])/g, '$1');
}
function answer(command) {
  const [, args, quoted] = /^npx wrangler@[\d.]+ d1 execute dabei --local((?: --json)?) --command "((?:[^"\\]|\\[\s\S])*)"$/.exec(command.trim()) || [];
  const sql = quoted === undefined ? null : unquoted(quoted), result = sql === null ? null : run(sql);
  return result && `${JSON.stringify(result, null, 2)}\n`;
}
module.exports = { answer, run };
if (require.main === module && !run(process.argv[2])) { console.error('local_db: not done'); process.exit(1); }
