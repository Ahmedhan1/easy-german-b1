// PDF shop, end to end on the local copy: node tests/shop.js  (needs the site on :8788 and the local R2 objects
// pdf/manifest.json + pdf/band<N>.pdf, which 12_ops/check/full_check.sh puts there from tests/fixtures/test.pdf).
// Guest: catalog (23 books, 5 bundles), cart (a bundle swallows its single books), checkout asks for an account.
// Student: order → the server computes the price (a forged price is ignored) → InstaPay panel + WhatsApp message with the
// admin link → receipt upload → admin sees it, opens the receipt, approves via the #order= link → student downloads the PDF.
// Also: no download before approval or for books not bought, reject with a reason, bad receipt types, owned books
// are not sold again, prices and bundles edited in the admin show up in the shop; phone + desktop, AR/EN/DE, no JS errors.
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const call = (pg, u, method = 'GET', data, type) => pg.evaluate(async ([u, method, data, type]) => {
  const body = data == null ? undefined : type ? new Blob([Uint8Array.from(atob(data), (c) => c.charCodeAt(0))], { type }) : JSON.stringify(data);
  const r = await fetch(u, { method, headers: type ? { 'content-type': type } : { 'content-type': 'application/json' }, body });
  const ct = r.headers.get('content-type') || ''; return { s: r.status, ct, cd: r.headers.get('content-disposition') || '', j: /json/.test(ct) ? await r.json() : null, n: /json/.test(ct) ? 0 : (await r.arrayBuffer()).byteLength };
}, [u, method, data, type]);
const PNG = Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), Buffer.alloc(3000, 7)]).toString('base64');

