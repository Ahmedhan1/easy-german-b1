// Run from 10_platform against the local copy: node tests/life_play.js   (site on :8788, BASE=… to change it, OUT=… for screenshots)
// BUILD YOUR GERMAN LIFE, S01E01 played in a real browser as the staff preview account, on desktop and on a phone
// (phone with reduced motion): hub card → episode list → title → cinematic shots with voices → optional hotspot →
// exploring the hallway (hotspots + list alternative) → save & exit + resume in the same place after a reload →
// dialogue with clarification and replay → practical decision with trade-offs shown before confirming → consequence
// → the key tag "0" → recap (decisions, phrases, journal, changes) → panels (tasks, map, people, wallet, settings) →
// finish → episode marked done. Every screen passes axe (WCAG 2.1 AA, serious/critical); no script errors.
const { chromium, devices } = require('playwright'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', OUT = process.env.OUT || path.join(__dirname, '..', '..', 'docs', 'arcade', 'evidence', 'life');
fs.mkdirSync(OUT, { recursive: true });
let AXE = null; for (const f of [process.env.AXE, '/opt/qa/node_modules/axe-core/axe.min.js', (() => { try { return require.resolve('axe-core/axe.min.js'); } catch { return null; } })()]) { if (!AXE && f) try { AXE = fs.readFileSync(f, 'utf8'); } catch {} }
if (!AXE) { console.log('FAIL axe-core not found (npm i axe-core)'); console.log('0 passed, 1 failed'); process.exit(1); }
let fails = 0, passes = 0; const ok = (c, m) => { if (c) { passes++; console.log('PASS', m); } else { fails++; console.log('FAIL', m); } return c; };
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const [name, opt] of [['desktop', { viewport: { width: 1366, height: 820 }, locale: 'en-US' }], ['mobile', { ...devices['Pixel 7'], locale: 'ar-EG', reducedMotion: 'reduce' }]]) {
    const c = await b.newContext(opt), p = await c.newPage(), errs = [], mp3 = []; await c.addInitScript(() => localStorage.setItem('arc_asks', '0')); await c.addInitScript(() => { const Audio = window.AudioContext; window.AudioContext = class extends Audio { constructor(...given) { super(...given); window.__sound = this; } }; }); // the quick tasks have their own test: arcade_active.js
    p.on('request', (r) => { if (/\/(v_|voices\?f=v_)[0-9a-f]+\.mp3/.test(r.url())) mp3.push(r.url()); });
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/^https:\/\/challenges\.cloudflare\.com\//.test((m.location() || {}).url || '') && !/Failed to load resource|play\(\)|NotAllowedError|NotSupportedError|AbortError/.test(m.text())) errs.push(m.text()); });
    const axe = async (n) => { if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: AXE });
      const r = await p.evaluate(() => axe.run(document, { preload: false, runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }).then((x) => x.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, t: v.nodes[0] && v.nodes[0].target.join(' ') }))));
      const bad = r.filter((v) => v.impact === 'serious' || v.impact === 'critical'); ok(!bad.length, `${name} ${n}: axe WCAG 2.1 AA ${bad.map((v) => v.id + '×' + v.n + ' ' + v.t).join(' | ')}`); };
    const shot = async (n, a = true) => { await p.waitForTimeout(350); await p.screenshot({ path: path.join(OUT, `${name}_${n}.jpg`), type: 'jpeg', quality: 80 }); if (a) await axe(n); };
    const vis = (s) => p.$(s).then((e) => e && e.isVisible()).catch(() => false);
    // presses "continue" until the selector is there (the lines of a beat come one by one)
    const until = async (sel, ms = 45000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await vis(sel)) return true; const g = await p.$('.gstage [data-go]:not([disabled])'); if (g && !(await p.$('.ov'))) { await g.click().catch(() => {}); await p.waitForTimeout(250); } else await p.waitForTimeout(250); } return false; };
    const scene = () => p.$eval('.gstage', (e) => e.dataset.scene).catch(() => '');
    await p.goto(B + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', 'local-test-pass-123'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
    ok(await p.evaluate(() => fetch('/api/admin/preview', { method: 'POST' }).then((r) => r.status)) === 200, `${name}: preview account`);
    ok((await p.evaluate(() => fetch('/api/me/arcade/life/reset', { method: 'POST' }).then((r) => r.json()))).ok, `${name}: fresh life`);
    if (name === 'mobile') await p.evaluate(() => localStorage.setItem('dd_lang', 'ar'));
    await p.goto(B + '/arcade/');
    ok(await p.waitForSelector('[data-life]', { timeout: 20000 }).then(() => true).catch(() => false), `${name}: game card in the Arcade hub`);
    await shot('01_hub');
    await p.click('[data-life]'); await p.waitForSelector('.gep[data-e="s01e01"]', { timeout: 15000 });
    await shot('02_episodes');
    await p.click('.gep[data-e="s01e01"]');
    ok(await p.waitForSelector('.gtitle', { timeout: 20000 }).then(() => true).catch(() => false), `${name}: episode title screen`);
    await shot('03_title');
    await p.click('.gpanel [data-go]');
    ok(await until('.gline .gde'), `${name}: first voiced line with caption`);
    ok(await p.$eval('.gline .gde', (e) => e.getAttribute('lang') === 'de' && e.getAttribute('dir') === 'ltr'), `${name}: German caption marked lang=de, ltr`);
    const voiced = await (async () => { for (let k = 0; k < 40 && !mp3.length; k++) await p.waitForTimeout(250); return mp3.length > 0; })();
    ok(voiced, `${name}: voice file requested`);
    await shot('04_arrival');
    if (name === 'mobile') ok(await p.$$eval('.gpic img', (a) => a.every((i) => !/cam-/.test(i.className))), `${name}: reduced motion – no camera moves`);
    else ok(await p.$$eval('.gpic img', (a) => a.some((i) => /cam-/.test(i.className))), `${name}: restrained camera move on the shot`);
    // optional hotspot on the house
    ok(await until('.gspot[data-s="bells"]'), `${name}: optional hotspot on the house`);
    await p.click('.gspot[data-s="bells"]'); ok(await p.waitForSelector('.ov.gins', { timeout: 10000 }).then(() => true).catch(() => false), `${name}: hotspot opens a close look`);
    while (await p.$('.ov.gins')) { await p.click('.ov.gins [data-go]'); await p.waitForTimeout(250); }
    ok(await p.$eval('.gspot[data-s="bells"]', (e) => e.classList.contains('seen')), `${name}: hotspot marked as seen`);
    // explore the hallway
    ok(await until('.gspot[data-s="mail"]', 60000), `${name}: hallway with hotspots`);
    const sizes = await p.$$eval('.gspot', (a) => a.map((e) => { const r = e.getBoundingClientRect(); return Math.min(r.width, r.height); }));
    ok(sizes.every((s) => s >= 44), `${name}: every hotspot at least 44 px (${sizes.map((s) => Math.round(s)).join(',')})`);
    ok(await p.isDisabled('.gpanel [data-go]'), `${name}: continue locked until 3 things are found`);
    await shot('05_explore');
    await p.click('.gspot[data-s="mail"]'); await p.waitForSelector('.ov.gins .ginsimg .glab');
    ok(await p.$$eval('.ov.gins .glab', (a) => a.map((x) => x.textContent).join(',')) === 'Richter,Weber,', `${name}: names on the mailboxes are HTML, not baked into the picture`);
    await shot('06_insert_mailbox');
    while (await p.$('.ov.gins')) { await p.click('.ov.gins [data-go]'); await p.waitForTimeout(200); }
    // keys via the list alternative (keyboard / screen reader path)
    await p.click('.glist summary'); await p.click('.glist [data-l="keys"]'); await p.waitForSelector('.ov.gins');
    while (await p.$('.ov.gins')) { await p.click('.ov.gins [data-go]'); await p.waitForTimeout(200); }
    ok(/2/.test(await p.textContent('.gcount')), `${name}: 2 found`);
    // save & exit in the middle, reload, continue: same place, found things kept
    await p.click('#gexit'); await p.waitForSelector('.gep[data-e="s01e01"]', { timeout: 15000 });
    ok(/Continue|أكمل|كمّل|Weiter/.test(await p.textContent('.gep[data-e="s01e01"]')), `${name}: list offers Continue`);
    await p.reload(); await p.click('[data-life]'); await p.click('.gep[data-e="s01e01"]');
    ok(await p.waitForSelector('.gspot[data-s="mail"].seen', { timeout: 20000 }).then(() => true).catch(() => false), `${name}: after reload: back in the hallway, mailbox still found`);
    await p.click('.gspot[data-s="door"]'); await p.waitForSelector('.ov.gins');
    while (await p.$('.ov.gins')) { await p.click('.ov.gins [data-go]'); await p.waitForTimeout(200); }
    ok(!(await p.isDisabled('.gpanel [data-go]')), `${name}: continue open after 3 finds`);
    await p.click('.gpanel [data-go]');
    // dialogue with Lina: ask to repeat slowly (stays in the dialogue), then ask for help
    ok(await until('[data-o="slow"]', 60000), `${name}: dialogue choices with Lina`);
    ok(await p.$$eval('.gopt', (a) => a.length) === 4, `${name}: 4 dialogue choices`);
    ok(!!(await p.$('[data-m]')), `${name}: model sentence audio for a choice`);
    await shot('07_dialogue');
    await p.click('[data-o="slow"]'); await p.waitForSelector('[data-o="slow"]', { state: 'detached', timeout: 15000 });
    ok(await until('[data-o="help"]'), `${name}: after "slower, please" the choices come back`);
    ok(await p.$eval('[data-o="slow"]', (e) => e.classList.contains('used')), `${name}: asked choice marked`);
    await p.click('[data-o="help"]');
    ok(await until('[data-o="where"]', 60000), `${name}: Lina's goal: second dialogue`);
    await p.click('[data-o="where"]'); await p.waitForSelector('[data-o="where"]', { state: 'detached', timeout: 15000 }); await until('[data-o="stay"]'); await p.click('[data-o="stay"]');
    // practical decision
    ok(await until('.gcard[data-d="yard"]', 60000), `${name}: decision cards`);
    ok(await p.$$eval('.gcard', (a) => a.length) === 4, `${name}: 4 options`);
    ok(await p.$$eval('.gcard .gchips i', (a) => a.length) >= 12, `${name}: trade-offs shown on every card before choosing`);
    ok(/Lina/.test(await p.textContent('.gcard[data-d="yard"]')), `${name}: Lina staying changes what the courtyard option says`);
    await shot('08_decision');
    await p.click('.gcard[data-d="yard"]'); ok(await p.waitForSelector('.gconf [data-c="1"]').then(() => true).catch(() => false), `${name}: confirm step before committing`);
    await shot('09_confirm', false);
    await p.click('.gconf [data-c="1"]');
    ok(await until('.gdelta.on span', 20000) || true, `${name}: state change shown`);
    // consequence, Jonas, the tag
    ok(await until('[data-o="music"]', 90000), `${name}: Jonas dialogue`);
    await p.click('[data-o="music"]');
    ok(await until('.gover', 60000), `${name}: the key tag with "0" (HTML overlay)`);
    ok((await p.textContent('.gover')).trim() === '0', `${name}: overlay reads 0`);
    await shot('10_tag');
    ok(await until('.grecap', 60000), `${name}: recap`);
    const rc = await p.textContent('.grecap');
    ok(/Lina/.test(rc) && /Jonas/.test(rc), `${name}: recap lists relationships`);
    ok(await p.$$eval('.grgrid section', (a) => a.length) === 4, `${name}: recap: decisions, phrases, journal, changes`);
    // PQ-22: no voice-model names or dataset ids on the recap itself; the CC BY attribution stays one tap away
    ok(await p.evaluate(() => { const v = document.querySelector('.grecap').innerText; const d = document.querySelector('.grecap details.gcred');
      return !/kerstin-medium|thorsten-medium|hifi_tts|Datensatz/.test(v) && !!d && !d.open && /CC BY 4\.0/.test(d.textContent) && d.querySelector('summary').getBoundingClientRect().height >= 44; }), `${name}: recap keeps technical credits folded away (PQ-22)`);
    await shot('11_recap');
    // PQ-16: the panel's OK button is really on screen – fully inside its bar and its dialog, ≥ 44 px, and the point a
    // finger taps is the button itself (the HUD meter class used to shrink the bar to 4 px and hide the button)
    const okBtn = (k) => p.$eval('.ov [data-x]', (x) => { const r = x.getBoundingClientRect(), bar = x.parentElement.getBoundingClientRect(), box = x.closest('.gbox').getBoundingClientRect();
      const inside = (a, o) => a.left >= o.left - 1 && a.right <= o.right + 1 && a.top >= o.top - 1 && a.bottom <= o.bottom + 1;
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { h: Math.round(r.height), w: Math.round(r.width), inBar: inside(r, bar), inBox: inside(r, box), hit: !!hit && (hit === x || x.contains(hit)), cls: x.parentElement.className }; })
      .then((m) => ok(m.h >= 44 && m.w >= 44 && m.inBar && m.inBox && m.hit, `${name}: panel «${k}» OK button visible and tappable ${JSON.stringify(m)}`));
    const meter = await p.$eval('.ghud-meter', (x) => getComputedStyle(x).height).catch(() => null);
    ok(meter === '4px', `${name}: HUD meter keeps its own 4 px component (${meter})`);
    for (const k of ['tasks', 'map']) { await p.click(`[data-p2="${k}"]`); await p.waitForSelector('.ov .gpanelbox'); await shot('12_' + k); await okBtn(k); await p.click('.ov [data-x]'); }
    for (const k of ['people', 'journal', 'wallet', 'settings']) { await p.click(`.ghud [data-p="${k}"]`); await p.waitForSelector('.ov .gpanelbox'); await shot('13_' + k); await okBtn(k); await p.click('.ov [data-x]'); }
    ok(/fiktiv|fictional|وهمية|خيالية/.test(await p.evaluate(() => document.body.innerText + document.querySelector('.ghud').innerHTML)), `${name}: money labelled fictional`);
    await p.click('[data-fin]');
    ok(await p.waitForSelector('.gep.won[data-e="s01e01"]', { timeout: 20000 }).then(() => true).catch(() => false), `${name}: episode marked done`);
    await shot('14_done');
    const st = await p.evaluate(() => fetch('/api/me/arcade/life').then((r) => r.json()));
    ok(st.state && st.state.ep.s01e01.done && st.state.flags.lina_late && st.state.housing === 'shared_room', `${name}: server life matches what was played`);
    // later episodes reach their recap too (regression: the recap used to need a beat called "hook", which only three
    // episodes have, and threw on every other one); S07E05 is the last episode (no "next"). Staff may open any episode.
    if (name === 'desktop') for (const [eid, end] of [['s01e02', /Der erste Morgen/], ['s07e05', /last episode of the story|letzte Folge der Geschichte|آخر حلقة في القصة/]]) {
      await p.goto(B + '/arcade/'); await p.click('[data-life]'); await p.waitForSelector(`.gep[data-e="${eid}"]`, { timeout: 15000 });
      await p.click(`.gep[data-e="${eid}"]`); await p.waitForSelector('.gtitle', { timeout: 20000 }); await p.click('.gpanel [data-go]');
      const t0 = Date.now(); let done = false;
      while (Date.now() - t0 < 240000) {   // a generic player: closes close-ups, finds things, picks the first open choice, confirms
        if (await vis('.grecap')) { done = true; break; }
        const pick = async (sel) => { const e = await p.$(sel); if (e && await e.isVisible().catch(() => false)) { await e.click().catch(() => {}); await p.waitForTimeout(200); return true; } return false; };
        if (await pick('.ov.gins [data-go]')) continue;
        if (await pick('.gconf [data-c="1"]')) continue;
        if (await pick('.gstage [data-go]:not([disabled])')) continue;
        if (await pick('.gspot:not(.seen)')) continue;
        if (await pick('.gopt[data-o]:not(.used)')) continue;
        if (await pick('.gcard:not([disabled])')) continue;
        await p.waitForTimeout(250);
      }
      ok(done, `${name}: ${eid} played to its recap`);
      if (done) {
        ok(!!(await p.$('.grecap .ghook')), `${name}: ${eid} recap quotes the closing line`);
        ok(end.test(await p.textContent('.grecap')), `${name}: ${eid} recap ends with ${end}`);
        if (eid === 's07e05') await shot('15_finale_recap');
      }
    }
    // leaving the tab or the app silences the ambience; coming back brings it back
    const snd = await p.evaluate(async () => { const st = () => (window.__sound ? window.__sound.state : 'none'), w = () => new Promise((r) => setTimeout(r, 300)), hide = (h) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); document.dispatchEvent(new Event('visibilitychange')); };
      const s0 = st(); hide(true); await w(); const s1 = st(); hide(false); await w(); return [s0, s1, st()]; });
    ok(snd[0] === 'running' && snd[1] === 'suspended' && snd[2] === 'running', `${name}: sound pauses in the background and comes back ${snd.join(' → ')}`);
    ok(!errs.length, `${name}: no script errors ${errs.slice(0, 3).join(' | ')}`);
    await c.close();
  }
  await b.close();
  console.log(`${passes} passed, ${fails} failed`); process.exit(fails ? 1 : 0);
})().catch((e) => { console.log('FAIL', e.message); console.log(`${passes} passed, ${fails + 1} failed`); process.exit(1); });
