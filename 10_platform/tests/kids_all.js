// A child plays every unit of the kids' course to the end: words, listen, memory, build, spell, riddle and the mission are finished,
// every other page opens with content; no page error, no broken picture, nothing wider than the phone.
//   node tests/kids_all.js [from] [to]      BASE=http://127.0.0.1:8788
const { chromium } = require('playwright'), F = require('./fixture'), fs = require('fs'), L = process.env.BASE || 'http://127.0.0.1:8788'; let pass = 0, fail = 0;
const ok = (n, c, x = '') => { c ? pass++ : fail++; if (!c) console.log('FAIL', n, x); };
(async () => {
  const call = async (u, b, ck = '') => { const r = await fetch(L + u, b ? { method: 'POST', headers: { 'content-type': 'application/json', cookie: ck }, body: JSON.stringify(b) } : { headers: { cookie: ck } }); return { r, s: r.status, j: await r.clone().json().catch(() => ({})) }; };
  const AC = (await call('/api/admin/login', { password: 'local-test-pass-123' })).r.headers.getSetCookie()[0].split(';')[0];
  const mk = fs.readFileSync(__dirname + '/dayflow.js', 'utf8').split('\n').find((l) => l.startsWith('let n = 0; const student')), student = new Function('call', 'F', 'L', 'fetch', mk + '; return student;')(call, F, L, fetch);
  const st = await student('kids_pro', ['A1', 'A2'], 12, AC), [cn, cv] = st.ck.split(/=(.*)/), U = (await call('/learn/lv/paid/kids.json', null, st.ck)).j.units, [pi, pn] = (process.env.PART || '1/1').split('/').map(Number), from = +(process.argv[2] || Math.floor((pi - 1) * U.length / pn) + 1), to = +(process.argv[3] || Math.floor(pi * U.length / pn));   // PART=i/N: a share of the units
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await c.addCookies([{ name: cn, value: cv, url: L }]);
  await c.route('https://www.youtube-nocookie.com/**', (r) => r.fulfill({ contentType: 'text/html', body: '<p>video' }));
  const p = await c.newPage(), errs = []; p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); await p.goto(L + '/app/?lang=ar'); await p.waitForSelector('.kd-hero');
  const S = ['words', 'listen', 'memory', 'build', 'spell', 'quiz', 'read', 'story', 'riddle', 'speak', 'video', 'mission'];
  for (const u of U.slice(from - 1, to)) for (const s of S) { const n = u.id + ' ' + s;
    try {
      await p.evaluate((x) => { const e = document.createElement('button'); e.dataset.lgo = JSON.stringify(['kids', ...x]); document.body.append(e); e.click(); e.remove(); }, [u.id, s]);
      await p.waitForSelector(`[data-kst="${s}"] [data-body] *`, { timeout: 8000 }); const B = p.locator(`[data-kst="${s}"]`), done = async () => ok(n + ' finished', await p.waitForFunction((x) => document.querySelector(`[data-kst="${x}"].ok`), s, { timeout: 9000 }).then(() => 1).catch(() => 0));
      if (s === 'words') { for (const x of await B.locator('[data-i]').all()) await x.click(); await done(); }
      if (s === 'listen' || s === 'riddle') { for (let i = 0; i < 9 && !(await p.locator(`[data-kst="${s}"].ok`).count()); i++) { await B.locator('[data-k="1"]').click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(1500); } await done(); }
      if (s === 'memory') { const seen = {}, N = await B.locator('[data-k]').count(), key = async (k) => { await B.locator(`[data-k="${k}"]`).click(); return B.locator(`[data-k="${k}"]`).getAttribute('aria-label'); };
        for (let k = 0; k < N; k += 2) { for (const x of [k, k + 1]) { const l = await key(x); (seen[l] = seen[l] || []).push(x); } await p.waitForTimeout(1100); }
        for (const v of Object.values(seen)) { for (const x of v) if (await B.locator(`[data-k="${x}"].dn`).count()) await B.locator(`[data-k="${x}"]`).click(); } await done(); }
      if (s === 'build') { for (const q of u.s) { for (const w of q[0].split(' ')) await p.locator('#kdQ .kd-w').filter({ hasText: new RegExp('^' + w.replace(/[.?!]/g, '\\$&') + '$') }).first().click({ timeout: 4000 }); await p.waitForTimeout(1800); } await done(); }
      if (s === 'spell') { for (let i = 0; i < 10 && !(await p.locator('[data-kst="spell"].ok').count()); i++) { const m = (await B.locator('form p').first().innerText()).trim(); const w = u.w.find((y) => y[1] === m); if (!w) { ok(n + ' word known', 0, m); break; } await p.fill('#kdI', w[0]); await p.press('#kdI', 'Enter'); await p.waitForTimeout(1800); } await done(); }
      if (s === 'mission') { await p.click('#kdOk'); await done(); }
      await p.waitForTimeout(250); const a = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, bad: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.getAttribute('src')).map((i) => i.getAttribute('src')), t: document.querySelector('.kq')?.innerText.length || 0 }));
      ok(n + ' fits, pictures load, has text', a.w <= 391 && !a.bad.length && a.t > 20, JSON.stringify(a));
    } catch (e) { ok(n, 0, e.message.split('\n')[0]); }
  }
  ok('no page errors', !errs.length, [...new Set(errs)].join(' | ')); await b.close(); console.log(`units ${from}-${to}: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
