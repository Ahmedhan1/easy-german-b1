// Run from 10_platform: node tests/booksui.js  (books Worker on :8797 with the local data of 12_ops/check/seed_test_data.py)
// The pages of the books site around the books: sign-in page, level choice, library, Grammar Compass, account, errors –
// in EN / AR / DE, on a phone (360), a tablet (820) and a desktop (1366): language switch, activation and its errors,
// device limit, locked books, compass navigation, copy key, remove device, sign out, no overflow, no console errors.
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), ROOT = path.resolve(__dirname, '..');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const now = new Date().toISOString(), ts = String(Date.now()).slice(-4);
const KEY1 = `UIAA-ONEB-OOK${ts[0]}-${ts.slice(1)}X`.slice(0, 19), KEYALL = `UIAL-LBOO-KS${ts.slice(0, 2)}-${ts.slice(2)}XY`.slice(0, 19);
const lic = (key, books, max) => ({ key: 'lic:' + key, value: JSON.stringify({ key, name: 'UI Test', email: '', note: 'local test', books, maxDevices: max, expires: null, active: true, created: now, devices: [] }) });
const f = path.join(os.tmpdir(), 'booksui_lic.json'); fs.writeFileSync(f, JSON.stringify([lic(KEY1, [1], 1), lic(KEYALL, Array.from({ length: 40 }, (_, i) => i + 1), 3)]));
execSync(`npx wrangler@4.176.0 kv bulk put "${f}" --namespace-id 17a4d70090de4f6ebdebd0bcf622b5d2 --local --persist-to "${path.join(ROOT, '.wrangler', 'state')}"`, { cwd: ROOT, stdio: 'ignore' });

