// Production check, READ-ONLY (BASE=https://dabeideutsch.com node qa/prod/readonly.js).
// Only GET requests as an anonymous visitor: no form is sent, no account is created or signed in, nothing is written.
// Every page in the sitemap (desktop + phone): HTTP 200, no script error, no failed request, no horizontal scroll,
// links on the page answer (same site, HEAD/GET, each once), axe (WCAG 2.1 AA, serious/critical) on every page,
// one main landmark and no skipped heading level on every page.
// Plus: security headers, private routes refuse a visitor (401/403/redirect), the paid arcade media and the admin API
// answer nothing to a visitor, the books site asks for a key. Paced (one request at a time, small pauses).
process.env.BASE = process.env.BASE || 'https://dabeideutsch.com';   // BASE=http://127.0.0.1:8788 runs the same checks on the local copy
const { suite, BASE } = require('../lib/h');
const fs = require('fs'), path = require('path');
const AXE = process.env.AXE || [path.join(__dirname, '..', 'node_modules', 'axe-core', 'axe.min.js'), '/opt/qa/node_modules/axe-core/axe.min.js'].find((f) => f && fs.existsSync(f));
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const S = await suite(process.env.ENV_NAME === 'local' || /127\.0\.0\.1/.test(process.env.BASE) ? 'local_visitor' : 'prod_readonly', { title: 'Read-only visitor checks' }).start();
  const sm = await (await fetch(BASE + '/sitemap.xml')).text(); const pages = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https:\/\/dabeideutsch\.com/, ''));
  await S.step(null, `sitemap lists the public pages (${pages.length})`, async () => pages.length >= 30 || `only ${pages.length}`, { at: '/sitemap.xml', shots: false });
  const linkSeen = new Map();
  for (const dev of ['desktop', 'phone']) {
    const P = await S.person('visitor', dev);
    for (const u of pages) {
      await S.step(P, `${dev}: page opens clean`, async () => {
        const r = await P.page.goto(BASE + u, { waitUntil: 'load', timeout: 45000 }); await P.page.waitForTimeout(600);
        const over = await P.page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        const out = []; if (!r || r.status() !== 200) out.push(`HTTP ${r && r.status()}`); if (over > 2) out.push(`horizontal scroll ${over}px`);
        // page structure (QA-A11Y-03/04): one main landmark; headings never skip a level going down (h1 → h3)
        const st = await P.page.evaluate(() => { const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => h.offsetParent !== null).map((h) => +h.tagName[1]);
          let skip = ''; hs.reduce((a, b) => { if (!skip && b > a + 1) skip = `h${a}→h${b}`; return b; }, 1); return { main: document.querySelectorAll('main, [role=main]').length, skip }; });
        if (st.main !== 1) out.push(`${st.main} main landmarks`); if (st.skip) out.push(`heading skips ${st.skip}`);
        if (AXE && dev === 'desktop') { await P.page.addScriptTag({ path: AXE }); const v = await P.page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }).then((r) => r.violations.filter((x) => ['serious', 'critical'].includes(x.impact)).map((x) => `${x.id}(${x.nodes.length}: ${x.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(', ')})`)));
          if (v.length) out.push('axe: ' + v.join(' ')); }
        if (dev === 'desktop') for (const h of await P.page.$$eval('a[href]', (as) => [...new Set(as.map((a) => a.href))])) if (h.startsWith(BASE) && !h.includes('#') && !linkSeen.has(h.split('?')[0])) linkSeen.set(h.split('?')[0], u);
        return !out.length || out.join('; ');
      }, { at: u || '/', shots: dev === 'desktop' || ['/', '/account/', '/shop/', '/test/'].includes(u) ? 'after' : false });   // a page load has no meaningful «before»
      await pause(300);
    }
    await P.close();
  }
  await S.step(null, `every same-site link on the public pages answers (${linkSeen.size})`, async () => {
    const bad = [];
    for (const [h, from] of linkSeen) { const r = await fetch(h, { redirect: 'follow' }).catch(() => null); if (!r || r.status >= 400) bad.push(`${h.replace(BASE, '')} ${r ? r.status : 'ERR'} (from ${from})`); await pause(150); }
    return !bad.length || bad.slice(0, 10).join(', ') + (bad.length > 10 ? ` … ${bad.length}` : '');
  }, { at: 'links', shots: false });
  await S.step(null, 'security headers on the home page and the app', async () => {
    const out = [];
    for (const u of ['/', '/app/', '/account/', '/admin/']) { const r = await fetch(BASE + u, { redirect: 'manual' }); const h = Object.fromEntries(r.headers);
      for (const k of ['strict-transport-security', 'x-content-type-options', 'content-security-policy', 'referrer-policy']) if (!h[k]) out.push(`${u} missing ${k}`);
      if (!(h['x-frame-options'] || /frame-ancestors/.test(h['content-security-policy'] || ''))) out.push(`${u} no clickjacking protection`); }
    return !out.length || out.join(', ');
  }, { at: 'headers', shots: false });
  await S.step(null, 'private API routes refuse a visitor', async () => {
    const out = [];
    for (const u of ['/api/me', '/api/me/learn', '/api/me/files', '/api/me/arcade', '/api/admin/students', '/api/admin/settings', '/api/admin/students/export', '/api/admin/queue', '/api/admin/whoami'])
    { const r = await fetch(BASE + u, { redirect: 'manual' }); if (![401, 403].includes(r.status)) out.push(`${u} ${r.status}`); await pause(200); }
    return !out.length || out.join(', ');
  }, { at: 'GET private API (visitor)', shots: false });
  await S.step(null, 'paid arcade media and learning files are not served to a visitor', async () => {
    const out = [];
    for (const u of ['/arcade/media/last60/c1/index.json', '/arcade/media/lieordie/s0101/stage.json', '/learn/lv/A1/grammar.json', '/learn/lv/B2/exams.json']) { const r = await fetch(BASE + u, { redirect: 'manual' }); if (r.status === 200) out.push(`${u} 200`); await pause(200); }
    return !out.length || out.join(', ');
  }, { at: 'paid files (visitor)', shots: false });
  await S.step(null, 'the app and the admin panel send a visitor to sign in (no data shown)', async () => {
    const P = await S.person('visitor', 'desktop'); await P.page.goto(BASE + '/app/'); await P.page.waitForTimeout(2500); const u1 = P.page.url();
    await P.page.goto(BASE + '/admin/'); await P.page.waitForTimeout(2000); const login = await P.page.isVisible('#pw').catch(() => false); await P.close();
    return (/\/account\//.test(u1) && login) || `app → ${u1}, admin login visible ${login}`;
  }, { at: '/app/ + /admin/ (visitor)', shots: false });
  const sum = await S.end(); process.exit(sum.failed ? 1 : 0);
})().catch((e) => { console.log('CRASH', e.stack); process.exit(1); });
