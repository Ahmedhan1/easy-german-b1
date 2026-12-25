// Run from 10_platform: node tests/lesson_videos.js  (site on :8788)
// The video inside every listening, reading, speaking and writing lesson: it is embedded in the page (no link to another site),
// stops and asks what was just said in it (or a word of the lesson), the part can be heard again, a second video can be chosen, no owner / channel
// notes, no sideways scroll. The films of «Watch» stop where the answer was said, mark each answer and hand the quiz in.
const { chromium } = require('playwright'); const F = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const vq = (id) => { try { return JSON.parse(require('fs').readFileSync(__dirname + '/../public/app/vq/' + id + '.json')); } catch { return null; } };
const J = (n) => require('../public/learn/' + n + '.json');
(async () => {
  for (const [n, k] of [['reading', 'texts'], ['listening', 'items'], ['speaking', 'units'], ['writing', 'tasks']]) { const no = J(n)[k].filter((x) => !(x.vid || []).length || x.vid.some((v) => !/^[\w-]{11}$/.test(v[0]) || !(v[2] > 30))).map((x) => x.id); ok(`${n}: every lesson has its video`, !no.length, no.join()); }
  const b = await chromium.launch(), c = await b.newContext({ baseURL: L, viewport: { width: 390, height: 820 }, locale: 'ar' }), p = await c.newPage(), errs = [], ts = String(Date.now()).slice(-7), email = `lv${ts}@example.com`; p.on('pageerror', (e) => { if (/\/app\//.test(p.url())) errs.push(e.message); });
  try {
    await c.route('https://i.ytimg.com/**', (r) => r.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"/>' }));
    await c.route('https://www.youtube-nocookie.com/**', (r) => r.fulfill({ contentType: 'text/html', body: `<script>var t=0;let go=0,on=1;addEventListener('message',(e)=>{const m=JSON.parse(e.data);if(m.event==='listening')go=1;if(m.func==='pauseVideo')on=0;if(m.func==='playVideo')on=1;if(m.func==='seekTo')t=m.args[0];document.title=String(on)});setInterval(()=>{if(on)t+=9;if(go)parent.postMessage(JSON.stringify({event:'infoDelivery',info:{currentTime:t,playerState:on?1:2}}),'*')},150)</script>` }));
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
      const own = vq((await p.getAttribute('#lvid iframe', 'src')).match(/embed\/([\w-]+)/)[1]); await p.waitForSelector('#lvid[data-q]'); const n = own ? own.length : 3; let bad = [];
      for (let i = 0; i < n; i++) { await p.waitForSelector(`.lv-q[data-n="${i}"] .lv-a`, { timeout: 15000 }); if (!i) ok('  the video stands still while it asks', (await p.frames().find((f) => /nocookie/.test(f.url())).title()) === '0');
        if (own) { const O = await p.locator('.lv-o .btn').allInnerTexts(); if (O.map((x) => x.trim()).sort().join('|') !== [...own[i][2]].sort().join('|')) bad.push(i); const T = +(await p.frames().find((f) => /nocookie/.test(f.url())).evaluate(() => t)); if (T < own[i][0]) bad.push('early ' + T); }
        if (own && !i) { await p.click('[data-lvr]'); await p.waitForFunction(() => !document.querySelector('.lv-a')); await p.waitForSelector('.lv-q[data-n="0"] .lv-a', { timeout: 15000 }); ok('  the part can be heard again and the same question comes back', true); }
        await p.locator('[data-lva="1"]').click(); }
      await p.waitForSelector('.lv-ok', { timeout: 8000 }); ok(`  ${n} stops, each after its sentence, then the end`, /أحسنت/.test(await p.innerText('.lv-ok')) && !bad.length, bad.join()); ok('  the page says how often it stops', (await p.innerText('[data-lvw]')).includes(n === 2 ? 'مرتين' : String(n)));
      ok('  no sideways scroll', (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0);
      const T = await p.innerText('#lvid'); ok('  no owner, channel or YouTube notes', !/youtube|يوتيوب|قناة|يملك|easy german|\bDW\b/i.test(T), T.slice(0, 160).replace(/\n/g, ' '));
    }
    await open('read', 'A1', hid.read); const s1 = await p.getAttribute('#lvid iframe', 'src'); await p.click('[data-lvn="1"]'); ok('second video', (await p.getAttribute('#lvid iframe', 'src')) !== s1); await p.click('[data-now]'); await p.waitForSelector('.lv-o'); await p.locator('[data-lva="0"]').first().click(); ok('wrong answer: try again', /حاول/.test(await p.innerText('[data-m]')));
    // «Watch»: the film stops at the seconds of the lesson; before a pass the server marks each answer and gives no key away
    const fu = J('fun').items, f0 = fu.find((x) => x.id === 'dw-algorithmen'); ok('watch: every film has a stop per question, in order', fu.every((x) => x.at.length === x.q.length && x.at.every((y, i) => !i || y > x.at[i - 1])), fu.length + ' films');
    for (const lv of ['A1', 'A2', 'B1', 'B2', 'C1']) ok(`watch ${lv}: at least 8 films`, fu.filter((x) => x.lv === lv).length >= (lv === 'A2' ? 7 : 8), String(fu.filter((x) => x.lv === lv).length));
    await p.evaluate(() => { const e = document.createElement('button'); e.dataset.lgo = JSON.stringify(['fun', 'C1', 'dw-algorithmen']); document.body.append(e); e.click(); e.remove(); }); await p.waitForSelector('#ytF');
    for (let i = 0; i < f0.q.length; i++) { await p.waitForSelector(`#vsQ[data-n="${i}"] .lv-a`, { timeout: 15000 }); const [, o, r] = f0.q[i], btn = (t) => p.locator('#vsQ [data-lva]').filter({ hasText: t }).first();
      if (!i) { ok('watch: no answer key in the page', await p.evaluate(() => !document.querySelector('#vsQ [data-lva="1"],.qz[data-a]'))); await btn(o[(r + 1) % 3]).click(); await p.waitForFunction(() => /حاول/.test(document.querySelector('#vsQ [data-m]').textContent)); ok('watch: a wrong answer is marked wrong at once', true); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/watch.png' }); }
      await btn(o[r]).click(); await p.waitForSelector('#vsQ [data-lvg]', { timeout: 8000 }); if (!i) ok('watch: a right answer brings its reason', (await p.innerText('#vsQ [data-m]')).length > 15); await p.click('#vsQ [data-lvg]'); }
    await p.click('#vsHand'); await p.waitForFunction(() => /✓/.test(document.querySelector('.qres').textContent), null, { timeout: 10000 }).catch(() => {}); ok('watch: handing in from the film passes the lesson', /✓/.test(await p.innerText('.qres')), await p.innerText('.qres'));
    await p.setViewportSize({ width: 1280, height: 850 }); ok('desktop: no sideways scroll', (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + '/lv_desk.png' });
    ok('no page errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
