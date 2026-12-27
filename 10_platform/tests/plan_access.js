// Run from 10_platform: node tests/plan_access.js  (site on :8788)
// Sections by package (admin «الأقسام حسب الباقة», settings plan_access): the server itself refuses a section's content
// to an account whose plan does not open it – free taster per section, every paid package ("*") or a list of packages.
// Default = what accounts had before (every section for every paid package, the taster for the trial, job German paid).
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || ''])) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (path, body, cookie = '', method) => { const r = await fetch(L + path, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' }); let j = null; try { j = await r.clone().json(); } catch {} return { r, j, c: jar(r, cookie) }; };
const st = async (path, c) => (await call(path, null, c)).r.status;
const reg = async (tag) => { const ts = String(Date.now()).slice(-7) + tag; const x = await call('/api/auth/register', { first_name: 'Ent', last_name: tag, phone: '0108' + ts.slice(-7), email: `ent${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }); if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); return { c: x.c, email: `ent${ts}@example.com` }; };
(async () => {
  sql("DELETE FROM hits"); sql("DELETE FROM settings WHERE key = 'plan_access'");
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  const reset = () => call('/api/admin/settings', { plan_access: { sections: {} } }, A, 'PUT').catch(() => {});   // also empties the worker's one-minute plan cache
  await reset();
  const enrol = async (email, levels, pkg) => { const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels, package: pkg, months: 1, sessions: 0, trainer_id: '' }, A); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j)); };
  const setPlan = async (sections) => { const r = await call('/api/admin/settings', { plan_access: { sections } }, A, 'PUT'); if (!r.j || !r.j.ok) throw new Error('settings ' + JSON.stringify(r.j)); };
  try {
    const T = await reg('pt'); T.c = (await call('/api/me/trial', {}, T.c)).c;
    const P1 = await reg('p1'); await enrol(P1.email, ['A1'], 'a1');
    const P2 = await reg('p2'); await enrol(P2.email, ['A1'], 'pro'); sql(`UPDATE enrollments SET current_level = 'B1' WHERE user_id IN (SELECT id FROM users WHERE email IN ('${P1.email}', '${P2.email}'))`); /* the work sections open with their level (SEC_FROM): the student is at B1 here */
    // default: nothing changes for anyone
    ok('default: trial opens the grammar taster', (await st('/learn/lv/trial/grammar.json', T.c)) === 200);
    ok('default: trial has no job German', (await st('/learn/lv/paid/beruf.json', T.c)) === 403);
    ok('default: package a1 opens A1 grammar, writing and job German', [await st('/learn/lv/A1/grammar.json', P1.c), await st('/learn/lv/A1/writing.json', P1.c), await st('/learn/lv/paid/beruf.json', P1.c)].every((s) => s === 200));
    let me = (await call('/api/me', null, P1.c)).j;
    ok('default: /api/me lists the sections of package a1 (no interview simulator)', me.ent && Array.isArray(me.ent.sec) && me.ent.sec.includes('gram') && me.ent.sec.includes('beruf') && !me.ent.sec.includes('interview'), JSON.stringify(me.ent && me.ent.sec));
    me = (await call('/api/me', null, P2.c)).j;
    ok('default: package pro has the interview simulator', me.ent.sec.includes('interview'), JSON.stringify(me.ent.sec));
    // the admin closes grammar for the trial and keeps writing for package pro only
    await setPlan({ gram: { trial: false, pkgs: '*' }, write: { trial: true, pkgs: ['pro'] } });
    ok('trial: grammar taster now refused by the server', (await st('/learn/lv/trial/grammar.json', T.c)) === 403);
    ok('trial: grammar titles (locked preview) still readable', (await st('/learn/lv/teaser/grammar.json', T.c)) === 200);
    ok('trial: reading taster still open', (await st('/learn/lv/trial/reading.json', T.c)) === 200);
    ok('package a1: writing refused (not in its plan)', (await st('/learn/lv/A1/writing.json', P1.c)) === 403);
    ok('package a1: grammar and reading still open', (await st('/learn/lv/A1/grammar.json', P1.c)) === 200 && (await st('/learn/lv/A1/reading.json', P1.c)) === 200);
    ok('package pro: writing open', (await st('/learn/lv/A1/writing.json', P2.c)) === 200);
    me = (await call('/api/me', null, P1.c)).j; ok('/api/me for a1 no longer lists writing', !me.ent.sec.includes('write'), JSON.stringify(me.ent.sec));
    me = (await call('/api/me', null, T.c)).j; ok('/api/me for the trial no longer lists grammar', !me.ent.sec.includes('gram') && me.ent.sec.includes('read'), JSON.stringify(me.ent.sec));
    ok('admin still opens everything', (await st('/learn/lv/A1/writing.json', A)) === 200);
    ok('a student cannot change the plan', (await call('/api/admin/settings', { plan_access: { sections: { write: { trial: true, pkgs: '*' } } } }, P1.c, 'PUT')).r.status >= 400);
  } finally { await reset(); sql("DELETE FROM settings WHERE key = 'plan_access'"); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); sql("DELETE FROM settings WHERE key = 'plan_access'"); process.exit(1); });
