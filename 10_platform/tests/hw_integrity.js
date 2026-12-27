// Homework hand-in integrity (external audit, «سلامة تسليم الواجب»): run from 10_platform: node tests/hw_integrity.js
//  - a recording can be handed in only by the student who uploaded it: another student's upload and a key that was never
//    uploaded are refused (403), nothing is stored
//  - a first hand-in sent twice at the same time (a retry after a network drop) gives the homework points once only
// Local copy only (site on :8788); synthetic accounts.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..'), ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
let BR; const ctx = async () => { const c = await BR.newContext(); const pg = await c.newPage(); await pg.goto(L + '/robots.txt'); return {
  call: (u, method, data, type) => pg.evaluate(async ([u, method, data, type]) => { const body = data == null ? undefined : type ? new Uint8Array(data) : JSON.stringify(data);
    const r = await fetch(u, { method, headers: { 'content-type': type || 'application/json' }, body }); let j = null; try { j = await r.json(); } catch {} return { s: r.status, j }; }, [u, method, data, type]),
  both: (u, data) => pg.evaluate(async ([u, data]) => Promise.all([0, 1].map(() => fetch(u, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }).then((r) => r.status))), [u, data]) }; };
const post = (c, u, d) => c.call(u, 'POST', d), get = (c, u) => c.call(u, 'GET');
const AUDIO = Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(4000, 7)]);
(async () => {
  sql('DELETE FROM hits'); BR = await chromium.launch();
  try {
    const T = Date.now(), tag = String(T).slice(-7), A = await ctx();
    ok('admin logs in', (await post(A, '/api/admin/login', { password: ADMIN_PW })).j?.ok);
    const st = [];
    for (const i of [1, 2]) {
      const c = await ctx(), phone = `016${i}${tag}`;
      await post(c, '/api/auth/register', { name: `Hw ${i} ${tag}`, phone, email: `hwi${i}_${T}@example.com`, password: 'secret1234' });
      const u = (await get(A, '/api/admin/students')).j.students.find((x) => x.phone === phone);
      await post(A, '/api/admin/students', { id: u.id, action: 'enroll', levels: ['A1'], package: 'test', months: 3, sessions: 0, trainer_id: '' });
      const as = (await get(c, '/api/me/assignments')).j; st.push({ c, id: u.id, items: as.items });
    }
    const [S1, S2] = st, sp = (s) => s.items.filter((a) => a.skill === 'sprechen' && a.required && !a.lock);
    ok('both students see open speaking homework', sp(S1).length > 0 && sp(S2).length > 0);
    const up = await S1.c.call('/api/upload?kind=hw', 'POST', [...AUDIO], 'audio/webm');
    ok('student 1 uploads a recording', !!up.j?.key, JSON.stringify(up.j));
    const n0 = () => sql(`SELECT COUNT(*) n FROM submissions WHERE user_id = ${S2.id}`)[0].n;
    const other = await post(S2.c, '/api/me/submit', { assignment_id: sp(S2)[0].id, text: 'Ich heiße Test und ich komme aus Kairo.', audio_key: up.j.key });
    ok('student 2 cannot hand in student 1\'s recording (403, nothing stored)', other.s === 403 && n0() === 0, `${other.s} ${JSON.stringify(other.j)}`);
    const none = await post(S2.c, '/api/me/submit', { assignment_id: sp(S2)[0].id, text: 'Ich heiße Test und ich komme aus Kairo.', audio_key: 'hw/never-uploaded-' + tag + '.webm' });
    ok('a recording key that was never uploaded is refused (403, nothing stored)', none.s === 403 && n0() === 0, `${none.s}`);
    const own = await post(S1.c, '/api/me/submit', { assignment_id: sp(S1)[0].id, text: 'Ich heiße Test und ich komme aus Kairo.', audio_key: up.j.key });
    ok('student 1 hands in the own recording', own.j?.ok === true, JSON.stringify(own.j));
    // the same first hand-in twice at once (writing homework, text only)
    const w = S2.items.find((a) => a.skill === 'schreiben' && a.required && !a.lock);
    const p0 = sql(`SELECT COALESCE(SUM(pts),0) s, COUNT(*) n FROM points WHERE user_id = ${S2.id} AND reason = 'homework'`)[0];
    const sts = await S2.c.both('/api/me/submit', { assignment_id: w.id, text: 'Liebe Frau Wagner, ich kann morgen leider nicht kommen. Viele Grüße' });
    const p1 = sql(`SELECT COALESCE(SUM(pts),0) s, COUNT(*) n FROM points WHERE user_id = ${S2.id} AND reason = 'homework'`)[0], subs = sql(`SELECT COUNT(*) n FROM submissions WHERE user_id = ${S2.id} AND assignment_id = ${w.id}`)[0].n;
    ok('a first hand-in sent twice at once: kept (the same text is no new version), homework points given once', sts.every((s) => s === 200) && (subs === 1 || subs === 2) && p1.n - p0.n === 1, JSON.stringify({ sts, subs, before: p0, after: p1 }));
  } finally { await BR.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL', e.message); console.log(`\n${pass} passed, ${fail + 1} failed`); process.exit(1); });
