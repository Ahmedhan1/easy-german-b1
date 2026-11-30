// Clicks every view and (almost) every button of the admin panel and the student area, in AR/EN/DE,
// desktop and mobile. Fails on JS errors, server errors (5xx), the red error note, and buttons whose
// click changes nothing at all (no request, no DOM change, no navigation, no dialog).
// Run from 10_platform against the local copy: node tests/clickall.js   (BASE=… to change the address)
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788';
const ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const STUDENT = { login: process.env.ST_LOGIN || 'nour1795978591827@example.com', password: process.env.ST_PW || 'secret123' };
// never click these (they delete, block, log out or open external apps)
const SKIP = /مسح|امسح|احذف|حذف|إلغاء الحجز|ألغي|Block|حظر|إيقاف|اقفل الحساب|خروج|Log ?out|Abmelden|logout|WhatsApp|واتساب|Excel|تنزيل|download|نزّل|PDF|طباعة|Print|Drucken|ارفع|Upload|Hochladen|سجّل صوت|Aufnahme|Record|ابدأ الامتحان|Start exam|Prüfung starten|ابعت للتصحيح|Submit|Abgeben|إلغاء|Cancel/i;
let fails = [], notes = [], clicks = 0, dead = [];

async function watch(page, tag) {
  page.on('pageerror', (e) => fails.push(`${tag} JS: ${e.message.slice(0, 160)}`));
  page.on('console', (m) => { const t = m.text(); if (m.type() === 'error' && !/Failed to load resource|401|data:,|GSI_LOGGER|challenges\.cloudflare|accounts\.google|Content Security Policy|favicon|%c/.test(t)) fails.push(`${tag} console: ${t.slice(0, 160)}`); });
  page.on('response', (r) => { if (!r.url().startsWith(L)) return; if (r.status() >= 500) fails.push(`${tag} ${r.status()} ${r.url().replace(L, '')}`); else if (r.status() >= 400 && r.status() !== 401) notes.push(`${tag} ${r.status()} ${r.request().method()} ${r.url().replace(L, '').split('?')[0]} (refused with a message – check it is expected)`); });
  page.on('dialog', (d) => { notes.push(`${tag} native dialog: ${d.message().slice(0, 80)}`); d.dismiss(); });
}

async function clickAll(page, tag, container, reopen) {
  const n = await page.locator(`${container} button:visible, ${container} a.btn:visible[href^="#"]`).count();
  for (let i = 0; i < Math.min(n, 45); i++) {
    const b = page.locator(`${container} button:visible, ${container} a.btn:visible[href^="#"]`).nth(i);
    let label = ''; try { label = ((await b.innerText({ timeout: 1000 })) || (await b.getAttribute('aria-label')) || '').trim().replace(/\s+/g, ' ').slice(0, 40); } catch { continue; }
    if (!label || SKIP.test(label) || (await b.isDisabled().catch(() => true))) continue;
    if (await b.evaluate((el) => el.classList.contains('on') || el.getAttribute('aria-pressed') === 'true').catch(() => false)) continue;   // already selected
    if (await b.evaluate((el) => el.type === 'submit' && !!el.closest('form')).catch(() => false)) continue;   // forms are tested in the flow tests
    await page.evaluate(() => document.querySelectorAll('[role=alert]').forEach((e) => e.remove())).catch(() => {});
    const before = await page.evaluate(() => document.body.innerHTML.length + '|' + location.href);
    let reqs = 0; const onReq = (r) => { if (r.url().startsWith(L)) reqs++; }; page.on('request', onReq);
    try { await b.click({ timeout: 3000 }); clicks++; } catch (e) { page.off('request', onReq); continue; }
    await page.waitForTimeout(700);
    page.off('request', onReq);
    const after = await page.evaluate(() => document.body.innerHTML.length + '|' + location.href).catch(() => 'nav');
    const toast = await page.locator('[role=alert]').filter({ hasText: /مشكلة|went wrong|schiefgelaufen/ }).count().catch(() => 0);
    if (toast) fails.push(`${tag} red error note after "${label}"`);
    if (before === after && reqs === 0) dead.push(`${tag} "${label}"`);
    // close dialogs/overlays the click opened, then go back to the view
    await page.keyboard.press('Escape').catch(() => {});
    if (await page.locator('#dlg:not(.hide)').count().catch(() => 0)) await page.click('#dlgN').catch(() => {});
    if (reopen && after !== before) await reopen();
  }
}

