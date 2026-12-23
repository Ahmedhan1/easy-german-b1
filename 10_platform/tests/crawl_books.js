// Run from 10_platform: node tests/crawl_books.js [bands]   (books Worker on :8797, local licence LIB_KEY that owns every band)
// Opens every unit of the course books on a phone (390 px) and reports JavaScript errors, sideways scrolling, texts like
// «undefined», buttons too small for a finger, and the state of every sound (has a source, a text, a repeat button).
const { chromium } = require('playwright'); const BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), KEY = process.env.LIB_KEY || 'TEST-ALLB-OOKS-QAQA';
const bands = (process.argv[2] || '101,102,103,104,105,106,107,108,109,110').split(',');
(async () => {
  const b = await chromium.launch(), bad = new Map(), note = (m, w) => { if (!bad.has(m)) bad.set(m, []); bad.get(m).push(w); }; let n = 0, aud = 0, txt = 0;
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p0 = await c.newPage();
  await p0.goto(BK + '/'); await p0.fill('#k', KEY); await p0.keyboard.press('Enter'); await p0.waitForTimeout(1500);
  const jobs = [...bands];
  const run = async () => { const p = await c.newPage(); let at = ''; p.on('pageerror', (e) => note('js error: ' + e.message.slice(0, 140), at));
    for (let bd; (bd = jobs.shift());) { at = 'band' + bd; const r = await p.goto(`${BK}/band${bd}/kursbuch`); if (r.status() !== 200) { note('page ' + r.status(), at); continue; }
      const D = await p.evaluate((x) => fetch(`/band${x}/kursbuch.json`).then((r) => r.json()).catch(() => null), bd); if (!D) { note('no data', at); continue; }
      for (const u of D.units) { at = `band${bd} ${u.id}`; n++; await p.evaluate((id) => { location.hash = 'u=' + id; }, u.id); await p.waitForTimeout(250);
        const r2 = await p.evaluate(() => { const o = [], w = document.documentElement.scrollWidth - document.documentElement.clientWidth; if (w > 1) o.push('wider than the screen'); const m = document.body.innerText.match(/.{0,20}(\bundefined\b|\bNaN\b|\[object ).{0,20}/); if (m) o.push('text: ' + m[0]);
          for (const e of document.querySelectorAll('main button, main summary, .kb-lib button')) if (e.offsetWidth && !e.matches('.kb-pin') && (e.offsetHeight < 28 || e.offsetWidth < 28)) { o.push('small button: ' + (e.className || e.tagName) + ' ' + e.offsetWidth + '×' + e.offsetHeight); break; }
          const a = [...document.querySelectorAll('.kb-aud')]; return [o, a.length, a.filter((x) => x.querySelector('.kb-cues') || (x.nextElementSibling && x.nextElementSibling.querySelector('.kb-cues'))).length, document.querySelectorAll('.kb-pg,.kb-pw,.kb-page').length]; });
        r2[0].forEach((x) => note(x, at)); aud += r2[1]; txt += r2[2]; if (!r2[3]) note('no pages drawn', at); } } await p.close(); };
  await Promise.all([run(), run()]); await b.close();
  for (const [m, w] of bad) console.log(`FAIL ${m} — ${w.length}× ${w.slice(0, 4).join(', ')}`);
  console.log(`\n${n} passed, ${bad.size} failed  (${n} units, ${aud} sounds, ${txt} with text)`); process.exit(bad.size ? 1 : 0);
})().catch((e) => { console.log('FAIL crashed — ' + e.stack); process.exit(1); });
