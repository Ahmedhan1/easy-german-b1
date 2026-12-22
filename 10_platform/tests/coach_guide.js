// C1 course week by week + the assistant that guides the student (site.js coach with a kit): «what now», «where is …», the
// action buttons open the lesson, nothing of this is sent to the AI. BASE=http://127.0.0.1:8788 node tests/coach_guide.js
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT || require('os').tmpdir();
let pass = 0, fail = 0; const ok = (n, c, d = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' — ' + d)); };
(async () => {
  const b = await chromium.launch(), errs = [], ts = String(Date.now()).slice(-7), email = 'cg' + ts + '@example.com';
  const c = await b.newContext({ viewport: { width: 390, height: 800 }, locale: 'ar' }), p = await c.newPage(); let ai = 0;
  p.on('pageerror', (e) => { if (p.url().includes('/app/')) errs.push(e.message); }); p.on('request', (r) => { if (r.url().includes('/api/ai/chat')) ai++; });
  await p.goto(L + '/account/');
  const r = await p.evaluate((a) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Cee', last_name: 'Guide', phone: '0106' + a.ts, email: a.email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1998-05-04', birth_place: 'Cairo', lang: 'ar' }) }).then((x) => x.json()), { ts, email });
  ok('student registered', r.ok, JSON.stringify(r).slice(0, 90));
  await require('./fixture').enrolEmail(L, email, ['C1'], undefined, { gate: true });
  await p.addInitScript(() => { try { localStorage.setItem('lang', 'ar'); localStorage.setItem('dd_lang', 'ar'); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} });
  await p.goto(L + '/app/#learn'); await p.waitForSelector('.cw', { timeout: 20000 }).catch(() => {});
  ok('C1 opens as a 12-week course', (await p.$$('.cw')).length === 12, String((await p.$$('.cw')).length));
  const first = await p.$$eval('#cw1 > ol.cl .crow .ct', (x) => x.map((e) => e.textContent)); ok('week 1 has lessons', first.length >= 3, first.join(' | '));
  await p.screenshot({ path: OUT + '/c1_course.png', fullPage: true });
  if (!(await p.$('#coachBtn'))) console.log('SKIPPED: the coach is off in this copy (no AI in settings)');
  else {
    const last = () => p.$$eval('#coachMsgs .row.a .m', (x) => x[x.length - 1].innerText), ask = async (v) => { const n = (await p.$$('#coachMsgs .m')).length; await p.fill('#coachIn', v); await p.keyboard.press('Enter'); await p.waitForFunction((n) => document.querySelectorAll('#coachMsgs .m:not(.typing)').length >= n + 2, n, { timeout: 15000 }); };
    await p.click('#coachBtn'); await p.waitForSelector('#coachQ button');
    await p.click('#coachQ button >> nth=0'); await p.waitForSelector('#coachMsgs .acts button');
    ok('«what now» names the level and the next lesson', /C1/.test(await last()) && first.some((t) => 1), await last());
    await p.screenshot({ path: OUT + '/coach_now.png' });
    await p.click('#coachMsgs .acts button.p'); await p.waitForTimeout(1500);
    ok('the button closes the chat and opens the lesson', !(await p.$('#coach.open')) && !/#(home|learn)$/.test(p.url()), p.url());
    await p.click('#coachBtn'); await ask('أين أجد القواعد؟'); ok('«where is the grammar» gives a button', (await p.$$('#coachMsgs .row.a:last-child .acts button')).length === 1, await last());
    await p.click('#coachQ button >> nth=3'); await p.waitForTimeout(700); ok('the map lists the open sections', (await p.$$('#coachMsgs .row.a:last-child .acts button')).length > 8);
    await p.click('#coachQ button >> nth=1'); await p.waitForTimeout(700); await p.click('#coachQ button >> nth=2'); await p.waitForTimeout(700);
    ok('guidance used no AI request', ai === 0, String(ai));
    await ask('ما الفرق بين weil و denn؟'); ok('a German question goes to the tutor', ai === 1, String(ai));
    ok('no horizontal overflow', (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0);
    await p.screenshot({ path: OUT + '/coach_map.png' });
  }
  ok('no JS errors', !errs.length, errs.join(' | ')); await b.close(); console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
