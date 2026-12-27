// Shared test student for clickall.js, captest.js and audit2.js: created on a fresh local database when it is missing
// (registered, placement test sent, enrolled in A1 with books), so these tests no longer depend on an old local DB.
const __P = require('path'); const { execSync } = require('child_process');
const ROOT = __P.resolve(__dirname, '..');
const STUDENT = { login: process.env.ST_LOGIN || 'nour1795978591827@example.com', password: process.env.ST_PW || 'secret123' };
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
/** a Cookie header, or a list of name=value, as Playwright cookies; a «__Secure-» cookie needs the flag, which Playwright refuses together with an http address */
const browserCookies = (header, base) => [].concat(header).flatMap((x) => x.split('; ')).map((x) => { const i = x.indexOf('='), c = { name: x.slice(0, i), value: x.slice(i + 1) }; return c.name.startsWith('__Secure-') ? { ...c, domain: new URL(base).hostname, path: '/', secure: true } : { ...c, url: base }; });
const cookieOf = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
const call = async (L, path, body, cookie, method) => { const r = await fetch(L + path, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' });
  let j = {}; try { j = await r.json(); } catch {} return { r, j }; };
async function ensureStudent(L, adminPw = 'local-test-pass-123') {
  if (process.env.ST_LOGIN) return STUDENT;   // a given account is used as it is
  let { r, j } = await call(L, '/api/auth/login', STUDENT);
  let sc = j.ok ? cookieOf(r) : '';
  if (!sc) {
    ({ r, j } = await call(L, '/api/auth/register', { first_name: 'Nour', last_name: 'Test', phone: '01795978591', email: STUDENT.login, password: STUDENT.password, country: 'Egypt', city: 'Cairo', birth_date: '1998-05-04', birth_place: 'Cairo', lang: 'ar' }));
    if (!j.ok) throw new Error('fixture: could not register the test student: ' + JSON.stringify(j));
    sc = cookieOf(r);
  }
  const me = (await call(L, '/api/me', null, sc)).j;
  if (!me.placement) await call(L, '/api/placement', { goal: 'Arbeit', level: 'A1', scores: { label: 'A1', start: 'A1.2', Grammatik: 0.5, Lesen: 0.6, Hören: 0.5, Schreiben: 0.4 }, detail: {}, writing: 'Ich heiße Nour und ich wohne in Kairo.', lang: 'ar' }, sc);
  if (!(me.user && me.user.status === 'active' && me.enrollment)) {
    const a = await call(L, '/api/admin/login', { password: adminPw }); const ac = cookieOf(a.r);
    const uid = sql(`SELECT id FROM users WHERE email = '${STUDENT.login}'`)[0].id;
    const e = await call(L, '/api/admin/students', { id: uid, action: 'enroll', levels: ['A1'], package: 'a1', months: 6, sessions: 12, trainer_id: '' }, ac);
    if (!e.j.ok) throw new Error('fixture: could not enrol the test student: ' + JSON.stringify(e.j));
  }
  return STUDENT;
}
// the learning area is for subscribers only: a freshly registered test student is enrolled like the admin does it
// opts.gate: enrol into the real mastery course (80 % rules); without it a local test student gets the documented exemption
// (COURSE_TEST_EXEMPT in .dev.vars, see enrollUser in _worker.js) because the older suites open any lesson
async function enrolEmail(L, email, levels = ['A1', 'A2', 'B1', 'B2'], adminPw = 'local-test-pass-123', opts = {}) {
  const a = await call(L, '/api/admin/login', { password: adminPw }); const ac = cookieOf(a.r);
  const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
  const e = await call(L, '/api/admin/students', { id: uid, action: 'enroll', levels, package: 'test', months: 6, sessions: opts.sessions || 0, trainer_id: '', ...(opts.gate ? { course_gate: true } : {}) }, ac);
  if (!e.j.ok) throw new Error('fixture: could not enrol ' + email + ': ' + JSON.stringify(e.j));
  return e.j;
}
// many small writes in a row: straight into the local database file (one wrangler start for each would take seconds)
let DBF = null; const fast = (q) => { if (!DBF) { const { DatabaseSync } = require('node:sqlite'), d = __P.join(ROOT, '.wrangler/state/v3/d1/miniflare-D1DatabaseObject'), f = require('fs').readdirSync(d).filter((x) => /^[0-9a-f]{64}\.sqlite$/.test(x)); DBF = f.map((x) => new DatabaseSync(__P.join(d, x))).find((x) => { try { x.prepare('SELECT 1 FROM users LIMIT 1').all(); return true; } catch { return false; } }); DBF.exec('PRAGMA busy_timeout = 8000'); } return /^\s*select/i.test(q) ? DBF.prepare(q).all() : DBF.exec(q); };
/** Days a…z of a volume really finished, with everything the platform looks at: lessons passed, chapters of our books solved, pages of the
 * course books worked through with their questions, C1 pages, steps ticked by hand, sessions held. skip = kinds that stay open. */
function doneDays(uid, vol, a, z, skip = []) {
  const D = JSON.parse(require('fs').readFileSync(`${ROOT}/public/learn/daily/${vol}.ar.json`)).d, T = new Date().toISOString(), les = [], tick = {}, bk = {}, c1 = {}; let sess = 0;
  for (const d of D.slice(a - 1, z)) { const seen = {}; for (const t of d.tasks) { const j = (seen[t.k] = (seen[t.k] || 0) + 1); if (skip.includes(t.k)) continue; const m = /band(\d+)\/#k(\d+)/.exec(t.u || '');
    if (t.p) { les.push(`(${uid}, '${t.p[0]}', '${t.p[1]}', '${t.p[2]}', 95, 1, '${T}')`); tick[`${vol}/${d.n}.${t.k}${j > 1 ? j : ''}`] = 1; }   // a lesson that comes a second time is ticked by hand
    else if (t.bp) t.bp.forEach((p) => { (c1[t.go[1]] = c1[t.go[1]] || { st: {} }).st[p] = 90; });
    else if (t.kb) { const [b, x, y] = t.kb, u = /u=([^&]+)/.exec(t.u)[1], B = (bk[b] = bk[b] || { done: {}, d: {}, q: {} }); for (let n = x; n <= y; n++) B.d[`${u}:${n}:page`] = 1; B.q[`${x}-${y}`] = 100; }
    else if (m) (bk[m[1]] = bk[m[1]] || { done: {}, d: {}, q: {} }).done[m[2]] = Date.now();
    else if (t.k === 'sess') sess++; else tick[`${vol}/${d.n}.${t.k}${j > 1 ? j : ''}`] = 1; } }
  if (les.length) fast(`INSERT INTO course_progress (user_id, level, k, item, best, tries, passed) VALUES ${les.join(',')} ON CONFLICT(user_id, level, k, item) DO UPDATE SET best = 95, passed = excluded.passed`);
  const q = (x) => `'${JSON.stringify(x).replace(/'/g, "''")}'`, merge = (x, y) => { for (const k of Object.keys(y)) x[k] = y[k] && typeof y[k] === 'object' ? merge(x[k] && typeof x[k] === 'object' ? x[k] : {}, y[k]) : y[k]; return x; };
  const lp = fast(`SELECT data FROM learn_progress WHERE user_id = ${uid}`)[0]; fast(`INSERT INTO learn_progress (user_id, data, summary, updated) VALUES (${uid}, ${q(merge(lp ? JSON.parse(lp.data) : {}, { plan: tick, book: c1 }))}, '{}', ${Date.now()}) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated = excluded.updated`);
  const key = String((fast(`SELECT lic_key FROM users WHERE id = ${uid}`)[0] || {}).lic_key || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/(.{4})(?=.)/g, '$1-');
  if (key) for (const b of Object.keys(bk)) { const o = fast(`SELECT data FROM book_progress WHERE lic_key = '${key}' AND band = ${b}`)[0], N = merge(o ? JSON.parse(o.data) : {}, { ...(Object.keys(bk[b].done).length ? { done: bk[b].done } : {}), ...(Object.keys(bk[b].d).length ? { kb: { d: bk[b].d, q: bk[b].q, t: Date.now() } } : {}) }); fast(`INSERT INTO book_progress (lic_key, band, data, updated) VALUES ('${key}', ${b}, ${q(N)}, ${Date.now()}) ON CONFLICT(lic_key, band) DO UPDATE SET data = excluded.data, updated = excluded.updated`); }
  for (let i = 0; i < sess; i++) fast(`INSERT INTO session_log (user_id, at, by_name, vol, n, note) VALUES (${uid}, '${T}', 'Test', '${vol}', ${z}, '')`);
}
// a trainer with one student of their own: one homework to mark, one message, one upcoming day → {login, password, student}
async function trainerWithStudent(L) {
  const ts = String(Date.now()).slice(-7), call = async (u, b, c) => { const r = await fetch(L + u, { method: b ? 'POST' : 'GET', headers: { 'content-type': 'application/json', connection: 'close', ...(c ? { Cookie: c } : {}) }, body: b ? JSON.stringify(b) : undefined }); return { j: await r.json().catch(() => ({})), c: (r.headers.get('set-cookie') || '').split(';')[0] }; };
  const A = (await call('/api/admin/login', { password: process.env.ADMIN_PW || 'local-test-pass-123' })).c, login = `tk${ts}@example.com`, password = 'trainer-pass-1', email = `tks${ts}@example.com`;
  await call('/api/admin/trainers', { name: 'Trainer Klick', email: login, password, phone: '0127' + ts }, A); const tid = sql(`SELECT id FROM users WHERE email = '${login}'`)[0].id;
  const S = (await call('/api/auth/register', { first_name: 'Klick', last_name: 'Schueler', phone: '0106' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1997-01-01', birth_place: 'Cairo', lang: 'ar' })).c, id = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
  const e = await call('/api/admin/students', { id, action: 'enroll', levels: ['A1'], package: 'pro', months: 3, sessions: 12, trainer_id: tid }, A); if (!e.j.ok) throw new Error('enrol: ' + JSON.stringify(e.j));
  await call('/api/me/messages', { body: 'Guten Tag, ich habe eine Frage zu «dem» und «den».' }, S);
  const a = sql("SELECT id FROM assignments WHERE level = 'A1' AND kind = 'text' ORDER BY id LIMIT 1")[0]; if (a) sql(`INSERT INTO submissions (user_id,assignment_id,created,text,late,status) VALUES (${id},${a.id},datetime('now'),'Ich heiße Lina und ich wohne in Kairo. Ich lerne Deutsch.',0,'pending')`);
  return { login, password, id: tid, student: id };
}
module.exports = { browserCookies, trainerWithStudent, fast, doneDays, STUDENT, ensureStudent, enrolEmail, sql };
