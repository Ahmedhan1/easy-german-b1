// weekly report for parents: opt-in by e-mail with confirmation, report link from the e-mail, trainer's note, stop link, one mail a week
// run: BASE=http://127.0.0.1:8788 node tests/parent_weekly.js   (local dev server with MAIL_MOCK)
const F = require('./fixture'), L = process.env.BASE || 'http://127.0.0.1:8788';
let bad = 0, n = 0; const ok = (t, v, x) => { n++; if (!v) bad++; console.log(v ? '✓' : '✗', t, v ? '' : x || ''); };
const call = async (p, b, c, m) => { const r = await fetch(L + p, { method: m || 'POST', headers: { connection: 'close', 'content-type': 'application/json', origin: L, ...(c ? { cookie: c } : {}) }, ...(m === 'GET' ? {} : { body: JSON.stringify(b || {}) }) }); return { r, s: r.status, j: await r.json().catch(() => ({})) }; };
(async () => {
  const T = Date.now(), email = `pw${T}@test.local`, mail = `parent${T}@test.local`;
  const reg = await call('/api/auth/register', { first_name: 'Salma', last_name: 'Weekly', phone: '010' + String(T).slice(-8), email, password: 'Test-pass-123', country: 'Egypt', city: 'Cairo', birth_date: '2017-01-01', birth_place: 'Cairo', lang: 'ar' });
  if (!reg.j.ok) throw new Error('register ' + JSON.stringify(reg.j));
  let ck = (reg.r.headers.get('set-cookie') || '').split(';')[0]; const uid = F.sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
  const a = await call('/api/admin/login', { password: 'local-test-pass-123' }), ac = (a.r.headers.get('set-cookie') || '').split(';')[0];
  await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2'], package: 'kids', months: 6, sessions: 0, trainer_id: '' }, ac);
  if (!ck) { const l = await call('/api/auth/login', { email, password: 'Test-pass-123' }); ck = (l.r.headers.get('set-cookie') || '').split(';')[0]; }
  const last = (k) => F.sql(`SELECT body FROM mail_log WHERE to_addr = '${mail}' ORDER BY id DESC LIMIT 1`)[0]?.body || '', cnt = () => F.sql(`SELECT COUNT(*) n FROM mail_log WHERE to_addr = '${mail}'`)[0].n;
  ok('bad address refused', (await call('/api/me/parent', { mail: 'abc', lang: 'en' }, ck)).s === 400);
  const s = await call('/api/me/parent', { mail, lang: 'en' }, ck); ok('confirmation sent', s.j.ok, JSON.stringify(s.j));
  const m = /#m\.(\d+)\.([0-9a-f]{48})\.ok/.exec(last()) || []; ok('confirmation has the link', m[2], last().slice(0, 200));
  let st = (await call('/api/me/parent', { state: 1 }, ck)).j; ok('waiting until the parent confirms', st.mail === mail && !st.on);
  ok('no report before confirming', (await call('/api/parent', { mail: +m[1], token: m[2] })).s === 404);
  await call('/api/me/learn', null, ck, 'GET'); await new Promise((r) => setTimeout(r, 1500)); ok('no weekly mail before confirming', cnt() === 1, cnt());
  ok('wrong key refused', (await call('/api/parent', { mail: +m[1], token: 'a'.repeat(48), act: 'ok' })).s === 404);
  ok('confirmed', (await call('/api/parent', { mail: +m[1], token: m[2], act: 'ok' })).j.act === 'ok');
  ok('trainer note saved', (await call('/api/admin/students', { id: uid, action: 'parent_note', note: 'Salma is doing great with colours.' }, ac)).j.ok);
  const rep = (await call('/api/parent', { mail: +m[1], token: m[2] })).j; ok('report opens from the e-mail link', rep.ok && rep.week && rep.week.next === 'k1-hallo' && /colours/.test(rep.note), JSON.stringify(rep).slice(0, 300));
  ok('report holds no private data', !JSON.stringify(rep).includes(email) && !JSON.stringify(rep).includes(mail));
  F.sql("UPDATE mail_log SET created = '2026-01-01T00:00:00Z' WHERE created >= date('now')");   // the daily limit of 60 weekly mails is not what is tested here
  const run = async () => (await call('/api/admin/students', { action: 'parent_weekly' }, ac)).j;
  const w = await run(); ok('weekly mail sent', w.ok && /weekly report|week of German/i.test(last()) && /colours/.test(last()) && /Next unit: Hallo/.test(last()), JSON.stringify(w) + last().slice(0, 300));
  const c = cnt(); await run(); ok('never twice in one week', cnt() === c);
  // a mail that was not delivered is due again: not at once, but after six hours; one failure does not cost the family a week
  const pm = () => F.sql(`SELECT sent FROM parent_mail WHERE user_id = ${uid}`)[0].sent, fail = (h) => F.sql(`UPDATE mail_log SET kind = 'parent', status = 'failed', created = '${new Date(Date.now() - h * 36e5).toISOString()}' WHERE id = (SELECT MAX(id) FROM mail_log WHERE to_addr = '${mail}')`);
  F.sql(`UPDATE parent_mail SET sent = NULL WHERE user_id = ${uid}`); fail(1); const c1 = cnt(); await run(); ok('failed an hour ago: waits', cnt() === c1 && !pm());
  fail(7); await run(); ok('failed seven hours ago: sent again', cnt() === c1 + 1 && pm(), [cnt(), c1]);
  F.sql(`UPDATE parent_mail SET sent = '${new Date(Date.now() - 12 * 864e5).toISOString()}' WHERE user_id = ${uid}`); const al = (await call('/api/admin/overview', null, ac, 'GET')).j; ok('the team sees a late weekly report', /تقرير أسبوعي لولي أمر متأخر/.test(JSON.stringify(al)), JSON.stringify(al).slice(0, 300));
  ok('children: the report does not name a level for adults', rep.kids && !rep.level && /does not mean that the adult level/.test(last()), rep.level);
  ok('stop link works', (await call('/api/parent', { mail: +m[1], token: m[2], act: 'stop' })).j.act === 'stop' && !(await call('/api/me/parent', { state: 1 }, ck)).j.mail);
  ok('report closed after stopping', (await call('/api/parent', { mail: +m[1], token: m[2] })).s === 404);
  console.log(`${n - bad}/${n}`); process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
