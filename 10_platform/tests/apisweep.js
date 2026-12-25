// Run from 10_platform: node tests/apisweep.js   (local site on :8788; BASE=… to change)
// Every API route of the site, read from public/_worker.js (so a new route is swept without editing this file), called by
// five roles: visitor, free student (no subscription), paid student (A1), trainer, admin. Rules checked for each call:
//   1. no route answers 5xx – not to an empty body, malformed JSON, an unknown id or injection-like input;
//   2. /api/admin/* (except login/logout) refuses visitors and students (401/403/404/405, never 2xx);
//   3. /api/me/* refuses visitors;
//   4. admin-only sections refuse a trainer without those permissions (settings, AI, placements, trainers, packages, keys);
//   5. a student's own data never contains another student's (homework, messages, shadow, words, exam).
// Admin WRITE requests are not sent: they are covered by the functional tests, and an empty admin POST could reset shared
// settings for the tests that run after this one. Results: one line per call in SWEEP_OUT (tab-separated) if set.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const bad = [];
const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };

// ---- routes from the worker source ----
const W = fs.readFileSync(path.join(__dirname, '..', 'public', '_worker.js'), 'utf8');
const routes = new Map();
for (const ln of W.split('\n')) {
  const ms = [...ln.matchAll(/Mth === "([A-Z]+)"/g)].map((m) => m[1]);
  for (const m of ln.matchAll(/p === "(\/api\/[^"]+)"/g)) { const s = routes.get(m[1]) || new Set(); (ms.length ? ms : ['GET', 'POST']).forEach((x) => s.add(x)); routes.set(m[1], s); }
}
// last: routes that end the session or remove the caller's own account
const LAST = /logout|delete|remove/;
const list = [...routes.keys()].sort((a, b) => (LAST.test(a) - LAST.test(b)) || a.localeCompare(b));
// placements is a default trainer permission (DEFAULT_PERMS in _worker.js), so it is not in this list
// what every trainer may open without extra permissions: who am I, own password, own students' work (filtered by mineOnly)
// (students/queue/messages/sessions/assignments/exams are filtered to the trainer's own students and those without an active
// trainer – mineOnly in staffApi; follow does the same; library is the list of books every trainer teaches from; ai-keys shows only the trainer's own masked keys and counts)
const TRAINER_BASE = ['/api/admin/whoami', '/api/admin/ai-keys', '/api/admin/assignments', '/api/admin/desk', '/api/admin/exams', '/api/admin/follow', '/api/admin/library', '/api/admin/messages', '/api/admin/queue', '/api/admin/sessions', '/api/admin/students', '/api/admin/times', '/api/admin/trainer-book'];
const ADMIN_ONLY = ['/api/admin/settings', '/api/admin/ai-keys', '/api/admin/ai-test', '/api/admin/packages', '/api/admin/trainers', '/api/admin/audit'];

