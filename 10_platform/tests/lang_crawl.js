// Run from 10_platform: node tests/lang_crawl.js   (BASE=… for another site; read-only: GET pages as a guest only)
// Every public page from the sitemap, opened by a visitor who chose English, German or Arabic: the page must be in that
// language (or offer its own version in that language), must not throw script errors, must not load broken files, and
// its internal links must not lead to a missing page. Writes a TSV report to OUT (default: stdout summary only).
const { chromium } = require('playwright'); const fs = require('fs');
const B = (process.env.BASE || 'http://127.0.0.1:8788').replace(/\/$/, ''), OUT = process.env.OUT || '';
const LANGS = (process.env.LANGS || 'en,de,ar').split(',');
const TABS = +process.env.TABS || 4;
let pass = 0, fail = 0; const rows = [];
const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c || process.env.VERBOSE) console.log((c ? 'PASS ' : 'FAIL ') + n + (x && !c ? ' — ' + x : '')); return c; };
const AR = /[؀-ۿ]/g, LAT = /[A-Za-zÄÖÜäöüß]/g;

(async () => {
  const sm = await (await fetch(B + '/sitemap.xml')).text();
  let urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  urls = [...new Set(['/', ...urls])];
  const br = await chromium.launch();
  const linkStatus = new Map();
  for (const lang of LANGS) {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, locale: lang === 'ar' ? 'ar-EG' : lang });
    await ctx.addInitScript((l) => { try { if (!sessionStorage.getItem('lc')) { localStorage.setItem('dd_lang', l); sessionStorage.setItem('lc', '1'); } } catch {} }, lang);
    if (/127\.0\.0\.1|localhost/.test(B)) await ctx.route((u) => !u.href.startsWith(B) || u.pathname === '/api/activity', (r) => r.request().url().startsWith(B) ? r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }) : r.abort());   // locally: other hosts hang in the sandbox, and the visit counter allows few calls a minute
    const todo = [...urls], one = async (u) => {
      const p = await ctx.newPage(); const errs = [], bad = [];
      p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message.slice(0, 120)));
      // ignored: the guest sign-in check (401 /api/me) and Cloudflare's security-check widget, which logs styled noise and cannot reach its server from a sandbox
      const noise = (t) => /^%c/.test(t) || /status of 401/.test(t) || (/127\.0\.0\.1|localhost/.test(B) && /GSI_LOGGER|status of 403|ERR_TUNNEL_CONNECTION_FAILED|ERR_FAILED/.test(t));   // locally Google sign-in refuses the 127.0.0.1 origin, and the sandbox cannot reach Google and the security check
      p.on('console', (m) => { if (m.type() === 'error' && !noise(m.text())) errs.push('console: ' + m.text().slice(0, 120)); });
      p.on('response', (r) => { const s = r.status(); if (s >= 400 && r.url().startsWith(B) && !(s === 401 && /\/api\/me$/.test(new URL(r.url()).pathname))) bad.push(s + ' ' + new URL(r.url()).pathname); });
      let final = u, arShare = 0;
      try {
        await p.goto(B + u, { waitUntil: 'load', timeout: 30000 });
        await p.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(400);
        final = new URL(p.url()).pathname;
        const txt = await p.evaluate((ar) => { const c = document.body.cloneNode(true); c.querySelectorAll('script,style,.lang-note,[aria-hidden=true],' + (ar ? 'bdi[lang=de]' : '[lang=ar]')).forEach((x) => x.remove()); return c.innerText; }, lang === 'ar');   // German examples marked as German are not the page's language
        const a = (txt.match(AR) || []).length, l = (txt.match(LAT) || []).length; arShare = a / Math.max(1, a + l);
        const links = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h.startsWith('/') && !h.startsWith('//')));
        for (const h of links) { const k = h.split('#')[0].split('?')[0] || '/'; if (!linkStatus.has(k)) linkStatus.set(k, { from: u, s: null }); }
      } catch (e) { errs.push('load: ' + e.message.slice(0, 100)); }
      const own = await p.evaluate(() => !!document.getElementById('english')).catch(() => false);   // a page with its own English summary (privacy)
      const wrong = lang === 'ar' ? arShare < 0.5 : arShare > 0.2 && !own;
      ok(`${lang} ${u}: shown in the chosen language`, !wrong, `${Math.round(arShare * 100)}% Arabic letters${final !== u ? ' (now at ' + final + ')' : ''}`);
      ok(`${lang} ${u}: no script errors`, !errs.length, errs.slice(0, 2).join(' | '));
      ok(`${lang} ${u}: no broken files`, !bad.length, bad.slice(0, 3).join(', '));
      rows.push([lang, u, final, Math.round(arShare * 100), errs.length, bad.length, errs.slice(0, 2).join(' | ').replace(/\t/g, ' '), bad.slice(0, 3).join(',')].join('\t'));
      await p.close();
    };
    await Promise.all([...Array(TABS)].map(async () => { while (todo.length) await one(todo.shift()); }));   // several pages at a time
    await ctx.close();
  }
  // internal links: every one answers (no 404/500)
  for (const [k, v] of linkStatus) {
    if (/^\/(api|admin|cdn-cgi)\//.test(k)) continue;
    let s = 0; try { s = (await fetch(B + k, { redirect: 'manual' })).status; } catch {}
    ok(`link ${k} (from ${v.from}) answers`, s && s < 400, String(s));
    if (!(s && s < 400)) rows.push(['link', k, v.from, '', '', s, '', ''].join('\t'));
  }
  await br.close();
  if (OUT) fs.writeFileSync(fs.existsSync(OUT) && fs.statSync(OUT).isDirectory() ? OUT + '/lang_crawl.tsv' : OUT,   // full_check passes its report folder
    'lang\tpage\tlanded on\tArabic %\tscript errors\tbroken files\terrors\tfiles\n' + rows.join('\n') + '\n');
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
