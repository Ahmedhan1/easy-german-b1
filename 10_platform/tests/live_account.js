// Live check of the signed-in pages with the QA test student (12_ops/ops/test_account.py, created on the owner's request):
//   QA_EMAIL=… QA_PW_FILE=<file with the password> [SHOT=dir] node tests/live_account.js
// What it does on production: signs in, opens pages, opens the books through the account (adds this browser as a device
// of the QA licence), creates one shop order and cancels it again (NO_ORDER=1: no order). Nothing else is written; no other account is touched.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const MAIN = process.env.LIVE_MAIN || 'https://dabeideutsch.com', BK = process.env.LIVE_BOOKS || 'https://books.dabeideutsch.com', SHOT = process.env.SHOT;
const EMAIL = process.env.QA_EMAIL, PW = fs.readFileSync(process.env.QA_PW_FILE, 'utf8').trim();
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const LV = ['A1', 'A2', 'B1', 'B2'];
(async () => {
  const b = await chromium.launch(), errs = [], bad = [];
  for (const [tag, vp] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1366, height: 860 }]]) {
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
    cur = '/app/#home'; await p.goto(MAIN + '/app/#home'); await p.waitForTimeout(2500);
    ok(`${tag}: dashboard opens`, (await p.textContent('body')).length > 500 && (await fits()));
    if (SHOT) await p.screenshot({ path: path.join(SHOT, `acc-home-${tag}.png`) });
    cur = '/app/ learn'; await p.waitForSelector('#nav button[data-v=learn]', { timeout: 20000 }).catch(() => {}); await p.click('#nav button[data-v=learn]').catch(() => {}); await p.waitForSelector('main [data-lgo], #view [data-lgo]', { timeout: 20000 }).catch(() => {});
    ok(`${tag}: learning path opens`, (await p.$$('[data-lgo]')).length > 10 && (await fits()));
    for (const sec of ['read', 'hear', 'write', 'speak', 'gram', 'words', 'prep', 'fun']) {
      for (const lv of tag === 'phone' ? ['A1', 'B2'] : LV) {
        cur = `#learn ${sec} ${lv}`;
        await p.evaluate(([s, l]) => { const x = document.createElement('button'); x.dataset.lgo = JSON.stringify([s, l]); x.style.display = 'none'; document.body.appendChild(x); x.click(); x.remove(); }, [sec, lv]);
        await p.waitForTimeout(900);
        const n = await p.evaluate(() => document.querySelectorAll('[data-lgo]').length + document.querySelectorAll('.card').length);
        ok(`${tag}: ${sec} ${lv} has content and fits`, n > 2 && (await fits()), String(n));
      }
      if (SHOT && tag === 'phone') await p.screenshot({ path: path.join(SHOT, `acc-${sec}-${tag}.png`) });
    }
    // a reading text: open the first one, its picture loads and a word can be tapped
    cur = 'reading text'; await p.evaluate(() => { const x = document.createElement('button'); x.dataset.lgo = JSON.stringify(['read', 'A1']); document.body.appendChild(x); x.click(); x.remove(); }); await p.waitForTimeout(900);
    const first = await p.$('[data-lgo*="read"][data-lgo*="-"], [data-lgo*="\\"rt\\""]'); if (first) { await first.click(); await p.waitForTimeout(1500); }
    const img = await p.evaluate(() => [...document.images].filter((i) => /learn\/img/.test(i.src)).map((i) => i.complete && i.naturalWidth > 0));
    ok(`${tag}: reading text with its picture`, img.length > 0 && img.every(Boolean), JSON.stringify(img));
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
