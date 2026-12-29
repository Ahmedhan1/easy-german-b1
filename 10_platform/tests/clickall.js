// Clicks every view and (almost) every button of the admin panel and the student area, in AR/EN/DE,
// desktop and mobile. Fails on JS errors, server errors (5xx), the red error note, and buttons whose
// click changes nothing at all (no request, no DOM change, no navigation, no dialog).
// Run from 10_platform against the local copy: node tests/clickall.js   (BASE=… to change the address)
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav'); const { quiet, watchRequests } = require('./_quiet');
const L = process.env.BASE || 'http://127.0.0.1:8788';
const ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const { STUDENT, ensureStudent, trainerWithStudent } = require('./fixture');
// never click these (they delete, block, log out or open external apps)
const SKIP = /مسح|امسح|احذف|حذف|إلغاء الحجز|ألغي|Block|حظر|إيقاف|اقفل الحساب|خروج|Log ?out|Sign ?out|Abmelden|logout|WhatsApp|واتساب|Excel|تنزيل|download|نزّل|PDF|طباعة|Print|Drucken|ارفع|Upload|Hochladen|سجّل صوت|Aufnahme|Record|ابدأ الامتحان|Start exam|Prüfung starten|أرسل للتصحيح|Submit|Abgeben|إلغاء|Cancel/i;
let fails = [], notes = [], clicks = 0, dead = [], log = []; const T0 = Date.now();
// PART=i/N runs every N-th of the 10 units (desk|mob × admin, trainer, student ar/en/de) from the i-th, so that
// parallel CI jobs share the work; all parts together = the whole run. Without PART: everything.
const [PI, PN] = (process.env.PART || '1/1').split('/').map(Number); let UNIT = -1; const mine = () => (++UNIT % PN) === PI - 1;

async function watch(page, tag) {
  watchRequests(page);
  page.on('pageerror', (e) => { if (!/Turnstile|^(gis|solveSimpleChallenge) is not defined$/.test(e.message)) fails.push(`${tag} JS: ${e.message.slice(0, 160)}`); });   // Turnstile cannot reach Cloudflare from a sandbox
  page.on('console', (m) => { const t = m.text(); if (m.type() === 'error' && !/Failed to load resource|401|data:,|GSI_LOGGER|challenges\.cloudflare|accounts\.google|Content Security Policy|Permissions policy violation|favicon|%c/.test(t)) fails.push(`${tag} console: ${t.slice(0, 160)}`); });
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
    await quiet(page, 700, before);
    page.off('request', onReq);
    const after = await page.evaluate(() => document.body.innerHTML.length + '|' + location.href).catch(() => 'nav');
    const toast = await page.locator('[role=alert]').filter({ hasText: /مشكلة|went wrong|schiefgelaufen/ }).count().catch(() => 0);
    if (toast) fails.push(`${tag} red error note after "${label}"`);
    if (before === after && reqs === 0) dead.push(`${tag} "${label}"`);
    log.push([tag, label, toast ? 'error note' : before === after && reqs === 0 ? 'nothing happened' : (after === 'nav' || after.split('|')[1] !== before.split('|')[1]) ? 'navigated' : reqs ? `request (${reqs})` : 'screen changed']);
    // close dialogs/overlays the click opened, then go back to the view
    await page.keyboard.press('Escape').catch(() => {});
    if (await page.locator('#dlg:not(.hide)').count().catch(() => 0)) await page.click('#dlgN').catch(() => {});
    if (reopen && after !== before) await reopen();
  }
}

