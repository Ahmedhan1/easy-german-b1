// Run from 10_platform: node tests/lesson_videos.js  (site on :8788)
// The video inside every listening, reading, speaking and writing lesson: it is embedded in the page (no link to another site),
// stops three times and asks (word meaning or a sentence to say), a second video can be chosen, no owner / channel notes, no sideways scroll.
const { chromium } = require('playwright'); const F = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const J = (n) => require('../public/learn/' + n + '.json');
(async () => {
  for (const [n, k] of [['reading', 'texts'], ['listening', 'items'], ['speaking', 'units'], ['writing', 'tasks']]) { const no = J(n)[k].filter((x) => !(x.vid || []).length || x.vid.some((v) => !/^[\w-]{11}$/.test(v[0]) || !(v[2] > 30))).map((x) => x.id); ok(`${n}: every lesson has its video`, !no.length, no.join()); }
  const b = await chromium.launch(), c = await b.newContext({ baseURL: L, viewport: { width: 390, height: 820 }, locale: 'ar' }), p = await c.newPage(), errs = [], ts = String(Date.now()).slice(-7), email = `lv${ts}@example.com`; p.on('pageerror', (e) => { if (/\/app\//.test(p.url())) errs.push(e.message); });
  try {
    await c.route('https://i.ytimg.com/**', (r) => r.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"/>' }));
    await c.route('https://www.youtube-nocookie.com/**', (r) => r.fulfill({ contentType: 'text/html', body: `<script>let t=0,go=0,on=1;addEventListener('message',(e)=>{const m=JSON.parse(e.data);if(m.event==='listening')go=1;if(m.func==='pauseVideo')on=0;if(m.func==='playVideo')on=1;document.title=String(on)});setInterval(()=>{if(on)t+=30;if(go)parent.postMessage(JSON.stringify({event:'infoDelivery',info:{currentTime:t,playerState:on?1:2}}),'*')},150)</script>` }));
    await p.goto(L + '/account/'); const post = (u, x) => p.evaluate(([u, x]) => fetch(u, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(x) }).then((r) => r.json()), [u, x]);
    await post('/api/auth/register', { first_name: 'Lv', last_name: 'Test', phone: '01072' + ts.slice(1), email, password: 'secret123', country: 'Egypt', city: 'Cairo', dob: '2000-01-01', gender: 'm', terms: true, consent: true });
    const A = await fetch(L + '/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"password":"local-test-pass-123"}' }), ck = (A.headers.get('set-cookie') || '').split(';')[0], uid = F.sql(`SELECT id FROM users WHERE email='${email}'`)[0].id;
    for (const lv of ['A1', 'B1', 'C1']) { const e = await fetch(L + '/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json', Cookie: ck }, body: JSON.stringify({ id: uid, action: 'enroll', levels: [lv], package: lv.toLowerCase(), months: 6, sessions: 0, trainer_id: '' }) }).then((r) => r.json()); if (!e.ok) console.log('enrol', lv, JSON.stringify(e)); }
    await p.evaluate(() => { localStorage.setItem('lang', 'ar'); localStorage.setItem('dd_lang', 'ar'); localStorage.setItem('dd_test_skip', String(Date.now())); });
    await p.goto(L + '/app/'); await p.waitForTimeout(2500);
    const open = async (...a) => { await p.evaluate((x) => { const e = document.createElement('button'); e.dataset.lgo = JSON.stringify(x); document.body.append(e); e.click(); e.remove(); }, a); return p.waitForSelector('#lvid iframe', { timeout: 4000 }).then(() => 1).catch(() => 0); };
    const first = async (v, ids) => { for (const id of ids) if (await open(v, 'A1', id)) return id; };   // the course opens lessons step by step: take the first open one
    const A1 = (n, k) => J(n)[k].filter((x) => x.lv === 'A1').map((x) => x.id), hid = {};
    for (const a of [['hear', A1('listening', 'items')], ['read', A1('reading', 'texts')], ['speak', A1('speaking', 'units')], ['write', A1('writing', 'tasks')]]) {
      const o = await first(...a); hid[a[0]] = o; a[2] = o; ok(`${a[0]} ${a[2]}: video in the page`, o); if (!o) { await p.screenshot({ path: (process.env.SHOT || '/tmp') + '/lv_fail.png' }); continue; }
      let kinds = []; for (let i = 0; i < 3; i++) { await p.waitForSelector(`.lv-q[data-n="${i}"] .lv-a`, { timeout: 15000 }); kinds.push(await p.locator('.lv-o').count() ? 'word' : 'say'); if (!i) ok('  the video stands still while it asks', (await p.frames().find((f) => /nocookie/.test(f.url())).title()) === '0'); await p.locator('[data-lva="1"]').click(); }
      await p.waitForSelector('.lv-ok', { timeout: 8000 });
      ok('  three stops, then the end', /أحسنت/.test(await p.innerText('.lv-ok')), kinds.join()); ok('  the question fits the lesson', kinds.every((k) => k === (/hear|read/.test(a[0]) ? 'word' : 'say')) || a[0] === 'write', kinds.join());
      ok('  no sideways scroll', (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0);
      const T = await p.innerText('#lvid'); ok('  no owner, channel or YouTube notes', !/youtube|يوتيوب|قناة|يملك|easy german|\bDW\b/i.test(T), T.slice(0, 160).replace(/\n/g, ' '));
    }
    await open('hear', 'A1', hid.hear); const s1 = await p.getAttribute('#lvid iframe', 'src'); await p.click('[data-lvn="1"]'); ok('second video', (await p.getAttribute('#lvid iframe', 'src')) !== s1); await p.click('[data-now]'); await p.waitForSelector('.lv-o'); await p.locator('[data-lva="0"]').first().click(); ok('wrong answer: try again', /حاول/.test(await p.innerText('[data-m]')));
    await p.setViewportSize({ width: 1280, height: 850 }); ok('desktop: no sideways scroll', (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/lv_desk.png' });
    ok('no page errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
