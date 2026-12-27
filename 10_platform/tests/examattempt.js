// Run from 10_platform: node tests/examattempt.js   (site on :8788 with the local D1, .dev.vars with GOOGLE_MOCK=1)
// Server-side rules found in the platform audit (docs/qa/DEFECT_REGISTER.csv):
//   EX-05  the level-exam clock is the server's: questions only with a started attempt, deadline from the server,
//          a hand-in after deadline + grace is a failed attempt (time over), not a pass
//   EX-08  one attempt is handed in exactly once (double tap / second tab): one result, one certificate at most
//   ENT-01 a subscription past its end date (+ grace days) opens no paid feature (homework, level exam, files, sessions)
//   SEC-01 Google sign-in that links to an account whose e-mail was never confirmed ends the old password and its sessions
// Uses only synthetic accounts (*@example.com) on the local database.
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || ''])) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (path, body, cookie = '') => { const r = await fetch(L + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' }).catch((e) => { throw new Error(`${path}: ${e.message} ${e.cause ? e.cause.code : ''}`); }); let j = null; try { j = await r.clone().json(); } catch {} return { r, j, c: jar(r, cookie) }; };
const stamp = () => String(Date.now()).slice(-7) + Math.floor(Math.random() * 90 + 10);
const reg = async (tag, email) => { const ts = stamp(); email = email || `ex${tag.toLowerCase()}${ts}@example.com`;
  const x = await call('/api/auth/register', { first_name: 'Exam', last_name: tag, phone: '0109' + ts.slice(-7), email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' });
  if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); return { c: x.c, email, uid: sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id }; };
(async () => {
  sql('DELETE FROM hits');
  const A = (await call('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })).c;
  // an enrolled A1 student whose required homework is all done: the level exam is open
  const ready = async (tag, lv = 'A1') => { const s = await reg(tag);
    const e = await call('/api/admin/students', { id: s.uid, action: 'enroll', levels: [lv], package: 'test', months: 1, sessions: 0, trainer_id: '' }, A); if (!e.j || !e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j));
    await call('/api/me/assignments', null, s.c);
    // one statement (a long pause between requests lets the server close the kept-alive connection)
    sql(`INSERT INTO submissions (user_id, assignment_id, created, text, status) SELECT ${s.uid}, id, '2026-01-01T00:00:00Z', 'done in the test', 'reviewed' FROM assignments WHERE level = '${lv}' AND active = 1 AND COALESCE(required, 1) = 1`);
    return s; };

  const S0 = await ready('form');
  // ---- R-02: eight clicks on «start» at the same moment open one attempt, on every level; a hand-in at the same moment as a start opens no second one
  for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) {
    const P = await ready('p' + lv, lv), R = await Promise.all(Array.from({ length: 8 }, () => call('/api/me/exam', { action: 'start' }, P.c))), ids = new Set(R.map((x) => x.j && x.j.attempt && x.j.attempt.id)), ends = new Set(R.map((x) => x.j && x.j.attempt && x.j.attempt.deadline));
    const n = sql(`SELECT COUNT(*) n FROM exam_attempts WHERE user_id = ${P.uid}`)[0].n, again = (await call('/api/me/exam', null, P.c)).j;
    ok(`R-02 ${lv}: 8 starts at once → one attempt, one deadline, one set of questions`, R.every((x) => x.r.status === 200) && ids.size === 1 && ends.size === 1 && n === 1 && new Set(R.map((x) => JSON.stringify(x.j.exam))).size === 1, `ids ${ids.size}, rows ${n}, status ${[...new Set(R.map((x) => x.r.status))]}`);
    ok(`R-02 ${lv}: a refresh shows the same attempt`, again.attempt && ids.has(again.attempt.id));
    const M = await Promise.all([call('/api/me/exam', { answers: { g0: 0 }, writing: '', audio_key: null, lang: 'en' }, P.c), ...Array.from({ length: 4 }, () => call('/api/me/exam', { action: 'start' }, P.c))]);
    const f = sql(`SELECT (SELECT COUNT(*) FROM exams WHERE user_id = ${P.uid}) e, (SELECT COUNT(*) FROM exam_attempts WHERE user_id = ${P.uid}) a, (SELECT COUNT(*) FROM exam_attempts WHERE user_id = ${P.uid} AND submitted IS NULL) o`)[0];
    ok(`R-02 ${lv}: handing in while other clicks start again leaves one result and no open attempt`, M[0].j.ok && f.e === 1 && f.a === 1 && f.o === 0, JSON.stringify(f));
  }
  // copies from before the rule: closed, not deleted, the newest stays
  { const P = await ready('dup'); sql('DROP INDEX IF EXISTS exam_attempts_one'); const t = new Date().toISOString(), d = new Date(Date.now() + 36e5).toISOString();
    sql(`INSERT INTO exam_attempts (user_id, level, started, deadline) VALUES (${P.uid},'A1','${t}','${d}'),(${P.uid},'A1','${t}','${d}'),(${P.uid},'A1','${t}','${d}')`);
    const F = require('fs').readFileSync(ROOT + '/migrations/0025_one_open_attempt.sql', 'utf8').split('\n').filter((l) => !l.startsWith('--')).join(' '); sql(F.split(';')[0]); sql(F.split(';')[1]);
    const r = sql(`SELECT id, submitted, exam_id FROM exam_attempts WHERE user_id = ${P.uid} ORDER BY id`), g0 = (await call('/api/me/exam', null, P.c)).j;
    ok('R-02 older copies are closed, the newest one goes on', r.length === 3 && r.filter((x) => !x.submitted).length === 1 && !r[2].submitted && r[0].exam_id === 0 && g0.attempt.id === r[2].id, JSON.stringify(r.map((x) => x.exam_id)));
    const first = (await call('/api/me/exam', { action: 'start' }, S0.c)).j, qo = (e) => JSON.stringify(e.grammar.map((q) => [q.q, q.o])), form1 = qo(first.exam);
    ok('R-02 closed copies do not count as a first try (the student still gets form 1)', qo(g0.exam) === form1); }

  // ---- EX-05: questions only with a server attempt, deadline from the server
  const S = await ready('a');
  let g = (await call('/api/me/exam', null, S.c)).j;
  ok('EX-05 exam open but no questions before the start', g.ok && g.status.eligible && g.startable && !g.exam && !g.attempt, JSON.stringify({ s: g.startable, e: !!g.exam }));
  let x = await call('/api/me/exam', { answers: {} }, S.c);
  ok('EX-05 a hand-in without a started attempt is refused', x.r.status === 409 && x.j.error === 'no_attempt', `${x.r.status} ${JSON.stringify(x.j)}`);
  const st = (await call('/api/me/exam', { action: 'start' }, S.c)).j;
  const mins = st.attempt ? (st.attempt.deadline - st.attempt.now) / 60e3 : -1;
  ok('EX-05 start hands out the questions and a 60-minute server deadline', st.ok && st.exam && st.exam.grammar.length && mins > 59 && mins <= 60, `minutes ${mins.toFixed(2)}`);
  ok('EX-05 the answer key is not sent', !JSON.stringify(st.exam).includes('"a":') && st.exam.grammar.every((q) => Object.keys(q).join() === 'q,o,s' && [...q.s].sort().join() === q.o.map((_, i) => i).join()));
  const st2 = (await call('/api/me/exam', { action: 'start' }, S.c)).j;
  ok('EX-05 starting again continues the same attempt (no fresh clock)', st2.ok && st2.attempt.id === st.attempt.id && st2.attempt.deadline === st.attempt.deadline);
  g = (await call('/api/me/exam', null, S.c)).j;
  ok('EX-05 reopening the page returns the running attempt with its questions', g.exam && g.attempt && g.attempt.id === st.attempt.id && !g.startable);

  // ---- EX-08: two hand-ins at the same moment → one result
  const body = { answers: { g0: 0, g1: 0, r0: 1 }, writing: '', audio_key: null, lang: 'en' };
  const [h1, h2] = await Promise.all([call('/api/me/exam', body, S.c), call('/api/me/exam', body, S.c)]);
  const oks = [h1, h2].filter((h) => h.j && h.j.ok).length;
  ok('EX-08 two simultaneous hand-ins: exactly one accepted', oks === 1, `${h1.r.status}/${h2.r.status} ${JSON.stringify(h1.j).slice(0, 80)} | ${JSON.stringify(h2.j).slice(0, 80)}`);
  ok('EX-08 the other one is refused as a repeat', [h1, h2].some((h) => h.r.status === 409 || h.r.status === 403));
  ok('EX-08 one exam row stored', sql(`SELECT COUNT(*) n FROM exams WHERE user_id = ${S.uid}`)[0].n === 1);
  ok('EX-08 the attempt is closed and points to its result', sql(`SELECT COUNT(*) n FROM exam_attempts WHERE user_id = ${S.uid} AND submitted IS NOT NULL AND exam_id IS NOT NULL`)[0].n === 1);
  x = await call('/api/me/exam', body, S.c);
  ok('EX-08 a later third hand-in is refused', !x.j.ok, `${x.r.status} ${JSON.stringify(x.j).slice(0, 80)}`);

  // ---- EX-05: time over on the server (the device clock does not matter)
  const T = await ready('b');
  const t1 = (await call('/api/me/exam', { action: 'start' }, T.c)).j;
  sql(`UPDATE exam_attempts SET deadline = '${new Date(Date.now() - 11 * 60e3).toISOString()}' WHERE id = ${t1.attempt.id}`);   // deadline 11 min ago (grace is 10)
  // every multiple-choice answer right: still not passed, because the time was over
  const key = sql("SELECT 1 n")[0] && (await call('/api/me/exam', null, T.c)).j;
  ok('EX-05 a running attempt past its deadline is still reported (not a new clock)', key.attempt && key.attempt.deadline < Date.now() && key.attempt.id === t1.attempt.id);
  x = await call('/api/me/exam', { answers: { g0: 0 }, writing: 'Liebe Chefin, ich bin krank und komme am Montag wieder. Viele Grüße', lang: 'en' }, T.c);
  ok('EX-05 a hand-in after deadline + grace counts as not passed (time over)', x.j && x.j.ok && x.j.late === true && x.j.passed === false && !x.j.cert, JSON.stringify(x.j).slice(0, 160));
  const row = sql(`SELECT passed, detail FROM exams WHERE user_id = ${T.uid}`)[0];
  ok('EX-05 the stored result is marked late, no certificate', row && row.passed === 0 && JSON.parse(row.detail).late === true && sql(`SELECT COUNT(*) n FROM certificates WHERE user_id = ${T.uid}`)[0].n === 0);
  // inside the grace time a hand-in is normal
  const G = await ready('c');
  const g1 = (await call('/api/me/exam', { action: 'start' }, G.c)).j;
  sql(`UPDATE exam_attempts SET deadline = '${new Date(Date.now() - 3 * 60e3).toISOString()}' WHERE id = ${g1.attempt.id}`);
  x = await call('/api/me/exam', { answers: {}, writing: '', lang: 'en' }, G.c);
  ok('EX-05 a hand-in 3 minutes after the deadline (slow connection) is marked normally', x.j && x.j.ok && !x.j.late, JSON.stringify(x.j).slice(0, 120));

  // ---- ENT-01: subscription ended (end date + grace days passed) → no paid features
  const E = await ready('d');
  ok('ENT-01 active subscription: homework list opens', (await call('/api/me/assignments', null, E.c)).r.status === 200);
  sql(`UPDATE enrollments SET "end" = '${new Date(Date.now() - 30 * 864e5).toISOString()}' WHERE user_id = ${E.uid}`);
  for (const [path, b] of [['/api/me/assignments'], ['/api/me/exam'], ['/api/me/exam', { action: 'start' }], ['/api/me/files'], ['/api/me/sessions']]) {
    const y = await call(path, b, E.c); ok(`ENT-01 ended subscription: ${b ? 'POST' : 'GET'} ${path}${b && b.action ? ' (start)' : ''} refused`, y.r.status === 403 && y.j.expired, `${y.r.status} ${JSON.stringify(y.j).slice(0, 80)}`);
  }
  const me = (await call('/api/me', null, E.c)).j;
  ok('ENT-01 the account and its data stay (only access ends)', me.ok && me.user && sql(`SELECT COUNT(*) n FROM submissions WHERE user_id = ${E.uid}`)[0].n > 0);
  // inside the grace days the student still works
  sql(`UPDATE enrollments SET "end" = '${new Date(Date.now() - 2 * 864e5).toISOString()}' WHERE user_id = ${E.uid}`);
  ok('ENT-01 inside the grace days the homework still opens', (await call('/api/me/assignments', null, E.c)).r.status === 200);

  // ---- SEC-01: Google sign-in on an address that someone else registered without confirming it
  const victim = `victim${stamp()}@example.com`, squat = await reg('sq', victim);
  ok('SEC-01 setup: the squatter account exists with an unconfirmed e-mail', sql(`SELECT email_verified v FROM users WHERE id = ${squat.uid}`)[0].v === 0);
  const tok = (o) => 'mock:' + JSON.stringify({ aud: 'x', sub: 'g' + stamp(), email: victim, email_verified: 'true', name: 'Real Owner', given_name: 'Real', family_name: 'Owner', ...o });
  const cid = (await call('/api/config', null)).j.google;
  const gl = await call('/api/auth/google', { credential: tok({ aud: cid }), lang: 'en' });
  ok('SEC-01 the real owner signs in with Google', gl.j && gl.j.ok, JSON.stringify(gl.j));
  ok('SEC-01 the squatter\'s old session no longer works', (await call('/api/me', null, squat.c)).r.status === 401);
  const lg = await call('/api/auth/login', { login: victim, password: 'secret123', lang: 'en' });
  ok('SEC-01 the squatter\'s password no longer works', !(lg.j && lg.j.ok), `${lg.r.status}`);
  ok('SEC-01 the owner\'s Google session works', (await call('/api/me', null, gl.c)).j.ok);
  // an account whose e-mail WAS confirmed keeps its password when Google is linked
  const conf = await reg('cf'); sql(`UPDATE users SET email_verified = 1 WHERE id = ${conf.uid}`);
  const gl2 = await call('/api/auth/google', { credential: tok({ aud: cid, email: conf.email, sub: 'g' + stamp() }), lang: 'en' });
  ok('SEC-01 confirmed account: Google is linked', gl2.j && gl2.j.ok);
  ok('SEC-01 confirmed account: the password still works', (await call('/api/auth/login', { login: conf.email, password: 'secret123', lang: 'en' })).j.ok);
  ok('SEC-01 confirmed account: the earlier session still works', (await call('/api/me', null, conf.c)).j.ok);
  const bad = await call('/api/auth/google', { credential: tok({ aud: 'someone-else' }), lang: 'en' });
  ok('SEC-01 a token for another app is refused', bad.r.status === 403);
  const unv = await call('/api/auth/google', { credential: tok({ aud: cid, email_verified: 'false', email: `nv${stamp()}@example.com` }), lang: 'en' });
  ok('SEC-01 a Google account with an unconfirmed e-mail is refused', unv.r.status === 403);

  sql(`DELETE FROM hits`);
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('ERROR ' + e.message + ' ' + (e.cause ? e.cause.code || e.cause.message : '') + ' ' + (e.stack || '').split('\n')[1]); console.log(`\n${pass} passed, ${fail + 1} failed`); process.exit(1); });
