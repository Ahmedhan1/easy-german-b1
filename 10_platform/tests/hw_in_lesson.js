// Run from 10_platform: node tests/hw_in_lesson.js  (needs the site on :8788, see tests/README.md)
// A homework is handed in inside its own lesson on a phone (360 px): record → stop → it is on the server, marked, and the
// next lesson is open; the same for the writing homework. No visit to the homework tab. Also: a failed connection keeps the
// recording, a too short one is not sent, the locked card keeps its title readable, another level of the plan works too.
const { chromium } = require('playwright'); const { sql } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const fetchR = (...a) => fetch(...a).catch(() => fetch(...a));   // the dev server closes an idle connection: ask once more
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const ip = '192.0.2.' + (1 + Date.now() % 250), call = async (p, body, cookie) => { const r = await fetchR(L + p, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', 'CF-Connecting-IP': ip, ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined }); return { s: r.status, j: await r.json().catch(() => null), c: (r.headers.get('set-cookie') || '').split(';')[0] }; };
(async () => {
  const T = String(Date.now()).slice(-7), A = (await call('/api/admin/login', { password: ADMIN_PW })).c, email = `hwl${T}@example.com`;
  const S = (await call('/api/auth/register', { first_name: 'Hala', last_name: 'Test', phone: '0109' + T, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-02', birth_place: 'Cairo', lang: 'ar' })).c;
  const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
  await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2'], package: 'komplett', months: 6, sessions: 0, trainer_id: '', course_gate: true }, A);
  const course = async (lv = 'A1') => (await call('/api/me/course?lv=' + lv, null, S)).j, core = (C, w = 1) => C.weeks[w - 1].items.filter((o) => !o.opt && o.k !== 'exam');
  const passTo = async (lv, k) => { const C = await course(lv); for (const o of core(C)) { if (o.k === k) return o; if (!o.asg) sql(`INSERT OR REPLACE INTO course_progress (user_id, level, k, item, best, tries, passed, last) VALUES (${uid}, '${lv}', '${o.k}', '${o.id}', 100, 1, '2026-01-01', '2026-01-01')`); } };
  const sp = await passTo('A1', 'speak'), n = () => sql(`SELECT COUNT(*) n FROM submissions WHERE user_id = ${uid}`)[0].n;
  const b = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] }), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, permissions: ['microphone'], serviceWorkers: 'block' }), i = S.indexOf('=');
    await c.addCookies([{ name: S.slice(0, i), value: S.slice(i + 1), url: L }]); await c.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); } catch {} });
    const p = await c.newPage(); p.setDefaultTimeout(12000); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); const wide = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), shot = (x) => process.env.SHOTS && p.screenshot({ path: `${process.env.SHOTS}/hwl_${x}.png`, fullPage: false });
    await p.goto(L + '/app/#learn'); await p.waitForSelector('.crow.clk', { state: 'attached' }); await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); });
    const g = await p.$$eval('.crow.clk', (r) => r.filter((x) => x.offsetWidth).map((x) => x.querySelector('.cb').offsetWidth / x.offsetWidth)); ok('locked cards: the title has the width of the card, not a narrow column', g.length > 3 && Math.min(...g) > 0.7, String(Math.min(...g)));
    await p.$eval(`.crow[data-lgo*="${sp.id}"]`, (e) => e.scrollIntoView({ block: 'center' })); await shot('path');
    await p.click(`.crow[data-lgo*="${sp.id}"]`); await p.waitForSelector('#spRc');
    ok('speaking homework: says that recording hands it in; no «I did it» button that counts nothing', /يُسلَّم الواجب/.test(await p.textContent('#spHint')) && !(await p.$('#spDn')) && !(await p.$('#spSr')));
    await p.click('#spRc'); await p.waitForTimeout(1600); await p.click('#spRc'); await p.waitForSelector('#spRs .hwres.bad');
    ok('a recording of one second is not handed in and the page says so', n() === 0, await p.textContent('#spRs'));
    // the connection fails: the recording stays, one tap sends it again, and it is handed in once
    let off = true; await p.route('**/api/me/submit*', (r) => (off ? r.abort() : r.continue()));
    await p.click('#spRc'); await p.waitForTimeout(5400); await p.$eval('#spHw', (e) => e.scrollIntoView()); await p.click('#spRc'); await p.waitForSelector('#hwRe'); ok('failed connection: a clear message and «send again»', n() === 0, (await p.textContent('#spRs')).slice(0, 80)); await shot('fail');
    off = false; await p.click('#hwRe'); await p.waitForSelector('#hwNew', { timeout: 20000 }); await p.waitForTimeout(700);
    const s1 = sql(`SELECT assignment_id, audio_key, ai FROM submissions WHERE user_id = ${uid}`); ok('after recording the homework is on the server, once, with its recording', s1.length === 1 && s1[0].assignment_id === sp.asg && !!s1[0].audio_key);
    const t1 = await p.textContent('#spRs'); ok('the page confirms it and shows the marking', /تم تسليم الواجب/.test(t1) && !!(await p.$('#spRs .aibox')), t1.slice(0, 150)); ok('no sideways scrolling', (await wide()) <= 1); await shot('done');
    { const again = await call('/api/me/submit', { assignment_id: sp.asg, text: '', audio_key: s1[0].audio_key, lang: 'ar' }, S); ok('the same recording sent twice stays one hand-in', again.j && again.j.ok && n() === 1); }
    let C = await course(); const me = core(C).find((o) => o.id === sp.id), wr = core(C).find((o) => o.k === 'write'); ok('the lesson counts as handed in and the writing homework is open', me.st !== 'todo' && !wr.lock, me.st + ' ' + (me.g ?? ''));
    ok('«continue» goes on to the next lesson, not back to the same homework', C.next && C.next.id === wr.id, JSON.stringify(C.next && C.next.id));
    // one tap to the writing homework
    ok('the button leads on, not back to the same homework', !!(await p.$('#hwNew .btn.gold'))); await p.goto(L + '/app/?lang=ar&w=1#write/A1/' + wr.id); await p.waitForSelector('#wtx'); ok('the writing homework is open', /سلّم الواجب/.test(await p.textContent('#wtS')) && !(await p.$('#wtTr')));
    await p.fill('#wtx', 'Hallo.'); await p.click('#wtS'); ok('too little text: said clearly, nothing sent', (await p.$$('#wtR .bad')).length === 1 && n() === 1);
    await p.fill('#wtx', 'Liebe Frau Schmidt, ich bin krank und kann morgen nicht zum Deutschkurs kommen. Viele Grüße, Hala [mock-score:70]'); await p.click('#wtS'); await p.waitForSelector('#hwNew', { timeout: 20000 });
    ok('70 %: handed in and counted, no need to send it again, a new version stays possible', /70%/.test(await p.textContent('#hwNew')) && /لا تحتاج أن ترسله مرة أخرى/.test(await p.textContent('#hwNew')) && /نسخة جديدة/.test(await p.textContent('#wtS')), (await p.textContent('#hwNew')).slice(0, 160)); await shot('low');
    await p.fill('#wtx', 'Liebe Frau Schmidt, leider bin ich krank und kann morgen nicht zum Deutschkurs kommen. Viele Grüße, Hala [mock-score:90]'); await p.click('#wtS'); await p.waitForFunction(() => /90%/.test((document.querySelector('#hwNew') || {}).textContent || ''), null, { timeout: 20000 });
    C = await course(); ok('90 %: the writing homework is passed', core(C).find((o) => o.k === 'write').st === 'pass'); const k = n(); ok('three hand-ins in all', k === 3, String(k));
    // a passed homework: checking the text again is practice and never lowers the mark
    await p.click('#wtS'); await p.waitForTimeout(2500); ok('checking a passed homework again hands in nothing', n() === k);
    await p.goto(L + '/app/#learn'); await p.waitForSelector('.crow', { state: 'attached' }); await p.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
    ok('the learning path no longer says «not handed in»', !/لم يُسلَّم/.test(await p.textContent(`.crow[data-lgo*="${sp.id}"]`)), await p.textContent(`.crow[data-lgo*="${sp.id}"]`));
    // the homework tab: the recording is sent as soon as it stops, too
    const as = (await call('/api/me/assignments', null, S)).j.items; ok('the homework tab shows both as handed in', as.filter((a) => [sp.asg, wr.asg].includes(a.id)).length === 2 && as.filter((a) => [sp.asg, wr.asg].includes(a.id)).every((a) => a.submission));
    // no microphone: a recording from the phone
    { const c2 = await b.newContext({ viewport: { width: 360, height: 780 }, storageState: await c.storageState() }); await c2.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); } catch {} if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = () => Promise.reject(new Error('denied')); /* a blocked third-party frame has none */ });
      sql(`DELETE FROM submissions WHERE user_id = ${uid} AND assignment_id = ${sp.asg}`); const q = await c2.newPage(); q.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); await q.goto(L + `/app/#speak/A1/${sp.id}`); await q.waitForSelector('#spRc'); await q.click('#spRc'); await q.waitForSelector('#spFl:not([hidden])');
      ok('microphone refused: says how to allow it and offers a file from the phone', /الميكروفون/.test(await q.textContent('#spRt')));
      await q.setInputFiles('#spFi', { name: 'Aufnahme.m4a', mimeType: 'audio/x-m4a', buffer: Buffer.alloc(6000, 7) }); await q.waitForSelector('#hwNew', { timeout: 20000 }); ok('the phone file is handed in', sql(`SELECT COUNT(*) n FROM submissions WHERE user_id = ${uid} AND assignment_id = ${sp.asg}`)[0].n === 1); await c2.close(); }
    // another level of the same plan: its homework can be handed in too
    const s2 = await passTo('A2', 'speak'), up2 = await (await fetch(L + '/api/upload?kind=hw', { method: 'POST', headers: { 'content-type': 'audio/webm', Cookie: S }, body: Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(4000, 7)]) })).json(), r2 = await call('/api/me/submit', { assignment_id: s2.asg, text: 'Ich wohne in Kairo und lerne jeden Tag Deutsch.', audio_key: up2.key, lang: 'ar' }, S); ok('homework of another level of the plan is accepted', r2.j && r2.j.ok, r2.s + ''); 
    const b1 = sql("SELECT id FROM assignments WHERE level = 'B1' AND required = 1 AND week = 1 LIMIT 1")[0]; if (b1) ok('homework of a level outside the plan is refused', (await call('/api/me/submit', { assignment_id: b1.id, text: 'Ich wohne in Kairo und lerne Deutsch.', lang: 'ar' }, S)).s === 400);
    ok('no page errors', !errs.length, errs.join(' | ').slice(0, 200));
  } catch (e) { const pg = b.contexts()[0] && b.contexts()[0].pages()[0]; if (pg) { console.log('page:', await pg.evaluate(() => ((document.querySelector('#spHw') || document.querySelector('main') || document.body).innerText || '').slice(0, 500)).catch(() => '')); if (process.env.SHOTS) await pg.screenshot({ path: process.env.SHOTS + '/hwl_crash.png' }); } throw e; } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch(async (e) => { console.log('FAIL crashed — ' + (e.stack || e)); process.exit(1); });
