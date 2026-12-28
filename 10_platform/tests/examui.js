// Run from 10_platform: node tests/examui.js   (site on :8788 with the local D1)
// The level exam as a real student sees it (not the preview account): the clock comes from the server (EX-05), so a device
// clock that is hours off changes nothing; the sticky bar keeps the clock, «answered x / y», «saved» and the five parts in
// view on a long phone page; the hand-in question says that it is final; a second tab cannot hand in again (EX-08).
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const stamp = () => String(Date.now()).slice(-7) + Math.floor(Math.random() * 90 + 10);
const sec = (t) => { const [m, s] = String(t).split(':').map(Number); return m * 60 + s; };
(async () => {
  sql('DELETE FROM hits');
  const b = await chromium.launch(), errs = [];
  try {
    for (const [dev, vp] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1280, height: 860 }]]) {
      const c = await b.newContext({ viewport: vp });
      // the device clock is 3 hours ahead (the student changed it, or the phone is simply wrong)
      await c.addInitScript(() => { const off = 3 * 3600e3, N = Date.now; Date.now = () => N() + off; });
      await c.addInitScript(() => { const t = setInterval(() => { if (window.DSpeak && !window.DSpeak.__stub) { window.DSpeak.speak = (l, r, o = {}) => setTimeout(() => o.onEnd && o.onEnd(), 300); window.DSpeak.__stub = 1; clearInterval(t); } }, 20); });
      const p = await c.newPage(); p.on('pageerror', (e) => { if (!/gis is not defined|google/i.test(e.message)) errs.push(`${dev}: ${e.message}`); });
      const ts = stamp(), em = `exui${ts}@example.com`;
      await p.goto(L + '/account/?lang=en#register'); await p.waitForSelector('#fR:not(.hide)');
      await p.fill('#fR [name=first_name]', 'Hana'); await p.fill('#fR [name=last_name]', 'Samir'); await p.fill('#fR [name=phone]', '0106' + ts.slice(-7)); await p.fill('#fR [name=email]', em); await p.fill('#fR [name=password]', 'secret123');
      await p.click('#bR'); await p.waitForURL(/\/app\//, { timeout: 20000 });
      const uid = sql(`SELECT id FROM users WHERE email = '${em}'`)[0].id;
      const A = await c.newPage(); await A.goto(L + '/admin/'); await A.fill('#pw', process.env.ADMIN_PW || 'local-test-pass-123'); await A.click('#lf button:not(#lts button)'); await A.waitForSelector('.kpi', { timeout: 20000 });
      await A.evaluate((uid) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: uid, action: 'enroll', levels: ['A1'], package: 'test', months: 1, sessions: 0, trainer_id: '' }) }).then((x) => x.json()), uid);
      await A.close();
      await p.evaluate(() => fetch('/api/me/assignments'));
      sql(`INSERT INTO submissions (user_id, assignment_id, created, text, status) SELECT ${uid}, id, '2026-01-01T00:00:00Z', 'done in the test', 'reviewed' FROM assignments WHERE level = 'A1' AND active = 1 AND COALESCE(required, 1) = 1`);
      sql(`UPDATE users SET birth_date = '1999-09-09', country = 'Egypt' WHERE id = ${uid}`);
      await p.goto(L + '/app/#home'); await p.reload(); await appReady(p);
      await openTab(p, 'exam'); await p.waitForSelector('#exGo');
      ok(`${dev}: no questions on the page before the start`, !(await p.$('input[type=radio]')));
      await p.click('#exGo'); await p.waitForSelector('#exAsk');
      const clk = await p.textContent('#clk');
      ok(`${dev}: device clock 3 h ahead: the exam still has 60 minutes (server time)`, sec(clk) > 59 * 60 && sec(clk) <= 3600, clk);
      ok(`${dev}: one attempt on the server`, sql(`SELECT COUNT(*) n FROM exam_attempts WHERE user_id = ${uid} AND submitted IS NULL`)[0].n === 1);
      const total = await p.$$eval('input[type=radio]', (xs) => new Set(xs.map((x) => x.name)).size);
      ok(`${dev}: counter starts at 0 / ${total}`, (await p.textContent('#exCnt')).replace(/[\u2066-\u2069]/g, '').startsWith(`0 / ${total}`), await p.textContent('#exCnt'));
      await p.check('input[name="g0"][value="0"]'); await p.check('input[name="r0"][value="1"]');
      ok(`${dev}: counter follows the answers`, (await p.textContent('#exCnt')).replace(/[\u2066-\u2069]/g, '').startsWith(`2 / ${total}`), await p.textContent('#exCnt'));
      // far down the page (Teil 5) the clock and the counter are still in view
      await p.click('[data-teil="5"]'); await p.waitForTimeout(900);
      // visible = the topmost element in the middle of the bar belongs to the bar (not covered by the app menu)
      const bar = await p.evaluate(() => { const x = document.querySelector('.exbar'), r = x.getBoundingClientRect(), nv = document.querySelector('#nav'), nr = nv.getBoundingClientRect();
        const hit = document.elementFromPoint(Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2));
        return { top: Math.round(r.top), bottom: Math.round(r.bottom), y: Math.round(scrollY), onTop: !!(hit && x.contains(hit)), menuBottom: nr.width >= innerWidth - 2 ? Math.round(nr.bottom) : 0 }; });
      ok(`${dev}: part link 5 scrolls down to Sprechen`, bar.y > 500, JSON.stringify(bar));
      ok(`${dev}: the bar with clock and counter stays in view, right under the app menu, not covered`, bar.onTop && Math.abs(bar.top - bar.menuBottom) <= 2, JSON.stringify(bar));
      if (process.env.OUT) await p.screenshot({ path: require('path').join(process.env.OUT, `examui_bar_${dev}.png`) });   // evidence for the report (full check sets OUT)
      const t5 = await p.evaluate(() => Math.round(document.querySelector('#teil5').getBoundingClientRect().top));
      ok(`${dev}: the part starts below the bar (not hidden under it)`, t5 >= bar.bottom - 2, `${t5} vs ${bar.bottom}`);
      // reload: same attempt, clock goes on, answers kept
      await p.reload(); await appReady(p); await openTab(p, 'exam'); await p.waitForSelector('#exGo'); await p.click('#exGo'); await p.waitForSelector('#exAsk');
      ok(`${dev}: after a reload the answers and the attempt are the same`, (await p.isChecked('input[name="g0"][value="0"]')) && sql(`SELECT COUNT(*) n FROM exam_attempts WHERE user_id = ${uid}`)[0].n === 1);
      // a second tab with the same attempt
      const p2 = await c.newPage(); await p2.goto(L + '/app/#home'); await appReady(p2); await openTab(p2, 'exam'); await p2.waitForSelector('#exGo'); await p2.click('#exGo'); await p2.waitForSelector('#exAsk');
      await p.click('#exAsk'); const q = await p.textContent('#exConfT');
      ok(`${dev}: the hand-in question says it is final`, /cannot change/.test(q), q);
      // R-03: the server answers 503 to the first hand-in: the clock goes on, nothing is lost, the same button sends it again
      let how = '503'; const rt = (r) => (r.request().method() !== 'POST' ? r.continue() : how === '503' ? r.fulfill({ status: 503, contentType: 'application/json', body: '{"ok":false,"error":"busy"}' }) : r.abort()); await p.route(/\/api\/me\/exam(\?|$)/, rt);
      for (const why of ['503', 'no connection']) { how = why; await p.evaluate(() => { document.querySelector('#exM').textContent = ''; });
        await p.click('#exSend'); await p.waitForFunction(() => /not arrived/.test(document.querySelector('#exM').textContent), null, { timeout: 30000 }); const c1 = sec(await p.textContent('#clk')); await p.waitForTimeout(2300); const c2 = sec(await p.textContent('#clk'));
        const st = await p.evaluate(() => ({ role: document.querySelector('#exM').getAttribute('role'), focus: document.activeElement.id, on: !document.querySelector('#exSend').disabled, a: document.querySelector('input[name="g0"][value="0"]').checked }));
        ok(`${dev}: hand-in failed (${why}): the clock keeps running, the answers stay, the button has the focus and works`, c1 - c2 >= 2 && c1 - c2 <= 4 && st.role === 'alert' && st.focus === 'exSend' && st.on && st.a, `${c1} → ${c2} ${JSON.stringify(st)}`); }
      if (process.env.OUT) await p.screenshot({ path: require('path').join(process.env.OUT, `examui_retry_${dev}.png`) });
      ok(`${dev}: nothing was stored by the failed hand-ins`, sql(`SELECT COUNT(*) n FROM exams WHERE user_id = ${uid}`)[0].n === 0); await p.unroute(/\/api\/me\/exam(\?|$)/, rt);
      await p.click('#exSend'); await p.waitForFunction(() => !document.querySelector('#exSend'), null, { timeout: 30000 });
      ok(`${dev}: result shown`, /\d+%/.test(await p.textContent('#view')));
      await p2.click('#exAsk'); await p2.click('#exSend'); await p2.waitForFunction(() => !document.querySelector('#exSend'), null, { timeout: 30000 }).catch(() => {});
      const v2 = (await p2.textContent('#view')).replace(/\s+/g, ' ');
      ok(`${dev}: the second tab cannot hand in again; it shows the state instead`, sql(`SELECT COUNT(*) n FROM exams WHERE user_id = ${uid}`)[0].n === 1 && !(await p2.$('#exSend')), v2.slice(0, 120));
      await c.close();
    }
    ok('no JS errors', !errs.length, errs.slice(0, 3).join(' | '));
  } catch (e) { ok('ERROR ' + e.message, false); }
  await b.close(); sql('DELETE FROM hits');
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
