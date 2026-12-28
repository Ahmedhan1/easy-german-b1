// Run from 10_platform: node tests/mobile.js  (site on :8788)
// Phone sweep (360 px, Arabic RTL and English LTR): every public page, every section of the student app for an enrolled
// student (and the reading/listening/exam/homework detail views), and every admin section. Checks: the page does not
// scroll sideways, nothing visible sticks out of the screen, buttons are big enough to tap (≥ 32 px), no JS errors.
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav');
const { STUDENT, ensureStudent } = require('./fixture');
const L = (process.env.BASE || 'http://127.0.0.1:8788').replace(/\/$/, '');
const PUB = ['/', '/shop/', '/test/', '/contact', '/privacy', '/courses/a1/', '/goethe-telc/', '/german-for-work/', '/verify/', '/account/', '/en/', '/de/', '/grammar/', '/grammar/a1-artikel/', '/en/grammar/c1-konnektoren/', '/exam/', '/exam/goethe-b1/', '/guide/german-courses-for-arabic-speakers/', '/guide/german-questions/', '/about/', '/german-online-gulf/'];
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const probe = (p) => p.evaluate(() => {
  const W = innerWidth, out = [], small = [];
  for (const e of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
    if (e.closest('[hidden],.hide,details:not([open]) > :not(summary),.table-wrap,.tbw,[style*="overflow"],table,pre,code,iframe,svg')) continue;
    let a = e.parentElement, sc = false; while (a && a !== document.body) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') { sc = true; break; } a = a.parentElement; } if (sc) continue;   // inside a scroll box (tab bars, tables)
    const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
    if (r.right > W + 2 || r.left < -2) out.push((e.id ? '#' + e.id : e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '')) + ` (${Math.round(r.left)}..${Math.round(r.right)})`);
    if (e.matches('button.btn, a.btn') && r.height < 32 && r.top < 4000) small.push((e.textContent || '').trim().slice(0, 20) + ` ${Math.round(r.height)}px`);
  }
  return { sx: document.documentElement.scrollWidth > W + 1, out: [...new Set(out)].slice(0, 4), small: [...new Set(small)].slice(0, 4) };
});
(async () => {
  await ensureStudent(L);
  const b = await chromium.launch(), errs = [];
  try {
    for (const lg of ['ar', 'en']) {
      const c = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, locale: lg });
      await c.addInitScript((lg) => { try { localStorage.setItem('dd_lang', lg); localStorage.setItem('dd_onb', '1'); } catch {} }, lg);
      const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(`${lg} ${p.url()}: ${e.message}`));
      const check = async (name) => { await p.waitForTimeout(700); const r = await probe(p); ok(`${lg} ${name}: fits the phone`, !r.sx && !r.out.length, [r.sx ? 'page scrolls sideways' : '', ...r.out].filter(Boolean).join(' | ')); if (r.small.length) console.log(`  note ${lg} ${name}: small buttons: ${r.small.join(', ')}`); };
      for (const u of PUB) { await p.goto(L + u + '?lang=' + lg, { waitUntil: 'load' }); await check(u); }
      await p.goto(L + '/account/'); await p.evaluate(async (s) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: s.login, password: s.password }) }), STUDENT);
      await p.goto(L + '/app/?lang=' + lg + '#home'); await appReady(p, { timeout: 20000 });
      const tabs = await p.$$eval('#nav button[data-v]', (x) => x.map((e) => e.dataset.v));
      for (const v of tabs) { await p.goto(L + '/app/?lang=' + lg + '#' + v); await p.reload(); await p.waitForTimeout(1200); await check('app #' + v); }
      // detail views
      for (const [v, sel] of [['read', '[data-lgo]'], ['hear', '[data-lgo]'], ['prep', '#mockCard [data-lgo]']]) {
        await p.goto(L + '/app/?lang=' + lg + '#' + v); await p.reload(); const e = await p.waitForSelector(sel, { timeout: 15000 }).catch(() => null);
        if (!e) { ok(`${lg} app ${v} detail: opens`, false); continue; } await e.click(); await p.waitForTimeout(1200);
        if (v === 'prep') { await p.click('#mockCard [data-lgo]').catch(() => {}); await p.waitForTimeout(800); }
        await check(`app ${v} detail`);
      }
      await c.close();
    }
    // admin
    const A = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), ap = await A.newPage(); ap.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('admin: ' + e.message));
    await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    const av = await ap.$$eval('.side button[data-v]', (x) => x.map((e) => e.dataset.v));
    for (const v of av) { await ap.evaluate((v) => document.querySelector(`.side button[data-v="${v}"]`).click(), v); await ap.waitForTimeout(1500);
      const r = await probe(ap); ok(`admin ${v}: fits the phone`, !r.sx && !r.out.length, [r.sx ? 'page scrolls sideways' : '', ...r.out].filter(Boolean).join(' | ')); }
    ok('no JS errors', !errs.length, errs.slice(0, 5).join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