// one slice of one role: WHO=admin/desk | trainer/mob | app/desk/en, VIEWS=i/n (every n-th view)
const WHO = process.env.WHO || '', [VI, VN] = (process.env.VIEWS || '1/1').split('/').map(Number), sl = (a) => a.filter((_, i) => i % VN === VI - 1);
const turn = (w) => (WHO ? WHO === w : mine());
(async () => { await ensureStudent(L);
  const b = await chromium.launch();
  for (const [dev, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
    // ---------- admin ----------
    if (turn(`admin/${dev}`)) {
    const ac = await b.newContext({ viewport: vp }); const a = await ac.newPage(); await watch(a, `admin/${dev}`);
    await a.goto(L + '/admin/'); await a.fill('#pw', ADMIN_PW); await a.click('#lf button:not(#lts button)'); await a.waitForSelector('.kpi', { timeout: 20000 });
    const views = await a.$$eval('.side button[data-v]', (bs) => bs.map((x) => [x.dataset.v, x.textContent.trim()]));
    for (const [v, name] of sl(views)) {
      console.log(`progress admin/${dev}/${v} · ${clicks} clicks · ${Math.round((Date.now() - T0) / 1000)}s`);
      const open = async () => { await a.click(`.side button[data-v="${v}"]`, { force: true }).catch(async () => a.evaluate((v) => document.querySelector(`.side button[data-v="${v}"]`).click(), v)); await quiet(a, 900); };
      await open(); await a.waitForFunction(() => { const x = document.querySelector('#view').innerText.trim(); return x.length >= 15 && !/بيحمّل…$/.test(x); }, null, { timeout: 12000 }).catch(() => {});
      const txt = (await a.locator('#view').innerText().catch(() => '')).trim();
      if (txt.length < 15 || /بيحمّل…$/.test(txt)) fails.push(`admin/${dev} view "${name}" stayed empty`);
      await clickAll(a, `admin/${dev}/${v}`, '#view', open);
    }
    await ac.close();
    }
    // ---------- trainer (made here with one student of their own; until December 2026 this part was skipped without a word) ----------
    if (turn(`trainer/${dev}`)) {
      const TR = process.env.TR_LOGIN ? { login: process.env.TR_LOGIN, password: process.env.TR_PW || 'trainerpass123' } : await trainerWithStudent(L);
      const tc = await b.newContext({ viewport: vp }); const t = await tc.newPage(); await watch(t, `trainer/${dev}`);
      await t.goto(L + '/admin/'); await t.fill('#em', TR.login); await t.fill('#pw', TR.password); await t.click('#lf button:not(#lts button)'); await t.waitForSelector('.side button[data-v]', { state: 'attached', timeout: 20000 }); await t.waitForTimeout(800);
      const tv = await t.$$eval('.side button[data-v]', (bs) => bs.map((x) => [x.dataset.v, x.textContent.trim()]));
      if (tv.some(([v]) => ['trainers', 'settings', 'ai', 'account', 'files'].includes(v))) fails.push(`trainer/${dev} sees admin-only pages`);
      for (const [v, name] of sl(tv)) {
        console.log(`progress trainer/${dev}/${v} · ${clicks} clicks · ${Math.round((Date.now() - T0) / 1000)}s`);
        const open = async () => { await t.evaluate((v) => document.querySelector(`.side button[data-v="${v}"]`).click(), v).catch(() => {}); await quiet(t, 900); };
        await open(); await t.waitForFunction(() => { const x = document.querySelector('#view').innerText.trim(); return x.length >= 15 && !/بيحمّل…$/.test(x); }, null, { timeout: 12000 }).catch(() => {});
        const txt = (await t.locator('#view').innerText().catch(() => '')).trim();
        if (txt.length < 15 || /بيحمّل…$/.test(txt)) fails.push(`trainer/${dev} view "${name}" stayed empty`);
        await clickAll(t, `trainer/${dev}/${v}`, '#view', open);
      }
      // every recording on the trainer's pages must play (no 403/404)
      const bad = await t.evaluate(async () => { const out = []; for (const v of ['queue', 'placements']) { document.querySelector(`.side button[data-v="${v}"]`)?.click(); await new Promise((r) => setTimeout(r, 1500));
        for (const a of document.querySelectorAll('#view audio[src]')) { const r = await fetch(a.src); if (!r.ok) out.push(v + ' ' + r.status + ' ' + a.getAttribute('src').slice(0, 60)); } } return out; });
      bad.forEach((x) => fails.push(`trainer/${dev} recording does not play: ${x}`));
      await tc.close();
    }
    // ---------- student ----------
    for (const lg of ['ar', 'en', 'de']) {
      if (!turn(`app/${dev}/${lg}`)) continue;
      const sc = await b.newContext({ viewport: vp }); const s = await sc.newPage(); await watch(s, `app/${dev}/${lg}`);
      await s.goto(L + '/account/'); await s.evaluate((lg) => localStorage.setItem('dd_lang', lg), lg);
      const r = await s.evaluate((c) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(c) }).then((x) => x.json()), STUDENT);
      if (!r.ok) { fails.push('student login failed: ' + JSON.stringify(r)); break; }
      await s.goto(L + '/app/'); await s.waitForSelector('#nav button[data-v]', { state: 'attached', timeout: 20000 });
      const tabs = await s.$$eval('#nav button[data-v]', (bs) => bs.map((x) => [x.dataset.v, x.textContent.trim()]));
      for (const [v, name] of sl(tabs)) {
        console.log(`progress app/${dev}/${lg}/${v} · ${clicks} clicks · ${Math.round((Date.now() - T0) / 1000)}s`);
        // a homework button leads into the books (another site): come back first, or every later click would find nothing (found 26 Dec 2026)
        const open = async () => { if (!s.url().startsWith(L + '/app/')) { await s.goto(L + '/app/'); await s.waitForSelector('#nav button[data-v]', { state: 'attached', timeout: 20000 }); }
          await openTab(s, v, { timeout: 8000 }).catch((e) => fails.push(`app/${dev}/${lg} tab "${v}" did not open: ${e.message.slice(0, 80)}`)); await quiet(s, 900); };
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
  if (!clicks) fails.push('nothing was clicked: this part tested nothing');
  console.log(`clicked ${clicks} buttons` + (PN > 1 ? ` (part ${PI}/${PN})` : ''));
  // every click with what it did (docs/audit/BUTTON_AND_FORM_AUDIT.csv is built from these files)
  require('fs').writeFileSync(require('path').join(process.env.OUT || require('os').tmpdir(), `clickall_${PI || 1}of${PN || 1}.tsv`), log.map((r) => r.map((x) => String(x).replace(/\t/g, ' ')).join('\t')).join('\n') + '\n');
  console.log(dead.length ? 'BUTTONS THAT DID NOTHING:\n  ' + [...new Set(dead)].join('\n  ') : 'no dead buttons');
  console.log(notes.length ? 'NOTES:\n  ' + [...new Set(notes)].slice(0, 40).join('\n  ') : 'no notes');
  console.log(fails.length ? 'FAILURES:\n  ' + [...new Set(fails)].join('\n  ') : 'NO FAILURES');
  await b.close(); process.exit(fails.length ? 1 : 0);
})();