(async () => {
  const b = await chromium.launch(), errs = [];
  const watch = (p, tag) => { p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(tag + ': ' + e.message)); p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|GSI_LOGGER|favicon|books\.dabeideutsch\.com|ERR_/.test(m.text()) && errs.push(tag + ': ' + m.text())); };
  // ---------- admin: reset the shop settings to the defaults (prices 85, five bundles) ----------
  const ac = await b.newContext(), ap = await ac.newPage(); watch(ap, 'admin'); await ap.goto(L + '/robots.txt');
  ok('admin signs in', (await call(ap, '/api/admin/login', 'POST', { password: ADMIN_PW })).j?.ok);
  const st0 = (await call(ap, '/api/admin/shop/settings')).j;
  ok('admin: shop settings with 23 books', st0?.ok && st0.books.length === 23, String(st0?.books?.length));
  await call(ap, '/api/admin/shop/settings', 'PUT', { shop: { ...st0.defaults, instapay: { handle: 'dabei@instapay', phone: '01011876425', link: 'https://ipn.eg/S/dabei/instapay/0test', name: 'dabei Deutsch' }, whatsapp: '01011876425' } });
  // ---------- guest ----------
  for (const [lg, vp] of [['ar', { width: 390, height: 844 }], ['en', { width: 1366, height: 860 }], ['de', { width: 820, height: 1180 }]]) {
    const c = await b.newContext({ viewport: vp }), p = await c.newPage(); watch(p, 'guest ' + lg);
    await p.goto(L + '/shop/?lang=' + lg); await p.waitForSelector('.bk');
    ok(`guest ${lg} ${vp.width}px: 23 books, 5 bundles`, (await p.$$('.bk')).length === 23 && (await p.$$('.bun')).length === 5);
    ok(`guest ${lg}: fits the screen`, (await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 1);
    ok(`guest ${lg}: header link to the shop`, !!(await p.$('header a[href="/shop/"]')));
    if (lg === 'ar') {
      await p.click('[data-lv="A1"]'); ok('level tab A1 shows 5 books', (await p.$$('.bk')).length === 5);
      await p.click('[data-lv=""]');
      await p.click('[data-addb="2"]'); await p.click('[data-addb="21"]');
      ok('cart button shows 2 items, 170 ج.م', /2[\s\S]*170/.test(await p.textContent('#cartBtn')));
      await p.click('#cartBtn'); ok('cart drawer lists both books', (await p.$$('#dBody .ci')).length === 2);
      await p.click('#dBody [data-close]');
      await p.click('[data-addk="A1"]');
      const t = await p.textContent('#dBody'); ok('adding the A1 bundle drops the single A1 book (bundle + B1.1 = 384)', (await p.$$('#dBody .ci')).length === 2 && /384/.test(t), t.replace(/\s+/g, ' ').slice(0, 120));
      await p.click('#dBody [data-go]'); await p.waitForURL(/\/shop\/checkout\//); await p.waitForSelector('.sum');
      ok('checkout (separate page) asks a guest to sign in', !!(await p.$('a[href="/account/?next=%2Fshop%2Fcheckout%2F"]')) && await p.$eval('#place', (e) => e.disabled));
      ok('cart is kept for after sign-in (bundle + B1.1)', JSON.parse(await p.evaluate(() => localStorage.getItem('dd_cart'))).length === 2);
    }
    await c.close();
  }
  // ---------- student ----------
  const ts = String(Date.now()).slice(-7), sc = await b.newContext({ viewport: { width: 390, height: 844 } }), sp = await sc.newPage(); watch(sp, 'student');
  await sp.goto(L + '/account/');
  const reg = await call(sp, '/api/auth/register', 'POST', { first_name: 'Shop', last_name: 'Test', phone: '0102' + ts, email: 'shop' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'ar' });
  ok('student registered', reg.j?.ok, JSON.stringify(reg.j).slice(0, 80));
  ok('no PDF before buying', (await call(sp, '/api/shop/pdf?band=21')).s === 403);
  const forged = await call(sp, '/api/shop/order', 'POST', { items: [{ t: 'k', id: 'A1', price: 1 }, { t: 'b', id: 21, price: 1 }, { t: 'b', id: 3 }, { t: 'b', id: 999 }], method: 'instapay', phone: '0102' + ts });
  const o = forged.j?.order;
  ok('order: the server prices it (A1 bundle 299 + B1.1 85 = 384), drops the single A1.3 and unknown books', o && o.total === 384 && o.items.length === 2 && JSON.stringify(o.bands) === '[1,2,3,4,5,21]', JSON.stringify(o).slice(0, 200));
  ok('order id looks like DDXXXXXX', /^DD[A-Z0-9]{6}$/.test(o?.id || ''));
  const wa = decodeURIComponent(o?.wa || '');
  ok('WhatsApp message has the order, the customer and the total, and no admin link (audit #50)', /wa\.me\/201011876425/.test(o?.wa || '') && wa.includes(o.id) && wa.includes('0102' + ts) && /384/.test(wa) && !wa.includes('/admin/'));
  ok('still no PDF before the payment is approved', (await call(sp, '/api/shop/pdf?band=21')).s === 403);
  ok('receipt: a text file is refused', (await call(sp, '/api/shop/receipt?id=' + o.id, 'POST', Buffer.from('x'.repeat(3000)).toString('base64'), 'text/plain')).s === 415);
  ok('receipt: someone else\'s order is refused', (await call(sp, '/api/shop/receipt?id=DDNOTYOU', 'POST', PNG, 'image/png')).s === 404);
  const up = await call(sp, '/api/shop/receipt?id=' + o.id + '&ref=IPN123456', 'POST', PNG, 'image/png');
  ok('receipt uploaded → order under review', up.j?.ok && up.j.order.status === 'review' && up.j.order.receipt, JSON.stringify(up.j).slice(0, 120));
  // the shop page shows the order and the payment panel
  await sp.goto(L + '/shop/?lang=ar#mine'); await sp.waitForSelector('#mine .ord');
  ok('student page: the order is listed with its status', (await sp.textContent('#mine')).includes(o.id) && /نراجع/.test(await sp.textContent('#mine')));
  // ---------- admin approves through the link from the WhatsApp message ----------
  const lc = await b.newContext({ viewport: { width: 1366, height: 860 } }), lp = await lc.newPage(); watch(lp, 'admin ui');
  await lp.goto(L + '/robots.txt'); await call(lp, '/api/admin/login', 'POST', { password: ADMIN_PW });
  await lp.goto(L + '/admin/#order=' + o.id); await lp.waitForSelector('#o_' + o.id, { timeout: 15000 });
  ok('admin link opens the shop page on that order', (await lp.textContent('#o_' + o.id)).includes('IPN123456'));
  const rc = await call(lp, '/api/admin/shop/receipt?id=' + o.id); ok('admin opens the receipt (image)', rc.s === 200 && /image\/png/.test(rc.ct));
  lp.on('popup', (pp) => pp.close().catch(() => {}));
  await lp.click(`#o_${o.id} [data-sa="approve"]`); await lp.click('#dlgY'); await lp.waitForTimeout(600);
  if (await lp.isVisible('#dlg')) await lp.click('#dlgN');     // "send the customer a WhatsApp?" → no
  await lp.waitForTimeout(800);
  const after = (await call(lp, '/api/admin/shop/orders?id=' + o.id)).j.orders[0];
  ok('admin approved → order approved', after?.status === 'approved', after?.status);
  ok('admin page: no sideways scrolling', (await lp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 1);
  // ---------- student downloads ----------
  const dl = await call(sp, '/api/shop/pdf?band=21');
  ok('student downloads B1.1 as a PDF attachment', dl.s === 200 && dl.ct === 'application/pdf' && /attachment; filename="dabei-Deutsch_B1\.1/.test(dl.cd) && dl.n > 1000, dl.s + ' ' + dl.cd + ' ' + dl.n);
  ok('student downloads A1.3 (from the bundle)', (await call(sp, '/api/shop/pdf?band=3')).s === 200);
  ok('a book not bought stays closed (B2.1)', (await call(sp, '/api/shop/pdf?band=12')).s === 403);
  const mine = (await call(sp, '/api/shop/orders')).j; ok('my books: 6 PDFs', mine.books.length === 6, String(mine.books.length));
  await sp.goto(L + '/shop/?lang=ar&after=1#mine'); await sp.waitForSelector('#mine .it');
  ok('student page: download buttons + "yours" on the bought books', (await sp.$$('#mine a[href^="/api/shop/pdf?band="]')).length === 6 && (await sp.$$('.bk .own')).length >= 6);
  ok('student page fits the phone', (await sp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 1);
  const again = await call(sp, '/api/shop/order', 'POST', { items: [{ t: 'k', id: 'A1' }], method: 'instapay', phone: '0102' + ts });
  ok('books already owned are not sold again', again.s === 400);
  // second order through the page: B2.1, then rejected with a reason
  await sp.evaluate(() => localStorage.setItem('dd_cart', JSON.stringify([{ t: 'b', id: 12 }])));
  await sp.goto(L + '/shop/?lang=ar'); await sp.waitForSelector('#cartBtn:not([hidden])'); await sp.click('#cartBtn'); await sp.click('#dBody [data-go]');
  await sp.waitForURL(/\/shop\/checkout\//); await sp.click('#place'); await sp.waitForURL(/\/shop\/orders\/\?id=/); await sp.waitForSelector('.paybox #rf');
  const payTxt = await sp.textContent('.paybox');
  ok('payment panel (order page): amount, InstaPay address, account name, payment link, WhatsApp button', /85/.test(payTxt) && payTxt.includes('dabei@instapay') && payTxt.includes('dabei Deutsch') && !!(await sp.$('.paybox a[href^="https://ipn.eg/"]')) && !!(await sp.$('.paybox a[href^="https://wa.me/"]')));
  const o2 = (await call(sp, '/api/shop/orders')).j.orders.find((x) => x.status === 'awaiting_payment');
  const rj = await call(ap, '/api/admin/shop/order', 'POST', { id: o2.id, action: 'reject', note: 'المبلغ ناقص' });
  ok('admin rejects with a reason', rj.j?.ok);
  const o2b = (await call(sp, '/api/shop/orders')).j.orders.find((x) => x.id === o2.id);
  ok('student sees the rejection reason and can upload again', o2b.status === 'rejected' && o2b.admin_note === 'المبلغ ناقص');
  // ---------- admin edits prices ----------
  const st = (await call(ap, '/api/admin/shop/settings')).j.shop;
  await call(ap, '/api/admin/shop/settings', 'PUT', { shop: { ...st, price_book: 95, books: { 22: { price: 70, active: true }, 26: { active: false } }, bundles: st.bundles.map((x) => (x.id === 'B2' ? { ...x, price: 250 } : x)) } });
  const cat = (await call(sp, '/api/shop/catalog')).j;
  ok('admin prices show in the shop (book 95, B1.2 70, B1.6 hidden, B2 bundle 250)', cat.books.find((x) => x.band === 21).price === 95 && cat.books.find((x) => x.band === 22).price === 70 && !cat.books.some((x) => x.band === 26) && cat.bundles.find((x) => x.id === 'B2').price === 250);
  ok('a bundle with a hidden book is not offered (B1)', !cat.bundles.some((x) => x.id === 'B1'));
  const tr = await b.newContext(), tp = await tr.newPage(); await tp.goto(L + '/robots.txt');
  ok('a stranger cannot read the admin shop', (await call(tp, '/api/admin/shop/orders')).s === 401 && (await call(tp, '/api/admin/shop/receipt?id=' + o.id)).s === 401);
  ok('a guest cannot order', (await call(tp, '/api/shop/order', 'POST', { items: [{ t: 'b', id: 21 }] })).s === 401);
  await call(ap, '/api/admin/shop/settings', 'PUT', { shop: { ...st0.defaults } });   // back to the defaults
  ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
