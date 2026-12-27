// Run from 10_platform: node tests/lod_all.js   (site on :8788 or BASE=…; stage files in the local bucket:
//   ARCADE_ONLY='^lieordie/(index\.json|s\d{4}/(key|stage)\.json)' bash tools/arcade_r2.sh --local)
// LIE OR DIE, all 35 stages through the server as the staff preview account: each stage starts, every judged step
// accepts the answer from the built key (rhythm statement by statement, interview with the needed questions),
// the run closes with a final score of at least 90 (3 stars) and the best result is stored for the ranking.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..'), M = path.join(ROOT, 'arcade_media', 'lieordie');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].result;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c) console.log('FAIL ' + n + (x ? ' — ' + x : '')); };
let jar = {}; const cookie = () => Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ');
const call = async (p, body, method) => {
  const r = await fetch(L + p, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', cookie: cookie(), origin: L }, body: body ? JSON.stringify(body) : undefined });
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [])) { const [kv] = h.split(';'); const i = kv.indexOf('='); if (i > 0) jar[kv.slice(0, i).trim()] = kv.slice(i + 1); }
  let j = null; try { j = await r.json(); } catch {} return { r, j };
};
const day = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
(async () => {
  sql('DELETE FROM hits');
  ok('admin login', (await call('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await call('/api/admin/preview', {})).r.status === 200);
  const ids = JSON.parse(fs.readFileSync(path.join(M, 'index.json'), 'utf8')).stages.map((s) => s.id);
  ok('35 stages', ids.length === 35, String(ids.length));
  const scores = [];
  for (const sid of ids) {
    if (scores.length % 10 === 9) sql('DELETE FROM hits');   // the start limit is per account and 10 minutes
    const S = JSON.parse(fs.readFileSync(path.join(M, sid, 'stage.json'), 'utf8')), K = JSON.parse(fs.readFileSync(path.join(M, sid, 'key.json'), 'utf8'));
    const st = await call('/api/me/arcade/start', { game: 'lieordie', chapter: sid, idem: 'all' + sid + Date.now().toString(36), day, fresh: true });
    if (!ok(`${sid}: start`, st.j && st.j.ok, JSON.stringify(st.j))) { }
    if (!st.j || !st.j.ok) continue;
    const id = st.j.run.id; let fin = null;
    for (const [step, k] of Object.entries(K.steps)) {
      const s = S.steps[+step];
      if (k.type === 'rhythm') {
        for (const x of s.stmts) { const a = await call('/api/me/arcade/answer', { id, step: +step, stmt: x.id, answer: k.answers[x.id] }); ok(`${sid} step ${step} ${x.id}`, a.j && a.j.correct, JSON.stringify(a.j)); if (a.j && a.j.final) fin = a.j.final; }
      } else {
        const ans = k.type === 'interview' ? s.qs.map((q) => q.id).join(',') : k.answer;
        const a = await call('/api/me/arcade/answer', { id, step: +step, answer: ans }); ok(`${sid} step ${step} ${k.type}`, a.j && a.j.correct && a.j.pts === k.pts, JSON.stringify(a.j));
        if (a.j && a.j.final) fin = a.j.final;
      }
    }
    ok(`${sid}: final score ≥ 90, 3 stars`, fin && fin.score >= 90 && fin.stars === 3, JSON.stringify(fin)); if (fin) scores.push(fin.score);
  }
  const home = await call('/api/me/arcade/lod?day=' + day);
  ok('ranking lists the preview account with all stages', home.j && home.j.ok && home.j.me && home.j.me.pts >= 35 * 90, JSON.stringify(home.j && home.j.me));
  // leave the shared preview account as it was for the other tests (tests/lod_play.js checks its own best score)
  sql("DELETE FROM arcade_best WHERE game = 'lieordie' AND user_id IN (SELECT user_id FROM arcade_runs WHERE idem LIKE 'alls0%')");
  console.log(`stages played: ${scores.length}, scores ${Math.min(...scores)}–${Math.max(...scores)}`);
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); console.log(`${pass} passed, ${fail + 1} failed`); process.exit(1); });
