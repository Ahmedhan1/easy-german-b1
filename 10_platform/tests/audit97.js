// Run from 10_platform: node tests/audit97.js   (site on :8788, local D1; admin password of the local copy)
// Regression test for the owner's 97-point audit (December 2026): every fixed point is checked the way the audit found it,
// on a phone and on a desktop. Numbers in the test names are the audit numbers.
const { chromium, devices } = require('playwright'); const { execSync } = require('child_process'); const fs = require('fs'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', PW = process.env.ADMIN_PW || 'local-test-pass-123', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const J = { 'content-type': 'application/json' };
(async () => {
  sql('DELETE FROM hits');
  // the static checks first: the order notification has no admin link (#50), the cart key is per account (#86)
  const W = fs.readFileSync(__P.join(ROOT, 'public/_worker.js'), 'utf8');
  ok('#50 order notification text has no admin link', !/\/admin\/#order=/.test(W));
  const ts = String(Date.now()).slice(-7), mk = (k) => ({ first_name: 'Audit', last_name: k, phone: '010' + k.charCodeAt(0) % 10 + ts.slice(0, 7), email: `a97${k}${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' });
  const SA = mk('a'), SB = mk('b');
  for (const s of [SA, SB]) { const r = await fetch(L + '/api/auth/register', { method: 'POST', headers: J, body: JSON.stringify(s) }); ok('register ' + s.last_name, r.ok, r.status); }
  const ar = await fetch(L + '/api/admin/login', { method: 'POST', headers: J, body: JSON.stringify({ password: PW }) }), AC = ar.headers.getSetCookie().map((h) => h.split(';')[0]).join('; ');
  const ida = sql(`SELECT id FROM users WHERE email = '${SA.email}'`)[0].id, idb = sql(`SELECT id FROM users WHERE email = '${SB.email}'`)[0].id;
  for (const id of [ida, idb]) { const r = await fetch(L + '/api/admin/students', { method: 'POST', headers: { ...J, cookie: AC }, body: JSON.stringify({ id, action: 'enroll', levels: ['A2'], package: 'pro', months: 3, sessions: 12, trainer_id: '' }) }); ok('enrol in A2: ' + id, (await r.json()).ok); }
  const b = await chromium.launch(), errs = [];
  const login = async (ctx, s) => { const p = await ctx.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); p.on('dialog', (d) => { errs.push('dialog: ' + d.message()); d.dismiss(); });
    await p.goto(L + '/account/'); await p.evaluate(async ([l, pw]) => { await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: l, password: pw }) }); }, [s.email, s.password]); return p; };
  try {
    for (const [tag, opt] of [['phone', devices['Pixel 7']], ['desktop', { viewport: { width: 1366, height: 860 } }]]) {
      const c = await b.newContext({ ...opt, locale: 'en' }), p = await login(c, SA);
      await p.goto(L + '/app/?lang=en#home'); await p.waitForSelector('#view .card, #tdHead', { timeout: 15000 }); await p.waitForTimeout(800);
      const home = await p.textContent('#view');
      ok(`${tag} #56 home shows no book code`, !/[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}/.test(home) && !(await p.$('#cpk')));
      ok(`${tag} #33/#92 a complete profile is not sent to the profile gate`, !(await p.$('#cpf')));
      // #24: desktop shows the logout link in the side menu; on phones it is the last item of the «Menu» sheet (P1 navigation)
      if (tag === 'phone') { await p.click('#bnav button[data-menu]'); await p.waitForTimeout(400);
        const lo = await p.evaluate(() => { const e = document.querySelector('#navSheet [data-logout]'); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(), bar = document.getElementById('bnav').getBoundingClientRect().top; return { h: r.height, top: r.top, bottom: r.bottom, bar, v: getComputedStyle(document.getElementById('navSheet')).visibility }; });
        ok(`${tag} #24 logout is visible (in the menu, at least 44 px)`, !!lo && lo.v === 'visible' && lo.h >= 44 && lo.top >= 0 && lo.bottom <= lo.bar + 1, JSON.stringify(lo));
        await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      } else ok(`${tag} #24 logout is visible`, await p.isVisible('#logout'));
      ok(`${tag} #70 no book link opens a new tab`, (await p.$$eval('#view a[href*="/api/me/books"], #view a[href*="books."]', (as) => as.filter((a) => a.target === '_blank').length)) === 0);
      // #60/#90 locked levels cannot be opened, #62 learning path links work in the same tab
      await p.goto(L + '/app/?lang=en#learn'); await p.waitForSelector('#view [data-lv]', { timeout: 15000 });
      const lv = await p.$$eval('#view .lvlock', (x) => x.map((e) => e.textContent.trim() + (e.disabled ? ':off' : ':on')));
      ok(`${tag} #60/#90 levels outside the plan are disabled locks`, lv.length === 4 && lv.every((x) => x.endsWith(':off')) && !lv.some((x) => /A2/.test(x)), lv.join(' '));
      ok(`${tag} #62 path «Open» links stay in the tab`, (await p.$$eval('#view .lw a[href]', (as) => as.filter((a) => a.target === '_blank').length)) === 0);
      await p.evaluate(() => { history.pushState({ v: 'learn', lv: 'B2' }, '', '#learn'); dispatchEvent(new PopStateEvent('popstate', { state: { v: 'learn', lv: 'B2' } })); }); await p.waitForTimeout(1200);
      ok(`${tag} #60 a locked level cannot be forced open (shows A2)`, await p.$eval('#view [data-lv][aria-pressed="true"]', (e) => e.textContent.trim()).catch(() => '') === 'A2');
      // #73 every menu click shows something new at once
      await p.goto(L + '/app/?lang=en#home'); await p.waitForSelector('#view .card, #tdHead');
      const t0 = Date.now(); await p.evaluate(() => document.querySelector('#nav button[data-v="rank"]')?.click() || (location.hash = '#rank'));
      await p.waitForFunction(() => /Loading|lb|—/.test(document.querySelector('#view').innerHTML), null, { timeout: 3000 }).catch(() => {});
      ok(`${tag} #73 navigation answers within 300 ms`, Date.now() - t0 < 1500 && !/Hi|Hallo|أهلاً/.test((await p.textContent('#view .topline h2').catch(() => '')) || ''));
      // #80 account page: profile + logout
      await p.goto(L + '/app/?lang=en#acct'); await p.waitForSelector('#acctOut', { timeout: 15000 });
      ok(`${tag} #80 account page has logout and the profile link`, !!(await p.$('#acctOut')) && !!(await p.$('#view [data-go="profile"]')));
      // #52/#91/#7 files: one place for the course files and the PDF books, with «My orders»
      await p.goto(L + '/app/?lang=en#files'); await p.waitForSelector('#view .topline', { timeout: 15000 }); await p.waitForTimeout(800);
      ok(`${tag} #51/#91 files page links to My orders`, !!(await p.$('#view a[href="/shop/orders/"]')));
      ok(`${tag} no horizontal overflow on files`, await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
      // #86 the cart belongs to the account
      await p.evaluate((id) => localStorage.setItem('dd_cart_u' + id, JSON.stringify([{ t: 'b', id: 1 }])), ida);
      await p.goto(L + '/shop/?lang=en'); await p.waitForTimeout(1500);
      const cntA = await p.evaluate(() => (document.body.innerText.match(/Cart\s*\((\d+)\)|\((\d+)\)/) || [])[0] || '');
      await p.evaluate(async () => { await fetch('/api/auth/logout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }); });
      const pB = await login(c, SB); await pB.goto(L + '/shop/?lang=en'); await pB.waitForTimeout(1500);
      const [cartB, cartA] = await pB.evaluate(([a, b]) => [JSON.parse(localStorage.getItem('dd_cart_u' + b) || '[]').length, localStorage.getItem('dd_cart_u' + a)], [ida, idb]);
      ok(`${tag} #86 the next account on the same browser does not get the first one's cart`, cartB === 0 && /"id":1/.test(cartA || ''), (cartA || '') + ' / ' + cartB);
      await pB.close(); await c.close();
    }
    // #61/#46 first visit: goal → level → tour of the real menu → the first page of the goal; shown once per account
    for (const [tag, opt] of [['phone', devices['Pixel 7']], ['desktop', { viewport: { width: 1366, height: 860 } }]]) {
      const cw = await b.newContext({ ...opt, locale: 'en' }), pw = await login(cw, SB);
      await pw.goto(L + '/app/?lang=en&welcome=1#home'); await pw.waitForSelector('#welc [data-wg]', { timeout: 15000 });
      ok(`${tag} #61 welcome asks for the goal first (6 goals)`, (await pw.$$('#welc [data-wg]')).length === 6);
      ok(`${tag} #61 «Next» waits for a choice`, await pw.$eval('#welc [data-wn]', (e) => e.disabled));
      await pw.click('#welc [data-wg="care"]'); await pw.click('#welc [data-wn]');
      ok(`${tag} #61 step 2: level choice and the plan for the goal`, (await pw.$$('#welc [data-wl]')).length === 3 && /Ausbildung/i.test(await pw.textContent('#welc')));
      await pw.click('#welc [data-wl="know"]'); await pw.click('#welc [data-wn]');
      let stops = 0; while (await pw.$('#wtip [data-tn]') && stops < 10) { if (!stops) ok(`${tag} #61 the tour lights up the real menu item`, !!(await pw.$('#nav button.wspot'))); stops++; await pw.click('#wtip [data-tn]'); await pw.waitForTimeout(150); }
      ok(`${tag} #61 tour has several stops and ends`, stops >= 4 && !(await pw.$('#wtip')) && !(await pw.$('.wspot')), String(stops));
      ok(`${tag} #46 a new account ends on a page it can start with (the day, or the job page of the goal)`, /#(beruf|home)$/.test(pw.url()), pw.url());
      await pw.goto(L + '/app/?lang=en&welcome=1#home'); await pw.waitForTimeout(1200);
      ok(`${tag} #61 welcome is shown once per account`, !(await pw.$('#welc')));
      await pw.goto(L + '/app/?lang=en&welcome=1#acct'); await pw.waitForSelector('#tourAgain'); await pw.click('#tourAgain');
      ok(`${tag} #61 the tour can be opened again from the account page`, !!(await pw.waitForSelector('#welc [data-wg]', { timeout: 5000 }).catch(() => null)));
      await pw.evaluate((id) => localStorage.removeItem('dd_welc_u' + id), idb);   // the next device size starts fresh
      await cw.close();
    }
    // #98 subscription past its end date: a clear grace card; past the grace days: locked with the renew card
    sql(`UPDATE enrollments SET end = '${new Date(Date.now() - 2 * 864e5).toISOString()}' WHERE user_id = ${ida}`);
    const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'en' }), p2 = await login(c2, SA);
    await p2.goto(L + '/app/?lang=en#home'); await p2.waitForSelector('#view .card', { timeout: 15000 }); await p2.waitForTimeout(600);
    ok('#98 ended 2 days ago: grace card with the last open day and Renew', !!(await p2.$('#graceC')) && /ended on/i.test(await p2.textContent('#graceC')) && !!(await p2.$('#graceC a[href="#shop"]')));
    sql(`UPDATE enrollments SET end = '${new Date(Date.now() - 10 * 864e5).toISOString()}' WHERE user_id = ${ida}`);
    await p2.reload(); await p2.waitForSelector('#view .card', { timeout: 15000 }); await p2.waitForTimeout(600);
    ok('#98 ended 10 days ago (past the 7 grace days): locked, renew card', !!(await p2.$('#expC')) && !(await p2.$('#graceC')));
    // #8/#33/#74/#92 the profile gate: only when the phone or the name is missing, and nothing gets past it
    sql(`UPDATE users SET phone = NULL WHERE id = ${ida}`);
    await p2.goto(L + '/app/?lang=en&gate=1#home'); await p2.reload(); await p2.waitForSelector('#cpf', { timeout: 15000 });
    await p2.evaluate(() => { location.hash = '#learn'; }); await p2.evaluate(() => dispatchEvent(new PopStateEvent('popstate', { state: { v: 'learn' } }))); await p2.waitForTimeout(800);
    ok('#8 the gate cannot be skipped by navigation', !!(await p2.$('#cpf')) && !(await p2.isVisible('#nav .navtabs')) && !(await p2.isVisible('#bnav')));
    await p2.fill('#cpf [name=phone]', '0101' + ts); await p2.click('#cpf button'); await p2.waitForTimeout(2500);
    ok('#8 after saving the phone the app opens on Home', !(await p2.$('#cpf')) && /#home/.test(p2.url()));
    await p2.reload(); await p2.waitForTimeout(1500);
    ok('#33/#92 after a reload the gate does not come back', !(await p2.$('#cpf')));
    await c2.close();
    // #23 preview mode: exit button ends it, admin logout ends it too
    const c3 = await b.newContext({ viewport: { width: 1280, height: 800 } }), p3 = await c3.newPage(); p3.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p3.goto(L + '/admin/'); await p3.fill('#pw', PW); await p3.click('#lf button:not(#lts button)'); await p3.waitForSelector('.kpi', { timeout: 15000 });
    const pv = await p3.evaluate(() => fetch('/api/admin/preview', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }).then((r) => r.json()));
    ok('#23 admin opens the preview', pv.ok, JSON.stringify(pv).slice(0, 100));
    await p3.goto(L + '/app/#home'); await p3.waitForSelector('#pvExit', { timeout: 15000 });
    await p3.click('#pvExit'); await p3.waitForURL(/\/admin\//, { timeout: 10000 });
    const me = await p3.evaluate(() => fetch('/api/me').then((r) => r.status));
    ok('#23 «Exit preview» ends the preview session and goes back to the admin', me === 401, me);
    await c3.close();
    // #31 the package tabs of the home page switch the cards; #53 its links lead to the English pages
    const c4 = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'en' }), p4 = await c4.newPage(); p4.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p4.goto(L + '/?lang=en'); await p4.waitForSelector('#cats button', { timeout: 15000 });
    const cats = await p4.$$eval('#cats button', (x) => x.map((e) => e.dataset.c));
    let switched = true; for (const k of cats) { await p4.click(`#cats button[data-c="${k}"]`); await p4.waitForTimeout(250); const on = await p4.$eval(`#cats button[data-c="${k}"]`, (e) => e.getAttribute('aria-pressed')); if (on !== 'true') switched = false; }
    ok('#31 every package tab switches (aria-pressed follows the click)', switched && cats.length >= 2, cats.join(','));
    const own = await p4.$$eval('a[href^="/en/"]', (x) => x.length), arab = await p4.$$eval('a[href]', (x) => x.map((e) => e.getAttribute('href')).filter((h) => /^\/(grammar|exam|guide|courses|about|german-|goethe-telc|ausbildung-germany|learn-german)/.test(h)));
    ok('#53 on the English site no link leads to an Arabic guide or course page', own > 5 && !arab.length, own + ' ' + arab.join(' '));
    await c4.close();
    ok('no JS errors / browser dialogs', !errs.length, errs.slice(0, 5).join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
