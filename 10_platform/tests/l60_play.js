// Run from 10_platform against the local copy: node tests/l60_play.js   (site on :8788, BASE=… to change it, OUT=… for screenshots;
// chapter files in the local bucket: ARCADE_ONLY='^last60/' bash tools/arcade_r2.sh --local)
// THE LAST 60 SECONDS chapter 2 in a real browser as the staff preview account, on desktop (English) and on a phone
// (Arabic, reduced motion): Last 60 card → "Chapters 2–35" → chapter list → title → shots with the clock in the HUD →
// close-up → looking around → talk → language tasks (choose: a wrong answer is explained, then the right one; type;
// put in order) → the 60-second decision with its countdown → recap with points and the review list → chapter done.
// Every screen passes axe (WCAG 2.1 AA, serious/critical); no script errors.
const { chromium, devices } = require('playwright'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT || path.join(__dirname, '..', '..', 'docs', 'arcade', 'evidence', 'last60');
const CH = 'c02', E = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'arcade_media', 'last60', CH, 'episode.json'), 'utf8'));
fs.mkdirSync(OUT, { recursive: true });
let AXE = null; for (const f of [process.env.AXE, '/opt/qa/node_modules/axe-core/axe.min.js', (() => { try { return require.resolve('axe-core/axe.min.js'); } catch { return null; } })()]) { if (!AXE && f) try { AXE = fs.readFileSync(f, 'utf8'); } catch {} }
if (!AXE) { console.log('FAIL axe-core not found (npm i axe-core)'); console.log('0 passed, 1 failed'); process.exit(1); }
let fails = 0, passes = 0; const ok = (c, m) => { if (c) { passes++; console.log('PASS', m); } else { fails++; console.log('FAIL', m); } return c; };
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const [name, opt] of [['desktop', { viewport: { width: 1366, height: 820 }, locale: 'en-US' }], ['mobile', { ...devices['Pixel 7'], locale: 'ar-EG', reducedMotion: 'reduce' }]]) {
    const c = await b.newContext(opt), p = await c.newPage(), errs = []; await c.addInitScript(() => localStorage.setItem('arc_asks', '0'));   // the quick tasks have their own test: arcade_active.js
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/^https:\/\/challenges\.cloudflare\.com\//.test((m.location() || {}).url || '') && !/Failed to load resource|play\(\)|NotAllowedError|NotSupportedError|AbortError/.test(m.text())) errs.push(m.text()); });
    const axe = async (n) => { if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: AXE });
      const r = await p.evaluate(() => axe.run(document, { preload: false, runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }).then((x) => x.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, t: v.nodes[0] && v.nodes[0].target.join(' ') }))));
      const bad = r.filter((v) => v.impact === 'serious' || v.impact === 'critical'); ok(!bad.length, `${name} ${n}: axe WCAG 2.1 AA ${bad.map((v) => v.id + '×' + v.n + ' ' + v.t).join(' | ')}`); };
    const shot = async (n, a = true) => { await p.waitForTimeout(350); await p.screenshot({ path: path.join(OUT, `${name}_${n}.jpg`), type: 'jpeg', quality: 80 }); if (a) await axe(n); };
    const vis = (s) => p.$(s).then((e) => e && e.isVisible()).catch(() => false);
    await p.goto(B + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', 'local-test-pass-123'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => fetch('/api/admin/preview', { method: 'POST' }).then((r) => r.status)) === 200, `${name}: preview account`);
    ok((await p.evaluate(() => fetch('/api/me/arcade/life/reset', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ game: 'last60' }) }).then((r) => r.json()))).ok, `${name}: fresh Last 60 life`);
    if (name === 'mobile') await p.evaluate(() => localStorage.setItem('dd_lang', 'ar'));
    await p.goto(B + '/arcade/');
    ok(await p.waitForSelector('[data-l60]', { timeout: 20000 }).then(() => true).catch(() => false), `${name}: "chapters 2–35" button on the Last 60 card`);
    await p.click('[data-l60]');
    ok(await p.waitForSelector(`.gep[data-e="${CH}"]`, { timeout: 15000 }).then(() => true).catch(() => false), `${name}: chapter list shows ${CH}`);
    await shot('01_chapters');
    await p.click(`.gep[data-e="${CH}"]`);
    ok(await p.waitForSelector('.gtitle', { timeout: 20000 }).then(() => true).catch(() => false), `${name}: chapter title screen`);
    ok(/Die Durchsage/.test(await p.textContent('.gtitle')), `${name}: German title`);
    await shot('02_title');
    await p.click('.gpanel [data-go]');
    await p.waitForTimeout(800);
    const seen = { quiz: false, wrong: false, type: false, order: false, timed: false, explore: false, talk: false, hot: false };
    const t0 = Date.now(); let done = false;
    const pick = async (sel) => { const e = await p.$(sel); if (e && await e.isVisible().catch(() => false)) { await e.click().catch(() => {}); await p.waitForTimeout(220); return true; } return false; };
    while (Date.now() - t0 < 300000) {
      if (await vis('.grecap')) { done = true; break; }
      if (await pick('.ov.gins [data-go]')) { seen.hot = true; continue; }
      if (await pick('.gconf [data-c="1"]')) continue;
      if (await vis('.gask [data-a]')) {
        if (!seen.quiz) { await shot('04_quiz'); ok((await p.textContent('#ghud').catch(() => '')).includes(E.clock), `${name}: HUD shows the clock ${E.clock}`); }
        seen.quiz = true;
        await pick('.gask [data-a]:not([disabled])');
        if (await vis('.gfb .gno') && !seen.wrong) { seen.wrong = true; ok(/\S{8,}/.test(await p.textContent('.gfb')), `${name}: a wrong answer is explained`); await shot('05_wrong'); }
        if (await vis('.gfb .gok')) { await pick('.gstage [data-go]:not([disabled])'); }
        continue;
      }
      if (await vis('.gask input')) {
        seen.type = true; const tb = E.beats.find((x) => x.kind === 'type');
        await p.fill('.gask input', tb.accept[0]); await shot('06_type'); await pick('[data-ck]'); await p.waitForTimeout(300);
        ok(await vis('.gfb .gok'), `${name}: typed answer accepted`); await pick('.gstage [data-go]:not([disabled])'); continue;
      }
      if (await vis('.gask .gord') || await vis('.gask [data-i]')) {
        seen.order = true; const ob = E.beats.find((x) => x.kind === 'order');
        for (const k of ob.answer) await pick(`.gask [data-i="${k}"]`);
        await shot('07_order'); await pick('[data-ck]'); await p.waitForTimeout(300);
        ok(await vis('.gfb .gok'), `${name}: right order accepted`); await pick('.gstage [data-go]:not([disabled])'); continue;
      }
      if (await vis('.gclock')) {
        seen.timed = true; ok(/⏱/.test(await p.textContent('.gclock')), `${name}: 60-second countdown shown`);
        await shot('08_sixty');
        const tb = E.beats.find((x) => x.kind === 'timed'), want = name === 'desktop' ? tb.opts[0].id : tb.timeout;
        await pick(`.gdec [data-d="${want}"]`); continue;
      }
      if (await pick('.gstage [data-go]:not([disabled])')) continue;
      if (await vis('.gspot:not(.seen)')) { if (!seen.explore) await shot('03_explore'); seen.explore = true; await pick('.gspot:not(.seen)'); continue; }
      if (await pick('.gopt[data-o]:not(.used)')) { seen.talk = true; continue; }
      await p.waitForTimeout(250);
    }
    ok(done, `${name}: ${CH} played to its recap`);
    for (const k of Object.keys(seen)) ok(seen[k], `${name}: saw ${k}`);
    if (done) {
      const txt = await p.textContent('.grecap');
      ok(!!(await p.$('.grecap .ghook')), `${name}: recap quotes the closing line`);
      ok(/mitten im Wort/.test(txt), `${name}: closing line is the hook`);
      ok(/\d+\s*\/\s*\d+|Punkte|points|نقط/.test(txt), `${name}: recap shows the points`);
      await shot('09_recap');
      await p.click('[data-fin]');
      ok(await p.waitForSelector(`.gep.won[data-e="${CH}"]`, { timeout: 20000 }).then(() => true).catch(() => false), `${name}: chapter marked done`);
      await shot('10_done');
    }
    const st = await p.evaluate(() => fetch('/api/me/arcade/life?game=last60').then((r) => r.json()));
    const tb = E.beats.find((x) => x.kind === 'timed');
    ok(st.state && st.state.ep[CH] && st.state.ep[CH].done && st.state.ep[CH].choice[tb.id] === (name === 'desktop' ? tb.opts[0].id : tb.timeout) && st.state.pts > 0, `${name}: server life matches what was played`);
    ok(!errs.length, `${name}: no script errors ${errs.slice(0, 3).join(' | ')}`);
    await c.close();
  }
  await b.close();
  console.log(`${passes} passed, ${fails} failed`); process.exit(fails ? 1 : 0);
})().catch((e) => { console.log('FAIL', e.message); console.log(`${passes} passed, ${fails + 1} failed`); process.exit(1); });
