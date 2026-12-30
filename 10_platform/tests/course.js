// Run from 10_platform: node tests/course.js  (needs the site on :8788, see tests/README.md)
// The course of a level, week by week (learn.js course()): a subscriber's learning path opens as a course with an
// overview, progress with «continue», the weeks as modules (homework of week w = hwplan.json week w) and folded extras;
// every lesson shows «week · lesson i of n» with previous / next; progress (also from another device) moves the course on
// and the Today card on Home names the same next lesson. Phone (Arabic, RTL) and desktop (English).
// Mastery course (since the 80 % rules): the student is enrolled without exemption, so lesson 2 is locked until lesson 1
// is passed in the browser (marked on the server); a locked lesson opens the «why locked» dialog, also when reached by
// browser navigation; writing progress into the store no longer ticks a lesson; the mock exam is extra practice.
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
  await require('./fixture').enrolEmail(L, email, undefined, undefined, { gate: true });
  const cookies = await reg.cookies(); await reg.close();
  const rowsOf = (p, w) => p.$$eval(`#cw${w} > ol.cl .crow`, (bs) => bs.map((x) => ({ go: JSON.parse(x.dataset.lgo), hw: !!x.querySelector('.chw'), ok: x.classList.contains('ok') })));
  for (const [lg, vp] of [['ar', { width: 360, height: 780 }], ['en', { width: 1280, height: 860 }]]) {
    const c = await b.newContext({ viewport: vp, locale: lg }); await c.addCookies(cookies);
    await c.addInitScript((lg) => { try { localStorage.setItem('lang', lg); localStorage.setItem('dd_lang', lg); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} }, lg);
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(lg + ': ' + e.message));
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    await p.goto(L + '/app/#home'); await openTab(p, 'learn'); await p.waitForSelector('.cw', { timeout: 20000 });
    // outline: 8 weeks for A1, the skill library still below it
    ok(lg + ': A1 opens as a course of 8 weeks', (await p.$$('.cw')).length === 8, String((await p.$$('.cw')).length));
    // the overview is open before the first lesson (ar round) and folded once the course has started (en round: lesson 1 passed)
    ok(lg + ': overview with goals, prerequisites, duration and how to pass' + (lg === 'ar' ? ' (open at 0 %)' : ' (folded once started)'), await p.$eval('.cov', (e, open) => e.open === open && e.querySelectorAll('li').length >= 8 && /60/.test(e.textContent) && /80/.test(e.textContent), lg === 'ar'));
    ok(lg + ': skill library still listed below the course', (await p.$$('.lw')).length === 13 && await p.evaluate(() => !!(document.querySelector('.course').compareDocumentPosition(document.querySelector('.lw')) & Node.DOCUMENT_POSITION_FOLLOWING)));
    ok(lg + ': the current week (1) is open, the others folded', await p.$eval('#cw1', (e) => e.open && e.classList.contains('cur')) && !(await p.$eval('#cw2', (e) => e.open)));
    ok(lg + ': extra practice is folded inside the week', await p.$eval('#cw1 .cx', (e) => !e.open && e.querySelectorAll('.crow').length > 0));
    // the homework of week w in the course = the weekly plan (same texts, same order of weeks)
    { const bad = [];
      for (let w = 1; w <= 8; w++) { const rows = await rowsOf(p, w), refs = HW.A1.filter((a) => a.week === w && a.skill !== 'pruefung').map((a) => a.ref.join('/'));
        for (const ref of refs) if (!rows.some((x) => x.hw && x.go.join('/') === ref)) bad.push(w + ':' + ref); }
      ok(lg + ': every week holds that week\'s homework items (hwplan.json)', !bad.length, bad.slice(0, 3).join(' ')); }
    ok(lg + ': every A1 grammar topic is a lesson of some week', await p.evaluate((ids) => ids.every((id) => document.querySelector(`.course .crow[data-lgo='["gram","A1","${id}"]']`)), G.filter((g) => g.lv === 'A1' && !g.xt).map((g) => g.id)));
    ok(lg + ': the last week ends with the level exam; the mock exam is extra practice there', await p.$$eval('#cw8 > ol.cl .crow', (bs) => { const g = bs.map((x) => x.dataset.lgo); return g[g.length - 1] === '["exam"]' && !g.some((x) => /"mock"/.test(x)); }) && !!(await p.$('#cw8 .cx .crow[data-lgo*="mock"]')));
    if (lg === 'ar') ok('ar: week 2 is shown locked with its reason; lesson 1 open, the first lesson after the open days locked', await p.$eval('#cw2', (e) => e.classList.contains('wlk') && !!e.querySelector('.cwl')) && await p.$$eval('#cw1 > ol.cl .crow', (bs) => !bs[0].classList.contains('clk') && bs.some((b) => b.classList.contains('clk'))));
    if (lg === 'ar') ok('ar: German lesson titles line up on the right like their labels (RTL)', await p.$eval('#cw1 .crow .ct', (e) => getComputedStyle(e).textAlign === 'right' && getComputedStyle(e).direction === 'ltr'));
    ok(lg + ': course page fits the screen', (await over()) <= 1);
    // a lesson inside the course: position, previous / next, back to the outline
    // «next» of the course navigation without the plan's own lock (that one is tests/dayflow.js): the lock of the course itself
    const nav = () => p.evaluate(() => { const b = document.createElement('button'); b.dataset.lgo = document.querySelector('#cNav .btn.navy').dataset.lgo; document.body.append(b); b.click(); setTimeout(() => b.remove(), 5e3); });
    const n1 = (await rowsOf(p, 1)).length;
    await p.click(lg === 'ar' ? '#cPro [data-lgo]' : '#cw1 > ol.cl .crow >> nth=0'); await p.waitForSelector('#stepBar'); ok(lg + ': a lesson of today shows the step bar of the day', !(await p.isVisible('#cNav')));
    // the course navigation is what lessons outside of today show: made visible here to go through it
    await p.addStyleTag({ content: '#cNav{display:flex!important}' }); await p.waitForSelector('#cNav');   // en: lesson 1 was passed on the phone
    ok(lg + ': «start» opens week 1, lesson 1 of ' + n1, new RegExp(`1\\D+1\\D+${n1}\\b`).test(await p.$eval('#cNav .cpos', (e) => e.textContent)), await p.$eval('#cNav .cpos', (e) => e.textContent));
    ok(lg + ': first lesson has «next» and no «previous»', (await p.$$('#cNav .btn.navy')).length === 1 && (await p.$$('#cNav .btn.soft:not(#cBm)')).length === 1);
    ok(lg + ': lesson page fits the screen', (await over()) <= 1);
    if (lg === 'ar') {   // lesson 2 is locked: «next» explains why; lesson 1 is passed in the browser (marked on the server)
      // the last open lesson has a locked one behind it
      const own = await p.evaluate(() => location.hash); const lastOpen = await p.evaluate(() => fetch('/api/me/course?lv=A1').then((r) => r.json()).then((S) => { const l = S.weeks[0].items.filter((o) => !o.opt && o.k !== 'exam'), i = l.findIndex((o) => o.lock); return { a: [l[i - 1].k, 'A1', l[i - 1].id], t: l[i].lock.t }; }));
      await p.evaluate((g) => { const b = document.createElement('button'); b.dataset.lgo = JSON.stringify(g); document.body.append(b); b.click(); setTimeout(() => b.remove(), 5e3); }, lastOpen.a); await p.waitForFunction(() => (document.querySelector('#cNav .btn.navy') || document.body).classList.contains('clk')); await p.waitForTimeout(800);
      await nav(); await p.waitForSelector('#seqDlg');
      ok('ar: «next» to a locked lesson opens the «why locked» dialog and names the lesson before', /🔒/.test(await p.textContent('#seqDlg')) && (await p.textContent('#seqDlg')).includes(lastOpen.t || G.find((g) => g.lv === 'A1').de) && !!(await p.$('#cNav')), (await p.textContent('#seqDlg')).slice(0, 90));
      await p.click('#seqNo'); await p.evaluate((g) => { const b = document.createElement('button'); b.dataset.lgo = g; document.body.append(b); b.click(); b.remove(); }, JSON.stringify(['gram', 'A1', G.find((g) => g.lv === 'A1').id])); await p.waitForSelector(`#qz-g-${G.find((g) => g.lv === 'A1').id}`); void own;
      const g1 = G.find((g) => g.lv === 'A1'), pick = async (good) => { for (const [i, q] of g1.q.entries()) { if (q.t === 'order') { if (i < good) for (const w of q.o) await p.locator(`#qz-g-${g1.id} .qz`).nth(i).locator('.ordP').getByText(w, { exact: true }).first().click(); continue; } if (q.t === 'gap') { await p.locator(`#qz-g-${g1.id} .qz`).nth(i).locator('.gapin').fill(i < good ? q.o[0] : 'xx'); continue; } const want = i < good ? q.o[q.a] : q.o.find((x, k) => k !== q.a);
        await p.locator(`#qz-g-${g1.id} .qz`).nth(i).locator('.o', { hasText: want }).first().click(); } };
      ok('ar: the quiz of the open lesson comes without answers (server marks it)', !!(await p.$(`#qz-g-${g1.id}[data-srv="1"]`)) && !(await p.$(`#qz-g-${g1.id} .qz[data-a]`)));
      await pick(3); await p.click(`[data-qcheck="g-${g1.id}"]`); await p.waitForFunction((id) => /%/.test(document.querySelector(`#qz-g-${id} .qres`).textContent), g1.id);
      ok('ar: 3 of 6 right → «needs 80 %», wrong answers marked, no answers revealed', /80/.test(await p.textContent(`#qz-g-${g1.id} .qres`)) && (await p.$$(`#qz-g-${g1.id} .o.no`)).length === 3 && !(await p.$(`#qz-g-${g1.id} .x.xs`)), await p.textContent(`#qz-g-${g1.id} .qres`));
      await p.click(`[data-qcheck="g-${g1.id}"]`); await pick(g1.q.length); await p.click(`[data-qcheck="g-${g1.id}"]`); await p.waitForSelector("#stepEnd.ok [data-next]");
      ok('ar: 6 of 6 → passed, explanations shown, button to the next lesson', (await p.$$(`#qz-g-${g1.id} .x.xs`)).length > 0 && (await p.$$(`#qz-g-${g1.id} .o.ok`)).length >= 6);
      await nav(); await p.waitForFunction(() => /\b2\b/.test((document.querySelector('#cNav .cpos') || {}).textContent || ''));
    } else { await nav(); await p.waitForFunction(() => /\b2\b/.test((document.querySelector('#cNav .cpos') || {}).textContent || '')); }
    ok(lg + ': «next» goes to lesson 2, which has «previous»', (await p.$$('#cNav .btn:not(#cBm)')).length === 3);
    if (lg === 'en') {   // browser navigation (history state) to a lesson of week 2: the lock page, not the lesson
      const w2 = await p.evaluate(() => fetch('/api/me/course?lv=A1').then((r) => r.json()).then((S) => S.weeks[1].items.find((o) => o.k === 'gram').id));
      await p.evaluate((id) => { history.pushState({ v: 'gram', lv: 'A1', id }, '', '#gram'); history.pushState({ v: 'home' }, '', '#home'); history.back(); }, w2);
      await p.waitForSelector('#cLockV', { timeout: 10000 });
      ok('en: browser navigation to a week-2 lesson shows the lock page with the reason, not the lesson', /week 1/i.test(await p.textContent('#cLockV')) && !(await p.$('.qz')));
      await p.goto(L + '/app/?lang=en#learn'); await p.waitForSelector('#cw1'); { const g = JSON.parse(await p.getAttribute('#cw1 > ol.cl .crow >> nth=1', 'data-lgo')); await p.goto(L + '/app/?lang=en&x=1#' + g.join('/')); await p.waitForSelector('#stepBar'); } await p.addStyleTag({ content: '#cNav{display:flex!important}' }); await p.waitForSelector('#cBm'); }
    if (lg === 'en') { await p.click('#cBm'); ok('en: «save lesson» marks the lesson as saved', (await p.getAttribute('#cBm', 'aria-pressed')) === 'true' && /Saved/.test(await p.textContent('#cBm'))); await p.waitForTimeout(1800); }
    await p.click('#cNav [data-lgo*="learn"]'); await p.waitForSelector('#cPro');
    ok(lg + ': «course outline» leads back to the course', !!(await p.$('.cw')));
    if (lg === 'en') ok('en: the saved lesson is listed on the course page', (await p.$$('#cBms [data-lgo]')).length === 1);
    await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.waitForTimeout(800);   // leaving the page sends the progress (it is sent every 20 s otherwise)
    await c.close();
  }
  // another device: lesson 1 (passed on the phone) is ticked, the course moves on, Home names the same step; writing a
  // score into the progress store does not pass lesson 2 (only the server's marking does)
  { const c = await b.newContext({ viewport: { width: 1280, height: 860 }, locale: 'en' }); await c.addCookies(cookies);
    await c.addInitScript(() => { try { localStorage.setItem('lang', 'en'); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} });
    const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('dev2: ' + e.message));
    await p.goto(L + '/app/#home'); await p.waitForSelector('#nav [data-v]', { state: 'attached' });
    const second = G.filter((g) => g.lv === 'A1')[1];
    const sv = await p.evaluate((id) => fetch('/api/me/learn', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ data: { gram: { [id]: 100 } } }) }).then((x) => x.json()), second.id);
    ok('progress store still accepts the browser\'s data', sv.ok, JSON.stringify(sv).slice(0, 80));
    await p.goto(L + '/app/?lang=en#learn'); await p.waitForSelector('.cw');
    ok('the saved lesson follows to the other device (server)', (await p.$$('#cBms [data-lgo]')).length === 1);
    { const g = JSON.parse(await p.getAttribute('#cBms [data-lgo]', 'data-lgo')); await p.goto(L + '/app/?lang=en&x=2#' + g.join('/')); } await p.waitForSelector('#stepBar'); await p.addStyleTag({ content: '#cNav{display:flex!important}' }); await p.waitForSelector('#cBm'); await p.click('#cBm');
    ok('a saved lesson can be removed again', (await p.getAttribute('#cBm', 'aria-pressed')) === 'false');
    await p.click('#cNav [data-lgo*="learn"]'); await p.waitForSelector('.cw');
    ok('removed lesson no longer listed', !(await p.$('#cBms')));
    const pct = await p.$eval('#cPro b', (e) => e.textContent), rows = await rowsOf(p, 1);
    ok('lesson 1 (passed on the phone) is ticked here and the course shows progress', rows[0].ok && /[1-9]\d*%/.test(pct), pct);
    ok('«100 %» written into the progress store does not tick lesson 2', !rows[1].ok);
    const nx = await p.$eval('#cPro [data-lgo]', (e) => e.dataset.lgo);
    ok('«continue» points to the next open lesson', nx === JSON.stringify(rows[1].go), nx);
    await p.goto(L + '/app/?lang=en#home'); await p.waitForSelector('#tdSteps li.now', { timeout: 15000 });
    { const D = await p.evaluate(() => fetch('/api/me/day?l=en').then((r) => r.json())), i = await p.$eval('#tdSteps li.now', (e) => +e.dataset.step), tg = JSON.stringify((D.day.tasks.filter((t) => !t.ok && !t.o)[0] || {}).i), tt = await p.$eval('#tdHead', (e) => e.textContent) + i;
      ok('Home marks the first open step of the day as «now»', tg === String(i) && /Day 1/.test(tt), tg + ' | ' + tt.slice(0, 90)); }
    let arrived, release, held = 0;
    const requested = new Promise(resolve => { arrived = resolve; });
    const unblock = new Promise(resolve => { release = resolve; });
    // the day normally comes with /api/me?pre=1: taken out here, so the page asks for it and the answer can be held back
    await p.route(url => url.pathname === '/api/me', async route => { const r = await route.fetch(), j = await r.json(); for (const k of Object.keys(j.pre || {})) if (k.startsWith('/api/me/day') || k.startsWith('/api/me/course')) delete j.pre[k]; await route.fulfill({ response: r, json: j }); });
    await p.route(url => url.pathname === '/api/me/day', async route => {
      arrived();
      if (!held) { held = 1; await unblock; }   // only the answer the day page waits for (the homework page asks for its own)
      await route.continue();
    });
    await p.reload();
    await requested;
    await openTab(p,'hw');
    await p.waitForSelector('#hwSum');
    const late = p.waitForResponse(r => new URL(r.url()).pathname === '/api/me/day');
    release();
    await late;
    await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    ok('a delayed Today response does not render over Homework', !(await p.$('#tdSteps')) && !!(await p.$('#hw-now')));
    await c.close(); }
  ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
