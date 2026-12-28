// Run from 10_platform against the local copy: node tests/arcade_play.js   (site on :8788, BASE=… to change it, OUT=… for screenshots)
// Plays chapter 1 of «Die letzten 60 Sekunden» from start to debrief as the staff preview account: level choice, questions,
// clues, save & exit + resume from the checkpoint, wrong answers with feedback, a hint, the 60-second decision, debrief.
const { chromium, devices } = require('playwright'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT || path.join(__dirname, '..', '..', 'docs', 'arcade', 'evidence', 'play');
fs.mkdirSync(OUT, { recursive: true });
// axe-core is required: AXE=…, the QA install in /opt/qa, or the npm package (CI installs it next to playwright)
let AXE = null; for (const f of [process.env.AXE, '/opt/qa/node_modules/axe-core/axe.min.js', (() => { try { return require.resolve('axe-core/axe.min.js'); } catch { return null; } })()]) { if (!AXE && f) try { AXE = fs.readFileSync(f, 'utf8'); } catch {} }
if (!AXE) { console.log('FAIL axe-core not found (npm i axe-core): the accessibility checks cannot run'); console.log('0 passed, 1 failed'); process.exit(1); }
const axeLog = [];
let fails = 0, passes = 0; const ok = (c, m) => { if (c) { passes++; console.log('PASS', m); } else { fails++; console.log('FAIL', m); } };
(async () => {
  const b = await chromium.launch();
  for (const [name, opt] of [['desktop', { viewport: { width: 1366, height: 800 }, locale: 'en-US' }], ['mobile', { ...devices['Pixel 7'], locale: 'ar-EG' }]]) {
    const c = await b.newContext(opt), p = await c.newPage(), errs = []; await c.addInitScript(() => localStorage.setItem('arc_asks', '0')); // the quick tasks have their own test: arcade_active.js
    const TW = await require('./_toastwatch')(p);
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/^https:\/\/challenges\.cloudflare\.com\//.test((m.location() || {}).url || '') && !/Failed to load resource|play\(\)|NotAllowedError|NotSupportedError/.test(m.text())) errs.push(m.text() + ' @' + JSON.stringify(m.location())); });
    // every screen is also checked with axe-core (WCAG 2.0/2.1 A + AA); serious and critical findings fail the test
    const axe = async (n) => { if (!AXE) return; if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: AXE });
      const r = await p.evaluate(() => axe.run(document, { preload: false, runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }).then((x) => x.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, t: v.nodes[0] && v.nodes[0].target.join(' ') }))));
      axeLog.push({ screen: `${name}_${n}`, violations: r }); const bad = r.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      ok(!bad.length, `${name} ${n}: axe WCAG 2.1 AA, no serious/critical findings ${bad.map((v) => v.id + '×' + v.n + ' ' + v.t).join(' | ')}`); };
    const shot0 = (n) => p.screenshot({ path: path.join(OUT, `${name}_${n}.jpg`), type: 'jpeg', quality: 80 });
    const shot = async (n) => { await shot0(n); await axe(n); };
    const nx = async () => { await p.waitForSelector('#nx', { timeout: 15000 }); await p.click('#nx'); await p.waitForTimeout(150); };
    const pick = async (v) => { await p.waitForSelector(`.ch [data-c="${v}"]`, { timeout: 15000 }); await p.click(`.ch [data-c="${v}"]`); await p.waitForTimeout(200); };
    // staff: the admin opens the hidden preview account
    await p.goto(B + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', 'local-test-pass-123'); await p.keyboard.press('Enter');
    await p.waitForTimeout(1500);
    const pv = await p.evaluate(() => fetch('/api/admin/preview', { method: 'POST' }).then((r) => r.status)); ok(pv === 200, `${name}: preview account opened (${pv})`);
    if (name === 'mobile') await p.evaluate(() => localStorage.setItem('dd_lang', 'ar'));
    await p.goto(B + '/arcade/'); await p.waitForSelector('.games', { timeout: 15000 }); await shot('01_hub');
    ok(await p.isVisible('[data-play="last60/c1"]'), `${name}: chapter 1 playable for staff`);
    ok((await p.$$('.game.soon')).length === 0 && await p.isVisible('[data-lod]') && await p.isVisible('[data-life]'), `${name}: LIE OR DIE and BUILD YOUR GERMAN LIFE open for staff, none marked coming soon`);
    { const tx = await p.innerText('body'); ok(!/\b(enabled|staff_only)\s*:|\b(true|false|undefined|null|NaN)\b/.test(tx), `${name}: no raw settings or code values on the hub (PQ-17)`); }
    // the first checkpoint request is refused (as the rate limit would): the player must send it again, nothing is lost
    let refused = 0; await p.route('**/api/me/arcade/save', (r) => { if (!refused++) return r.fulfill({ status: 429, contentType: 'application/json', body: '{"ok":false,"error":"rate"}' }); return r.continue(); });
    await p.click('[data-play="last60/c1"]');
    // a finished run from the desktop pass makes the mobile pass a fresh run
    await p.waitForSelector('.stage', { timeout: 15000 });
    if (await p.isVisible('.ch [data-c="a"]').catch(() => false) || await p.waitForSelector('.ch [data-c="a"]', { timeout: 8000 }).catch(() => null)) { await shot('02_level'); await pick('a'); }
    await nx(); await shot('03_intro'); await nx();
    await pick('who'); await nx(); await nx();   // p_who (auto) -> m_look -> m_first_ask
    await pick('where'); await nx();
    await pick('go');
    await nx();                                // m_task
    await p.waitForSelector('[data-k="notice"]'); await shot('04_clues');
    await p.click('[data-k="notice"]'); await p.waitForSelector('.paper'); await shot('05_notice');
    ok(/Kaltenbrunn/.test(await p.textContent('.paper')), `${name}: the notice names the destination`);
    await p.click('.ov [data-x]'); await nx();   // m_first_docs
    await p.click('[data-k="shift"]'); await p.waitForSelector('.paper'); ok(/Gleis 5/.test(await p.textContent('.paper')), `${name}: shift note moves platform 2 to 5`); await p.click('.ov [data-x]');
    await p.click('[data-k="map"]'); await p.waitForSelector('.paper svg'); await shot('06_map'); await p.click('.ov [data-x]');
    await p.click('[data-k="board"]'); await p.waitForSelector('.board'); await shot('07_board'); await p.click('.ov [data-x]');
    // save & exit, then continue from the checkpoint
    await p.click('#exitB'); await p.waitForSelector('.stage', { state: 'detached', timeout: 15000 }); await p.waitForSelector('.games', { timeout: 15000 });
    const resumeBtn = await p.textContent('[data-play="last60/c1"]'); ok(/Continue|أكمل|كمّل/.test(resumeBtn), `${name}: hub offers Continue (${resumeBtn.trim()})`);
    await p.click('[data-play="last60/c1"]'); await p.waitForSelector('#slv', { timeout: 15000 });
    ok(await p.isVisible('.clue.seen[data-k="notice"]'), `${name}: resumed with the clues already read`);
    await p.click('[data-k="vm"]'); await nx(); await nx(); await nx();   // m_voicemail, e_voicemail, m_first_listen
    await p.click('#slv'); await p.waitForSelector('.solve'); await shot('08_solve');
    const answer = async (tr, gl) => { await p.waitForSelector('.solve [data-tr]'); await p.click(`.solve [data-tr="${tr}"]`); await p.click(`.solve [data-gl="${gl}"]`); await p.click('#ck'); await p.waitForSelector('.box .cap'); return p.textContent('.box .cap'); };
    ok(/Meldung/.test(await answer('RB47', 3)), `${name}: wrong destination -> points to the notice`); await nx();
    ok(/Nachricht/.test(await answer('RB21', 2)), `${name}: right destination, wrong time -> points to the voicemail`); await nx();
    ok(/Gleis nicht|Schichtnotiz/.test(await answer('RE12', 2)), `${name}: right train, wrong platform -> points to the shift note`); await nx();
    await p.waitForSelector('#hb'); await p.click('#hb'); ok(await p.isVisible('.hint'), `${name}: hint shown`); await shot('09_hint');
    ok(/RE 12/.test(await answer('RE12', 5)), `${name}: RE 12 + Gleis 5 accepted`); await nx();
    await nx();   // m_60
    await p.waitForSelector('.ch [data-c="run"]'); await shot('10_sixty');
    ok(name === 'mobile' || await p.isVisible('#tmr'), `${name}: 60-second timer running`);
    await pick('run');
    for (let i = 0; i < 5; i++) await nx();      // pa_depart, m_run, m_null, pa_glitch, m_end
    await p.waitForSelector('.deb', { timeout: 15000 }); await shot('11_debrief');
    ok(/RE|Wie bitte/.test(await p.textContent('.deb')), `${name}: debrief with phrases`);
    // the memory round of the debrief: a wrong word comes again at the end, the score counts first tries
    const words = await p.evaluate(() => fetch('/arcade/media/last60/c1/chapter.json').then((r) => r.json()).then((ch) => Object.fromEntries(ch.glossary.map((g) => [g.de, [g.ar, g.en]]))));
    const recall = p.locator('.recall'), prompt = recall.locator('[role=status]'), choice = recall.locator('.choices button'); await recall.locator('summary').click();
    const firstWord = await prompt.textContent(); let turns = 0, again = false;
    for (; words[await prompt.textContent()]; turns++) { const w = await prompt.textContent(), all = await choice.allTextContents(), right = all.findIndex((x) => words[w].includes(x)); again = turns > 0 && w === firstWord; await choice.nth(turns ? right : (right + 1) % 3).click(); await choice.first().click(); }
    const score = await prompt.textContent(); ok(again && score.startsWith(`${turns - 2}/${turns - 1} `), `${name}: memory round repeats the wrong word at the end and counts first tries (${score})`);
    const st = await p.evaluate(() => fetch('/api/me/arcade').then((r) => r.json())); const last = st.arcade.runs[0];
    ok(last.status === 'completed' && last.state.choice === 'run' && last.state.tries === 4 && last.state.hints === 1, `${name}: run stored as completed with choice/tries/hints (${last.status}, ${last.state.choice}, ${last.state.tries}, ${last.state.hints})`);
    ok(TW.seen.length > 0 && !TW.hits.length, `${name}: toasts never cover a control (PQ-21; ${TW.seen.length} shown) ${TW.hits.slice(0, 3).join(' | ')}`);
    ok(!errs.length, `${name}: no JS errors ${errs.slice(0, 3).join(' | ')}`);
    if (name === 'desktop') await p.evaluate(() => localStorage.setItem('arc_prefs', JSON.stringify({ timer: false, tr: true, vol: 0.9 })));
    await c.close();
  }
  fs.writeFileSync(path.join(OUT, 'axe.json'), JSON.stringify(axeLog, null, 1));
  await b.close(); console.log(`${passes} passed, ${fails} failed`); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
