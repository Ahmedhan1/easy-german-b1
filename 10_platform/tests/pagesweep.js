// Run from 10_platform: node tests/pagesweep.js   (local site on :8788)
// Every page and view, at three sizes (small phone 360×740, tablet 768×1024, laptop 1366×860):
//   - every static page under public/ (read from the folder, so a new page is swept without editing this file)
//   - every student view /app/#<view> (read from the live navigation + views in app.js/learn.js) as a paid and a free student
//   - every admin view /admin/#<view> (the side menu) as the admin
// Checked: HTTP status < 400; no page error and no console error; no horizontal overflow (page wider than the screen);
// every visible button / link / field has an accessible name; every internal link on the public pages answers < 400.
// Clicking every control is clickall.js (4 parts); this test is about reaching and rendering everything at every size.
// Output (OUT/pagesweep.tsv and OUT/controls.tsv): one line per page × size, and one line per control kind per page.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const SIZES = [['phone', 360, 740], ['tablet', 768, 1024], ['laptop', 1366, 860]];
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const PUB = path.join(__dirname, '..', 'public');
// slow parts can run side by side: ONLY=pub|app|admin, SIZE=phone|tablet|laptop (public pages)
// PART=1/5 … 5/5 does the same for qa/run.mjs: phone, tablet, laptop, app, admin
if (/^[1-5]\/5$/.test(process.env.PART || '')) { const i = +process.env.PART[0]; process.env.ONLY = i < 4 ? 'pub' : i === 4 ? 'app' : 'admin'; if (i < 4) process.env.SIZE = ['phone', 'tablet', 'laptop'][i - 1]; }
const ONLY = process.env.ONLY || '', on = (k) => !ONLY || ONLY === k;
const pages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) pages.push('/' + path.relative(PUB, p).replace(/\\/g, '/').replace(/index\.html$/, '')); } })(PUB);
// pages that only make sense with a token in the URL or that redirect by design are opened anyway: they must not break
const rows = [], ctl = [];
const probe = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const name = (e) => (e.getAttribute('aria-label') || e.getAttribute('title') || e.textContent || e.value || e.getAttribute('placeholder') || (e.labels && e.labels[0] && e.labels[0].textContent) || (e.getAttribute('aria-labelledby') && (document.getElementById(e.getAttribute('aria-labelledby')) || {}).textContent) || (e.querySelector('img[alt]') || {}).alt || '').trim();
  const kinds = { button: 'button, [role=button], input[type=button], input[type=submit]', link: 'a[href]', field: 'input:not([type=hidden]):not([type=button]):not([type=submit]), textarea, select', form: 'form' };
  const out = {}; const unnamed = [];
  for (const [k, sel] of Object.entries(kinds)) { const els = [...document.querySelectorAll(sel)].filter(vis); out[k] = els.length; if (k !== 'form') els.forEach((e) => { if (!name(e)) unnamed.push(k + ':' + (e.id ? '#' + e.id : e.className ? '.' + String(e.className).split(' ')[0] : e.tagName)); }); }
  const over = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  // the widest element sticking out (to name the cause in the report)
  let wide = ''; if (over > 1) { let m = 0; for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); if (r.right - window.innerWidth > m && vis(e)) { m = r.right - window.innerWidth; wide = e.tagName.toLowerCase() + (e.id ? '#' + e.id : e.className ? '.' + String(e.className).split(' ')[0] : ''); } } }
  const links = [...document.querySelectorAll('a[href]')].map((a) => a.href).filter((h) => h.startsWith(location.origin) && !h.includes('#'));
  return { out, unnamed: unnamed.slice(0, 8), nUnnamed: unnamed.length, over, wide, links };
};

