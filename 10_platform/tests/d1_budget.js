// Run from 10_platform: node tests/d1_budget.js   (needs the site on :8788 for the test accounts; starts its own copy on :8794)
// The free Cloudflare plan allows 50 database queries in one request, and the database is in one place (London): many queries one
// after the other made the first screen take 3.6 s on the live site (25 Dec 2026: 85 queries, 110 on a cold start).
// Counts the queries of the first screens in metering mode, right after a start (cold) and once more (warm).
const { spawn } = require('child_process'), path = require('path'), { sql, enrolEmail } = require('./fixture'); const ROOT = path.resolve(__dirname, '..'), L = process.env.BASE || 'http://127.0.0.1:8788', B = 'http://127.0.0.1:8794';
// a Wrangler of Dec 2026 (4.176) forgets the bindings of wrangler.toml as soon as --binding is used: name them here, read from the same file
const TOML = require('fs').readFileSync(path.join(ROOT, 'wrangler.toml'), 'utf8'), id = (re) => (TOML.match(re) || [])[1], BIND = ['--d1', 'DB=' + id(/database_id = "([^"]+)"/), '--r2', 'UPLOADS=' + id(/bucket_name = "([^"]+)"/), '--kv', 'LIC=' + id(/binding = "LIC"\nid = "([^"]+)"/)];
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const call = async (base, u, d, c) => { const r = await fetch(base + u, { method: d ? 'POST' : 'GET', headers: { 'content-type': 'application/json', cookie: c || '', origin: base }, ...(d ? { body: JSON.stringify(d) } : {}) }); return { s: r.status, j: await r.json().catch(() => ({})), c: r.headers.getSetCookie().map((x) => x.split(';')[0]).join('; ') }; };
(async () => {
  const ts = String(Date.now()).slice(-8), email = `bud${ts}@example.com`, S = (await call(L, '/api/auth/register', { first_name: 'Bud', last_name: 'Get', phone: '010' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', dob: '2000-01-01', gender: 'f', terms: true, consent: true })).c, A = (await call(L, '/api/admin/login', { password: 'local-test-pass-123' })).c;
  const uid = sql(`SELECT id FROM users WHERE email='${email}'`)[0].id; await call(L, '/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2'], package: 'komplett', months: 12, sessions: 48, course_gate: true }, A);
  let log = ''; const w = process.env.SITE === 'platform'
    ? spawn('bun', ['scripts/start-local.ts'], { cwd: path.join(ROOT, '../platform'), detached: true, stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, PORT: '8794', D1_METER: '1' } })
    : spawn('npx', ['wrangler@4.176.0', 'pages', 'dev', '--port', '8794', '--ip', '127.0.0.1', '--persist-to', path.join(ROOT, '.wrangler/state'), ...BIND, '--binding', 'D1_METER=1', '--binding', 'AI_MOCK=1'], { cwd: ROOT, detached: true, stdio: ['ignore', 'pipe', 'pipe'] }); w.stdout.on('data', (d) => (log += d)); w.stderr.on('data', (d) => (log += d));
  try {
    for (let i = 0; i < 80; i++) { if (await fetch(B + '/robots.txt').then((r) => r.ok, () => false)) break; await new Promise((r) => setTimeout(r, 500)); }
    const count = async (u, c) => { await new Promise((r) => setTimeout(r, 400)); log = ''; const r = await call(B, u, null, c); await new Promise((q) => setTimeout(q, 700)); return { r, n: (log.match(/\[meter\] \S+ d1(?:raw|exec)? /g) || []).length, req: (log.match(/\[meter\] \S+ req /g) || []).length }; };
    for (const [u, c, max, has] of [['/api/me?pre=1&l=ar', S, 48, (j) => j.pre && j.pre['/api/me/day?l=ar'] && j.pre['/api/me/assignments'] && j.pre['/api/me/learn'] && j.pre['/api/me/course?lv=A1']], ['/api/me/day', S, 20, (j) => j.day], ['/api/me/sessions', S, 30, (j) => j.ok], ['/api/admin/overview', A, 45, (j) => j.leads_total >= 0 && j.activity], ['/api/admin/desk', A, 25, (j) => j.students.length], ['/api/admin/students', A, 25, (j) => j.students.length], ['/api/admin/student?id=' + uid, A, 30, (j) => j.day]])
      for (const w2 of ['first', 'again']) { const x = await count(u, c); ok(`${u.replace(/\d{3,}/, 'N')} (${w2}): complete, at most ${max} queries`, x.r.s === 200 && !!has(x.r.j) && x.n > 0 && x.n <= max, `${x.r.s}, ${x.n} queries`); }
  } catch (e) { ok('no crash', false, e.message); } finally { try { process.kill(-w.pid); } catch {} }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
