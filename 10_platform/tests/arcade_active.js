// Run from 10_platform: node tests/arcade_active.js   (site on :8788). The story games as a student plays them, with the quick
// tasks on: hub shelves, Lie or Die stage s0101 on desktop and phone (missing word, torch search, "what did you hear?",
// verdict card swiped, focus seconds, finish and score), a German Life episode scene with a missing word, last-60 list.
const { chromium, devices } = require('playwright'), fs = require('fs'), path = require('path'); const B = process.env.BASE || 'http://127.0.0.1:8788', SH = process.env.SHOTS, STAGE = process.env.STAGE || 's0101';
const KEY = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'arcade_media', 'lieordie', STAGE, 'key.json'), 'utf8'));
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [name, opt] of [['desktop', { viewport: { width: 1280, height: 800 } }], ['phone', { ...devices['Pixel 7'] }]]) { const c = await b.newContext(opt), errs = [], p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); p.setDefaultTimeout(20000);
    // voices at eight times the speed: the test plays every line but does not wait minutes
    await c.addInitScript(() => { localStorage.setItem('dd_lang', 'ar'); const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { this.defaultPlaybackRate = 8; this.playbackRate = 8; return pl.call(this); }; });
    const shot = async (n) => { if (SH) { await p.waitForTimeout(350); await p.screenshot({ path: `${SH}/${name}_${n}.png` }); } }, seen = (s) => p.isVisible(s).catch(() => false), side = () => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
    await p.goto(B + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', 'local-test-pass-123'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
    await p.evaluate(() => fetch('/api/admin/preview', { method: 'POST' })); await p.goto(B + '/arcade/'); await p.waitForSelector('[data-lod]');
    ok(`${name}: hub: three stories and four action games`, (await p.$$('#gS .game')).length === 3 && (await p.$$('#gA .game')).length === 4 && (await p.isVisible('[data-life]')) && (await p.isVisible('[data-l60]'))); await shot('hub'); ok(`${name}: hub fits`, await side());
    const ar = await p.innerText('#main'); ok(`${name}: hub in clear Arabic`, !/دلوقتي|عشان|بتاع|مفيش|النهارده/.test(ar));
    await p.click('[data-lod]'); await p.waitForSelector('.ltile'); await shot('map'); await p.click(`.ltile[data-s="${STAGE}"]`); await p.waitForSelector('.lstage');
    const did = { right: 0, gap: 0, hear: 0, torch: 0, swipe: 0, die: 0 }, t0 = Date.now(); let asked = 0;
    while (Date.now() - t0 < 230000) {
      if (await seen('.lscore')) break;
      if (await seen('.lintro button')) { did.fresh = 1; await shot('intro'); await p.click('.lintro button'); continue; }
      if (await seen('.act-ask')) { const hear = await seen('.act-ask .act-w'), k = hear ? 'hear' : 'gap'; if (!did[k]++) { await shot(k); ok(`${name}: ${k}: three different choices`, new Set(await p.$$eval('.act-b', (e) => e.map((x) => x.textContent))).size === 3); }
        await p.click('.act-b >> nth=' + (asked++ % 3)); if (!(await seen('.act-b.bad'))) did.right++; if (did[k] === 1) await shot(k + '_done'); await p.click('[data-an]'); continue; }
      if (await seen('.act-s')) { did.torch++; await p.mouse.move(300, 300); await shot('torch'); const n = (await p.$$('.act-i')).length; await p.focus('.act-i >> nth=0'); await p.keyboard.press('Enter'); ok(`${name}: torch: found by hand`, /^1 /.test(await p.innerText('.act-c'))); await p.click('[data-all]'); await shot('torch_all'); ok(`${name}: torch: all ${n} pieces`, (await p.$$('.act-tray span')).length === n); await p.click('[data-sgo]'); continue; }
      const step = await p.evaluate(() => [...document.querySelectorAll('.lsteps i')].findIndex((e) => e.classList.contains('on'))), k = KEY.steps[step];
      if (await seen('.lres [data-n]')) { await p.click('.lres [data-n]'); continue; }
      if (await seen('.ldie button')) { did.die++; await p.click('.ldie button'); continue; }
      if (await seen('.lrh [data-v]:not([disabled])')) { const de = await p.innerText('.lstm p[lang=de]'); const st = await p.evaluate(async (s) => (await (await fetch(`/arcade/media/lieordie/${s}/stage.json`)).json()).steps.find((x) => x.type === 'rhythm').stmts, STAGE), x = st.find((y) => y.de.replace(/\s+/g, ' ') === de.replace(/\s+/g, ' ')), v = x && (k.answers[x.id]);
        if (!did.swipe) await shot('verdict'); const card = await (await p.$('.lstm')).boundingBox(), xs = await p.$$eval('.lvb [data-v]', (e) => e.map((q) => [q.dataset.v, q.getBoundingClientRect().left])), so = xs.sort((a, z) => a[1] - z[1]).map((q) => q[0]), at = so.indexOf(v), y = card.y + 14;
        await p.mouse.move(card.x + card.width / 2, y); await p.mouse.down(); await p.mouse.move(card.x + card.width / 2 + (at === 0 ? -130 : at === 2 ? 130 : 0), y + (at === 1 ? 110 : 5), { steps: 6 }); if (!did.swipe) await shot('swipe'); await p.mouse.up(); did.swipe++; await p.waitForSelector('.lrh .lres'); if (!did.sw) { did.sw = 1; ok(`${name}: the swiped card gives the verdict`, await p.isVisible('.lrh .lres.ok'), v + ' ' + so); }
        await p.waitForTimeout(300); await p.evaluate(() => document.activeElement.blur()); await p.keyboard.press(' '); continue; }
      if (await seen('.lcard')) { await p.click(`.lcard[data-c="${k.answer}"]`); await p.waitForTimeout(200); await p.click('.lpanel .abtn >> nth=0'); await p.waitForTimeout(400); continue; }
      if (await seen('.lq:not(.done)') && !(await seen('.lbox.dim'))) { await p.click('.lq:not(.done)').catch(() => {}); continue; }
      if (await seen('[data-end]:not([disabled])') && !(await seen('.lbox.dim'))) { await p.click('[data-end]').catch(() => {}); continue; }
      if (await seen('.lopt:not([disabled])')) { await p.click(`.lopt[data-o="${k.answer}"]`); await p.waitForTimeout(300); continue; }
      if (await seen('.ldl')) { await p.click(`.ldl[data-l="${k.answer}"]`); await p.click('.lbox [data-p]'); await p.waitForTimeout(400); continue; }
      if (await seen('.lord')) { const want = String(k.answer).split(','); for (let i = 0; i < want.length; i++) for (;;) { const now = await p.$$eval('.lord li', (e) => e.map((x) => x.dataset.id)), at = now.indexOf(want[i]); if (at <= i) break; await p.click(`[data-up="${at}"]`); } await p.click('.lbox [data-p]'); await p.waitForTimeout(400); continue; }
      if (await seen('.lmatch')) { for (const q of String(k.answer).split(',')) { const [l, r] = q.split('='); await p.click(`[data-ml="${l}"]`); await p.click(`[data-mr="${r}"]`); } await p.click('.lbox [data-p]'); await p.waitForTimeout(400); continue; }
      if (await seen('.ldeb [data-n]')) { await shot('debrief'); await p.click('.ldeb [data-n]'); continue; }
      await p.evaluate(() => document.activeElement && document.activeElement.blur()); await p.keyboard.press(' '); await p.waitForTimeout(120);
    }
    ok(`${name}: stage played to the score`, await seen('.lscore'), Math.round((Date.now() - t0) / 1000) + ' s'); await p.waitForTimeout(1500); await shot('score');
    ok(`${name}: the player acted: missing words, listening, torch, cards`, !did.fresh || (did.gap >= 2 && did.hear >= 1 && did.torch === 1 && did.swipe >= 3), JSON.stringify(did)); /* the choices are shuffled: now and then all the guesses are wrong, and then nothing may be counted */ ok(`${name}: focus seconds counted`, /\+\d/.test(await p.textContent('#lfoc')) === (did.right > 0) || (!did.right && !did.fresh), `${did.right} right answers`); await p.click('.lscore [data-m]').catch(() => {});
    // German Life: one missing word in the first scenes
    await p.goto(B + '/arcade/'); await p.waitForSelector('[data-life]'); await p.evaluate(() => fetch('/api/me/arcade/life/reset', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"game":"germanlife"}' })); await p.click('[data-life]'); await p.waitForSelector('.gep'); await shot('life'); ok(`${name}: German Life: 35 episodes`, (await p.$$('.gep')).length === 35); await p.click('.gep >> nth=0'); await p.waitForSelector('.gstage');
    let g = 0; const t1 = Date.now(); while (Date.now() - t1 < 60000 && !g) { if (await seen('.act-ask')) { g++; await shot('life_gap'); await p.click('.act-b >> nth=0'); await p.click('[data-an]'); break; } const go = await p.$('.gpanel [data-go], .gstage .gactions .abtn, .gpanel .abtn'); if (go && (await go.isVisible())) await go.click().catch(() => {}); await p.waitForTimeout(150); }
    ok(`${name}: German Life asks for a missing word`, g === 1); await p.click('#gexit').catch(() => {}); await p.goto(B + '/arcade/'); await p.waitForSelector('[data-l60]'); await p.click('[data-l60]'); await p.waitForSelector('.gep'); ok(`${name}: The Last 60 Seconds: chapters 2–35`, (await p.$$('.gep')).length === 34); await shot('l60');
    ok(`${name}: no script errors`, !errs.length, errs.slice(0, 3).join(' | ')); await c.close(); }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0); })().catch((e) => { console.log('FAIL crash', e.message.slice(0, 600)); console.log(`\n${pass} passed, ${fail + 1} failed`); process.exit(1); });
