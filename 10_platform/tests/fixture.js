// Shared test student for clickall.js, captest.js and audit2.js: created on a fresh local database when it is missing
// (registered, placement test sent, enrolled in A1 with books), so these tests no longer depend on an old local DB.
const __P = require('path'); const { execSync } = require('child_process');
const ROOT = __P.resolve(__dirname, '..');
const STUDENT = { login: process.env.ST_LOGIN || 'nour1795978591827@example.com', password: process.env.ST_PW || 'secret123' };
const sql = (q) => JSON.parse(execSync(`npx wrangler@4 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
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
module.exports = { STUDENT, ensureStudent, enrolEmail, sql };