(async () => {
  const B = await chromium.launch(); const problems = [];
  const visit = async (ctx, url, label, role, size) => {
    const p = await ctx.newPage(), errs = [];
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('pageerror: ' + e.message.slice(0, 120)));
    // GSI_LOGGER «origin is not allowed»: Google's script on 127.0.0.1, not an authorised origin for the client ID (local only)
    p.on('console', (m) => { if (m.type() === 'error' && !/^%c%[do]|GSI_LOGGER.*origin is not allowed|favicon|Turnstile|challenges\.cloudflare|accounts\.google|gsi|ERR_BLOCKED|net::ERR_|Failed to load resource/.test(m.text())) errs.push('console: ' + m.text().slice(0, 120)); });
    let st = 0; try { const r = await p.goto(L + url, { waitUntil: 'load', timeout: 30000 }); st = r ? r.status() : 0; } catch (e) { errs.push('goto: ' + e.message.slice(0, 80)); }
    await p.waitForTimeout(url.includes('#') ? 1800 : 900);
    const pr = await p.evaluate(probe).catch((e) => ({ out: {}, unnamed: [], nUnnamed: 0, over: 0, wide: '', links: [], err: e.message }));
    rows.push([label, size, role, st, errs.length, pr.over > 1 ? pr.over + 'px ' + pr.wide : 0, pr.nUnnamed, (pr.out.button || 0) + (pr.out.link || 0) + (pr.out.field || 0)].join('\t'));
    if (size === 'laptop') for (const k of ['button', 'link', 'field', 'form']) ctl.push([label, role, k, pr.out[k] || 0, k === 'form' ? '' : pr.unnamed.filter((x) => x.startsWith(k + ':')).join(' ')].join('\t'));
    if (st >= 400 && !/\/404\.html$/.test(url)) problems.push(`${label} ${size} ${role}: HTTP ${st}`);
    if (errs.length) problems.push(`${label} ${size} ${role}: ${errs.slice(0, 2).join(' / ')}`);
    if (pr.over > 1) problems.push(`${label} ${size} ${role}: ${pr.over}px wider than the screen (${pr.wide})`);
    if (pr.nUnnamed) problems.push(`${label} ${size} ${role}: ${pr.nUnnamed} control(s) without a name: ${pr.unnamed.join(' ')}`);
    await p.close(); return pr;
  };
  try {
    // 1. public pages, three sizes, as a visitor
    const links = new Set();
    for (const [size, w, h] of on('pub') ? SIZES.filter((x) => !process.env.SIZE || x[0] === process.env.SIZE) : []) { const c = await B.newContext({ viewport: { width: w, height: h } });
      for (const pg of pages) { const pr = await visit(c, pg, pg, 'visitor', size); (pr.links || []).forEach((u) => links.add(u)); }
      await c.close(); }
    if (on('pub')) ok(`public pages: ${pages.length} pages × 3 sizes render without errors, overflow or unnamed controls`, !problems.length, problems.slice(0, 20).join(' | '));
    const dead = [];
    for (const u of links) { const r = await fetch(u, { redirect: 'follow' }).catch(() => ({ status: 0 })); if (r.status >= 400 || r.status === 0) dead.push(u.replace(L, '') + ' ' + r.status); }
    if (on('pub')) ok(`internal links found on the public pages answer (${links.size} distinct)`, !dead.length, dead.slice(0, 20).join(' | '));

    // 2. student views as a paid and a free student
    const before = problems.length; const tag = String(Date.now()).slice(-7);
    const A = await B.newContext(), ap = await A.newPage(); await ap.goto(L + '/robots.txt');
    const adm = (u, o) => ap.evaluate(([u, o]) => fetch(u, o ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) } : {}).then((r) => r.json()), [u, o]);
    await adm('/api/admin/login', { password: ADMIN_PW });
    const studentCtx = async (who, enroll, w, h) => {
      const c = await B.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); await p.goto(L + '/robots.txt');
      const email = `psweep${who}${tag}@example.com`;
      const have = await p.evaluate((e) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: e, password: 'secret123' }) }).then((r) => r.ok), email);
      if (!have) {
        const r = await p.evaluate(([e, ph]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Page', last_name: 'Sweep', phone: ph, email: e, password: 'secret123', lang: 'en' }) }).then((r) => r.json()), [email, '0106' + tag + (enroll ? '1' : '2')]);
        if (!r.ok) throw new Error('register ' + JSON.stringify(r));
        if (enroll) { const list = await adm('/api/admin/students?q=psweep'); const u = (Array.isArray(list) ? list : list.items || list.students || []).find((x) => x.email === email); await adm('/api/admin/students', { id: u.id, action: 'enroll', trainer_id: '', levels: ['A1'], package: 'a1', months: 3, sessions: 0 }); }
      }
      await p.close(); return c;
    };
    // the views: the live navigation of the paid student, plus every view the code defines
    const code = fs.readFileSync(path.join(PUB, 'app', 'app.js'), 'utf8') + fs.readFileSync(path.join(PUB, 'app', 'learn.js'), 'utf8');
    const pc0 = await studentCtx('paid', true, 1366, 860), np = await pc0.newPage(); await np.goto(L + '/app/?lang=en'); await np.waitForTimeout(2500);
    const navViews = await np.evaluate(() => [...new Set([...document.querySelectorAll('[data-v]')].map((b) => b.dataset.v))]);
    await np.close();
    const codeViews = [...new Set([...[...code.matchAll(/\n {4,6}(?:async )?(\w+)\s*\([^)]{0,20}\)\s*\{/g)].map((m) => m[1]), ...[...code.matchAll(/views\.(\w+) = /g)].map((m) => m[1])])].filter((v) => navViews.includes(v) || /^(placement|germany|home|exam|sess|msgs|files|certs|rank|acct|profile|shop|hw|watch|beruf|dict|fun|gram|hear|learn|prep|read|speak|words|write)$/.test(v));
    const views = [...new Set([...navViews, ...codeViews])].filter((v) => !/^(logout)$/.test(v));
    console.log('INFO student views: ' + views.join(' '));
    for (const [size, w, h] of on('app') ? [SIZES[0], SIZES[2]] : []) {
      for (const [who, enroll] of [['paid', true], ['free', false]]) {
        const c = await studentCtx(who, enroll, w, h);
        for (const v of views) await visit(c, '/app/?lang=en#' + v, '/app/#' + v, who, size);
        await c.close();
      }
    }
    if (on('app')) ok(`student app: ${views.length} views × paid/free × phone/laptop render without errors, overflow or unnamed controls`, problems.length === before, problems.slice(before, before + 20).join(' | '));

    // 3. admin views as the admin, phone and laptop
    const b2 = problems.length;
    const av = await ap.evaluate(() => fetch('/admin/').then((r) => r.text())).then((t) => [...new Set([...t.matchAll(/data-v="([\w-]+)"/g)].map((m) => m[1]))]);
    for (const [size, w, h] of on('admin') ? [SIZES[0], SIZES[2]] : []) {
      const c = await B.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); await p.goto(L + '/robots.txt');
      await p.evaluate((pw) => fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: pw }) }), ADMIN_PW); await p.close();
      // the admin panel has no hash routes: open it once and switch views with the side menu, as a person does
      const p2 = await c.newPage(), errs = []; p2.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message.slice(0, 120)));
      p2.on('console', (m) => { if (m.type() === 'error' && !/^%c%[do]|GSI_LOGGER.*origin is not allowed|favicon|Turnstile|challenges\.cloudflare|net::ERR_|Failed to load resource/.test(m.text())) errs.push('console: ' + m.text().slice(0, 120)); });
      await p2.goto(L + '/admin/'); await p2.waitForSelector('.kpi', { timeout: 20000 });
      for (const v of av) {
        const n0 = errs.length; const btn = await p2.$(`.side button[data-v="${v}"]`);
        if (!btn) { problems.push(`/admin/#${v} ${size}: no menu entry`); continue; }
        if (!(await btn.isVisible())) { const m = await p2.$('#mMenu'); if (m && (await m.isVisible())) await m.click().catch(() => {}); }
        await btn.click({ timeout: 8000 }).catch((e) => errs.push('click: ' + e.message.slice(0, 80)));
        await p2.waitForTimeout(1400);
        const pr = await p2.evaluate(probe);
        const shown = await p2.evaluate((v) => { const b = document.querySelector(`.side button[data-v="${v}"]`); return !!b && (b.classList.contains('on') || b.getAttribute('aria-current') === 'page' || b.classList.contains('active')); }, v);
        rows.push(['/admin/#' + v, size, 'admin', 200, errs.length - n0, pr.over > 1 ? pr.over + 'px ' + pr.wide : 0, pr.nUnnamed, (pr.out.button || 0) + (pr.out.link || 0) + (pr.out.field || 0), shown ? 'selected' : 'not selected'].join('\t'));
        if (size === 'laptop') for (const k of ['button', 'link', 'field', 'form']) ctl.push(['/admin/#' + v, 'admin', k, pr.out[k] || 0, k === 'form' ? '' : pr.unnamed.filter((x) => x.startsWith(k + ':')).join(' ')].join('\t'));
        if (errs.length > n0) problems.push(`/admin/#${v} ${size}: ${errs.slice(n0, n0 + 2).join(' / ')}`);
        if (pr.over > 1) problems.push(`/admin/#${v} ${size}: ${pr.over}px wider than the screen (${pr.wide})`);
        if (pr.nUnnamed) problems.push(`/admin/#${v} ${size}: ${pr.nUnnamed} control(s) without a name: ${pr.unnamed.join(' ')}`);
        if (!shown) problems.push(`/admin/#${v} ${size}: the menu entry did not become the current view`);
      }
      await p2.close();
      await c.close();
    }
    ok(`admin: ${av.length} views × phone/laptop render without errors, overflow or unnamed controls`, problems.length === b2, problems.slice(b2, b2 + 20).join(' | '));
    await A.close(); await pc0.close();
  } finally { await B.close(); }
  if (process.env.OUT) { fs.writeFileSync(path.join(process.env.OUT, 'pagesweep.tsv'), '# route\tsize\trole\tstatus\terrors\toverflow\tunnamed\tcontrols\n' + rows.join('\n') + '\n'); fs.writeFileSync(path.join(process.env.OUT, 'controls.tsv'), '# route\trole\tkind\tvisible\tunnamed\n' + ctl.join('\n') + '\n'); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
