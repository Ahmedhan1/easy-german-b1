// Run from 10_platform: node tests/appnav.js   (site on :8788 or BASE=…; OUT=<dir> for screenshots)
// PQ-01/02/03 – the student app's navigation on phones. Before: one top strip of ~26 tabs scrolling sideways (labels cut
// off, 20 tabs off screen), a floating coach bubble over the content, a 28×32 px «ع» language button.
// Now, for an active course, a free trial and an account without a plan, in Arabic and English, on a Pixel 7 and on
// a 275 px wide phone (Android's large text), checks:
//  - a bottom bar with at most five destinations, each at least 44×44 px and fully on screen; no tab strip at the top
//  - «Menu» opens one grouped sheet with every other destination (each ≥ 44 px, on screen); a choice there opens the
//    page and closes the sheet; Esc and the scrim close it; logout is in the sheet
//  - the bottom-bar destination of the open page is marked (aria-current), «Menu» is lit for pages inside the sheet
//  - top bar at most 72 px, language buttons ≥ 44 px, no sideways scrolling
//  - the coach button never covers a control of the page and the bottom bar never hides the end of a page
// Desktop keeps the side menu with every destination and shows no bottom bar.
const { chromium, devices } = require('playwright'); const { execSync } = require('child_process'); const path = require('path');
const B = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT, ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x && !c ? ' — ' + x : '')); return c; };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [])) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (p, body, cookie = '', method) => { const r = await fetch(B + p, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' }); let j = null; try { j = await r.clone().json(); } catch {} return { r, j, c: jar(r, cookie) }; };
const cookies = (c) => c.split('; ').filter(Boolean).map((p) => { const [k, ...v] = p.split('='); return { name: k, value: v.join('='), url: B }; });

(async () => {
  sql('DELETE FROM hits');
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  const reg = async (tag) => { const ts = String(Date.now()).slice(-7); const email = `nav${tag}${ts}@example.com`;
    const x = await call('/api/auth/register', { first_name: 'Nav', last_name: tag, phone: '0105' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1996-01-01', birth_place: 'Cairo', lang: 'ar' });
    if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); await new Promise((r) => setTimeout(r, 30)); return { email, c: x.c }; };
  const act = await reg('a'); { const uid = sql(`SELECT id FROM users WHERE email = '${act.email}'`)[0].id; const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['B1'], package: 'komplett', months: 1, sessions: 2, trainer_id: '' }, A); if (!e.j || !e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j)); }
  const tri = await reg('t'); tri.c = (await call('/api/me/trial', {}, tri.c)).c;
  const non = await reg('n');
  const b = await chromium.launch(); const errs = [];
  for (const [who, acc] of [['active', act], ['trial', tri], ['no plan', non]]) for (const lang of ['ar', 'en']) for (const [dev, opt] of [['Pixel 7', { ...devices['Pixel 7'] }], ['275px', { ...devices['Pixel 7'], viewport: { width: 275, height: 611 } }], ['desktop', { viewport: { width: 1366, height: 860 } }]]) {
    if (dev === '275px' && lang === 'en' && who !== 'active') continue;   // the narrow phone: every account in Arabic, the active one also in English
    const T = `${who} ${lang} ${dev}:`;
    const c = await b.newContext(opt); await c.addInitScript((l) => { try { localStorage.setItem('dd_lang', l); const g = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { return /^dd_welc_u/.test(k) ? '1' : g.call(this, k); }; } catch {} }, lang);   // the first-visit tour is tested in tests/tour.js
    await c.addCookies(cookies(acc.c)); const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(T + ' ' + e.message));
    await p.goto(B + '/app/'); await p.waitForSelector('#nav [data-v="home"]', { state: 'attached', timeout: 20000 }); await p.waitForTimeout(700);
    const all = await p.$$eval('#nav .navtabs button[data-v]', (xs) => xs.map((x) => x.dataset.v));
    if (dev === 'desktop') {
      ok(`${T} side menu shows every destination`, (await p.$$eval('#nav .navtabs button[data-v]', (xs) => xs.filter((x) => x.hidden ? true : x.getBoundingClientRect().height > 0 && getComputedStyle(x).visibility !== 'hidden').length)) === all.length, String(all.length));
      ok(`${T} no bottom bar, no menu sheet header`, !(await p.isVisible('#bnav')) && !(await p.isVisible('#navSheet .mhead')));
      const cd = await p.evaluate(() => { const cb = document.getElementById('coachBtn'); if (!cb) return null; const r = cb.getBoundingClientRect(), n = document.getElementById('nav').getBoundingClientRect(); return { inNav: document.getElementById('nav').contains(cb) && r.left >= n.left - 1 && r.right <= n.right + 1, flow: getComputedStyle(cb).position === 'static', overlaps: [...document.querySelectorAll('#nav button[data-v], #nav a')].filter((e) => { const q = e.getBoundingClientRect(); return e.checkVisibility() && q.height && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top; }).length }; });
      if (cd) ok(`${T} the coach button is an item of the side menu (in the flow, over nothing)`, cd.inNav && cd.flow && !cd.overlaps, JSON.stringify(cd));
      if (OUT) await p.screenshot({ path: `${OUT}/nav_${who.replace(' ', '')}_${lang}_desktop.png` });
      await c.close(); continue;
    }
    const bar = await p.$$eval('#bnav button', (xs) => xs.map((x) => { const r = x.getBoundingClientRect(); return { v: x.dataset.bv || 'menu', w: r.width, h: r.height, l: r.left, r: r.right, t: r.top, b: r.bottom, vis: r.height > 0 }; }));
    const vw = await p.evaluate(() => Math.round(visualViewport.width)), vh = await p.evaluate(() => Math.round(visualViewport.height));
    ok(`${T} bottom bar: at most 5 destinations, «Menu» last`, bar.length >= 3 && bar.length <= 5 && bar[bar.length - 1].v === 'menu', bar.map((x) => x.v).join());
    ok(`${T} bottom bar: every button ≥ 44×44 px and on screen`, bar.every((x) => x.vis && x.w >= 44 && x.h >= 44 && x.l >= -1 && x.r <= vw + 1 && x.b <= vh + 1), JSON.stringify(bar.map((x) => [x.v, Math.round(x.w), Math.round(x.h)])));
    const strip = await p.$$eval('#nav .navtabs button[data-v]', (xs) => xs.filter((x) => { const r = x.getBoundingClientRect(); return r.height > 0 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(x.closest('.navtabs')).visibility !== 'hidden'; }).length);
    ok(`${T} no tab strip on screen while the menu is closed`, strip === 0, String(strip));
    const top = await p.evaluate(() => { const n = document.getElementById('nav').getBoundingClientRect(); const ls = [...document.querySelectorAll('#nav .lsw button')].map((x) => x.getBoundingClientRect()); return { h: n.height, ls: ls.map((r) => [Math.round(r.width), Math.round(r.height)]), sx: Math.max(document.documentElement.scrollWidth, innerWidth) - Math.round(visualViewport.width * visualViewport.scale) /* mobile Chromium widens the layout viewport to fit the content: compare with what the phone shows */ }; });
    ok(`${T} top bar ≤ 72 px, language buttons ≥ 44 px, no sideways scroll`, top.h <= 72 && top.ls.length === 3 && top.ls.every(([w, h]) => w >= 44 && h >= 44) && top.sx <= 1, JSON.stringify(top));
    if (OUT) await p.screenshot({ path: `${OUT}/nav_${who.replace(' ', '')}_${lang}_${dev.replace(' ', '')}_home.png` });
    // the menu sheet
    await p.click('#bnav [data-menu]'); await p.waitForTimeout(350);
    const sh = await p.evaluate(() => { const s = document.getElementById('navSheet'), r = s.getBoundingClientRect(); const items = [...s.querySelectorAll('button[data-v]')].filter((x) => !x.hidden).map((x) => { const q = x.getBoundingClientRect(); return { v: x.dataset.v, h: q.height, w: q.width, l: q.left, r: q.right }; });
      return { open: getComputedStyle(s).visibility === 'visible' && r.top < innerHeight - 100, exp: document.querySelector('#bnav [data-menu]').getAttribute('aria-expanded'), items, all: [...s.querySelectorAll('button[data-v]')].map((x) => x.dataset.v), groups: [...s.querySelectorAll('.ngd,.ng')].filter((g) => g.getBoundingClientRect().height > 0).length, out: !!s.querySelector('[data-logout]') }; });
    const barV = bar.map((x) => x.v);
    ok(`${T} «Menu» opens the sheet (aria-expanded)`, sh.open && sh.exp === 'true', JSON.stringify({ open: sh.open, exp: sh.exp }));
    ok(`${T} the sheet holds every destination that is not in the bottom bar`, all.filter((v) => !barV.includes(v)).every((v) => sh.all.includes(v)), all.filter((v) => !barV.includes(v) && !sh.all.includes(v)).join());
    ok(`${T} sheet items grouped, each ≥ 44 px and on screen, logout inside`, sh.groups >= 1 && sh.items.every((i) => i.h >= 44 && i.l >= -1 && i.r <= vw + 1) && sh.out, JSON.stringify({ g: sh.groups, small: sh.items.filter((i) => i.h < 44).map((i) => i.v) }));
    if (OUT) await p.screenshot({ path: `${OUT}/nav_${who.replace(' ', '')}_${lang}_${dev.replace(' ', '')}_menu.png` });
    // keyboard: every item of the sheet (logout included), once focused, is fully visible above the bottom bar
    const hid = await p.evaluate(() => { const bar = document.getElementById('bnav').getBoundingClientRect().top, out = [];
      for (const e of document.querySelectorAll('#navSheet button')) { const g = e.closest('details'); if (g) g.open = true; e.focus(); const r = e.getBoundingClientRect(); if (r.top < 0 || r.bottom > bar + 1) out.push((e.dataset.v || (e.hasAttribute('data-logout') ? 'logout' : e.className)) + ':' + Math.round(r.bottom) + '>' + Math.round(bar)); }
      return out; });
    ok(`${T} keyboard focus never leaves a menu item behind the bottom bar`, !hid.length, hid.slice(0, 4).join(' '));
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    ok(`${T} Esc closes the sheet`, (await p.$eval('#navSheet', (s) => getComputedStyle(s).visibility)) === 'hidden');
    await p.click('#bnav [data-menu]'); await p.waitForTimeout(300); await p.mouse.click(vw / 2, 30); await p.waitForTimeout(300);
    ok(`${T} tapping outside closes the sheet`, (await p.$eval('#navSheet', (s) => getComputedStyle(s).visibility)) === 'hidden');
    // a destination from the sheet (the last one: far down in the old strip) and one from the bar
    const inSheet = sh.items.filter((i) => !['acct', 'profile'].includes(i.v)).pop();
    if (inSheet) {
      await p.click('#bnav [data-menu]'); await p.waitForTimeout(300); await p.click(`#navSheet button[data-v="${inSheet.v}"]`); await p.waitForTimeout(900);
      const st = await p.evaluate(() => ({ hash: location.hash, sheet: getComputedStyle(document.getElementById('navSheet')).visibility, menuOn: document.querySelector('#bnav [data-menu]').classList.contains('on') }));
      ok(`${T} a menu choice («${inSheet.v}») opens its page, closes the sheet, lights «Menu»`, st.hash === '#' + inSheet.v && st.sheet === 'hidden' && st.menuOn, JSON.stringify(st));
    }
    const bv = barV.find((v) => v !== 'menu' && v !== 'home') || 'home';
    await p.click(`#bnav [data-bv="${bv}"]`); await p.waitForTimeout(900);
    ok(`${T} a bottom-bar choice («${bv}») opens its page and is marked current`, await p.evaluate((v) => location.hash === '#' + v && document.querySelector(`#bnav [data-bv="${v}"]`).getAttribute('aria-current') === 'page' && !document.querySelector('#bnav [data-menu]').classList.contains('on'), bv));
    // the coach button never covers a control; the bottom bar never hides the end of the page
    for (const v of ['home', bv]) {
      await p.click(`#bnav [data-bv="${v}"]`).catch(() => {}); await p.waitForTimeout(900);
      for (const y of [0, 1e6]) {
        await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(250);
        // the coach button lives inside the top bar: a control can only meet it where the (sticky) top bar covers that
        // control anyway; the language buttons of the bar itself must never be under it
        const cov = await p.evaluate(() => { const cb = document.getElementById('coachBtn'); if (!cb || cb.classList.contains('hide')) return []; const r = cb.getBoundingClientRect(), n = document.getElementById('nav').getBoundingClientRect();
          const inNav = r.left >= n.left - 1 && r.right <= n.right + 1 && r.top >= n.top - 1 && r.bottom <= n.bottom + 1; if (!inNav) return ['coach button outside the top bar ' + JSON.stringify([r.left, r.top, r.right, r.bottom].map(Math.round))];
          return [...document.querySelectorAll('#view a, #view button, #view input, #view select, #view textarea, #nav .lsw button')].filter((e) => { const q = e.getBoundingClientRect(); if (!(q.width && q.height && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top)) return false;
            return !!e.closest('#nav') || Math.max(q.top, r.top) >= n.bottom; }).map((e) => (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30)); });
        ok(`${T} «${v}» ${y ? 'end' : 'top'}: the coach button covers no control`, !cov.length, cov.join(' | '));
      }
      // only what is shown counts: the content of a closed <details> keeps a box in Chromium but is not on screen
      const end = await p.evaluate(() => { const last = [...document.querySelectorAll('#view *')].filter((e) => e.getBoundingClientRect().height > 0 && (!e.checkVisibility || e.checkVisibility())).pop(); const bn = document.getElementById('bnav').getBoundingClientRect(); return last ? { last: Math.round(last.getBoundingClientRect().bottom), bar: Math.round(bn.top) } : null; });
      ok(`${T} «${v}»: the end of the page scrolls clear of the bottom bar`, !end || end.last <= end.bar + 1, JSON.stringify(end));
    }
    await c.close();
  }
  // logout from the sheet (the trial account, Arabic, phone)
  { const c = await b.newContext({ ...devices['Pixel 7'] }); await c.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); const g = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { return /^dd_welc_u/.test(k) ? '1' : g.call(this, k); }; } catch {} }); await c.addCookies(cookies(tri.c)); const p = await c.newPage();
    await p.goto(B + '/app/'); await p.waitForSelector('#bnav [data-menu]'); await p.click('#bnav [data-menu]'); await p.waitForTimeout(300);
    await Promise.all([p.waitForURL((u) => !/\/app\//.test(u.pathname), { timeout: 15000 }).catch(() => {}), p.click('#navSheet [data-logout]')]);
    ok('logout from the menu sheet signs out', !/\/app\//.test(new URL(p.url()).pathname), p.url()); await c.close(); }
  ok('no script errors', !errs.length, errs.join(' | '));
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
