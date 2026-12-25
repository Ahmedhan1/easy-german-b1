// Live check of the signed-in pages with the QA test student (12_ops/ops/test_account.py, created on the owner's request):
//   QA_EMAIL=… QA_PW_FILE=<file with the password> [SHOT=dir] node tests/live_account.js
// What it does on production: signs in, opens pages, opens the books through the account (adds this browser as a device
// of the QA licence), creates one shop order and cancels it again (NO_ORDER=1: no order). Nothing else is written; no other account is touched.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { openTab, tabs } = require('./_nav');
const MAIN = process.env.LIVE_MAIN || 'https://dabeideutsch.com', BK = process.env.LIVE_BOOKS || 'https://books.dabeideutsch.com', SHOT = process.env.SHOT;
const EMAIL = process.env.QA_EMAIL, PW = fs.readFileSync(process.env.QA_PW_FILE, 'utf8').trim();
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const LV = ['A1', 'A2', 'B1', 'B2'];
(async () => {
  const b = await chromium.launch(), errs = [], bad = [];
  for (const [tag, vp] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1366, height: 860 }]].filter(([t]) => !process.env.ONLY || process.env.ONLY === t)) {
    const c = await b.newContext({ viewport: vp, locale: 'ar-EG' }), p = await c.newPage(); let cur = '';
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(tag + ' ' + cur + ': ' + e.message));
    p.on('console', (m) => m.type() === 'error' && !/favicon|Failed to load resource|GSI_LOGGER/i.test(m.text()) && errs.push(tag + ' ' + cur + ': ' + m.text()));
    p.on('response', (r) => { if (r.status() >= 500) bad.push(tag + ' ' + r.status() + ' ' + r.url()); });
    const fits = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth <= 1);
    await p.goto(MAIN + '/account/');
    const lr = await p.evaluate(async ([e, pw]) => { const r = await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: e, password: pw }) }); return r.status; }, [EMAIL, PW]);
    ok(`${tag}: QA student signs in`, lr === 200, String(lr));
    const me = await p.evaluate(() => fetch('/api/me').then((r) => r.json()));
    ok(`${tag}: account active with A1–B2`, me.user?.status === 'active' && LV.every((l) => (me.enrollment?.levels || []).includes(l)), JSON.stringify(me.enrollment?.levels));
    cur = '/app/#home'; let t0 = Date.now(); await p.goto(MAIN + '/app/#home');
    const ready = async () => { await p.waitForFunction(() => { const m = document.querySelector('main, #view'); return m && m.innerText.trim().length > 60 && !m.querySelector('.spin, .skel, [aria-busy=true]'); }, null, { timeout: 25000 }).catch(() => {}); await p.waitForTimeout(400); };
    await p.waitForSelector('#cpPhone, #nav [data-v]', { state: 'attached', timeout: 30000 });
    if (await p.locator('#cpPhone').isVisible().catch(() => false)) {   // first visit: name and phone, through the real form
      if (SHOT) await p.screenshot({ path: path.join(SHOT, `acc-profile-${tag}.png`) });
      if (!(await p.inputValue('#cpFirst'))) await p.fill('#cpFirst', 'QA'); if (!(await p.inputValue('#cpLast'))) await p.fill('#cpLast', 'Test'); await p.fill('#cpPhone', process.env.QA_PHONE || '01000000013');
      await Promise.all([p.waitForNavigation({ timeout: 30000 }).catch(() => {}), p.click('#cpf button.gold')]); await p.waitForSelector('#nav [data-v]', { state: 'attached', timeout: 30000 }).catch(() => {});
      ok(`${tag}: the profile form is saved and leads to the start page`, !(await p.locator('#cpPhone').isVisible().catch(() => false)), await p.textContent('#cpm').catch(() => '')); t0 = Date.now(); await p.goto(MAIN + '/app/#home'); }
    await ready(); const tHome = Date.now() - t0; ok(`${tag}: the start page is ready`, (await p.textContent('body')).length > 500 && (await fits()), tHome + ' ms');
    if (SHOT) await p.screenshot({ path: path.join(SHOT, `acc-home-${tag}.png`), fullPage: true });
    // every entry of the menu, the way a student opens it
    for (const v of await tabs(p)) { cur = '#' + v; const a = Date.now(); let e1 = ''; await openTab(p, v).catch((e) => { e1 = String(e.message).slice(0, 120); }); await ready();
      const r = await p.evaluate(() => { const m = document.querySelector('main') || document.body; return { n: m.innerText.trim().length, bad: /undefined|\[object|NaN|Something went wrong|حدث خطأ/.exec(m.innerText), im: [...m.querySelectorAll('img')].filter((x) => x.complete && !x.naturalWidth && x.getAttribute('src')).map((x) => x.src).slice(0, 3) }; });
      ok(`${tag}: menu «${v}» opens with content, pictures and no overflow`, !e1 && r.n > 60 && !r.bad && !r.im.length && (await fits()), `${Date.now() - a} ms, ${r.n} characters ${e1} ${r.bad ? r.bad[0] : ''} ${r.im}`);
      if (SHOT) await p.screenshot({ path: path.join(SHOT, `acc-tab-${v}-${tag}.png`) }); }
    // one lesson, one text with its picture, one dialogue, one homework: read only
    for (const h of ['gram/A1/a1-praesens', 'read/A1', 'hear/A1', 'speak/A1', 'write/A1', 'words/A1', 'gram/B2', 'read/B2', 'hw', 'mock/A1', 'kids', 'beruf', 'book']) { cur = '#' + h; await p.goto('about:blank'); await p.goto(MAIN + '/app/#' + h); await p.waitForSelector('#nav [data-v]', { state: 'attached', timeout: 30000 }).catch(() => {}); await ready();
      const n = (await p.textContent('main').catch(() => '')).trim().length; ok(`${tag}: link #${h} opens`, n > 60 && (await fits()), n + ' characters'); if (SHOT && tag === 'phone') await p.screenshot({ path: path.join(SHOT, `acc-link-${h.replace(/\W/g, '_')}.png`) }); }
    // books through the account (single sign-on) → library, a book, the Grammar Compass
    if (tag === 'desktop') {
      cur = 'books sso'; await p.goto(MAIN + '/api/me/books'); await p.waitForLoadState('load');
      await p.waitForURL((u) => u.host === new URL(BK).host && !u.pathname.startsWith('/sso'), { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(1000);
      ok('books: signed in through the account (library)', p.url().startsWith(BK) && !(await p.$('#f #k')), p.url());
      if (SHOT) await p.screenshot({ path: path.join(SHOT, 'acc-books-library.png') });
      for (const u of ['/a1', '/b1', '/band21/', '/kompass/b1']) {
        cur = 'books ' + u; const r = await p.goto(BK + u, { waitUntil: 'load' }); await p.waitForTimeout(1500);
        ok(`books ${u} opens with the licence`, r.status() === 200 && !(await p.$('#f #k')) && (await fits()), String(r.status()));
        if (SHOT) await p.screenshot({ path: path.join(SHOT, `acc-books${u.replace(/\W/g, '_')}.png`) });
      }
      // shop: catalog knows the user; one order, then cancelled
      cur = '/shop/'; await p.goto(MAIN + '/shop/'); await p.waitForSelector('.bk');
      const cat = await p.evaluate(() => fetch('/api/shop/catalog').then((r) => r.json()));
      ok(`shop: catalog for the signed-in user (${cat.books?.length} books, ${cat.bundles?.length} bundles, ${cat.books?.filter((x) => x.available).length} PDFs ready)`, cat.ok && cat.user && cat.books.length === 23);
      if (SHOT) await p.screenshot({ path: path.join(SHOT, 'acc-shop.png'), fullPage: false });
      const avail = cat.books.find((x) => x.available);
      if (avail && process.env.NO_ORDER) ok('shop: no download without a paid order', (await p.evaluate((n) => fetch('/api/shop/pdf?band=' + n).then((r) => r.status), avail.band)) === 403);
      else if (avail) {
        const o = await p.evaluate((id) => fetch('/api/shop/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: [{ t: 'b', id }], method: 'instapay', phone: '01000000000', note: 'QA live test – cancelled automatically' }) }).then((r) => r.json()), avail.band);
        ok('shop: order placed with the server price', o.ok && o.order.total === avail.price && /^DD[A-Z0-9]{6}$/.test(o.order.id), JSON.stringify(o).slice(0, 120));
        if (o.ok) { const cn = await p.evaluate((id) => fetch('/api/shop/cancel', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }) }).then((r) => r.json()), o.order.id);
          const st = (await p.evaluate(() => fetch('/api/shop/orders').then((r) => r.json()))).orders.find((x) => x.id === o.order.id)?.status;
          ok('shop: test order cancelled again', cn.ok && st === 'cancelled', st); }
        ok('shop: no download without a paid order', (await p.evaluate((n) => fetch('/api/shop/pdf?band=' + n).then((r) => r.status), avail.band)) === 403);
      } else ok('shop: PDFs uploaded', false, 'no PDF available yet');
    }
    await c.close();
  }
  ok('no server errors (5xx)', !bad.length, bad.slice(0, 3).join(' | '));
  ok('no JS errors', !errs.length, errs.slice(0, 4).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
