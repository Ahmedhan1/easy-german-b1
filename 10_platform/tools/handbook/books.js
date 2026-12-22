// Signs a demo student in to the interactive books, so that shots.js can take the «bk» pictures (site :8788 and books Worker :8797 share one local state):  OUT=dir node tools/handbook/books.js
const { chromium } = require('playwright'); const L = 'http://127.0.0.1:8788', BK = 'http://127.0.0.1:8797', OUT = process.env.OUT;
(async () => { const b = await chromium.launch(), v = { viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1.5 }, a = await (await b.newContext(v)).newPage(), sc = await b.newContext(v), p = await sc.newPage(), ts = String(Date.now()).slice(-7);
  const post = (pg, u, x) => pg.evaluate(([u, x]) => fetch(u, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(x) }).then((r) => r.json()), [u, x]);
  await a.goto(L + '/admin/'); console.log('admin', (await post(a, '/api/admin/login', { password: 'local-test-pass-123' })).ok);
  await p.goto(L + '/account/'); await post(p, '/api/auth/register', { first_name: 'Sara', last_name: 'Ahmed', phone: '0109' + ts, email: 'bk' + ts + '@example.com', password: 'secret123', lang: 'ar', terms: true });
  const S = await a.evaluate(() => fetch('/api/admin/students').then((r) => r.json())), u = (S.students || S).find((x) => (x.email || '').startsWith('bk' + ts)); console.log('user', u && u.id);
  await post(a, '/api/admin/students', { id: u.id, action: 'enroll', levels: ['A1'], package: 'a1', months: 2, sessions: 0, trainer_id: '' });
  const ck = (await sc.cookies()).map((x) => x.name + '=' + x.value).join('; '), loc = (await fetch(L + '/api/me/books?to=/a1', { redirect: 'manual', headers: { Cookie: ck } })).headers.get('location'), q = new URL(loc);
  await p.goto(BK + q.pathname + q.search); await p.waitForTimeout(2500);
  await sc.storageState({ path: OUT + '/auth_bk.json' }); console.log(p.url());
  await b.close(); })().catch((e) => { console.log(e); process.exit(1); });
