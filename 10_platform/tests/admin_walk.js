// Run from 10_platform: node tests/admin_walk.js   (local copy on :8788)   Every admin screen on a phone and on a computer: opens, no script
// error, nothing wider than the screen, no «undefined», «NaN» or «Invalid Date» in the text, no broken picture.
const { chromium } = require('playwright'), F = require('./fixture'); const L = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : ' — ' + x)); };
(async () => {
  await F.ensureStudent(L); const b = await chromium.launch();
  for (const [w, h] of [[390, 844], [1280, 850]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(), er = []; p.on('pageerror', (e) => er.push(e.message));
    await p.goto(L + '/account/'); await p.evaluate(() => fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'local-test-pass-123' }) }));
    await p.goto(L + '/admin/'); await p.waitForSelector('.side button[data-v]', { state: 'attached' }); await p.waitForTimeout(1200);
    const T = await p.evaluate(() => [...document.querySelectorAll('.side button[data-v]')].filter((x) => !x.hidden && x.style.display !== 'none').map((x) => x.dataset.v)); ok(`${w}: the menu has its entries`, T.length >= 20, String(T.length));
    for (const t of T) { const n = er.length; await p.evaluate((v) => document.querySelector(`.side button[data-v="${v}"]`).click(), t);
      await p.waitForFunction(() => { const x = document.querySelector('main').innerText.trim(); return x.length > 20 && !/بيحمّل…$/.test(x); }, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(500);
      const o = await p.evaluate(() => { const m = document.querySelector('main'), x = m.innerText, r = /undefined|\[object|\bNaN\b|Invalid Date/.exec([...m.children].filter((e) => !e.querySelector('#ceBox .card')).map((e) => e.innerText).join('\n')); return { wide: document.documentElement.scrollWidth - innerWidth, bad: r ? x.slice(Math.max(0, x.indexOf(r[0]) - 60), x.indexOf(r[0]) + 30) : '', len: x.trim().length, im: [...m.querySelectorAll('img')].filter((i) => i.complete && !i.naturalWidth && /^\//.test(i.getAttribute('src') || '')).length }; });
      ok(`${w}: ${t}`, o.len > 20 && o.wide <= 1 && !o.bad && !o.im && er.length === n, JSON.stringify(o) + ' ' + er.slice(n).join(' | ')); if (OUT) { await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${OUT}/ad-${w}-${t}.png` }); } }
  }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
