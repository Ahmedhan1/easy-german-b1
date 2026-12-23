// Run from 10_platform: node tests/live.js  (site on :8788). Live lessons run from the platform: the trainer saves a Meet
// room once, publishes times, opens a session; a student books, sees the countdown, enters only inside the window and only
// with a booking; notes afterwards; reminder once; a cancelled session gives the booking back. The meeting is a stub page.
const { chromium, devices } = require('playwright'); const { sql, enrolEmail } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', PW = process.env.ADMIN_PW || 'local-test-pass-123', OUT = process.env.SHOTS || '';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const cookieOf = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
const call = async (p, body, cookie, h = {}) => { const r = await fetch(L + p, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { 'content-type': 'application/json', connection: 'close', ...(cookie ? { Cookie: cookie } : {}), ...h }, body: body ? JSON.stringify(body) : undefined }); return { s: r.status, r, j: await r.json().catch(() => ({})) }; };
const jar = (c) => { const i = c.indexOf('='); return [{ name: c.slice(0, i), value: c.slice(i + 1), url: L }]; };
(async () => {
  const T = Date.now(), A = cookieOf((await call('/api/admin/login', { password: PW })).r); ok('admin logs in', !!A);
  const reg = async (n) => { const email = `live${n}${T}@example.com`, r = await call('/api/auth/register', { first_name: 'Salma', last_name: 'Live', phone: '010' + n + String(T).slice(-7), email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '2000-01-02', birth_place: 'Cairo' }); await enrolEmail(L, email, ['A1'], PW, { sessions: 8 }); const l = await call('/api/auth/login', { login: email, password: 'secret123' }); return { email, c: cookieOf(l.r) || cookieOf(r.r), id: sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id }; };
  const S = await reg(1), S2 = await reg(2), te = `livet${T}@example.com`;
  await call('/api/admin/trainers', { name: 'Live Trainer', phone: '0127' + String(T).slice(-7), email: te, password: 'trainerpass123' }, A);
  const tid = sql(`SELECT id FROM users WHERE email = '${te}'`)[0].id; await call('/api/admin/trainers', { perms: tid, list: ['overview', 'students', 'sessions'] }, A);
  const TR = cookieOf((await call('/api/admin/login', { login: te, email: te, password: 'trainerpass123' })).r); ok('trainer logs in', /^dda=/.test(TR));
  const room = 'https://meet.google.com/abc-defg-hij', at = (min) => new Date(Date.now() + min * 6e4).toISOString(), P = (b, c = TR) => call('/api/admin/sessions', b, c);
  ok('a foreign address is not taken as a room', (await P({ room: 'https://evil.example/meet.google.com/abc' })).s === 400 && (await P({ room: 'http://meet.google.com/abc-defg-hij' })).s === 400);
  ok('the trainer saves the Meet room', (await P({ room })).j.room === room);
  for (const l of ['https://teams.microsoft.com/l/meetup-join/19%3ameeting', 'https://teams.live.com/meet/9312345', 'https://us02web.zoom.us/j/123456789']) ok('also accepted: ' + new URL(l).hostname, (await P({ room: l })).j.ok === true);
  await P({ room });
  await P({ starts: [at(30 * 60), at(50 * 60)], level: 'A1', title: 'Club ' + T, capacity: 4, minutes: 45 });
  const G = (await call('/api/admin/sessions', null, TR)).j, my = G.slots.filter((s) => s.title === 'Club ' + T); ok('times published under the trainer', my.length === 2 && my.every((s) => s.host === tid && s.host_name === 'Live Trainer'));
  const id = my[0].id, id2 = my[1].id; sql(`DELETE FROM live_rooms WHERE slot_id IN (${id},${id2})`);
  let m = (await call('/api/me/sessions', null, S.c)).j; ok('the student sees the time with the trainer\'s name', m.open.some((o) => o.id === id && o.host_name === 'Live Trainer'));
  ok('booking', (await call('/api/me/sessions', { slot_id: id }, S.c)).j.ok === true && (await call('/api/me/sessions', { slot_id: id2 }, S.c)).j.ok === true);
  const join = (c, i = id) => call('/api/me/sessions/join', { slot_id: i }, c);
  ok('no entry a day before', (await join(S.c)).s === 409); ok('no entry without a booking', (await join(S2.c)).s === 403); ok('no entry signed out', (await join('')).s === 401);
  // the reminder, once
  sql(`UPDATE slots SET starts_at = '${at(150)}' WHERE id = ${id}`); const key = sql("SELECT v FROM service_state WHERE k = 'tick_key'")[0].v, tick = () => call('/api/cron/tick', {}, '', { 'X-Tick': key });
  await tick(); await tick(); ok('one reminder in the inbox', sql(`SELECT COUNT(*) n FROM messages WHERE user_id = ${S.id} AND body LIKE '%تذكير%'`)[0].n === 1);
  // the window opens
  sql(`UPDATE slots SET starts_at = '${at(20)}' WHERE id = ${id}`); m = (await call('/api/me/sessions', null, S.c)).j; const x = m.mine.find((o) => o.id === id), hm = (await call('/api/me', null, S.c)).j.next_session;
  ok('door open; the address is in no list', x.join_ready === true && !x.link && hm.join_ready && !hm.link && !JSON.stringify(m).includes('abc-defg-hij'));
  const op = await P({ open: id }); ok('the trainer starts the session', op.j.link === room && !!sql(`SELECT started FROM live_rooms WHERE slot_id = ${id}`)[0].started);
  const errs = [], b = await chromium.launch();
  for (const [dev, o] of [['phone', devices['iPhone 13']], ['desk', { viewport: { width: 1366, height: 900 } }]]) { const c = await b.newContext({ ...o, locale: 'ar' }); await c.addCookies(jar(S.c)); const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(dev + ': ' + e.message)); await p.route('https://meet.google.com/**', (r) => r.fulfill({ contentType: 'text/html', body: 'stub meeting' }));
    await p.goto(L + '/app/'); await p.waitForSelector('#liveC [data-join]', { timeout: 20000 }); ok(dev + ': the home page shows the lesson with «enter»', true); if (OUT) await p.screenshot({ path: `${OUT}/live_${dev}_home.png` });
    await p.goto(L + '/app/#sess'); await p.waitForSelector('#lvNext'); ok(dev + ': trainer is in the room, no sideways scrolling', /المدرّب في الغرفة الآن/.test(await p.textContent('#lvNext')) && await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)); if (OUT) await p.screenshot({ path: `${OUT}/live_${dev}.png`, fullPage: true });
    await p.click('#lvNext [data-join]'); await p.waitForURL(/meet\.google\.com/); ok(dev + ': «enter» leads to the room', true); await c.close(); }
  ok('the visit is noted for the trainer', !!(await call('/api/admin/sessions', null, TR)).j.bookings.find((q) => q.slot_id === id && q.joined));
  { const c = await b.newContext({ viewport: { width: 1366, height: 900 } }); await c.addCookies(jar(TR)); const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('admin: ' + e.message)); p.on('dialog', (d) => d.accept()); await c.route('https://meet.google.com/**', (r) => r.fulfill({ contentType: 'text/html', body: 'stub' }));
    await p.goto(L + '/admin/'); await p.click('button[data-v=groups]'); await p.waitForSelector(`[data-slot="${id}"]`); if (OUT) await p.screenshot({ path: `${OUT}/live_admin.png`, fullPage: true });
    const [w] = await Promise.all([c.waitForEvent('page'), p.click(`[data-open="${id}"]`)]); await w.waitForURL(/meet\.google\.com/); ok('admin page: «start» opens the room', true); await w.close();
    // summer time: 19:00 in Cairo on 15 July is 16:00 UTC, on 15 January 17:00 UTC
    await p.evaluate(() => { document.querySelector('#addC').open = true; }); for (const [d, u] of [['2027-07-15', '16:00'], ['2027-01-15', '17:00']]) { await p.fill('#gd', d); await p.fill('#gt', '19:00'); await p.fill('#gti', 'TZ ' + T); const q = p.waitForResponse((r) => /admin\/sessions/.test(r.url()) && r.request().method() === 'POST'); await p.click('#ga'); await q; await p.waitForTimeout(1200); await p.evaluate(() => { document.querySelector('#addC').open = true; }); ok(`19:00 in Cairo on ${d} is ${u} UTC`, sql(`SELECT starts_at FROM slots WHERE title = 'TZ ${T}' AND starts_at LIKE '${d}%'`)[0]?.starts_at.slice(11, 16) === u); }
    await c.close(); }
  // afterwards
  sql(`UPDATE slots SET starts_at = '${at(-90)}' WHERE id = ${id}`); ok('the door is closed half an hour after the end', (await join(S.c)).s === 409);
  ok('a script address is refused as recording', (await P({ after: id, note: 'x', rec_url: 'javascript:alert(1)' })).s === 400); await P({ after: id, note: 'Neue Wörter: <b>der Termin</b>', rec_url: 'https://drive.google.com/file/d/x/view' });
  const bk = (await call('/api/admin/sessions', null, TR)).j.bookings.find((q) => q.slot_id === id); await P({ attend: bk.id }); m = (await call('/api/me/sessions', null, S.c)).j; const y = m.mine.find((o) => o.id === id); ok('note, recording and attendance reach the student', y && y.attended === 1 && /der Termin/.test(y.note) && !!y.rec_url);
  { const c = await b.newContext({ ...devices['iPhone 13'], locale: 'ar' }); await c.addCookies(jar(S.c)); const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); await p.goto(L + '/app/#sess'); await p.waitForSelector('.lvN'); ok('the note is shown as text', (await p.textContent('.lvN')).includes('<b>der Termin</b>')); if (OUT) await p.screenshot({ path: `${OUT}/live_past.png`, fullPage: true }); await c.close(); }
  const k = await P({ cancel: id2 }); m = (await call('/api/me/sessions', null, S.c)).j; ok('cancelled session: booking back and a message', k.j.students === 1 && !m.mine.some((o) => o.id === id2) && sql(`SELECT COUNT(*) n FROM messages WHERE user_id = ${S.id} AND body LIKE '%أُلغيت%'`)[0].n === 1, 'used ' + m.used);
  sql(`DELETE FROM slots WHERE title = 'TZ ${T}'`); ok('no page errors', !errs.length, errs.join(' | ').slice(0, 300)); await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
