// Run from 10_platform: node tests/entitlements.js  (site on :8788)
// The one access matrix of the learning content: guest, registered (no trial), free trial (A1.1 sample only),
// paid A1, paid A2, admin. Every per-level file, the whole files, the job German file, the video list and the books link.
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || ''])) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (path, body, cookie = '', method) => { const r = await fetch(L + path, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', connection: 'close', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' }); let j = null; try { j = await r.clone().json(); } catch {} return { r, j, c: jar(r, cookie) }; };
const st = async (path, c) => (await call(path, null, c)).r.status;
const reg = async (tag) => { const ts = String(Date.now()).slice(-7) + tag; const x = await call('/api/auth/register', { first_name: 'Ent', last_name: tag, phone: '01' + String(100000000 + Math.floor(Math.random() * 9e8)), email: `ent${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }); if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); return { c: x.c, email: `ent${ts}@example.com` }; };
(async () => {
  sql("DELETE FROM hits");
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  const enrol = async (email, levels) => { const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels, package: 'test', months: 1, sessions: 0, trainer_id: '' }, A); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j)); };
  const files = ['lv/common/reading.json', 'lv/trial/reading.json', 'lv/A1/reading.json', 'lv/A2/grammar.json', 'lv/B2/listening.json', 'lv/paid/beruf.json', 'reading.json', 'beruf.json'];
  const row = async (c) => Object.fromEntries(await Promise.all(files.map(async (f) => [f, await st('/learn/' + f, c)]).concat([['videos.json', st('/app/videos.json', c)]].map(async ([k, p]) => [k, await p]))));
  const expect = (who, got, open) => { const bad = Object.entries(got).filter(([f, s]) => (open.includes(f) ? s !== 200 : s !== 403)); ok(`${who}: opens exactly ${open.length ? open.join(', ') : 'nothing'}`, !bad.length, bad.map(([f, s]) => f + '=' + s).join(' ')); };

  expect('guest', await row(''), []);
  // the packed section (/learn/pack/<file>.json?b=…): the same rule per part; a part not allowed is {} (never its content)
  const pack = async (who, c, want, cache) => { const x = await call('/learn/pack/reading.json?b=common,trial,A1,A2', null, c);
    const got = Array.isArray(x.j) ? x.j.map((o) => (o && Object.keys(o).length ? 1 : 0)).join('') : 'status ' + x.r.status;
    ok(`${who}: pack opens ${want}`, got === want, got);
    if (cache) ok(`${who}: pack cache «${cache}»`, (x.r.headers.get('cache-control') || '') === cache && (cache.includes('no-store') || /cookie/i.test(x.r.headers.get('vary') || '')), x.r.headers.get('cache-control') + ' / ' + x.r.headers.get('vary')); };
  { const x = await call('/learn/pack/reading.json?b=common,A1', null, ''); ok('guest: pack refused', x.r.status === 403, x.r.status); }
  const R = await reg('r'); expect('registered, no trial', await row(R.c), []);
  await pack('registered, no trial', R.c, 'status 403');
  let me = (await call('/api/me', null, R.c)).j; ok('/api/me says: no access yet', me.ent && !me.ent.trial && !me.ent.paid && !me.ent.all, JSON.stringify(me.ent));

  // free trial: A1.1 sample only
  const T = await reg('t'); const t1 = await call('/api/me/trial', {}, T.c); T.c = t1.c;
  ok('trial starts', t1.j && t1.j.ok && t1.j.ent.trial && t1.j.ent.until > Date.now(), JSON.stringify(t1.j));
  expect('free trial', await row(T.c), ['lv/common/reading.json', 'lv/trial/reading.json']);
  await pack('free trial', T.c, '1100', 'private, max-age=600');
  const tr = (await call('/learn/lv/trial/reading.json', null, T.c)).j;
  ok('trial reading = the 3 A1.1 sample texts', tr.texts.length === 3 && tr.texts.every((x) => x.lv === 'A1'), tr.texts.map((x) => x.id).join(','));
  const vids = (await call('/api/me/videos', null, T.c)).j;
  ok('trial video list = 3 A1.1 topics, nothing else', vids.ok && vids.topics.length === 3 && vids.topics.every((t) => t.level === 'A1'), vids.topics && vids.topics.length);
  const lic = sql(`SELECT lic_key FROM users WHERE email = '${T.email}'`)[0].lic_key;
  ok('trial gets its own book key', !!lic);
  const bk = await call('/api/me/books?to=' + encodeURIComponent('/band1/'), null, T.c);
  ok('book link of the trial goes through sign-in to book A1.1', bk.r.status === 302 && /sso\?t=/.test(bk.r.headers.get('location')) && /band1/.test(decodeURIComponent(bk.r.headers.get('location'))), bk.r.headers.get('location'));
  const again = await call('/api/me/trial', {}, T.c); ok('starting again keeps the same end', again.j.ok && again.j.ent.until === t1.j.ent.until);
  // expired trial: nothing
  sql(`UPDATE leads SET trial_until = '2020-01-01T00:00:00.000Z' WHERE user_id = (SELECT id FROM users WHERE email = '${T.email}')`);
  const T2c = T.c.split('; ').filter((x) => !x.startsWith('ddt=')).join('; ');
  expect('trial ended', await row(T2c), []);
  me = (await call('/api/me', null, T2c)).j; ok('/api/me after the trial: used, no access', me.ent.used && !me.ent.trial, JSON.stringify(me.ent));
  const t3 = await call('/api/me/trial', {}, T2c); ok('no second trial on the same account', !t3.j.ok && t3.r.status === 409);

  // paid
  const P1 = await reg('a'); await enrol(P1.email, ['A1']);
  // German for work opens with level A2 (SEC_FROM in the Worker)
  expect('paid A1', await row(P1.c), ['lv/common/reading.json', 'lv/trial/reading.json', 'lv/A1/reading.json']);
  await pack('paid A1', P1.c, '1110', 'private, no-store');   // A1 reading is filtered per student (course locks): never cached
  const P2 = await reg('b'); await enrol(P2.email, ['A2']);
  expect('paid A2', await row(P2.c), ['lv/common/reading.json', 'lv/trial/reading.json', 'lv/A2/grammar.json', 'lv/paid/beruf.json']);
  const v2 = (await call('/api/me/videos', null, P2.c)).j; ok('paid A2 video list = A2 topics only', v2.topics.length > 0 && v2.topics.every((t) => t.level === 'A2'), v2.topics.length);
  // a paid student who is stopped by the admin loses access at once
  const uid2 = sql(`SELECT id FROM users WHERE email = '${P2.email}'`)[0].id; sql(`UPDATE users SET status = 'paused' WHERE id = ${uid2}`);
  expect('paid A2, paused', await row(P2.c), []); await pack('paid A2, paused', P2.c, 'status 403'); sql(`UPDATE users SET status = 'active' WHERE id = ${uid2}`);

  // the subscription runs out: inside the grace days nothing changes, after them the paid content closes (nothing deleted)
  const uid1 = sql(`SELECT id FROM users WHERE email = '${P1.email}'`)[0].id, endOf = () => sql(`SELECT end FROM enrollments WHERE user_id = ${uid1} AND status = 'active'`)[0].end;
  const end0 = endOf(), ago = (d) => new Date(Date.now() - d * 864e5).toISOString();
  sql(`UPDATE enrollments SET end = '${ago(3)}' WHERE user_id = ${uid1} AND status = 'active'`);
  expect('paid A1, ended 3 days ago (grace)', await row(P1.c), ['lv/common/reading.json', 'lv/trial/reading.json', 'lv/A1/reading.json']);
  sql(`UPDATE enrollments SET end = '${ago(10)}' WHERE user_id = ${uid1} AND status = 'active'`);
  expect('paid A1, ended 10 days ago', await row(P1.c), []);
  me = (await call('/api/me', null, P1.c)).j; ok('/api/me says: subscription ended, levels kept for the renew card', me.ent && me.ent.expired && !me.ent.paid && (me.ent.was || []).includes('A1'), JSON.stringify(me.ent));
  ok('the enrolment row is kept', sql(`SELECT COUNT(*) n FROM enrollments WHERE user_id = ${uid1} AND status = 'active'`)[0].n === 1);
  await call('/api/admin/settings', { access: { enforce_end: false, grace_days: 7 } }, A, 'PUT');
  expect('paid A1, ended, rule switched off by the team', await row(P1.c), ['lv/common/reading.json', 'lv/trial/reading.json', 'lv/A1/reading.json']);
  await call('/api/admin/settings', { access: { enforce_end: true, grace_days: 7 } }, A, 'PUT');
  await enrol(P1.email, ['A1']); expect('renewed', await row(P1.c), ['lv/common/reading.json', 'lv/trial/reading.json', 'lv/A1/reading.json']);
  ok('renewal sets a new end date', Date.parse(endOf()) > Date.now() && end0);

  expect('admin', await row(A), files.concat(['videos.json']));
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
