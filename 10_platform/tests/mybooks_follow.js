// Run from 10_platform with the local site on :8788:  BASE=http://127.0.0.1:8788 node tests/mybooks_follow.js
// «My books», deep links from the milestone files (also through the login) and the trainer's follow-up page.
const { chromium } = require('playwright'); const F = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788', SHOT = process.env.SHOT;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1200, height: 900 }, locale: 'ar', baseURL: L }), p = await c.newPage(), err = []; p.on('pageerror', (e) => { if (!/gis is not/.test(e.message)) err.push(e.message); });
  const ts = String(Date.now()).slice(-7), email = 'mb' + ts + '@example.com', pw = 'secret123';
  const api = (u, body, m) => p.evaluate(async ([u, body, m]) => { const r = await fetch(u, { method: m || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }); let j = null; try { j = await r.clone().json(); } catch {} return { s: r.status, t: r.headers.get('content-type'), j }; }, [u, body, m]);
  await p.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); } catch {} });
  await p.goto('/account/'); await api('/api/auth/register', { first_name: 'Mona', last_name: 'Buch', phone: '01083' + ts.slice(1), email, password: pw, country: 'Egypt', city: 'Cairo', birth_date: '1997-01-01', birth_place: 'Cairo', lang: 'ar' });
  let r = await api('/api/me/library'); ok('no subscription: no books', r.j.ok && !r.j.books.length && !r.j.kids, JSON.stringify(r.j).slice(0, 90));
  r = await api('/api/me/book-pdf?band=1'); ok('no subscription: PDF refused', r.s === 403);
  await F.enrolEmail(L, email, ['A1', 'C1']);
  r = await api('/api/me/library'); ok('A1 + C1: the five A1 books only', r.j.books.map((x) => x.band).join() === '1,2,3,4,5');
  r = await api('/api/me/book-pdf?band=6'); ok('book of another level refused', r.s === 403);
  r = await api('/api/me/book-pdf?band=1'); ok('own PDF: file or «being prepared»', (r.s === 200 && r.t === 'application/pdf') || r.s === 404, String(r.s));
  r = await api('/api/admin/follow'); ok('follow-up closed for students', r.s === 401 || r.s === 403, String(r.s)); r = await api('/api/admin/book-pdf?band=1'); ok('staff files closed for students', r.s === 401 || r.s === 403);
  // through the login: a link from a milestone file keeps its target
  await c.clearCookies(); await p.goto('/app/#gram/A1/a1-artikel'); await p.waitForURL(/account/); await api('/api/auth/login', { login: email, password: pw }); await p.goto('/app/'); await p.waitForSelector('#view .topline h2', { timeout: 15000 }); await p.waitForTimeout(1500);
  ok('login keeps the link target', /^#gram/.test(await p.evaluate(() => location.hash)));
  const COURSE = JSON.parse(require('fs').readFileSync(__dirname + '/../tools/milestones/course.json')), links = [['mybooks', /كتبي/], ['read/A1/' + COURSE.A1[0].items.find((i) => i.k === 'read').id, null], ['hear/A1/' + COURSE.A1[0].items.find((i) => i.k === 'hear').id, null], ['speak/C1/' + COURSE.C1.flatMap((w) => w.items).find((i) => i.k === 'speak').id, null], ['write/A1/a1-w1', null], ['prep/A1/a1-t1', null], ['prep/A1/mock', null], ['dict/A1/' + COURSE.A1[0].items.find((i) => i.k === 'read').id, null], ['words/A1/' + COURSE.A1.flatMap((w) => w.items).find((i) => i.k === 'voc').go[2], null], ['fun/A1/' + COURSE.A1[0].items.find((i) => i.k === 'fun').id, null], ['learn', null], ['sess', null], ['certs', null], ['words', null], ['germany', null]];
  for (const [h, rx] of links) { await p.goto('about:blank'); await p.goto('/app/#' + h); await p.waitForSelector('#view .topline h2, #view h2', { timeout: 15000 }); await p.waitForTimeout(900);
    const g = await p.evaluate(() => ({ h: location.hash, t: (document.querySelector('#view h2') || {}).innerText || '', n: document.querySelector('#view').innerText.length, back: !!document.querySelector('#view .topline [data-lgo]') })), deep = h.split('/').length > 2;
    ok('link #' + h, g.h === '#' + h.split('/')[0] && g.n > 60 && (!deep || g.back || /mock/.test(h)) && (!rx || rx.test(g.t)), g.h + ' ' + g.t.slice(0, 50) + (process.env.DBG ? ' ' + (await p.locator('#view').innerText()).slice(0, 300).replace(/\s+/g, ' ') : '')); }
  await p.goto('about:blank'); await p.goto('/app/#nope/x/<img>'); await p.waitForSelector('#view h2'); ok('unknown link goes home', (await p.evaluate(() => location.hash)) === '#home');
  await p.goto('about:blank'); await p.goto('/app/#mybooks'); await p.waitForSelector('.mb'); ok('shelf: 5 A1 + 2 C1 books', (await p.locator('.mb').count()) >= 7, String(await p.locator('.mb').count()));
  await p.click('[data-mbf="C1"]'); ok('level filter', (await p.locator('.mb:visible').count()) === 3); await p.click('[data-mbf=""]');
  if (SHOT) await p.screenshot({ path: SHOT + '/mb_app.png' });
  for (const w of [390, 320]) { await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(200); const o = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok('no sideways scroll at ' + w, o <= 0, String(o)); if (SHOT && w === 390) await p.screenshot({ path: SHOT + '/mb_app_m.png' }); }
  // activity: saving progress writes the day
  await api('/api/me/learn', { data: { gram: { 'a1-artikel': 70 } } }); await api('/api/me/learn', { data: { gram: { 'a1-artikel': 90 }, read: { 'a1-tag': 85 } } });
  // trainer side (the real course with its 80 % rule, so there are open lessons)
  await F.enrolEmail(L, email, ['A1'], undefined, { gate: true }); F.sql(`DELETE FROM course_override WHERE user_id = (SELECT id FROM users WHERE email = '${email}')`);
  const uid = F.sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id, c2 = await b.newContext({ viewport: { width: 1200, height: 900 }, baseURL: L, locale: 'ar' }), a = await c2.newPage(); a.on('pageerror', (e) => e.message === 'gis is not defined' || err.push('admin: ' + e.message));
  await a.goto('/admin/'); await a.evaluate(() => fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'local-test-pass-123' }) })); await a.reload(); await a.click('.side [data-v=follow]'); await a.waitForSelector('#fwT');
  await a.fill('#fwQ', 'Mona Buch'); const row = a.locator(`#fwT tr:has([data-fu="${uid}"])`); ok('list: active today with a number', /✅ \d/.test(await row.innerText()), (await row.innerText()).replace(/\s+/g, ' ').slice(0, 120));
  if (SHOT) await a.screenshot({ path: SHOT + '/fw_list.png' });
  await a.click(`[data-fu="${uid}"]`); await a.waitForSelector('#fwOpen'); const tx = await a.locator('#view').innerText(); ok('student: today, open tasks, timeline, report', /عمل إيه النهارده/.test(tx) && /90%/.test(tx) && /الخط الزمني/.test(tx) && /تقرير الشهر/.test(tx)); ok('open lessons listed', (await a.locator('#fwOpen li').count()) > 3);
  if (SHOT) await a.screenshot({ path: SHOT + '/fw_one.png', fullPage: true });
  await a.click('[data-fd="7"]'); await a.waitForFunction(() => /تقرير الأسبوع/.test(document.querySelector('#view').innerText)); ok('week report', true);
  await a.setViewportSize({ width: 390, height: 844 }); await a.waitForTimeout(300); ok('follow-up fits a phone', (await a.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0); if (SHOT) await a.screenshot({ path: SHOT + '/fw_m.png' });
  await a.setViewportSize({ width: 1200, height: 900 }); await a.click('.side [data-v=books]'); await a.waitForSelector('.mb'); ok('admin shelf: 23 + C1 and kids, interactive and PDF', (await a.locator('.mb').count()) === 29, String(await a.locator('.mb').count())); if (SHOT) await a.screenshot({ path: SHOT + '/ad_books.png' });
  // a trainer sees only their own students
  const tm = 'tr' + ts + '@example.com'; const adm = (u, body) => a.evaluate(async ([u, body]) => (await fetch(u, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {})).json(), [u, body]);
  await adm('/api/admin/trainers', { name: 'Trainer Eins', email: tm, password: 'trainer-pass-1', phone: '01084' + ts.slice(1) }); await adm('/api/admin/trainers', { name: 'Trainer Zwei', email: 'x' + tm, password: 'trainer-pass-2', phone: '01085' + ts.slice(1) });
  const T = F.sql(`SELECT id, email FROM users WHERE email LIKE '%${tm}'`), id1 = T.find((x) => x.email === tm).id, id2 = T.find((x) => x.email !== tm).id; await adm('/api/admin/students', { id: uid, action: 'trainer', trainer_id: id2 });
  const lg = async (e, w) => { const x = await b.newContext({ baseURL: L }), q = await x.newPage(); await q.goto('/admin/'); await q.evaluate(([e, w]) => fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: e, password: w }) }), [e, w]); const g = (u) => q.evaluate(async (u) => (await fetch(u)).json(), u); const l = await g('/api/admin/follow?days=14'), o = await g('/api/admin/follow?user=' + uid); await x.close(); return [!!(l.students || []).find((s) => s.id === uid), !!o.ok]; };
  ok("another trainer's student is hidden", String(await lg(tm, 'trainer-pass-1')) === 'false,false'); ok('own student is shown', String(await lg('x' + tm, 'trainer-pass-2')) === 'true,true');
  ok('no script errors', !err.length, err.join(' | ')); await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL', e); process.exit(1); });
