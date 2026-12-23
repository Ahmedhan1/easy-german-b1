// Run from 10_platform: node tests/mobile_app.js   (site on :8788 or BASE=…)
// The student app on phones, also with Android's larger text (Chrome then zooms the page: a 412 px phone behaves like
// 305 px, 150 % like 275 px): the top bar stays slim, the page never scrolls sideways, and the first-visit tour dims the
// page around the highlighted tab (the scrolling tab bar used to clip that shadow, so the tip floated over a bright page).
const { chromium, devices } = require('playwright'); const B = process.env.BASE || 'http://127.0.0.1:8788';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x && !c ? ' — ' + x : '')); return c; };
(async () => { const b = await chromium.launch();
  for (const W of [412, 305, 275]) for (const lang of ['en', 'ar']) {
    const c = await b.newContext({ ...devices['Pixel 7'], viewport: { width: W, height: Math.round(915 * W / 412) }, deviceScaleFactor: 1 });
    await c.addInitScript((l) => { try { localStorage.setItem('dd_lang', l); } catch {} }, lang);
    const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(B + '/'); const ts = String(Date.now()).slice(-7);
    const r = await p.evaluate(([ts, l]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Mob', last_name: 'App', phone: '0103' + ts, email: 'mobapp' + ts + '@example.com', password: 'secret123', lang: l }) }).then((x) => x.json()), [ts, lang]);
    if (!ok(`${W}px ${lang}: test student registered`, r.ok, JSON.stringify(r))) { await c.close(); continue; }
    await p.goto(B + '/app/?welcome=1'); await p.waitForSelector('#welc', { timeout: 15000 });
    const m = await p.evaluate(() => ({ nav: document.getElementById('nav').getBoundingClientRect().height, sw: document.documentElement.scrollWidth, vw: innerWidth }));
    ok(`${W}px ${lang}: top bar at most 96 px high`, m.nav <= 96, m.nav);
    ok(`${W}px ${lang}: no sideways scrolling`, m.sw <= m.vw + 1, `${m.sw} > ${m.vw}`);
    for (const s of ['[data-wg]', '[data-wn]', '[data-wl]', '[data-wn]']) { await p.click('#welc ' + s); await p.waitForTimeout(250); }
    await p.waitForSelector('#wtip', { timeout: 5000 });
    const t = await p.evaluate(() => { const sp = document.getElementById('wspot'), on = document.querySelector('.wspot'); if (!sp || !on) return null;
      const a = sp.getBoundingClientRect(), e = on.getBoundingClientRect(), tip = document.getElementById('wtip').getBoundingClientRect();
      return { shadow: getComputedStyle(sp).boxShadow.includes('9999px'), around: Math.abs(a.left - e.left) <= 3 && Math.abs(a.top - e.top) <= 3, tipIn: tip.left >= 0 && tip.right <= innerWidth + 1, tipBelow: tip.top >= e.bottom - 1 || tip.bottom <= e.top + 1 }; });
    ok(`${W}px ${lang}: tour spotlight dims the page around the tab`, t && t.shadow && t.around, JSON.stringify(t));
    ok(`${W}px ${lang}: tour tip inside the screen, not covering the tab`, t && t.tipIn && t.tipBelow, JSON.stringify(t));
    await p.click('#wtip [data-ts]'); await p.waitForTimeout(200);
    ok(`${W}px ${lang}: skipping the tour removes the spotlight`, !(await p.$('#wspot')) && !(await p.$('#wtip')));
    ok(`${W}px ${lang}: no script errors`, !errs.length, errs.join(' | '));
    await c.close();
  }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
