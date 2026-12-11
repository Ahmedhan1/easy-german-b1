// Run from 10_platform: node tests/levelexam.js   (site on :8788 with the local D1)
// The level exam (/app/ → «Level exam», POST /api/me/exam), in the admin's preview account (nothing is recorded):
// answers, the written text, the two plays of each recording and the clock survive a reload and leaving the page
// (QA EX-01..EX-03), a click on another recording while one plays does not use it up (EX-04), and handing in clears the
// saved attempt. The audio itself is replaced by a stub here (headless Chromium has no speech); tests/audio_refs.mjs and
// tools/exam_audio_qa.py check the recordings.
const { chromium } = require('playwright');
const L = process.env.BASE || 'http://127.0.0.1:8788', PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  const b = await chromium.launch(), errs = [];
  try {
    for (const [dev, vp] of [['desktop', { width: 1280, height: 860 }], ['phone', { width: 390, height: 844 }]]) {
      const c = await b.newContext({ viewport: vp }); const p = await c.newPage(); p.on('pageerror', (e) => { if (!/gis is not defined/.test(e.message)) errs.push(`${dev}: ${e.message}`); });
      // the stub: a recording "plays" for 600 ms; every call is counted
      await c.addInitScript(() => { const t = setInterval(() => { if (window.DSpeak && !window.DSpeak.__stub) { window.__plays = []; window.DSpeak.speak = (lines, r, o = {}) => { window.__plays.push(lines[0][1].slice(0, 20)); setTimeout(() => o.onEnd && o.onEnd(), 600); }; window.DSpeak.__stub = 1; clearInterval(t); } }, 20); });
      await p.goto(L + '/admin/'); await p.fill('#pw', PW); await p.click('#lf button'); await p.waitForSelector('.kpi', { timeout: 20000 });
      const pv = await p.evaluate(async () => { const j = (u, b) => fetch(u, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) }).then((r) => r.json()); const a = await j('/api/admin/preview', {}); const l = await j('/api/me/preview-level', { level: 'A1' }); return a.ok && l.ok; });
      ok(`${dev}: preview account on A1`, pv);
      const uid = await p.evaluate(() => fetch('/api/me').then((r) => r.json()).then((j) => j.user.id)); const XK = `dd_lexam_u${uid}_A1`;
      await p.evaluate((k) => localStorage.removeItem(k), XK);
      const openExam = async () => { await p.goto(L + '/app/#home'); await p.waitForSelector('#nav button[data-v]'); await p.evaluate(() => document.querySelector('#nav button[data-v="exam"]').click()); await p.waitForSelector('#exGo'); };
      await openExam(); await p.click('#exGo'); await p.waitForSelector('#exAsk');
      ok(`${dev}: exam starts at 60 minutes`, /^(60:00|59:5\d)$/.test(await p.textContent('#clk')), await p.textContent('#clk'));
      await p.check('input[name="g0"][value="2"]'); await p.check('input[name="r1"][value="1"]'); await p.fill('#exW', 'Liebe Frau Weber, ich bin krank. Ich komme am Montag wieder.');
      // plays: clip 1 twice, then it is locked; a click on clip 2 while clip 1 plays is ignored
      await p.click('[data-play="0"]'); await p.evaluate(() => document.querySelector('[data-play="1"]').click());
      await p.waitForTimeout(800);
      ok(`${dev}: a second recording does not start while one plays (EX-04)`, (await p.evaluate(() => window.__plays.length)) === 1, JSON.stringify(await p.evaluate(() => window.__plays)));
      ok(`${dev}: the other recording keeps both plays`, !(await p.isDisabled('[data-play="1"]')));
      await p.click('[data-play="0"]'); await p.waitForTimeout(800);
      ok(`${dev}: after two plays the recording is locked`, await p.isDisabled('[data-play="0"]'));
      const clk1 = await p.textContent('#clk'); await p.waitForTimeout(2200);
      // reload: everything is back, the clock goes on (EX-01, EX-02)
      await p.reload(); await openExam();
      ok(`${dev}: the start screen offers to continue`, /Continue|كمّل|fortsetzen/.test(await p.textContent('#exGo')), await p.textContent('#exGo'));
      await p.click('#exGo'); await p.waitForSelector('#exAsk');
      ok(`${dev}: answers kept after a reload`, (await p.isChecked('input[name="g0"][value="2"]')) && (await p.isChecked('input[name="r1"][value="1"]')));
      ok(`${dev}: written text kept after a reload`, /Montag wieder/.test(await p.inputValue('#exW')));
      ok(`${dev}: used plays kept after a reload (no extra plays)`, await p.isDisabled('[data-play="0"]'));
      const sec = (t) => { const [m, s] = t.split(':').map(Number); return m * 60 + s; }, clk2 = await p.textContent('#clk');
      ok(`${dev}: the clock did not restart (EX-02)`, sec(clk2) < sec(clk1), `${clk1} → ${clk2}`);
      // leaving for another page and coming back (EX-03), then changing an answer
      await p.evaluate(() => document.querySelector('#nav button[data-v="home"]').click()); await p.waitForTimeout(900); await openExam(); await p.click('#exGo'); await p.waitForSelector('#exAsk');
      await p.check('input[name="g0"][value="0"]');
      ok(`${dev}: answers kept after opening another page`, await p.isChecked('input[name="r1"][value="1"]'));
      const saved = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), XK);
      ok(`${dev}: a changed answer is saved at once`, saved && saved.ans.g0 === 0, JSON.stringify(saved && saved.ans));
      // hand in: the preview shows its note and the saved attempt is gone
      // hand-in asks first and names the open questions (EX-07); Back returns to the exam
      await p.click('#exAsk'); const conf = await p.textContent('#exConfT');
      ok(`${dev}: hand-in asks first and counts the open questions (EX-07)`, /\d+/.test(conf) && (await p.isVisible('#exSend')), conf);
      await p.click('#exBack'); ok(`${dev}: «Back to the exam» closes the question`, !(await p.isVisible('#exConf')));
      await p.click('#exAsk'); await p.click('#exSend'); await p.waitForFunction(() => !document.querySelector('#exSend'), null, { timeout: 30000 }).catch(() => {});
      const after = (await p.textContent('#view')).replace(/\s+/g, ' ');
      ok(`${dev}: handed in (preview note or result shown)`, /وضع المعاينة|\d+%/.test(after), after.slice(0, 120));
      ok(`${dev}: the saved attempt is cleared after handing in`, (await p.evaluate((k) => localStorage.getItem(k), XK)) === null);
      await c.close();
    }
    ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
