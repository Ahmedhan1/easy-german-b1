// Design-system sweep (recovery phase 2). Run from 10_platform: node tests/ds_sweep.js  (site on :8788)
// Every public page, every student-app section (enrolled student) and every admin section, on phones (412 px Pixel 7 and
// 360 px), Arabic (RTL) and English (LTR). Measured against the device width, not innerWidth: mobile Chromium widens the
// layout viewport to fit too-wide content, so scrollWidth vs innerWidth cannot see an overflow (PQ-32).
// Checks: no sideways scroll; no visible element outside the screen; every control (button, link styled as a button,
// field, summary) at least 44 px high where it is a primary control (min 24 px for inline text links, WCAG 2.5.8);
// no text under 12 px; one digit system on a screen (PQ-05); every button, link and field has a name a screen reader can say (PQ-08). REPORT=1 prints every finding without failing (used to build the defect list).
const { chromium, devices } = require('playwright'); const { appReady } = require('./_nav');
const { STUDENT, ensureStudent } = require('./fixture'); const fs = require('fs');
const L = (process.env.BASE || 'http://127.0.0.1:8788').replace(/\/$/, ''), REPORT = !!process.env.REPORT, PW = process.env.ADMIN_PW || 'local-test-pass-123';
const PUB = ['/', '/shop/', '/test/', '/account/', '/courses/a1/', '/contact', '/privacy'];
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const found = [];
const probe = (p, VW) => p.evaluate((VW) => {
  const name = (e) => (e.id ? '#' + e.id : e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '')) + ((e.innerText || e.value || e.getAttribute('aria-label') || '').trim() ? ' «' + (e.innerText || e.value || e.getAttribute('aria-label')).trim().replace(/\s+/g, ' ').slice(0, 24) + '»' : '');
  const vis = (e) => { if (e.checkVisibility && !e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return false; for (let a = e; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; } return true; };
  const inScroller = (e) => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return true; } return false; };
  const out = [], small = [], tiny = [], noname = [];
  const hasName = (e) => !!((e.getAttribute('aria-label') || '').trim() || e.getAttribute('aria-labelledby') || (e.getAttribute('title') || '').trim() || (e.innerText || '').trim() || (e.value && e.type !== 'checkbox' && e.type !== 'radio') || (e.labels && e.labels.length) || (e.getAttribute('placeholder') || '').trim() || [...e.querySelectorAll('img[alt], svg[aria-label], svg title')].some((x) => (x.getAttribute('alt') || x.getAttribute('aria-label') || x.textContent || '').trim()));
  for (const e of document.querySelectorAll('body *')) {
    if (e.closest('svg, details:not([open]) > :not(summary), [hidden]')) continue;
    if (e.closest('#gbtn, .gbtn, [id^="gsi_"], [class^="nsm7Bb"], iframe')) continue;   // Google's own sign-in button: drawn by Google, 40 px at most (documented exception)
    const r = e.getBoundingClientRect(); if (!r.width || !r.height || !vis(e)) continue;
    if ((r.right > VW + 1 || r.left < -1) && !inScroller(e) && getComputedStyle(e).position !== 'fixed') out.push(name(e) + ` [${Math.round(r.left)}..${Math.round(r.right)}]`);
    if (e.matches('button, a.btn, [role=button], input:not([type=hidden]), select, textarea, summary, a[class]')) {
      const inline = e.tagName === 'A' && !e.matches('.btn, [role=button]') && getComputedStyle(e).display === 'inline';
      const need = e.matches('input[type=checkbox], input[type=radio]') ? 24 : inline ? 24 : 44;
      if (r.height < need - 0.5 && r.top < 6000) small.push(name(e) + ` ${Math.round(r.width)}×${Math.round(r.height)}`);
    }
    if (e.matches('a[href], button, [role=button], input:not([type=hidden]), select, textarea') && !hasName(e)) {
      const sel = e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).join('.') : '') + (e.getAttribute('href') ? `[href="${e.getAttribute('href').slice(0, 30)}"]` : '') + (e.dataset && Object.keys(e.dataset).length ? `[data-${Object.keys(e.dataset)[0]}]` : '');
      noname.push(sel + ` ${Math.round(r.width)}×${Math.round(r.height)}`);
    }
    const tn = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (tn && parseFloat(getComputedStyle(e).fontSize) < 11.5) tiny.push(name(e) + ' ' + getComputedStyle(e).fontSize);
  }
  const t = document.body.innerText, mix = /[\u0660-\u0669]/.test(t) && /[0-9]/.test(t) ? (t.match(/[^\n]{0,20}[\u0660-\u0669]+[^\n]{0,20}/) || [''])[0] : '';
  return { sx: Math.round(Math.max(document.documentElement.scrollWidth, innerWidth) - VW), out: [...new Set(out)], small: [...new Set(small)], tiny: [...new Set(tiny)], noname: [...new Set(noname)], mix };
}, VW);
(async () => {
  await ensureStudent(L);
  const b = await chromium.launch(), errs = [];
  const check = async (p, tag, VW) => { await p.waitForTimeout(800); const r = await probe(p, VW); found.push({ tag, ...r });
    ok(`${tag}: no sideways scroll, nothing outside the screen`, REPORT || (r.sx <= 1 && !r.out.length), [r.sx > 1 ? `scrolls ${r.sx}px` : '', ...r.out.slice(0, 3)].filter(Boolean).join(' | '));
    ok(`${tag}: controls ≥ 44 px (inline links, boxes ≥ 24 px)`, REPORT || !r.small.length, r.small.slice(0, 4).join(' | '));
    ok(`${tag}: no text under 12 px`, REPORT || !r.tiny.length, r.tiny.slice(0, 3).join(' | '));
    ok(`${tag}: every button, link and field has a name`, REPORT || !r.noname.length, r.noname.slice(0, 4).join(' | '));
    ok(`${tag}: one digit system (no Arabic-Indic digits next to Latin ones)`, REPORT || !r.mix, r.mix); };
  try {
    for (const [dn, dev] of [['Pixel7', devices['Pixel 7']], ['360', { viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }]]) {
      const VW = dev.viewport.width;
      for (const lg of ['ar', 'en']) {
        const c = await b.newContext({ ...dev, locale: lg });
        await c.addInitScript((lg) => { try { localStorage.setItem('dd_lang', lg); localStorage.setItem('dd_onb', '1'); localStorage.setItem('dd_test_skip', String(Date.now())); } catch {} }, lg);
        const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(`${dn} ${lg} ${p.url()}: ${e.message}`));
        for (const u of PUB) { await p.goto(L + u + (u.includes('?') ? '&' : '?') + 'lang=' + lg, { waitUntil: 'load' }); await check(p, `${dn} ${lg} ${u}`, VW); }
        await p.goto(L + '/account/'); await p.evaluate(async (s) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: s.login, password: s.password }) }), STUDENT);
        await p.goto(L + '/app/?lang=' + lg + '#home'); await appReady(p);
        for (const v of await p.$$eval('#nav button[data-v]', (x) => x.map((e) => e.dataset.v))) { await p.goto(L + '/app/?lang=' + lg + '#' + v); await p.reload(); await appReady(p); await check(p, `${dn} ${lg} app #${v}`, VW); }
        await c.close();
        if (lg === 'ar') {   // the admin area is Arabic only
          const A = await b.newContext({ ...dev }), ap = await A.newPage(); ap.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(`${dn} admin: ${e.message}`));
          await ap.goto(L + '/admin/'); await ap.fill('#pw', PW); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi', { timeout: 20000 });
          for (const v of await ap.$$eval('.side button[data-v]', (x) => x.map((e) => e.dataset.v))) { await ap.evaluate((v) => document.querySelector(`.side button[data-v="${v}"]`).click(), v); await ap.waitForTimeout(900); await check(ap, `${dn} admin ${v}`, VW); }
          await A.close();
        }
      }
    }
    ok('no script errors', !errs.length, errs.slice(0, 3).join(' | '));
  } finally { await b.close(); }
  if (process.env.JSON) fs.writeFileSync(process.env.JSON, JSON.stringify(found, null, 1));
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