(async () => {
  const B = await chromium.launch(); const out = [];
  try {
    const mk = async () => { const c = await B.newContext(), p = await c.newPage(); await p.goto(L + '/robots.txt'); return { c, p,
      call: (u, method, body, raw) => p.evaluate(async ([u, method, body, raw]) => { let r; try { r = await fetch(u, { method, redirect: 'manual', headers: { 'content-type': 'application/json' }, body: method === 'GET' || method === 'HEAD' ? undefined : raw != null ? raw : JSON.stringify(body || {}) }); } catch (e) { return { s: 0, t: 'network: ' + e.message }; } if (r.type === 'opaqueredirect') return { s: 302, t: 'redirect' }; const t = await r.text(); return { s: r.status, t }; }, [u, method, body, raw]) }; };
    const R = { visitor: await mk(), free: await mk(), paid: await mk(), trainer: await mk(), admin: await mk() };
    const tag = String(Date.now()).slice(-7);
    // accounts
    ok('admin signs in', (await R.admin.call('/api/admin/login', 'POST', { password: ADMIN_PW })).s === 200);
    const reg = async (who, first) => { const r = await R[who].call('/api/auth/register', 'POST', { first_name: first, last_name: 'Sweep', phone: '0109' + tag + (who === 'free' ? '1' : '2'), email: `sweep${who}${tag}@example.com`, password: 'secret123', lang: 'en' }); return JSON.parse(r.t); };
    const f = await reg('free', 'Frei'), pd = await reg('paid', 'Bezahlt');
    const freeCk = (await R.free.c.cookies()).find((c) => c.name === 'dds');   // no URL filter: cookies(http-URL) leaves out Secure cookies
    ok('free and paid test students registered', f.ok && pd.ok, JSON.stringify([f.error, pd.error]));
    const ids = JSON.parse((await R.admin.call('/api/admin/students?q=sweep', 'GET')).t);
    const arr = Array.isArray(ids) ? ids : ids.items || ids.students || [];
    const paidRow = arr.find((x) => x.email === `sweeppaid${tag}@example.com`);
    const en = paidRow && JSON.parse((await R.admin.call('/api/admin/students', 'POST', { id: paidRow.id, action: 'enroll', trainer_id: '', levels: ['A1'], package: 'a1', months: 3, sessions: 0 })).t);
    ok('paid student enrolled (A1, 3 months)', en && en.ok, JSON.stringify(en));
    const tmail = `sweeptr${tag}@example.com`;
    await R.admin.call('/api/admin/trainers', 'POST', { name: 'Sweep ' + tag, phone: '0129' + tag, email: tmail, password: 'trainerpass123' });
    const tl = JSON.parse((await R.trainer.call('/api/admin/login', 'POST', { email: tmail, password: 'trainerpass123' })).t);
    ok('trainer signs in (default permissions)', tl.role === 'trainer', JSON.stringify(tl));

    // ---- the sweep ----
    let calls = 0;
    for (const r of list) {
      for (const role of Object.keys(R)) {
        for (const m of routes.get(r)) {
          if (role === 'admin' && m !== 'GET') continue;                 // see header
          if (LAST.test(r) && role !== 'visitor') continue;               // ending the session is tested by the auth tests
          const res = await R[role].call(r, m, {}); calls++;
          out.push([r, role, m, res.s].join('\t'));
          if (res.s >= 500) bad.push(`${m} ${r} as ${role}: ${res.s} ${res.t.slice(0, 120)}`);
          if (r.startsWith('/api/admin/') && !/\/(login|logout)$/.test(r) && ['visitor', 'free', 'paid'].includes(role) && res.s < 400) bad.push(`${m} ${r} open to ${role}: ${res.s}`);
          if (r.startsWith('/api/me/') && role === 'visitor' && res.s < 400 && !(r === '/api/me/bookday' && m === 'GET' && /^\{"ok":false\}$/.test(res.t)) && !(res.s === 302 && /^redirect/.test(res.t))) bad.push(`${m} ${r} open to a visitor: ${res.s}`);
          if (role === 'trainer' && r !== '/api/admin/ai-keys' && ADMIN_ONLY.some((a) => r === a || r.startsWith(a + '/')) && res.s < 400) bad.push(`${m} ${r} open to a trainer without permission: ${res.s}`);
        }
      }
    }
    ok('the admin-only routes checked above exist (the rule is not empty)', ADMIN_ONLY.every((a) => list.some((r) => r === a || r.startsWith(a + '/'))), ADMIN_ONLY.filter((a) => !list.some((r) => r === a || r.startsWith(a + '/'))).join(', '));
    const trId = JSON.parse((await R.admin.call('/api/admin/trainers', 'GET')).t).find((x) => x.email === tmail).id;
    await R.admin.call('/api/admin/trainers', 'POST', { perms: trId, list: [] });
    const pl = await R.trainer.call('/api/admin/placements', 'GET');
    ok('placements: refused once the admin removes that permission from the trainer (enforced on the server)', pl.s === 403, String(pl.s));
    // a trainer with no permission at all: which admin routes still answer? (each one must be a deliberate, own-data route)
    const open0 = [];
    for (const r of list.filter((x) => x.startsWith('/api/admin/') && !/\/(login|logout)$/.test(x) && routes.get(x).has('GET'))) { const res = await R.trainer.call(r, 'GET'); if (res.s < 400) open0.push(r); }
    console.log('INFO open to a trainer without permissions: ' + open0.join(' '));
    // trainer isolation: the paid student belongs to a second, active trainer -> the first trainer must not see them
    const t2mail = `sweeptr2${tag}@example.com`;
    await R.admin.call('/api/admin/trainers', 'POST', { name: 'Sweep2 ' + tag, phone: '0127' + tag, email: t2mail, password: 'trainerpass123' });
    const t2 = JSON.parse((await R.admin.call('/api/admin/trainers', 'GET')).t).find((x) => x.email === t2mail);
    const as2 = JSON.parse((await R.admin.call('/api/admin/students', 'POST', { id: paidRow.id, action: 'enroll', trainer_id: String(t2.id), levels: ['A1'], package: 'a1', months: 3, sessions: 0 })).t);
    await R.paid.call('/api/me/messages', 'POST', { body: 'Hallo Trainer ' + tag });
    const seen = [];
    for (const r of ['/api/admin/desk', '/api/admin/students', '/api/admin/students?q=sweep', '/api/admin/queue', '/api/admin/messages']) { const res = await R.trainer.call(r, 'GET'); if (res.t.includes(`sweeppaid${tag}`) || res.t.includes('Hallo Trainer ' + tag)) seen.push(r); }
    ok("trainer isolation: another trainer's student is invisible (desk, students, search, queue, messages)", as2.ok && !seen.length, JSON.stringify(as2.error || seen));
    ok('a trainer without permissions reaches only own-work routes', open0.every((r) => TRAINER_BASE.includes(r)), open0.filter((r) => !TRAINER_BASE.includes(r)).join(', '));
    ok(`every route × role answered without a server error and with the right refusals (${list.length} routes, ${calls} calls)`, !bad.length, bad.slice(0, 25).join(' | '));

    // ---- malformed and hostile input (as the paid student and as the admin, GET only for the admin) ----
    const hostile = [];
    for (const r of list.filter((x) => !LAST.test(x))) {
      for (const m of routes.get(r)) {
        if (m === 'GET') {
          for (const q of ['?id=abc', '?id=999999999', "?id=1%27%20OR%201%3D1--", '?key=..%2F..%2Fetc%2Fpasswd', '?q=%3Cscript%3E']) {
            for (const role of ['paid', 'admin']) { const res = await R[role].call(r + q, 'GET'); if (res.s >= 500) hostile.push(`GET ${r}${q} as ${role}: ${res.s} ${res.t.slice(0, 100)}`); }
          }
        } else if (m === 'POST') {
          for (const raw of ['not json', '{"id":"1 OR 1=1","text":"\'); DROP TABLE users;--"}', '[]', 'null']) {
            const res = await R.paid.call(r, 'POST', null, raw); if (res.s >= 500) hostile.push(`POST ${r} as paid (${raw.slice(0, 12)}): ${res.s} ${res.t.slice(0, 100)}`);
          }
        }
      }
    }
    // books Worker: its routes from 05_digital/scale/src/worker.js, as a visitor (no licence, no session)
    const BW = fs.readFileSync(path.join(__dirname, '..', '..', '05_digital', 'scale', 'src', 'worker.js'), 'utf8');
    const broutes = [...new Set([...BW.matchAll(/p === "(\/(?:api|admin\/api)\/[^"]+)"/g)].map((m) => m[1]))];
    const bbad = [];
    for (const r of broutes) for (const m of ['GET', 'POST']) {
      const res = await fetch(BK + r, { method: m, redirect: 'manual', headers: { 'content-type': 'application/json' }, body: m === 'POST' ? '{}' : undefined }).catch((e) => ({ status: 0 }));
      out.push([BK.replace(/^https?:\/\//, 'books ') + r, 'visitor', m, res.status].join('\t'));
      if (res.status >= 500) bbad.push(`${m} ${r}: ${res.status}`);
      if (/^\/admin\/api\/|^\/api\/(progress|words|device\/remove)$/.test(r) && res.status >= 200 && res.status < 300) bbad.push(`${m} ${r} open to a visitor: ${res.status}`);
    }
    ok(`books Worker: ${broutes.length} API routes, no server error, admin and synced data refuse a visitor`, broutes.length >= 6 && !bbad.length, bbad.join(' | '));
    ok('malformed JSON, unknown ids, SQL-like and path-like input: no server error', !hostile.length, hostile.slice(0, 25).join(' | '));
    const users = JSON.parse((await R.admin.call('/api/admin/students?q=sweep', 'GET')).t);
    ok('the users table is still there after the SQL-like input', Array.isArray(users) || Array.isArray(users.items) || Array.isArray(users.students));

    // ---- data isolation: the free student cannot read the paid student's data with an id or key ----
    const own = ['/api/me/assignments', '/api/me/messages', '/api/me/shadow', '/api/me/words', '/api/me/profile'];
    const leak = [];
    for (const u of own) { const a = await R.free.call(u, 'GET'); if (a.s < 400 && (a.t.includes('Bezahlt') || a.t.includes(`sweeppaid${tag}`))) leak.push(u); }
    for (const u of own) { const a = await R.free.call(u + '?user_id=' + (paidRow && paidRow.id) + '&id=' + (paidRow && paidRow.id), 'GET'); if (a.s < 400 && (a.t.includes('Bezahlt') || a.t.includes(`sweeppaid${tag}`))) leak.push(u + '?user_id'); }
    ok("a student never gets another student's data (own routes, ?user_id= / ?id= tried)", !leak.length, leak.join(', '));

    // ---- stored XSS: a student's name with markup is shown as text in the admin student list ----
    let dialog = false; R.admin.p.on('dialog', async (d) => { dialog = true; await d.dismiss(); });
    await R.free.call('/api/me/profile', 'POST', { first_name: '<img src=x onerror=alert(1)>', last_name: 'Sweep' });
    await R.admin.p.goto(L + '/admin/'); await R.admin.p.waitForSelector('.kpi', { timeout: 20000 }); await R.admin.p.click('.side button[data-v="students"]').catch(() => {}); await R.admin.p.waitForTimeout(2500);
    const injected = await R.admin.p.evaluate(() => [...document.querySelectorAll('img')].some((i) => i.getAttribute('src') === 'x'));
    ok('stored XSS: a name with markup does not run or render as HTML in the admin list', !dialog && !injected);
    // ---- student sessions: signed cookie dds=<expiry>.<uid>.<HMAC>; an expired, stretched or re-addressed cookie is refused ----
    { const sec = ((fs.existsSync(path.join(__dirname, '..', '.dev.vars')) ? fs.readFileSync(path.join(__dirname, '..', '.dev.vars'), 'utf8') : '').match(/^SECRET=(.+)$/m) || [])[1];
      const ck = freeCk;   // taken right after registration: the route sweep ends with the logout routes
      if (sec && ck) {
        const [, uid] = ck.value.split('.'), sign = (m) => require('crypto').createHmac('sha256', sec.trim()).update(m).digest('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        const me = async (v) => { const c = await B.newContext(); await c.addCookies([{ name: 'dds', value: v, url: L }]); const pg = await c.newPage(); await pg.goto(L + '/robots.txt');
          const st = await pg.evaluate(() => fetch('/api/me', { redirect: 'manual' }).then((r) => r.status).catch(() => 0)); await c.close(); return st; };
        const past = Date.now() - 60e3, far = Date.now() + 400 * 864e5, soon = Date.now() + 864e5, valid = await me(ck.value), control = await me(`${soon}.${uid}.${sign(`user:${soon}:${uid}`)}`);
        const expired = await me(`${past}.${uid}.${sign(`user:${past}:${uid}`)}`), stretched = await me(`${far}.${uid}.${ck.value.split('.')[2]}`);
        const other = paidRow ? await me(`${ck.value.split('.')[0]}.${paidRow.id}.${ck.value.split('.')[2]}`) : 401, junk = await me('x.y.z');
        ok('sessions: the real cookie works; expired, stretched, re-addressed and junk cookies are refused', valid === 200 && control === 200 && [expired, stretched, other, junk].every((x) => x === 401 || x === 302), JSON.stringify({ valid, control, expired, stretched, other, junk }));
      } else ok('sessions: local SECRET and student cookie available for the session checks', false, `secret ${!!sec}, cookie ${!!ck}`);
    }
    for (const k of Object.keys(R)) await R[k].c.close();
  } finally { await B.close(); }
  const SO = process.env.SWEEP_OUT || (process.env.OUT && path.join(process.env.OUT, 'apisweep.tsv')); if (SO) fs.writeFileSync(SO, '# route\trole\tmethod\tstatus\n' + out.join('\n') + '\n');
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
