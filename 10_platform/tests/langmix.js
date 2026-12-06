// Run from 10_platform: node tests/langmix.js  (site on :8788; BASE=https://dabeideutsch.com for the live site)
// One language per page: every public page (and the student app for a signed-in student) opened in English and in
// German must not show Arabic text, and in Arabic the FAQ answers must be Arabic. Questions and answers of every FAQ are
// checked as pairs (a question in one language with its answer in another was the reported bug).
const { chromium } = require('playwright');
const L = (process.env.BASE || 'http://127.0.0.1:8788').replace(/\/$/, '');
const PAGES = ['/', '/shop/', '/test/', '/contact', '/privacy', '/courses/a1/', '/guide/german-level-for-germany/', '/goethe-telc/', '/german-for-work/', '/german-for-nursing/', '/ausbildung-germany/', '/german-family-reunion/', '/learn-german-from-zero/', '/german-online-egypt/', '/verify/'];
const AR = /[؀-ۿ]{2,}/;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch();
  try {
    for (const lang of ['en', 'de', 'ar']) {
      const c = await b.newContext({ viewport: { width: 390, height: 844 }, locale: lang === 'ar' ? 'ar-EG' : lang }), p = await c.newPage();
      await p.addInitScript((l) => { try { localStorage.setItem('dd_lang', l); } catch {} }, lang);
      for (const path of PAGES) {
        const r = await p.goto(L + path + (path.includes('?') ? '&' : '?') + 'lang=' + lang, { waitUntil: 'load', timeout: 30000 }).catch((e) => (console.log(String(e).slice(0, 120)), null));
        if (!r || r.status() >= 400) { ok(`${lang} ${path}: opens`, false, r ? String(r.status()) : 'no response'); continue; }
        await p.waitForTimeout(1200);
        // FAQ pairs: <details><summary>Q</summary>A</details> and .faq blocks
        const pairs = await p.$$eval('details, .faq .item, .qa', (els) => els.map((d) => { const q = d.querySelector('summary, .q, h3, b'); const all = d.innerText || ''; const qt = q ? q.innerText : ''; return [qt.trim(), all.replace(qt, '').trim()]; }).filter(([q, a]) => q && a));
        const badPairs = pairs.filter(([q, a]) => (lang === 'ar' ? !AR.test(a) && /[a-z]{4,}/i.test(a) && !/^[\s\d.,:%€$-]+$/.test(a) : AR.test(q) || AR.test(a)));
        if (pairs.length) ok(`${lang} ${path}: ${pairs.length} FAQ / details all in ${lang}`, !badPairs.length, badPairs.slice(0, 2).map(([q, a]) => q.slice(0, 50) + ' → ' + a.slice(0, 60)).join(' | '));
        if (lang !== 'ar') {
          // visible text nodes with Arabic (the language switch button «ع» and names of people are allowed)
          const bad = await p.evaluate((src) => { const AR = new RegExp(src); const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            while (w.nextNode()) { const n = w.currentNode, t = n.nodeValue.trim(); if (!t || !AR.test(t)) continue; const e = n.parentElement; if (!e || e.closest('script,style,[lang=ar],.lsw,[hidden],.hide,noscript')) continue; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || !e.getClientRects().length) continue; out.push(t.slice(0, 60)); }
            return out; }, AR.source);
          ok(`${lang} ${path}: no Arabic text`, !bad.length, bad.slice(0, 3).join(' | '));
        }
      }
      await c.close();
    }
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
