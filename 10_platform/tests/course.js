// Run from 10_platform: node tests/course.js  (needs the site on :8788, see tests/README.md)
// The course of a level, week by week (learn.js course()): a subscriber's learning path opens as a course with an
// overview, progress with «continue», the weeks as modules (homework of week w = hwplan.json week w) and folded extras;
// every lesson shows «week · lesson i of n» with previous / next; progress (also from another device) moves the course on
// and the Today card on Home names the same next lesson. Phone (Arabic, RTL) and desktop (English).
const { chromium } = require('playwright'); const { openTab } = require('./_nav');
const fs = require('fs');
const L = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const HW = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/hwplan.json', 'utf8'));
const G = JSON.parse(fs.readFileSync(__dirname + '/../public/learn/grammar.json', 'utf8')).topics;
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ts = String(Date.now()).slice(-7), email = 'course' + ts + '@example.com';
  const reg = await b.newContext(), rp = await reg.newPage(); await rp.goto(L + '/account/');
  const r = await rp.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Kurs', last_name: 'Test', phone: '0109' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((x) => x.json()), [ts, email]);
  ok('student registered', r.ok, JSON.stringify(r).slice(0, 80));
  await require('./fixture').enrolEmail(L, email);
  const cookies = await reg.cookies(); await reg.close();
  const rowsOf = (p, w) => p.$$eval(`#cw${w} > ol.cl .crow`, (bs) => bs.map((x) => ({ go: JSON.parse(x.dataset.lgo), hw: !!x.querySelector('.chw'), ok: x.classList.contains('ok') })));
  for (const [lg, vp] of [['ar', { width: 360, height: 780 }], ['en', { width: 1280, height: 860 }]]) {
    const c = await b.newContext({ viewport: vp, locale: lg }); await c.addCookies(cookies);
    await c.addInitScript((lg) => { try { localStorage.setItem('lang', lg); localStorage.setItem('dd_lang', lg); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} }, lg);
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push(lg + ': ' + e.message));
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await p.goto(L + '/app/#home'); await openTab(p, 'learn'); await p.waitForSelector('.cw', { timeout: 20000 });
    // outline: 8 weeks for A1, the skill library still below it
    ok(lg + ': A1 opens as a course of 8 weeks', (await p.$$('.cw')).length === 8, String((await p.$$('.cw')).length));
    ok(lg + ': overview with goals, prerequisites, duration and how to pass', await p.$eval('.cov', (e) => e.open && e.querySelectorAll('li').length >= 8 && /60/.test(e.textContent)));
    ok(lg + ': skill library still listed below the course', (await p.$$('.lw')).length === 13 && await p.evaluate(() => !!(document.querySelector('.course').compareDocumentPosition(document.querySelector('.lw')) & Node.DOCUMENT_POSITION_FOLLOWING)));
    ok(lg + ': the current week (1) is open, the others folded', await p.$eval('#cw1', (e) => e.open && e.classList.contains('cur')) && !(await p.$eval('#cw2', (e) => e.open)));
    ok(lg + ': extra practice is folded inside the week', await p.$eval('#cw1 .cx', (e) => !e.open && e.querySelectorAll('.crow').length > 0));
    // the homework of week w in the course = the weekly plan (same texts, same order of weeks)
    { const bad = [];
      for (let w = 1; w <= 8; w++) { const rows = await rowsOf(p, w), refs = HW.A1.filter((a) => a.week === w && a.skill !== 'pruefung').map((a) => a.ref.join('/'));
        for (const ref of refs) if (!rows.some((x) => x.hw && x.go.join('/') === ref)) bad.push(w + ':' + ref); }
      ok(lg + ': every week holds that week\'s homework items (hwplan.json)', !bad.length, bad.slice(0, 3).join(' ')); }
    ok(lg + ': every A1 grammar topic is a lesson of some week', await p.evaluate((ids) => ids.every((id) => document.querySelector(`.course .crow[data-lgo='["gram","A1","${id}"]']`)), G.filter((g) => g.lv === 'A1').map((g) => g.id)));
    ok(lg + ': the last week ends with the mock exam and the level exam', await p.$$eval('#cw8 > ol.cl .crow', (bs) => { const g = bs.map((x) => x.dataset.lgo); return /"mock"/.test(g[g.length - 2]) && g[g.length - 1] === '["exam"]'; }));
    if (lg === 'ar') ok('ar: German lesson titles line up on the right like their labels (RTL)', await p.$eval('#cw1 .crow .ct', (e) => getComputedStyle(e).textAlign === 'right' && getComputedStyle(e).direction === 'ltr'));
    ok(lg + ': course page fits the screen', (await over()) <= 1);
    // a lesson inside the course: position, previous / next, back to the outline
    const n1 = (await rowsOf(p, 1)).length;
    await p.click('#cPro [data-lgo]'); await p.waitForSelector('#cNav');
    ok(lg + ': «start» opens week 1, lesson 1 of ' + n1, new RegExp(`1\\D+1\\D+${n1}\\b`).test(await p.$eval('#cNav .cpos', (e) => e.textContent)), await p.$eval('#cNav .cpos', (e) => e.textContent));
    ok(lg + ': first lesson has «next» and no «previous»', (await p.$$('#cNav .btn.navy')).length === 1 && (await p.$$('#cNav .btn.soft:not(#cBm)')).length === 1);
    ok(lg + ': lesson page fits the screen', (await over()) <= 1);
    await p.click('#cNav .btn.navy'); await p.waitForFunction(() => /\b2\b/.test((document.querySelector('#cNav .cpos') || {}).textContent || ''));
    ok(lg + ': «next» goes to lesson 2, which has «previous»', (await p.$$('#cNav .btn:not(#cBm)')).length === 3);
    if (lg === 'en') { await p.click('#cBm'); ok('en: «save lesson» marks the lesson as saved', (await p.getAttribute('#cBm', 'aria-pressed')) === 'true' && /Saved/.test(await p.textContent('#cBm'))); await p.waitForTimeout(1800); }
    await p.click('#cNav [data-lgo*="learn"]'); await p.waitForSelector('#cPro');
    ok(lg + ': «course outline» leads back to the course', !!(await p.$('.cw')));
    if (lg === 'en') ok('en: the saved lesson is listed on the course page', (await p.$$('#cBms [data-lgo]')).length === 1);
    await c.close();
  }
  // progress from another device (server store): the first lesson is done → course moves on, Home names the same step
  { const c = await b.newContext({ viewport: { width: 1280, height: 860 }, locale: 'en' }); await c.addCookies(cookies);
    await c.addInitScript(() => { try { localStorage.setItem('lang', 'en'); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} });
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push('dev2: ' + e.message));
    await p.goto(L + '/app/#home'); await p.waitForSelector('#nav [data-v]', { state: 'attached' });
    const first = G.find((g) => g.lv === 'A1');
    const sv = await p.evaluate((id) => fetch('/api/me/learn', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ data: { gram: { [id]: 90 } } }) }).then((x) => x.json()), first.id);
    ok('progress stored on the server', sv.ok, JSON.stringify(sv).slice(0, 80));
    await p.goto(L + '/app/?lang=en#learn'); await p.waitForSelector('.cw');
    ok('the saved lesson follows to the other device (server)', (await p.$$('#cBms [data-lgo]')).length === 1);
    await p.click('#cBms [data-lgo]'); await p.waitForSelector('#cBm'); await p.click('#cBm');
    ok('a saved lesson can be removed again', (await p.getAttribute('#cBm', 'aria-pressed')) === 'false');
    await p.click('#cNav [data-lgo*="learn"]'); await p.waitForSelector('.cw');
    ok('removed lesson no longer listed', !(await p.$('#cBms')));
    const pct = await p.$eval('#cPro b', (e) => e.textContent), rows = await rowsOf(p, 1);
    ok('done lesson is ticked and the course shows progress', rows[0].ok && /[1-9]\d*%/.test(pct), pct);
    const nx = await p.$eval('#cPro [data-lgo]', (e) => e.dataset.lgo);
    ok('«continue» points to the next open lesson', nx === JSON.stringify(rows[1].go), nx);
    await p.goto(L + '/app/?lang=en#home'); await p.waitForSelector('#todayC', { timeout: 15000 });
    { const tg = await p.$eval('#todayC [data-lgo]', (e) => e.dataset.lgo), tt = await p.$eval('#todayC', (e) => e.textContent.replace(/\s+/g, ' '));
      ok('Home «today» names the same next lesson of the course', tg === nx && /Week 1/.test(tt), tg + ' | ' + tt.slice(0, 90)); }
    await c.close(); }
  ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
