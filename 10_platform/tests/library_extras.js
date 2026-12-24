// Run from 10_platform: node tests/library_extras.js  (books Worker on :8797; band 109 seeded with its companion material by
// 05_digital/scale/kursbuch/kb_extras.py, and a local licence that owns band 109: LIB_KEY, default TEST-PFLE-GEBI-ONEB)
// Library book companion material in the Kursbuch: word list with own meanings, article trainer (validation, retry, best
// score kept), solutions per exercise, transcript under the tracks; phone + desktop, kept after reload, no JS errors.
const { chromium } = require('playwright');
const BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), KEY = process.env.LIB_KEY || 'TEST-PFLE-GEBI-ONEB', SH = process.env.SHOT;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x !== '' ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch(), errs = [];
  for (const [tag, vp] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1280, height: 900 }]]) {
    const c = await b.newContext({ viewport: vp }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(BK + '/'); await p.fill('#k', KEY); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
    const r = await p.goto(BK + '/band109/kursbuch'); await p.waitForSelector('.kb-uh', { timeout: 15000 }).catch(() => {});
    ok(tag + ': Kursbuch of band 109 opens', r.status() === 200 && !!(await p.$('.kb-uh')));
    const lu = await p.evaluate(() => fetch('/band109/kursbuch.json').then((r) => r.json()).then((d) => d.units.filter((u) => u.voc).map((u) => [u.id, Object.keys(u.tx || {}).length])));
    ok(tag + ': 24 Lektionen carry the companion material', lu.length === 24, lu.length);
    await p.evaluate((id) => { location.hash = 'u=' + id; }, lu[0][0]); await p.waitForTimeout(800);
    const voc = await p.$$('.kb-voc .kb-vr'); ok(tag + ': word list', voc.length > 30, voc.length);
    await p.click('.kb-voc summary'); await p.fill('.kb-voc .kb-vm >> nth=0', 'test');
    await p.click('.kb-art summary'); await p.waitForSelector('.kb-art-b');
    // answer from the book's own data, the first one deliberately wrong: it must come back at the end
    const art = await p.evaluate((id) => fetch('/band109/kursbuch.json').then((r) => r.json()).then((d) => Object.fromEntries(d.units.find((u) => u.id === id).voc.filter((v) => v.a).map((v) => [v.w, v.a]))), lu[0][0]);
    let n = 0, wrongWord = '', back = false;
    for (let i = 0; i < 120 && !(await p.$('.kb-art-r')); i++) {
      const w = await p.$eval('.kb-art-w', (e) => e.textContent).catch(() => '');
      if (!w || !(await p.$('.kb-art-o .kb-art-b:not([disabled])'))) { await p.waitForTimeout(200); continue; }
      if (n > 0 && w === wrongWord) back = true;
      const pick = n === 0 ? ['der', 'die', 'das'].find((a) => a !== art[w]) : art[w];
      if (n === 0) wrongWord = w;
      await p.click(`.kb-art-o .kb-art-b:text-is("${pick}")`); n++;
      if (n === 1) { const fb = await p.$eval('.kb-art-f', (e) => e.className).catch(() => ''); ok(tag + ': wrong answer marked, right one shown', /no/.test(fb) && !!(await p.$('.kb-art-b.ok')), fb); }
      await p.waitForFunction(() => !document.querySelector('.kb-art-f') || document.querySelector('.kb-art-r'), null, { timeout: 4000 }).catch(() => {});
    }
    ok(tag + ': the wrong word comes back', back, wrongWord);
    const res = await p.$eval('.kb-art-r', (e) => e.textContent).catch(() => '');
    ok(tag + ': article trainer runs to the end with a score (wrong ones repeated)', /\d+\/\d+/.test(res), res + ', ' + n + ' answers');
    ok(tag + ': solutions, one fold per exercise', (await p.$$('.kb-sol .kb-key')).length >= 5);
    if (SH) await p.screenshot({ path: SH + '/mib-' + tag + '-top.png' });
    const tx = await p.$$('.kb-tx'); ok(tag + ': transcript under the track', tx.length >= 1, tx.length);
    if (tx.length) { await tx[0].scrollIntoViewIfNeeded(); await tx[0].click(); await p.waitForTimeout(300); }
    ok(tag + ': fits the screen', await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth <= 1));
    if (SH) await p.screenshot({ path: SH + '/mib-' + tag + '-tx.png' });
    await p.reload(); await p.waitForTimeout(1500); await p.click('.kb-voc summary');
    ok(tag + ': own meaning kept after reload', (await p.inputValue('.kb-voc .kb-vm >> nth=0')) === 'test');
    ok(tag + ': best score shown after reload', /\d+\/\d+/.test(await p.textContent('.kb-art summary')));
    // writing on the original page: tap a spot, type, kept in place after reload
    const pg = await p.$('.kb-lib');
    await pg.scrollIntoViewIfNeeded();   // writing is always on: no button before it
    await p.$eval('.kb-lib .kb-pw', (e) => e.scrollIntoView({ block: 'start' }));
    const box = await p.$eval('.kb-lib .kb-pw', (e) => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
    await p.waitForFunction(() => document.querySelector('.kb-lib .kb-pw img').complete);
    const tok = 'w' + Date.now().toString(36), vh = (p.viewportSize() || {}).height || 800;
    const top = Math.max(box.y, 0) + 40, bot = Math.min(box.y + box.h, vh) - 40;
    // fields of earlier runs (same licence) and the page's play buttons are in the way: take a free height
    const y = await p.evaluate(([x, a, b]) => { for (let i = 0; i < 60; i++) { const y = a + Math.random() * Math.max(10, b - a), e = document.elementFromPoint(x, y); if (e && e.closest('.kb-pw') && !e.closest('input,textarea,button,.kb-wf')) return y; } return a; }, [box.x + box.w * 0.4, top, bot]);
    await p.mouse.click(box.x + box.w * 0.4, y);
    await p.keyboard.type(tok);
    const pos1 = await p.$$eval('.kb-lib .kb-wf', (F, tk) => { const f = F.find((x) => x.value === tk); return f ? [f.style.left, f.style.top] : []; }, tok);
    ok(tag + ': write mode puts a field where the page was tapped', !!pos1[0] && Math.abs(parseFloat(pos1[0]) - 40) < 2, pos1.join(' '));
    if (SH) await p.screenshot({ path: SH + '/mib-' + tag + '-write.png' });
    await p.keyboard.press('Enter'); await p.waitForTimeout(3200);   // saved by itself
    await p.reload(); await p.waitForSelector('.kb-lib .kb-wf', { timeout: 8000 }).catch(() => {});
    const kept = await p.$$eval('.kb-lib .kb-wf', (F, tk) => { const f = F.find((x) => x.value === tk); return f ? [f.value, f.style.left, f.style.top] : []; }, tok);
    ok(tag + ': written answer kept in place after reload', kept[0] === tok && kept[1] === pos1[0] && kept[2] === pos1[1], kept.join(' '));
    const cnt = await p.$$eval('.kb-lib', (L) => L.map((x) => [!!x.querySelector('.kb-wf'), x.querySelector('.kb-wn').textContent]).filter((x) => x[0]).map((x) => x[1]));
    ok(tag + ': counter shows the answers of the page', cnt.length >= 1 && /^\d+ /.test(cnt[0]), JSON.stringify(cnt));
    await c.close();
  }
  ok('no JS errors', !errs.length, errs.join(' | ')); await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
