// Run from 10_platform: BASE=http://127.0.0.1:8788 node tests/audit2.js  (see tests/README.md)
const __P = require('path'), __OS = require('os'), __FX = __P.join(__dirname, 'fixtures'), __OUT = process.env.OUT || __OS.tmpdir();
// Full UI audit: every public page, every student and admin view, 3 languages, desktop + phone.
// Fails on: JS errors, CSP blocks, missing i18n keys, horizontal overflow, Arabic left in EN/DE, raw key-like text.
const { chromium, devices } = require('playwright');
const L = process.env.BASE || (process.env.BASE || 'http://127.0.0.1:8788'), ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const PUBLIC = ['/', '/test/', '/contact', '/account/', '/courses/a1/', '/courses/b1/', '/goethe-telc/', '/german-for-work/', '/german-online-egypt/', '/guide/german-level-for-germany/', '/guide/how-long-to-learn-german/', '/german-for-nursing/', '/ausbildung-germany/', '/german-family-reunion/', '/learn-german-from-zero/', '/guide/egypt-germany-official-route/', '/guide/ausbildung-paths-curricula/', '/guide/german-job-ads/', '/guide/free-german-resources/', '/privacy', '/verify/', '/does-not-exist', '/account/reset/?t=' + 'a'.repeat(64)];
// Google sign-in refuses localhost as origin: expected on a local copy, still an issue on a real address
const LOCAL = /\/\/(127\.0\.0\.1|localhost)[:/]/.test(L + '/');
const INIT = () => { window.__csp = []; document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI)); };
const CHECK = (lg) => { const W = document.documentElement.clientWidth, out = { overflow: document.documentElement.scrollWidth - W, ar: [], raw: [], miss: (window.__i18nMiss || []).slice(), csp: (window.__csp || []).slice() };
  const forced = document.documentElement.dataset.forceLang, adm = location.pathname.startsWith('/admin');
  for (const e of document.querySelectorAll('body *')) { if (e.children.length || !e.offsetParent) continue; const t = (e.textContent || '').trim(); if (!t) continue;
    if (/^(?:[a-z]{1,8}_[a-z0-9_]+|[a-z]\d[a-z]?|w\dt)$/.test(t) && !e.closest('code,.de,[lang=de]')) out.raw.push(t);
    if (lg !== 'ar' && !forced && !adm && /[؀-ۿ]{2,}/.test(t) && !e.closest('[lang=ar],.logo,footer .bottom,.langsw,[dir=rtl],option,.coach .m.u,.aibox,.aimini,.wtext,.chat,#chat,.m') && !/الخصوصية|أنا معاكم|العربية/.test(t)) out.ar.push(t.slice(0, 40)); }
  // public pages never say AI (the trainers and sessions are people; the instant correction is just called instant)
  if (!adm) { const tx = (document.title + ' ' + (document.querySelector('meta[name=description]') || {}).content + ' ' + document.body.innerText); out.aiw = (tx.match(/\bAI\b|\bA\.I\.|ذكاء اصطناعي|الذكاء الاصطناعي|مدرّب ذكي|مدرب ذكي|ChatGPT|\bKI\b|künstliche Intelligenz|artificial intelligence/gi) || []); } else out.aiw = [];
  out.ar = [...new Set(out.ar)].slice(0, 5); out.raw = [...new Set(out.raw)].slice(0, 8); return out; };