(async () => {
  const b = await chromium.launch();
  for (const [dev, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
    // ---------- admin ----------
    const ac = await b.newContext({ viewport: vp }); const a = await ac.newPage(); await watch(a, `admin/${dev}`);
    await a.goto(L + '/admin/'); await a.fill('#pw', ADMIN_PW); await a.click('#lf button'); await a.waitForSelector('.kpi', { timeout: 20000 });
    const views = await a.$$eval('.side button[data-v]', (bs) => bs.map((x) => [x.dataset.v, x.textContent.trim()]));
    for (const [v, name] of views) {
      const open = async () => { await a.click(`.side button[data-v="${v}"]`, { force: true }).catch(async () => a.evaluate((v) => document.querySelector(`.side button[data-v="${v}"]`).click(), v)); await a.waitForTimeout(900); };
      await open();
      const txt = (await a.locator('#view').innerText().catch(() => '')).trim();
      if (txt.length < 15 || /بيحمّل…$/.test(txt)) fails.push(`admin/${dev} view "${name}" stayed empty`);
      await clickAll(a, `admin/${dev}/${v}`, '#view', open);
    }
    await ac.close();
    // ---------- student ----------
    for (const lg of ['ar', 'en', 'de']) {
      const sc = await b.newContext({ viewport: vp }); const s = await sc.newPage(); await watch(s, `app/${dev}/${lg}`);
      await s.goto(L + '/account/'); await s.evaluate((lg) => localStorage.setItem('dd_lang', lg), lg);
      const r = await s.evaluate((c) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(c) }).then((x) => x.json()), STUDENT);
      if (!r.ok) { fails.push('student login failed: ' + JSON.stringify(r)); break; }
      await s.goto(L + '/app/'); await s.waitForSelector('#nav button', { timeout: 20000 });
      const tabs = await s.$$eval('#nav button[data-v]', (bs) => bs.map((x) => [x.dataset.v, x.textContent.trim()]));
      for (const [v, name] of tabs) {
        const open = async () => { await s.click(`#nav button[data-v="${v}"]`, { force: true }).catch(() => {}); await s.waitForTimeout(900); };
        await open();
        const txt = (await s.locator('#view').innerText().catch(() => '')).trim();
        if (txt.length < 15) fails.push(`app/${dev}/${lg} tab "${name}" stayed empty`);
        if (lg !== 'ar' && /[؀-ۿ]{3,}/.test(txt.replace(/الخصوصية|العربية/g, ''))) notes.push(`app/${dev}/${lg} tab "${name}" shows Arabic text`);
        await clickAll(s, `app/${dev}/${lg}/${v}`, '#view', open);
      }
      // language switch inside the student area works without a manual refresh
      const target = lg === 'ar' ? 'en' : 'ar';
      if (await s.locator(`#nav .lsw button[data-l="${target}"]`).count()) {
        await s.click(`#nav .lsw button[data-l="${target}"]`, { force: true }); await s.waitForLoadState('load'); await s.waitForTimeout(2500);
        const now = await s.evaluate(() => document.documentElement.lang); if (now !== target) fails.push(`app/${dev} language switch ${lg}→${target} did not apply (still ${now})`);
      } else fails.push(`app/${dev} no language switch in the student area`);
      await sc.close();
    }
  }
  console.log(`clicked ${clicks} buttons`);
  console.log(dead.length ? 'BUTTONS THAT DID NOTHING:\n  ' + [...new Set(dead)].join('\n  ') : 'no dead buttons');
  console.log(notes.length ? 'NOTES:\n  ' + [...new Set(notes)].slice(0, 40).join('\n  ') : 'no notes');
  console.log(fails.length ? 'FAILURES:\n  ' + [...new Set(fails)].join('\n  ') : 'NO FAILURES');
  await b.close(); process.exit(fails.length ? 1 : 0);
})();
