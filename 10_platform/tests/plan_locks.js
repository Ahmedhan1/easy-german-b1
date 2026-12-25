// No dead end in any plan: a student who works through the lessons day after day opens every lesson of every day, although no book was
// touched, no session was held and nothing was ticked by hand (the worst case: day 1 stays open the whole time). A lesson of an open day must never arrive as a locked stub.
//   node tests/plan_locks.js [package|levels|sessions …]   e.g.  "komplett|A1,A2,B1,B2,C1|48" "pro|A1|12"
const F = require('./fixture'), fs = require('fs'), L = process.env.L || 'http://127.0.0.1:8788', R0 = __dirname + '/../'; let pass = 0, fail = 0;
const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log(c ? 'PASS' : 'FAIL', n, x); };
const FILE = { gram: ['grammar', 'topics'], read: ['reading', 'texts'], voc: ['reading', 'texts'], dict: ['reading', 'texts'], hear: ['listening', 'items'], fun: ['fun', 'items'], speak: ['speaking', 'units'], write: ['writing', 'tasks'], test: ['exams'] };
const FULL = { gram: (x) => x.s, read: (x) => x.paras, voc: (x) => x.voc, dict: (x) => x.paras, hear: (x) => x.lines, fun: (x) => x.id, speak: (x) => x.lines || x.id, write: (x) => x.points || x.id, test: (x) => x.items };
(async () => {
  const call = async (u, b, ck = '') => { const r = await fetch(L + u, b ? { method: 'POST', headers: { 'content-type': 'application/json', cookie: ck }, body: JSON.stringify(b) } : { headers: { cookie: ck } }); return { r, s: r.status, j: await r.clone().json().catch(() => ({})) }; };
  const AC = (await call('/api/admin/login', { password: 'local-test-pass-123' })).r.headers.getSetCookie()[0].split(';')[0];
  const mk = fs.readFileSync(__dirname + '/dayflow.js', 'utf8').split('\n').find((l) => l.startsWith('let n = 0; const student')), student = new Function('call', 'F', 'L', 'fetch', mk + '; return student;')(call, F, L, fetch);
  const jobs = process.argv.length > 2 ? process.argv.slice(2) : ['komplett|A1,A2,B1,B2,C1|48', 'pro|A1|12', 'pro|A2|12', 'pro|B1|12', 'pro|B2|12', 'pro|C1|12', 'exam|B1|4', 'exam|B2|4', 'ziel|A1,A2,B1|36'];
  for (const job of jobs) {
    const [pkg, lvs, ses] = job.split('|'), st = await student(pkg, lvs.split(','), +ses, AC), v0 = (await call('/api/me/day?l=ar', null, st.ck)).j, uid = st.uid;
    for (const v of v0.vols) { const D = JSON.parse(fs.readFileSync(`${R0}public/learn/daily/${v.v}.ar.json`)), bad = []; let n = 0;
      for (const d of D.d) {
        const T = d.tasks.filter((t) => t.p && FILE[t.p[1]]), files = {};
        for (const t of T) { const [lv, k, id] = t.p, [f, key] = FILE[k], u = `/learn/lv/${lv}/${f}.json`; const J = files[u] = files[u] || (await call(u, null, st.ck)); n++;
          const x = J.s !== 200 ? null : (k === 'test' ? (J.j.tests || {})[lv] || [] : [...(J.j[key] || []), ...(k === 'fun' ? J.j.playlists || [] : [])]).find((y) => y.id === id); if (!x || x.lock || !FULL[k](x)) bad.push(`day ${d.n} ${k} ${id} ${J.s !== 200 ? J.s : !x ? 'missing' : 'locked'}`); }
        const P = d.tasks.filter((t) => t.p); if (/^[abc]\d-\d|^exam-/.test(v.v)) { if (P.length) F.fast('INSERT OR REPLACE INTO course_progress (user_id, level, k, item, best, tries, passed) VALUES ' + P.map((t) => `(${uid}, '${t.p[0]}', '${t.p[1]}', '${t.p[2]}', 90, 1, '2026-12-01T00:00:00Z')`).join(',')); } else await call('/api/me/learn', { data: { plan: { [v.v + '/' + d.n]: 1 } } }, st.ck); }
      ok(`${job} ${v.v}: every lesson of every day opens on its day`, !bad.length && (n > 0 || v.v === 'career'), bad.length ? bad.length + ': ' + bad.slice(0, 6).join('; ') : n + ' lessons'); }
  }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
