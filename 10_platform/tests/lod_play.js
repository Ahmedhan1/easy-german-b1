// Run from 10_platform against the local copy: node tests/lod_play.js   (site on :8788, BASE=… to change it, OUT=… for screenshots)
// LIE OR DIE, stage s0101, played start to finish as the staff preview account on desktop and phone: level map, intro,
// cinematic, evidence (one wrong card first), save & exit + resume, interview, document comparison, the rhythm round
// (three wrong calls -> the truth "dies" -> restart at half value), verdict, debrief, score, weekly ranking.
// Also: the answer key is never served, answers are judged by the server only, and every screen passes axe (WCAG 2.1 AA).
const { chromium, devices } = require('playwright'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT || path.join(__dirname, '..', '..', 'docs', 'arcade', 'evidence', 'lod');
fs.mkdirSync(OUT, { recursive: true });
let AXE = null; for (const f of [process.env.AXE, '/opt/qa/node_modules/axe-core/axe.min.js', (() => { try { return require.resolve('axe-core/axe.min.js'); } catch { return null; } })()]) { if (!AXE && f) try { AXE = fs.readFileSync(f, 'utf8'); } catch {} }
if (!AXE) { console.log('FAIL axe-core not found (npm i axe-core): the accessibility checks cannot run'); console.log('0 passed, 1 failed'); process.exit(1); }
// the answers come from the built key (the test reads the file; the browser never gets it)
const KEY = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'arcade_media', 'lieordie', 's0101', 'key.json'), 'utf8'));
const STAGE = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'arcade_media', 'lieordie', 's0101', 'stage.json'), 'utf8'));
const stepOf = (t) => Object.entries(KEY.steps).find(([, v]) => v.type === t);
let fails = 0, passes = 0; const resTxt = (p, cls) => p.waitForFunction((c) => { const h = document.querySelector('.lres.' + c + ' h3'); return h && h.textContent; }, cls, { timeout: 10000 }).then((h) => h.jsonValue());
const ok = (c, m) => { if (c) { passes++; console.log('PASS', m); } else { fails++; console.log('FAIL', m); } };
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [name, opt] of [['desktop', { viewport: { width: 1366, height: 800 }, locale: 'en-US' }], ['mobile', { ...devices['Pixel 7'], locale: 'ar-EG' }]]) {
    const c = await b.newContext(opt); await c.addInitScript(() => localStorage.setItem('arc_asks', '0')); // the quick tasks have their own test: arcade_active.js
    await c.addInitScript(() => { window.__vo = []; const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (!window.__vo.includes(this)) window.__vo.push(this); return pl.apply(this, arguments); }; });
    const p = await c.newPage(), errs = []; const TW = await require('./_toastwatch')(p);
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/^https:\/\/challenges\.cloudflare\.com\//.test((m.location() || {}).url || '') && !/Failed to load resource|play\(\)|NotAllowedError|NotSupportedError|GPU stall|WebGL/.test(m.text())) errs.push(m.text()); });
    // axe measures colours: wait until fade-ins (finite animations) are over, so a half-transparent button is not
    // measured mid-fade (TST-04); infinite background animations are left alone, at most 3 s
    const settle = () => p.evaluate(() => Promise.race([new Promise((r) => setTimeout(r, 3000)), Promise.all(document.getAnimations().filter((a) => a.effect && isFinite(a.effect.getComputedTiming().endTime)).map((a) => a.finished.catch(() => {})))]));
    const axe = async (n) => { await settle(); if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: AXE });
      const r = await p.evaluate(() => axe.run(document, { preload: false, runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }).then((x) => x.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, t: v.nodes[0] && v.nodes[0].target.join(' ') }))));
      const bad = r.filter((v) => v.impact === 'serious' || v.impact === 'critical'); ok(!bad.length, `${name} ${n}: axe WCAG 2.1 AA ${bad.map((v) => v.id + '×' + v.n + ' ' + v.t).join(' | ')}`); };
    const shot = async (n, a = true) => { await p.screenshot({ path: path.join(OUT, `${name}_${n}.jpg`), type: 'jpeg', quality: 78 }); if (a) await axe(n); };
    // taps through voiced lines (Space) until the element is there
    const until = async (sel, ms = 60000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.$(sel).then((e) => e && e.isVisible()).catch(() => false)) return true; await p.evaluate(() => document.activeElement && document.activeElement.blur()).catch(() => {}); await p.keyboard.press('Space').catch(() => {}); await p.waitForTimeout(250); } return false; };
    const nextRes = async () => { ok(await until('.lres [data-n]', 15000), `${name}: result with explanation`); await p.click('.lres [data-n]'); };
    await p.goto(B + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', 'local-test-pass-123'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => fetch('/api/admin/preview', { method: 'POST' }).then((r) => r.status)) === 200, `${name}: preview account`);
    if (name === 'mobile') await p.evaluate(() => localStorage.setItem('dd_lang', 'ar'));
    // the key is never served, not even to staff; the stage file has no answers in it
    const keyStatus = await p.evaluate(() => fetch('/arcade/media/lieordie/s0101/key.json').then((r) => r.status));
    ok(keyStatus === 404, `${name}: key.json is not served (${keyStatus})`);
    const sj = await p.evaluate(() => fetch('/arcade/media/lieordie/s0101/stage.json').then((r) => r.text()));
    ok(!/"answer"|"answers"|"why"/.test(sj), `${name}: stage.json holds no answers or explanations`);
    await p.addInitScript(() => {
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function(...args) {
        if (this.tagName === 'AUDIO') this.addEventListener('timeupdate', () => {
          if ((/\/lieordie\/.*\/v_[^/]+\.mp3/.test(this.currentSrc) || this.currentSrc.startsWith('blob:')) && this.duration > .3 && this.currentTime > .08 && !this.muted && this.volume > 0 && !this.paused)
            window.__stageAudioPlayed = true;
        }, {signal: AbortSignal.timeout(8000)});
        return play.apply(this,args);
      };
    });
    await p.goto(B + '/arcade/'); await p.waitForSelector('[data-lod]', { timeout: 15000 }); await shot('01_hub');
    await p.click('[data-lod]'); await p.waitForSelector('.ltile[data-s="s0101"]', { timeout: 15000 }); await p.waitForTimeout(600); await shot('02_map');
    ok(await p.isEnabled('.ltile[data-s="s0101"]'), `${name}: stage 1 open`);
    await p.click('.ltile[data-s="s0101"]');
    await p.waitForSelector('.lstage', { timeout: 15000 });
    const fresh = await p.waitForSelector('.lintro button', { timeout: 20000 }).catch(() => null);
    if (fresh) { await p.waitForTimeout(800); await shot('03_intro'); await p.click('.lintro button'); }
    // cinematic: voiced lines, captions, renderer
    await p.waitForSelector('.lsub.on .lline', { timeout: 20000 }); await p.waitForTimeout(1200); await shot('04_cine', false);
    ok(await p.evaluate(() => !document.querySelector('.lview').classList.contains('nogl')), `${name}: WebGL renderer active`);
    const voiced = await p.waitForFunction(() => window.__stageAudioPlayed === true, null, {timeout:5000}).then(()=>true,()=>false);
    ok(voiced, `${name}: voice line playing`);
    await p.click('.lskip');
    await until('.lskip'); await p.click('.lskip');   // second cinematic (gallery)
    // evidence: wrong card first (server says wrong, try 2 of 3), then the right one (half points)
    const [iI, kI] = stepOf('inspect');
    await p.waitForSelector('.lcard', { timeout: 20000 }); await p.waitForTimeout(400); await shot('05_inspect');
    const wrongCard = STAGE.steps[+iI].cards.find((x) => x.id !== kI.answer).id;
    await p.click(`.lcard[data-c="${wrongCard}"]`); await p.waitForSelector('.ov .ldoc'); await shot('06_evidence'); await p.click('.ov [data-x]');
    await p.click('.lbox [data-p]');
    // the result banner hides itself after a few seconds: read its text the moment it shows
    const badTxt = await resTxt(p, 'bad');
    await shot('07_wrong', false);
    ok(/2/.test(badTxt), `${name}: wrong card -> attempt 2 of 3 (${badTxt})`);
    await p.waitForSelector('.lres', { state: 'detached', timeout: 8000 });
    await p.click(`.lcard[data-c="${kI.answer}"]`); await p.click('.ov [data-x]'); await p.click('.lbox [data-p]');
    ok(/\+5/.test(await resTxt(p, 'ok')), `${name}: right at the second try = half points (+5)`);
    await nextRes();
    // save & exit in the middle of the interview, then resume
    await until('.lq', 30000);
    await p.click('.lint .lq >> nth=0'); await until('.lint:not(.dim) .lq.done', 30000);
    ok((await p.textContent('#lnn')).trim() !== '', `${name}: interview answer went into the notebook`);
    await p.click('#lexit'); await p.waitForSelector('.lstage', { state: 'detached', timeout: 15000 }); await p.waitForSelector('.ltile[data-s="s0101"]');
    ok(/Continue|أكمل|كمّل/.test(await p.textContent('.ltile[data-s="s0101"]')), `${name}: map offers Continue`);
    await p.click('.ltile[data-s="s0101"]'); await until('.lint:not(.dim) .lq', 30000);
    ok(await p.isVisible('.lq.done'), `${name}: resumed in the interview with the asked question kept`);
    await shot('08_interview');
    for (let k = 1; k < 4; k++) { await until('.lint:not(.dim) .lq', 30000); const q = await p.$('.lint:not(.dim) .lq:not(.done)'); if (!q) break; await q.click(); await p.waitForTimeout(300); }
    await until('.lint:not(.dim) [data-end]:not([disabled])', 60000);
    await p.click('#lnote'); await p.waitForSelector('.ov .lnotes'); await shot('09_notebook'); await p.click('.ov [data-x]');
    await p.click('[data-end]');
    // comparison of two documents
    const [, kC] = stepOf('compare');
    ok(await until('.ldl', 60000), `${name}: comparison shown`); await p.waitForTimeout(400); await shot('10_compare');
    await p.click(`.ldl[data-l="${kC.answer}"]`); await p.click('.lbox [data-p]');
    ok(/\+10/.test(await resTxt(p, 'ok')), `${name}: comparison right at the first try (+10)`); await nextRes();
    // rhythm round: three wrong calls kill the truth, the round restarts, then all right
    const [iR, kR] = stepOf('rhythm'); const st = STAGE.steps[+iR].stmts;
    ok(await until('.lvb [data-v]:not([disabled])', 90000), `${name}: rhythm round started`); await shot('11_rhythm');
    // «a / b» counters read left to right also on the Arabic screen (they showed as «59 / 20» and «6 / 1»), and the German
    // stage title is cut at its end, not at its start
    const bidi = await p.evaluate(() => { const order = (el) => { const tn = [...el.childNodes].length && document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode(); if (!tn) return null;
        const t = tn.textContent, i = t.indexOf('/'), r = document.createRange(); r.setStart(tn, 0); r.setEnd(tn, 1); const a = r.getBoundingClientRect().left; r.setStart(tn, t.length - 1); r.setEnd(tn, t.length); return { t, ltr: a < r.getBoundingClientRect().left && i > 0 }; };
      const tt = document.querySelector('#lttl [lang="de"]'), cut = tt && tt.scrollWidth > tt.clientWidth;
      return { score: order(document.getElementById('lsc')), count: order([...document.querySelectorAll('.lrh .lmuted')].pop()), title: tt ? { cut, dir: getComputedStyle(tt).direction, start: tt.getBoundingClientRect().left <= tt.parentElement.getBoundingClientRect().right } : null }; });
    ok(bidi.score && bidi.score.ltr && bidi.count && bidi.count.ltr && bidi.title && bidi.title.dir === 'ltr', `${name}: score and statement counters read left to right, German title isolated left to right ${JSON.stringify(bidi)}`);
    for (let k = 0; k < 3; k++) {
      if (k) await until('.lvb [data-v]:not([disabled])', 30000);
      const want = kR.answers[st[k].id], wrong = ['WAHR', 'LUEGE', 'IRRTUM'].find((v) => v !== want);
      await p.click(`.lvb [data-v="${wrong}"]`); await p.waitForSelector('.lvb .badv', { timeout: 10000 });
      if (k === 0) await shot('12_rhythm_wrong', false);
    }
    ok(await until('.ldie button', 15000), `${name}: credibility at zero -> the truth dies`); await shot('13_die');
    await p.click('.ldie button');
    for (const s of st) {
      ok(await until('.lvb [data-v]:not([disabled])', 30000), `${name}: statement ${s.id}`);
      await p.keyboard.press(String(['WAHR', 'LUEGE', 'IRRTUM'].indexOf(kR.answers[s.id]) + 1));
      await p.waitForSelector('.lvb .good', { timeout: 10000 });
      if (s.id === 't3') await shot('14_rhythm_right', false);
    }
    // verdict
    const [, kV] = stepOf('choice');
    ok(await until('.lopt', 60000), `${name}: verdict shown`); await p.waitForTimeout(400); await shot('15_verdict');
    await p.click(`.lopt[data-o="${kV.answer}"]`); await p.waitForSelector('.lres.ok', { timeout: 10000 }); await nextRes();
    ok(await until('.ldeb', 60000), `${name}: debrief`); await shot('16_debrief');
    ok(await p.evaluate(() => { const b = document.querySelector('.ldeb'), d = b.querySelector('details.lcredits');
      return !/kerstin-medium|thorsten-medium|hifi_tts|Datensatz/.test(b.innerText) && !!d && !d.open && /CC BY 4\.0/.test(d.textContent) && d.querySelector('summary').getBoundingClientRect().height >= 44; }), `${name}: debrief keeps technical credits folded away (PQ-22)`);
    await p.click('.ldeb [data-n]');
    await p.waitForSelector('.lscore', { timeout: 15000 }); await p.waitForTimeout(2200); await shot('17_score');
    const sc = +(await p.textContent('#lcount'));
    // expected: inspect 5/10, interview 5, compare 10, rhythm 24 * 0.5 (second attempt) = 12, verdict 10 -> 42/59 -> 64 + clean max(0, 10 - 0 - 4) = 6 -> 70
    ok(sc === 70, `${name}: final score computed by the server (${sc}, expected 70)`);
    ok(await until('#lrank:not(:empty)', 8000), `${name}: weekly rank shown (${await p.textContent('#lrank')})`);
    await p.click('[data-m]'); await p.waitForSelector('.lboard li', { timeout: 15000 }); await shot('18_board');
    ok(/70|100/.test(await p.textContent('.ltile[data-s="s0101"]')), `${name}: best score on the map`);
    // answering after the run is closed is refused
    const closed = await p.evaluate(async () => { const r = await fetch('/api/me/arcade/lod').then((x) => x.json()); return r.runs.filter((x) => x.chapter === 's0101').length; });
    ok(closed === 0, `${name}: no open run of the played stage left`);
    ok(!TW.hits.length, `${name}: toasts never cover a control (PQ-21; ${TW.seen.length} shown) ${TW.hits.slice(0, 3).join(' | ')}`);
    ok(!errs.length, `${name}: no script errors ${errs.slice(0, 3).join(' | ')}`);
    await c.close();
  }
  await b.close();
  console.log(`${passes} passed, ${fails} failed`); process.exit(fails ? 1 : 0);
})().catch((e) => { console.log('FAIL', e.message); console.log(`${passes} passed, ${fails + 1} failed`); process.exit(1); });
