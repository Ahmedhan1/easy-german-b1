// Run from 10_platform: node tests/backspot.js   (site on :8788). Going back returns to the same page AND the same place:
// the «Back» button, the browser's Back key, the lesson's own «back to the list» button, a reload, and Back from another page (#back).
const { chromium, devices } = require('playwright'); const B = process.env.BASE || 'http://127.0.0.1:8788', SH = process.env.SHOTS;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => { const b = await chromium.launch(), errs = [];
  const a = await b.newContext(); const ap = await a.newPage(); await ap.goto(B + '/admin/'); await ap.waitForSelector('#pw', { state: 'visible' }); await ap.fill('#pw', 'local-test-pass-123'); await ap.keyboard.press('Enter'); await ap.waitForTimeout(1500);
  ok('preview account', (await ap.evaluate(() => fetch('/api/admin/preview', { method: 'POST' }).then((r) => r.status))) === 200); await ap.evaluate(() => fetch('/api/me/preview-level', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"level":"A2"}' }));   // the account is shared by several tests: its level is set here
  const st = await a.storageState(); await a.close();
  for (const [name, o] of [['desktop', { viewport: { width: 1366, height: 800 } }], ['phone', { ...devices['Pixel 7'] }]]) {
    const c = await b.newContext({ ...o, storageState: st }); await c.addInitScript(() => localStorage.setItem('dd_lang', 'ar')); const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    const Y = () => p.evaluate(() => Math.round(scrollY)), S = () => p.evaluate(() => { const s = history.state || {}; return [s.v, s.lv ?? '', s.id ?? ''].join('|'); });
    const settle = async (y) => { for (let i = 0; i < 60; i++) { if (Math.abs((await Y()) - y) < 4 && !(await p.$('#view > [aria-busy]'))) break; await p.waitForTimeout(100); } await p.waitForTimeout(1500); return Y(); };
    const near = (y1, y2) => Math.abs(y1 - y2) < 6;
    await p.goto(B + '/app/#gram/A2'); await p.waitForSelector('#view [data-lgo*="gram"]', { timeout: 20000 }); await p.waitForTimeout(1200);
    ok(`${name}: no back button on the first page`, !(await p.$('#ddBack')));
    const pick = async (sel) => { const h = await p.$$(sel); for (const x of h) { const bx = await x.boundingBox(); if (bx && bx.y > 700) { await x.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(500); return x; } } return h[h.length - 1]; };
    const card = await pick('#view [data-lgo^=\'["gram","A2","\']:not(.plock)'); const y1 = await Y(), s1 = await S(); await card.click(); await p.waitForFunction((s) => (history.state || {}).id != null, null, { timeout: 8000 }); await p.waitForTimeout(1500);
    ok(`${name}: lesson opened from the middle of the list`, y1 > 100, `y ${y1}`); ok(`${name}: back button with the page's name`, (await p.getAttribute('#ddBack', 'aria-label')).length > 6, await p.innerText('#ddBack'));
    if (SH) await p.screenshot({ path: `${SH}/back_${name}.png` });
    // deeper: a link inside the lesson to another page
    await p.evaluate(() => scrollTo({ top: 600, behavior: 'instant' })); await p.waitForTimeout(500); const y2 = await Y(), s2 = await S();
    await p.evaluate(() => { const x = document.createElement('button'); x.id = 'tstx'; x.dataset.lgo = '["read","A2"]'; x.textContent = 'x'; x.style.cssText = 'position:fixed;top:0;left:0'; document.querySelector('#ddBack').after(x); x.click(); x.remove(); }); await p.waitForFunction(() => history.state.v === 'read'); await p.waitForTimeout(1500);
    ok(`${name}: the new page starts at the top`, (await Y()) < 5, `y ${await Y()} ${await S()}`); await p.click('#ddBack'); let y = await settle(y2); ok(`${name}: Back button → same lesson, same place`, (await S()) === s2 && near(y, y2), `${await S()} y ${y}/${y2}`);
    await p.goBack(); y = await settle(y1); ok(`${name}: browser Back → same list, same place`, (await S()) === s1 && near(y, y1), `y ${y}/${y1}`);
    await p.goForward(); y = await settle(y2); ok(`${name}: Forward → the lesson again`, (await S()) === s2 && near(y, y2), `y ${y}/${y2}`);
    await p.reload(); await p.waitForSelector('#ddBack:visible, #stepBar:visible', { timeout: 20000 });   /* a lesson of today's plan: the step bar with «my day» is the way back */ y = await settle(y2); ok(`${name}: reload → same lesson, same place, still a way back`, (await S()) === s2 && near(y, y2), `y ${y}/${y2}`);
    const own = await p.$(`#view [data-lgo='["gram","A2"]']`); if (own) { const n = await p.evaluate(() => history.state.n); await own.evaluate((e) => e.click()); y = await settle(y1); ok(`${name}: the lesson's own «list» button → same place in the list`, near(y, y1) && (await p.evaluate(() => history.state.n || 0)) === n - 1, `y ${y}/${y1}`); }
    await p.evaluate(() => scrollTo({ top: 500, behavior: 'instant' })); await p.waitForTimeout(500); const y3 = await Y(), s3 = await S();
    await p.goto(B + '/arcade/'); await p.waitForSelector('#back'); await p.click('#back'); await p.waitForURL(/\/app\//); y = await settle(y3); ok(`${name}: back from the games → same place`, (await S()) === s3 && near(y, y3), `${await S()} y ${y}/${y3}`);
    ok(`${name}: nothing sideways`, await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)); await c.close(); }
  ok('no script errors', !errs.length, errs.join(' | ')); await b.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0); })();