(async () => { await require('./fixture').ensureStudent(L, ADMIN_PW);
  const b = await chromium.launch(); const issues = []; let n = 0;
  const visit = async (c, name, lg, fn) => {
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('JS: ' + e.message.slice(0, 120)));
    p.on('console', (m) => { const u = (m.location() || {}).url || ''; if (m.type() === 'error' && !(LOCAL && /GSI_LOGGER.*origin is not allowed/.test(m.text())) && !/challenges\.cloudflare|accounts\.google|youtube|favicon|401|403|404|429|ERR_/.test(u + m.text())) errs.push('console: ' + m.text().slice(0, 140)); });
    try { await fn(p); await p.waitForTimeout(600); const r = await p.evaluate(CHECK, lg); n++;
      const bad = [r.overflow > 1 && `overflowX ${r.overflow}px`, r.miss.length && `MISSING KEYS ${r.miss.join(',')}`, r.raw.length && `RAW TEXT ${r.raw.join(',')}`, r.csp.length && `CSP ${r.csp.join(' | ')}`, r.ar.length && `arabic ${r.ar.join(' | ')}`, r.aiw.length && `AI WORDING ${[...new Set(r.aiw)].join(',')}`, ...errs].filter(Boolean);
      if (bad.length) issues.push(`${name}: ${bad.join('; ')}`);
    } catch (e) { issues.push(`${name}: FAILED ${e.message.slice(0, 140)}`); }
    await p.close(); };
  for (const [dn, dev] of [['desk', { viewport: { width: 1366, height: 860 } }], ['mob', devices['iPhone 13']]]) {
    for (const lg of ['ar', 'en', 'de']) {
      const c = await b.newContext({ ...dev }); await c.addInitScript(INIT);
      await c.addInitScript((l) => { try { localStorage.setItem('dd_lang', l); localStorage.setItem('dd_test_skip', '1'); sessionStorage.setItem('dd_wl', '1'); } catch {} }, lg);
      for (const pg of PUBLIC) await visit(c, `${dn}/${lg}${pg}`, lg, async (p) => { await p.goto(L + pg, { waitUntil: 'load' }); await p.waitForTimeout(1200); });
      // logged-in student: every dashboard view, the free chapter, certificate
      const p0 = await c.newPage(); await p0.goto(L + '/account/'); await p0.evaluate(() => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: 'nour1795978591827@example.com', password: 'secret123' }) })); await p0.close();
      for (const v of ['home', 'placement', 'hw', 'exam', 'sess', 'msgs', 'files', 'certs', 'rank', 'acct']) await visit(c, `${dn}/${lg}/app#${v}`, lg, async (p) => { await p.goto(L + '/app/');
        // phones show a bottom bar and keep the other destinations in the «Menu» sheet (appnav.js): open it like a person would
        await p.waitForSelector('#nav button[data-v]:visible, #bnav [data-menu]:visible');
        if (await p.isVisible(`#nav button[data-v="${v}"]`)) await p.click(`#nav button[data-v="${v}"]`, { force: true });
        else { await p.click('#bnav [data-menu]'); await p.click(`#nav button[data-v="${v}"]`); } await p.waitForTimeout(900); });
      for (const t of ['/trial/', '/trial/#k1/video', '/trial/#k1/grammatik', '/trial/shadowing', '/trial/homework', '/cert/?id=DD-A1-LCEL-EP', '/verify/?id=DD-A1-LCEL-EP']) await visit(c, `${dn}/${lg}${t}`, lg, async (p) => { await p.goto(L + t, { waitUntil: 'load' }); await p.waitForTimeout(1500); });
      await c.close();
    }
  }
  // admin: every view (Arabic UI)
  const ca = await b.newContext({ viewport: { width: 1366, height: 860 } }); await ca.addInitScript(INIT);
  const pa = await ca.newPage(); await pa.goto(L + '/admin/'); await pa.waitForSelector('#pw', { state: 'visible' }); await pa.fill('#pw', ADMIN_PW); await pa.click('#lf button'); await pa.waitForSelector('.kpi', { timeout: 20000 });
  const views = await pa.$$eval('.side button[data-v]', (e) => e.map((x) => x.dataset.v)); await pa.close();
  for (const v of views) await visit(ca, `admin#${v}`, 'ar', async (p) => { await p.goto(L + '/admin/'); await p.waitForSelector('.kpi'); await p.click(`.side button[data-v="${v}"]`); await p.waitForTimeout(1200); });
  await ca.close(); await b.close();
  console.log(`checked ${n} page views`); console.log(issues.length ? issues.join('\n') : 'NO ISSUES');
})();
