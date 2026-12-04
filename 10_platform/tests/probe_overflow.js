// Run from 10_platform: node tests/probe_overflow.js [font]  – lists what sticks out on a 360 px phone (app home, trial).
// The font argument (default "DejaVu Sans") replaces every font, to see what happens on machines with wider fonts.
const { chromium } = require('playwright');
const { STUDENT, ensureStudent } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', FONT = process.argv[2] || 'DejaVu Sans';
(async () => {
  await ensureStudent(L);
  const b = await chromium.launch();
  for (const lg of ['ar', 'en']) {
    const c = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, locale: lg });
    await c.addInitScript((a) => { try { localStorage.setItem('lang', a.lg); localStorage.setItem('dd_lang', a.lg); } catch (e) {}
      document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = `*{font-family:"${a.f}" !important}`; document.head.appendChild(s); }); }, { lg, f: FONT });
    const p = await c.newPage();
    await p.goto(L + '/account/'); await p.evaluate(async (s) => fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ login: s.login, password: s.password }) }), STUDENT);
    for (const u of ['/app/', '/trial/']) {
      await p.goto(L + u, { waitUntil: 'load' }); await p.waitForTimeout(2000);
      const r = await p.evaluate(() => {
        const W = document.documentElement.clientWidth, out = [];
        for (const e of document.querySelectorAll('body *')) {
          if (e.closest('.navtabs') || getComputedStyle(e).position === 'fixed') continue;
          const b = e.getBoundingClientRect(); if (!b.width) continue;
          // a culprit is wider than the screen, or reaches past its parent's edge
          const pb = e.parentElement.getBoundingClientRect();
          if (b.width > W + 1 || b.right > pb.right + 1 || b.left < pb.left - 1)
            out.push(`${e.tagName.toLowerCase()}.${String(e.getAttribute('class') || '').slice(0, 30)} w${Math.round(b.width)} [${Math.round(b.left)}..${Math.round(b.right)}] in [${Math.round(pb.left)}..${Math.round(pb.right)}] ${(e.innerText || '').slice(0, 40).replace(/\n/g, ' ')}`);
        }
        return { over: document.documentElement.scrollWidth - W, url: location.pathname, out: out.slice(0, 14) };
      });
      console.log(lg, u, '->', r.url, 'overflow', r.over); r.out.forEach((x) => console.log('   ', x));
    }
    await c.close();
  }
  await b.close();
})();
