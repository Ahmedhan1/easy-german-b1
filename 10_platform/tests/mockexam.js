// Run from 10_platform: node tests/mockexam.js  (site on :8788)
// The Goethe-format mock exam (Probeprüfung) for an enrolled B1 student, on a phone and on a desktop:
// start button, module tabs, Lesen questions, Hören with the audio inside the question (two plays only), Schreiben with
// word counter, Sprechen, timer, answers kept after a reload, a module whose time is up is locked and the exam moves on,
// hand in, result per module + review with the right answers, result saved in the progress, no JS errors, no overflow.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  sql("DELETE FROM hits");
  const b = await chromium.launch(), errs = [];
  try {
    const A = await b.newContext(), ap = await A.newPage(); await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    for (const [vp, lang] of [[{ width: 390, height: 844 }, 'en'], [{ width: 1366, height: 900 }, 'ar']]) {
      const tag = vp.width < 500 ? 'phone' : 'desktop';
      // after a reload the app stays in the exam (the address names it), or «exam training» offers «continue»
      const resume = async () => { await p.reload(); await p.waitForSelector('#mockCard [data-lgo], #view .card [data-mmod]', { timeout: 20000 }); if (!(await p.$('#view .card [data-mmod]'))) await p.click('#mockCard [data-lgo]'); await p.waitForSelector('#view .card [data-mmod]'); };
      const c = await b.newContext({ viewport: vp }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(tag + ': ' + e.message)); p.on('dialog', (d) => { errs.push(tag + ': unexpected browser dialog ' + d.message()); d.dismiss(); });   // hand-in must not depend on window.confirm (audit #84)
      const ts = String(Date.now()).slice(-7), email = `mock${ts}@example.com`;
      await p.goto(L + '/account/');
      const rg = await p.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Mock', last_name: 'Exam', phone: '0105' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'ar' }) }).then((r) => r.json()), [ts, email]);
      if (!rg.ok) throw new Error('register ' + JSON.stringify(rg));
      const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
      const en = await ap.evaluate((uid) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: uid, action: 'enroll', levels: ['B1'], package: 'b1', months: 1, sessions: 0, trainer_id: '' }) }).then((r) => r.json()), uid);
      if (!en.ok) throw new Error('enroll ' + JSON.stringify(en));
      await p.goto(L + `/app/?lang=${lang}#prep`); await p.reload(); await p.waitForSelector('#mockCard', { timeout: 20000 });
      ok(`${tag}: exam training shows the mock exam card with a start button`, !!(await p.$('#mockCard [data-lgo]')));
      ok(`${tag}: four numbered mock exams on the card (SUB-01)`, (await p.$$('#mockCard [data-mock]')).length === 4 && (await p.$$eval('#mockCard [data-mock]', (x) => x.map((e) => e.dataset.mock).join(''))) === '1234');
      ok(`${tag}: the card says these are practice exams, not official Goethe exams`, /(Goethe|جوته)/.test(await p.textContent('#mockCard')) && /(not official|keine offiziellen|مش امتحانات رسمية|ليست (امتحانات )?رسمية|غير رسمية|وليس.{0,20}رسمي)/.test(await p.textContent('#mockCard')));
      await p.click('#mockCard [data-lgo]');   // one click starts the exam (audit #97)
      await p.waitForSelector('[data-mmod]');
      const tabs = await p.$$eval('#view .card [data-mmod]', (x) => x.map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
      ok(`${tag}: four module tabs (Lesen, Hören, Schreiben, Sprechen)`, ['Lesen', 'Hören', 'Schreiben', 'Sprechen'].every((m) => tabs.some((t) => t.includes(m))), tabs.join(' | '));
      const clk1 = await p.textContent('#mkClk'); await p.waitForTimeout(2100); const clk2 = await p.textContent('#mkClk');
      ok(`${tag}: the timer runs`, clk1 !== clk2 && /^\d+:\d\d$/.test(clk2), clk1 + ' → ' + clk2);
      // Lesen: a text and its questions; answer all with the first option
      const nL = (await p.$$('.qz')).length; ok(`${tag}: Lesen has texts and questions`, (await p.$$('.rd')).length >= 1 && nL >= 6, String(nL));
      for (const q of await p.$$('.qz')) await (await q.$('[data-mo]')).click();
      ok(`${tag}: an answer is marked when clicked`, (await p.$$('.qz .o.sel')).length === (await p.$$('.qz')).length);
      // Hören: audio inside the question card, at most two plays
      await p.click('#view [data-mmod="Hören"]'); await p.waitForSelector('[data-mplay]');
      ok(`${tag}: Hören: play button inside the card with its questions`, await p.$$eval('[data-mplay]', (x) => x.every((b) => b.closest('.card').querySelectorAll('.qz').length > 0)));
      const id = await p.$eval('[data-mplay]', (e) => e.dataset.mplay);
      await p.click(`[data-mplay="${id}"]`); await p.waitForTimeout(300);
      const plays = await p.evaluate((id) => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_mock_B1')))).plays[id], id);
      ok(`${tag}: Hören: a play is counted (two allowed)`, plays === 1, String(plays));
      await p.evaluate((id) => { const s = JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_mock_B1')))); s.plays[id] = 2; localStorage.setItem(Object.keys(localStorage).find((k) => k.startsWith('dd_mock_B1')), JSON.stringify(s)); }, id);
      await resume(); ok(`${tag}: after a reload the exam continues in the same module`, !!(await p.$('[data-mplay]')));
      ok(`${tag}: Hören: after two plays the button is off`, await p.$eval(`[data-mplay="${id}"]`, (b) => b.disabled));
      for (const q of await p.$$('.qz')) await (await q.$('[data-mo]')).click();
      // reload keeps Lesen answers
      await p.click('#view [data-mmod="Lesen"]'); await p.waitForSelector('.rd');
      ok(`${tag}: answers are kept after a reload`, (await p.$$('.qz .o.sel')).length === nL, String((await p.$$('.qz .o.sel')).length));
      // Schreiben
      await p.click('#view [data-mmod="Schreiben"]'); await p.waitForSelector('#mkW');
      await p.fill('#mkW', 'Liebe Anna, vielen Dank für deine Einladung. Leider kann ich am Samstag nicht kommen, weil ich arbeiten muss. Können wir uns am Sonntag treffen? Viele Grüße');
      ok(`${tag}: Schreiben: word counter`, /2[0-9]/.test(await p.textContent('#mkWc')), await p.textContent('#mkWc'));
      // the time of Schreiben runs out → locked, then on to Sprechen
      await p.evaluate(() => { const s = JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_mock_B1')))); s.end.Schreiben = Date.now() + 1500; localStorage.setItem(Object.keys(localStorage).find((k) => k.startsWith('dd_mock_B1')), JSON.stringify(s)); });
      await resume(); await p.waitForTimeout(3500);
      ok(`${tag}: when the time is up the exam moves on to the next module`, (await p.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_mock_B1')))).mod)) === 'Sprechen');
      await p.click('#view [data-mmod="Schreiben"]'); await p.waitForSelector('#mkW');
      ok(`${tag}: Schreiben is locked after its time, the text is kept`, await p.$eval('#mkW', (t) => t.disabled && t.value.length > 50));
      await p.click('#view [data-mmod="Sprechen"]'); await p.waitForTimeout(500);
      ok(`${tag}: Sprechen: task and record button`, /Sprechen/.test(await p.textContent('#view')) && !!(await p.$('#mkRec, .muted')));
      ok(`${tag}: Sprechen: self-check list inside the exam (audit #84)`, (await p.$$('#view [data-chk^="s"]')).length > 0);
      ok(`${tag}: Sprechen: prep points are a list, not glued text (audit #84)`, !(await p.$('#view .chip')));
      ok(`${tag}: no horizontal overflow`, await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
      // hand in
      await p.click('#mkDone'); await p.waitForSelector('#mkConf:not([hidden])'); await p.click('#mkYes'); await p.waitForSelector('#mkNew', { timeout: 10000 });
      const res = await p.textContent('#view');
      ok(`${tag}: result: total and per module`, /\d+%/.test(res) && ['Lesen', 'Hören', 'Schreiben'].every((m) => res.includes(m)));
      ok(`${tag}: review lists every question with the right answer`, (await p.$$('#view .card div[style*="border-top"], #view [data-review]')).length >= nL);
      if (process.env.SHOT) { await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${process.env.SHOT}/mock_${tag}.png` }); }
      await p.check('[data-chk="w0"]'); await p.waitForTimeout(300);
      ok(`${tag}: a tick is kept and shown at once as part of the checklist`, (await p.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_mock_B1')))).chk.w0)) === true && /1\s(of|من)\s\d/.test(await p.textContent('[data-ck="Schreiben"]')), await p.textContent('[data-ck="Schreiben"]'));
      { const head = (await p.textContent('#view .card.center')).replace(/\s+/g, ' '), n0 = await p.$eval('#view .card.center div', (e) => e.textContent), all = await p.$$('[data-chk]'); for (const x of all) await x.check(); await p.waitForTimeout(200);
        ok(`${tag}: every box ticked: the number stays the same (D01, D07)`, all.length > 4 && (await p.$eval('#view .card.center div', (e) => e.textContent)) === n0, n0);
        ok(`${tag}: writing and speaking show what is there, never a number`, !/%/.test(await p.$eval('[data-ck="Schreiben"]', (e) => e.closest('.card').textContent)) && !/%/.test(await p.$eval('[data-ck="Sprechen"]', (e) => e.closest('.card').textContent)), head);
        ok(`${tag}: the audio that was not played is named, and there is no «target reached»`, /(audio played: 1\sof\s2|شغّلت الصوت في 1\sمن\s2)/.test(head) && !/(Target reached|وصلت للهدف)/.test(head), head); }
      await p.waitForTimeout(2500);
      const lp = await p.evaluate(() => fetch('/api/me/learn').then((r) => r.json()));
      ok(`${tag}: result saved in the progress on the server`, lp.data && lp.data.mock && typeof lp.data.mock.B1 === 'number' && lp.data.mock['B1:a'] === lp.data.mock['B1@1'] && !('B1#1' in lp.data.mock) && lp.data.mock['B1:n'] === 1, JSON.stringify(lp.data && lp.data.mock));
      await p.click('#mkSend').catch(() => {}); await p.waitForTimeout(1200);
      ok(`${tag}: writing sent to the trainer`, /✓/.test(await p.textContent('#mkSent').catch(() => '')));
      // SUB-01: exam 2 is a different exam (no shared text or task), each exam keeps its own best result
      ok(`${tag}: result page offers the next mock exam`, !!(await p.$('#mkNext')));
      await p.click('#mkNext'); await p.waitForSelector('#view .card [data-mmod]');
      const sets = await p.evaluate((uid) => [1, 2].map((n) => JSON.parse(localStorage.getItem('dd_mock_B1' + (n > 1 ? '_' + n : '') + '_u' + uid)).items), uid);
      const flat = (o) => [...o.r.map((x) => 'r' + x), ...o.h.map((x) => 'h' + x), 'w' + o.w, 's' + o.s];
      ok(`${tag}: mock exam 2 shares no text or task with mock exam 1`, flat(sets[1]).every((x) => !flat(sets[0]).includes(x)) && flat(sets[1]).length === 6, JSON.stringify(sets));
      ok(`${tag}: mock exam 2 starts empty and is titled as exam 2`, (await p.$$('.qz .o.sel')).length === 0 && /(Mock exam 2|Probeprüfung 2|امتحان تجريبي 2)/.test(await p.textContent('#view')));
      await p.waitForTimeout(2500);
      const lp2 = await p.evaluate(() => fetch('/api/me/learn').then((r) => r.json()));
      ok(`${tag}: best result of mock exam 1 saved on the server`, typeof (lp2.data.mock || {})['B1@1'] === 'number', JSON.stringify(lp2.data.mock));
      await p.goto(L + `/app/?lang=${lang}#prep`); await p.reload(); await p.waitForSelector('#mockCard [data-mock]', { timeout: 20000 });
      const cardTx = await p.$$eval('#mockCard [data-mock]', (x) => x.map((e) => e.textContent.trim()));
      ok(`${tag}: card shows exam 1 with its best result and exam 2 in progress`, /\d+%/.test(cardTx[0]) && !/\d+%/.test(cardTx[1]) && cardTx[1] !== cardTx[2], cardTx.join(' | '));
      await p.click('#mockCard [data-mock="1"]'); await p.waitForSelector('#mkNew', { timeout: 10000 });
      ok(`${tag}: a finished mock exam opens on its result`, !!(await p.$('#mkNext')));
      await p.click('#mkNew'); await p.waitForSelector('#view .card [data-mmod]');
      ok(`${tag}: a new mock exam starts empty`, (await p.$$('.qz .o.sel')).length === 0);
      // D01: an exam handed in empty with every box ticked is 0 %, not a pass, and does not finish the step of the plan
      await p.evaluate(() => { for (const k of Object.keys(localStorage)) if (k.startsWith('dd_mock_B1')) localStorage.removeItem(k); }); await p.goto(L + `/app/?lang=${lang}#prep/B1/mock3`); await p.reload(); await p.waitForSelector('#view .card [data-mmod]', { timeout: 20000 });
      await p.click('#mkDone'); await p.waitForSelector('#mkConf:not([hidden])'); await p.click('#mkYes'); await p.waitForSelector('#mkNew', { timeout: 10000 }); for (const x of await p.$$('[data-chk]')) await x.check();
      { const t = (await p.textContent('#view .card.center')).replace(/\s+/g, ' '); ok(`${tag}: empty exam, all boxes ticked: 0 %, no text, no recording, no pass`, /(^|\D)0%/.test(t) && !/(100%|[1-9]\d%.*(Passed|ناجح))/.test(t.replace(/60%/g, '')) && /(no text written|لم تكتب نصًا)/.test(t) && /(no recording|بلا تسجيل)/.test(t) && !/(Passed|Target reached|ناجح|وصلت للهدف)/.test(t), t); if (process.env.SHOT) await p.evaluate(() => scrollTo(0, 0)), await p.screenshot({ path: `${process.env.SHOT}/mock_empty_${tag}.png` }); }
      await c.close();
    }
    ok('no JS errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