// earlier test runs from this address may have used up the failed-attempt budget: start clean (local data only)
const clearRl = () => { const W = `npx wrangler@4.176.0 kv key %s --namespace-id 17a4d70090de4f6ebdebd0bcf622b5d2 --local --persist-to "${path.join(ROOT, '.wrangler', 'state')}"`;
  const rl = JSON.parse(execSync(W.replace('%s', 'list --prefix rl:'), { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString() || '[]');
  if (rl.length) { const d = path.join(os.tmpdir(), 'booksui_rl.json'); fs.writeFileSync(d, JSON.stringify(rl.map((x) => x.name))); execSync(`npx wrangler@4.176.0 kv bulk delete "${d}" --force --namespace-id 17a4d70090de4f6ebdebd0bcf622b5d2 --local --persist-to "${path.join(ROOT, '.wrangler', 'state')}"`, { cwd: ROOT, stdio: 'ignore' }); } };
clearRl();
(async () => {
  const b = await chromium.launch(), errs = [];
  const ctx = async (vp, lang) => { const c = await b.newContext({ viewport: vp, locale: lang === 'ar' ? 'ar-EG' : lang === 'de' ? 'de-DE' : 'en-US' }); const p = await c.newPage();
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/cover\.jpg|status of (40[34]|429)|ERR_FAILED/.test(m.text())) errs.push(m.text()); }); return { c, p }; };
  const over = (p) => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const login = async (p, key) => { await p.goto(BK + '/'); await p.fill('#k', key); await p.keyboard.press('Enter'); await p.waitForURL(BK + '/', { timeout: 15000 }).catch(() => {}); await p.waitForSelector('.lvgrid', { timeout: 15000 }).catch(() => {}); };
  try {
    // 1. sign-in page: browser language, switch, errors
    for (const [lg, h, vp] of [['en', /interactive books/, { width: 1366, height: 860 }], ['ar', /كتبك التفاعلية/, { width: 360, height: 780 }], ['de', /interaktiven Büchern/, { width: 820, height: 1100 }]]) {
      const { c, p } = await ctx(vp, lg); await p.goto(BK + '/');
      ok(`gate ${lg}: page in the browser language`, h.test(await p.textContent('h1')) && (await p.getAttribute('html', 'lang')) === lg && (await p.getAttribute('html', 'dir')) === (lg === 'ar' ? 'rtl' : 'ltr'));
      ok(`gate ${lg}: sign in with the account + licence key form`, (await p.$$('a[href$="/api/me/books"]')).length === 1 && !!(await p.$('#f #k')));
      ok(`gate ${lg}: fits the screen`, (await over(p)) <= 1);
      await p.click('#f button'); ok(`gate ${lg}: empty key is not sent`, (await p.textContent('#m')) === '' && await p.evaluate(() => document.activeElement.id === 'k'));
      await p.fill('#k', 'XXXX-XXXX-XXXX-XXXX'); await p.click('#f button'); await p.waitForFunction(() => /err/.test(document.getElementById('m').className), null, { timeout: 8000 }).catch(() => {});
      const m = await p.textContent('#m'); ok(`gate ${lg}: wrong key → message in ${lg}`, lg === 'ar' ? /غير صحيح/.test(m) : lg === 'de' ? /ungültig/.test(m) : /not valid/.test(m), m);
      ok(`gate ${lg}: button usable again after the error`, !(await p.$eval('#f button', (x) => x.disabled)));
      await c.close();
    }
    { const { c, p } = await ctx({ width: 1366, height: 860 }, 'en'); await p.goto(BK + '/'); await p.click('.seg a[hreflang=de]');
      ok('language switch → German, remembered on the next page', /interaktiven/.test(await p.textContent('h1')) && (await (await p.goto(BK + '/')).text()).includes('lang="de"'));
      await c.close(); }

    // 2. signed in, all books: level choice, library, compass, account – three screen sizes
    for (const [n, vp, lg] of [['phone', { width: 360, height: 780 }, 'ar'], ['tablet', { width: 820, height: 1180 }, 'de'], ['desktop', { width: 1366, height: 900 }, 'en']]) {
      const { c, p } = await ctx(vp, lg); await login(p, KEYALL);
      ok(`${n}: signed in → four levels, C1 and the children's shelf`, (await p.$$('.lvgrid a.lv')).length === 6);
      ok(`${n}: header shows levels, language and account`, (await p.$$('.lvnav a')).length === 6 && (await p.$$('.seg a')).length === 3 && !!(await p.$('a.ac[href="/account"]')));
      ok(`${n}: level page fits`, (await over(p)) <= 1);
      await p.click('.lvgrid a.lv[href="/a1"]'); await p.waitForSelector('.grid .bk');
      ok(`${n}: A1 library: books with cover, breadcrumb, compass card`, (await p.$$('.grid .bk .cvw')).length >= 5 && (await p.$$('.crumbs a[href="/"]')).length === 1 && !!(await p.$('a.kcard[href="/kompass/a1"]')));
      ok(`${n}: A1 header item marked as current`, (await p.getAttribute('.lvnav a[href="/a1"]', 'aria-current')) === 'page');
      ok(`${n}: library fits`, (await over(p)) <= 1);
      await p.click('a.kcard'); await p.waitForSelector('section.tp');
      ok(`${n}: compass: contents and all topics`, (await p.$$('.toc a')).length === (await p.$$('section.tp')).length && (await p.$$('section.tp')).length >= 15);
      if (n !== 'desktop') { ok(n + ': compass contents folded (opens on tap)', !(await p.$eval('#ktoc', (d) => d.open))); await p.click('#ktoc summary'); }
      else ok('desktop: compass contents open beside the topics', await p.$eval('#ktoc', (d) => d.open && getComputedStyle(d).position === 'sticky'));
      const tgt = await p.$eval('.toc li:nth-child(9) a', (a) => a.getAttribute('href')); await p.click('.toc li:nth-child(9) a'); await p.waitForTimeout(700);
      ok(`${n}: compass: contents link scrolls to the topic`, await p.$eval(tgt, (e) => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight / 2; }));
      ok(`${n}: compass: German tables and examples stay left-to-right`, await p.$$eval('section.tp .tw, section.tp ul[lang=de]', (a) => a.length > 0 && a.every((e) => getComputedStyle(e).direction === 'ltr')));
      ok(`${n}: compass fits`, (await over(p)) <= 1);
      await p.goto(BK + '/account'); await p.waitForSelector('#lk');
      ok(`${n}: account: key, this device marked`, (await p.textContent('#lk')).trim() === KEYALL && (await p.$$('.devs li .tag')).length === 1);
      ok(`${n}: account fits`, (await over(p)) <= 1);
      await c.close();
    }
    // the other two devices of KEYALL are now in use: remove one from the desktop
    { const { c, p } = await ctx({ width: 1366, height: 900 }, 'en'); await c.grantPermissions(['clipboard-read', 'clipboard-write']); await login(p, KEYALL); await p.goto(BK + '/account');
      const before = (await p.$$('.devs li')).length; await p.click('#cp');
      await p.waitForTimeout(300); const clip = await p.evaluate(() => navigator.clipboard.readText().catch((e) => 'ERR ' + e.message));
      ok('account: copy the key', (await p.textContent('#cp')) === 'Copied' && clip === KEYALL, (await p.textContent('#cp')) + ' / ' + clip);
      p.once('dialog', (d) => d.accept()); await p.click('.devs [data-rm]'); await p.waitForTimeout(800);
      const after = (await p.$$('.devs li')).length; await p.reload();
      ok('account: remove another device (also after reload)', after === before - 1 && (await p.$$('.devs li')).length === before - 1, before + '→' + after);
      await p.click('footer a[href="/logout"]'); await p.waitForSelector('#k');
      ok('sign out → sign-in page, pages closed', !!(await p.$('#k')) && (await p.evaluate(() => fetch('/a1', { redirect: 'manual' }).then((r) => r.type === 'opaqueredirect' || r.status === 302))));
      await c.close(); }

    // 3. a licence with one book and one device
    { const { c, p } = await ctx({ width: 390, height: 844 }, 'en'); await login(p, KEY1);
      ok('one-book licence: A1 shows 1 of 5 unlocked', /1 of 5/.test(await p.textContent('a.lv[href="/a1"]')));
      ok('one-book licence: other levels marked not unlocked', (await p.$$('a.lv.off')).length === 3);
      await p.goto(BK + '/a1'); ok('one-book licence: other A1 books locked, not clickable', (await p.$$('.grid .bk.lock')).length === 4 && (await p.$$('.grid .bk.lock .lk')).length === 4 && (await p.$$eval('.bk.lock', (a) => a.every((x) => x.getAttribute('href') === '#'))));
      const r = await p.goto(BK + '/band3/'); ok('book outside the licence → 403 page with a way back', r.status() === 403 && !!(await p.$('.msg a.btn[href="/"]')));
      const r2 = await p.goto(BK + '/does-not-exist'); ok('unknown page → 404 page', r2.status() === 404 && !!(await p.$('.msg')));
      await c.close();
      const s2 = await ctx({ width: 1280, height: 800 }, 'de'); await s2.p.goto(BK + '/'); await s2.p.fill('#k', KEY1); await s2.p.click('#f button');
      await s2.p.waitForFunction(() => /err/.test(document.getElementById('m').className), null, { timeout: 8000 }).catch(() => {});
      ok('device limit: second device refused with a clear German message', /schon auf 1 Geräten geöffnet/.test(await s2.p.textContent('#m')) && s2.p.url() === BK + '/');
      await s2.c.close(); }

    // 4. network failure on activation: message, no crash
    { const { c, p } = await ctx({ width: 390, height: 844 }, 'en'); await p.goto(BK + '/'); await p.route('**/api/activate', (r) => r.abort());
      await p.fill('#k', KEY1); await p.click('#f button'); await p.waitForTimeout(800);
      ok('activation without network → message, button usable again', /No connection/.test(await p.textContent('#m')) && !(await p.$eval('#f button', (x) => x.disabled)));
      await c.close(); }

    // 4b. brute force: after 20 wrong keys the address is blocked, the message says so
    { const { c, p } = await ctx({ width: 390, height: 844 }, 'en'); await p.goto(BK + '/');
      const st = await p.evaluate(async () => { const o = []; for (let i = 0; i < 24; i++) o.push((await fetch('/api/activate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: 'ZZZZ-ZZZZ-ZZZZ-' + (1000 + i), id: 'x' + i }) })).status); return o; });
      ok('brute force: wrong keys are blocked after 20 attempts (429)', st.slice(0, 17).every((x) => x === 403) && st.slice(-3).every((x) => x === 429), st.join(','));
      await c.close(); }
    // 5. pages: size and speed (local)
    { const { c, p } = await ctx({ width: 1366, height: 900 }, 'en'); await login(p, KEYALL);
      const res = await p.evaluate(async () => { const o = {}; for (const u of ['/', '/a1', '/kompass/a1', '/account']) { const t = performance.now(); const r = await fetch(u); const x = await r.text(); o[u] = [r.status, Math.round(x.length / 1024), Math.round(performance.now() - t)]; } return o; });
      console.log('      page sizes (KB) and times (ms):', JSON.stringify(res));
      ok('pages answer 200 and stay small (< 60 KB, compass < 400 KB)', Object.entries(res).every(([u, [s, kb]]) => s === 200 && kb < (u.includes('kompass') ? 400 : 60)));
      const h = await p.evaluate(() => fetch('/a1').then((r) => [r.headers.get('strict-transport-security'), r.headers.get('x-content-type-options'), r.headers.get('cache-control')]));
      ok('security headers on pages (HSTS, nosniff, no-store)', !!h[0] && h[1] === 'nosniff' && /no-store/.test(h[2]), JSON.stringify(h));
      await c.close(); }
  } catch (e) { fail++; console.log('FAIL run — ' + e.message); }
  clearRl();   // leave the address unblocked for the other test files
  ok('no JS errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
