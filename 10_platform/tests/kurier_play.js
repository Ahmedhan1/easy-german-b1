// Run from 10_platform: node tests/kurier_play.js   (site on :8788; SHOTS=dir for screenshots)
// Kiez-Kurier (arcade): the whole game played in a real browser, every district to its end.
//  - who may open it: a guest is sent to the login, a student gets the map when the arcade is open
//  - map: six districts, only the first open; garage with five bikes, one owned; how-to-play
//  - district intro: twelve words with article colours, each one spoken
//  - district 1 (desktop, keyboard): every parcel to the right door, bottles collected → 3 stars, district 2 opens,
//    progress survives a reload; voice and synthesised sound play on delivery
//  - district 2 (phone, the der/die/das buttons): two wrong doors on purpose → 2 stars, both words in the review list
//  - district 3 (phone, swipes): three wrong doors → parcels damaged, no stars, district 4 stays locked; then again, clean
//  - districts 4-6 (phone, cones on the road avoided): all delivered; bottles buy a new bike colour in the garage
//  - pause: settings (translation off), resume; leaving the app pauses by itself; nothing sideways, controls ≥ 44 px, lane buttons ≥ 60 px, no script errors
const { chromium, devices } = require('playwright'); const fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', SH = process.env.SHOTS;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const shot = (p, n, o) => (SH ? p.screenshot({ path: `${SH}/kur_${n}.png`, ...(o || {}) }) : null);
const ART = ['der', 'die', 'das'];
// axe-core (WCAG 2.1 AA) on the map, the intro and the results, as in the other arcade tests
let AXE = null; for (const f of [process.env.AXE, '/opt/qa/node_modules/axe-core/axe.min.js', (() => { try { return require.resolve('axe-core/axe.min.js'); } catch { return null; } })()]) { if (!AXE && f) try { AXE = fs.readFileSync(f, 'utf8'); } catch {} }
const axe = async (p, n) => { if (!AXE) return ok(`${n}: axe-core available`, false, 'npm i axe-core');
  if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({ content: AXE });
  const r = await p.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }).then((x) => x.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id + '×' + v.nodes.length + ' ' + v.nodes[0].target.join(' '))));
  ok(`${n}: axe WCAG 2.1 AA, no serious/critical findings`, !r.length, r.join(' | ')); };
const HOOK = () => { window.__osc = 0; window.__said = []; const C = window.AudioContext; if (C) { const o = C.prototype.createOscillator; C.prototype.createOscillator = function () { window.__osc++; return o.call(this); }; }
const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (/kurier\/speech\//.test(this.src)) window.__said.push(decodeURIComponent(this.src.split('/').pop().replace('.mp3', '')).replace('-', ' ')); return pl.call(this); }; };

// the player: drives the bike from the game's state. plan(k, word) → lane to choose for parcel k (null = the right one)
async function ride(p, plan, how) {
  const tap = async (lane) => { if (how === 'keys') await p.keyboard.press(String(lane + 1)); else if (how === 'buttons') await p.click(`[data-lane="${lane}"]`); else {
    const box = await p.$eval('#kc', (c) => { const r = c.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }), cur = (await p.evaluate(() => __kurier.state())).lane;
    if (lane === cur) return; const dir = lane > cur ? 1 : -1; const y = box.y + box.h * 0.6, x0 = box.x + box.w / 2;
    await p.mouse.move(x0, y); await p.mouse.down(); await p.mouse.move(x0 + dir * 80, y, { steps: 4 }); await p.mouse.up(); } };
  let lastK = -1, wrongs = 0, ph = null; const lost = [];   // why each heart went: a door (k moved on) or a cone
  for (let n = 0; n < 4000; n++) {
    const s = await p.evaluate(() => window.__kurier && __kurier.state()); if (s && ph && s.hearts < ph.hearts) lost.push(s.k > ph.k ? 'door' : 'cone'); if (s) ph = s; if (!s || s.screen === 'end') break;
    if (s.screen === 'ride') {
      // like a player: the door decides while it is close, a cone close by is dodged, a bottle is picked up when the door is still far
      let want = null; const gateLane = s.gate != null && s.word ? (plan(s.k, s.word) ?? ART.indexOf(s.word[0])) : null;
      const cone = s.extras.find((e) => e.t === 'cone' && e.z > 0.5 && e.z < 0.85), bot = s.extras.find((e) => e.t === 'bottle' && e.z > 0.35 && e.z < 0.84);
      if (gateLane != null && (s.gate > 0.55 || !cone && !bot)) want = gateLane;
      else if (bot && (!cone || cone.lane !== bot.lane)) want = bot.lane; else if (gateLane != null) want = gateLane;
      if (want == null) want = s.lane;   // nothing to ride for (the pause after a door): still dodge a cone in this lane
      if (cone && want === cone.lane && !(gateLane != null && s.gate > 0.7)) want = [0, 1, 2].filter((l) => l !== cone.lane).sort((x, y) => Math.abs(x - (gateLane ?? s.lane)) - Math.abs(y - (gateLane ?? s.lane)))[0];
      // a swipe crosses the middle lane: never swipe into a lane whose cone is about to reach the rider
      const step = how === 'swipe' && Math.abs(want - s.lane) > 1 ? s.lane + Math.sign(want - s.lane) : want;
      const near = s.extras.some((e) => e.t === 'cone' && e.lane === step && e.z > 0.72);
      if (want !== s.lane && !(near && step !== want)) await tap(step);
      if (s.k !== lastK) lastK = s.k;
    }
    await p.waitForTimeout(60);
  }
  await p.waitForSelector('.kres', { timeout: 15000 });
  return { lost, ...(await p.evaluate(() => ({ title: document.querySelector('.kres h1').textContent, stars: document.querySelectorAll('.kres .kstars i.on').length, review: [...document.querySelectorAll('.kres .kw b')].map((b) => b.textContent), stats: [...document.querySelectorAll('.kstats b')].map((b) => b.textContent), next: !!document.getElementById('knext'), win: document.querySelector('.kres').classList.contains('win') }))) };
}
const fits = (p) => p.evaluate(() => { const vw = visualViewport.width; const small = [...document.querySelectorAll('button, a, input')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && r.bottom > 0 && r.right > 0 && r.top < innerHeight * 3 && (r.height < 44 && e.type !== 'checkbox') && getComputedStyle(e).visibility !== 'hidden'; }).map((e) => (e.id || e.className || e.tagName) + ':' + Math.round(e.getBoundingClientRect().height));
  return { side: document.documentElement.scrollWidth <= vw + 1 && innerWidth === Math.round(vw), small }; });

(async () => {
  const b = await chromium.launch(); const errs = [];
  try {
    // ------------------------------------------------ who may open it
    const g = await b.newContext(); const pg = await g.newPage(); await pg.goto(B + '/arcade/kurier/'); await pg.waitForURL(/\/account\//, { timeout: 15000 }).catch(() => {});
    ok('guest is sent to the login', /\/account\//.test(pg.url()), pg.url()); await g.close();
    const ts = String(Date.now()).slice(-7), st = await fetch(B + '/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Kur', last_name: 'St', phone: '0106' + ts, email: `kur${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }) });
    const ck = (st.headers.getSetCookie() || []).map((h) => h.split(';')[0]).filter(Boolean).map((kv) => { const [k, ...v] = kv.split('='); return { name: k, value: v.join('='), url: B }; });
    const sc = await b.newContext(); await sc.addCookies(ck); await sc.addInitScript(() => localStorage.setItem('dd_lang', 'en')); const ps = await sc.newPage(); await ps.goto(B + '/arcade/kurier/'); await ps.waitForSelector('.kcard h2', { timeout: 15000 });
    const op = await ps.evaluate(() => fetch('/api/me/arcade').then((r) => r.json()).then((j) => j.arcade.open));
    ok(`a student plays exactly when the arcade is open (now: ${op})`, !!(await ps.$('.kmap')) === op, (await ps.innerText('#kmain')).slice(0, 80)); await sc.close();

    // ------------------------------------------------ staff, desktop: map, intro, district 1 perfect
    const login = async (c) => { const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); await p.goto(B + '/admin/'); await p.waitForSelector('#pw', { state: 'visible' }); await p.fill('#pw', 'local-test-pass-123'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
      ok('staff preview account opened', (await p.evaluate(() => fetch('/api/admin/preview', { method: 'POST' }).then((r) => r.status))) === 200); return p; };
    const cd = await b.newContext({ viewport: { width: 1280, height: 800 } }); await cd.addInitScript(() => localStorage.setItem('dd_lang', 'en')); await cd.addInitScript(HOOK);
    const pd = await login(cd); await pd.goto(B + '/arcade/kurier/'); await pd.waitForSelector('.kmap');
    const m0 = await pd.evaluate(() => ({ n: document.querySelectorAll('.knode').length, open: document.querySelectorAll('.knode [data-go]').length, bikes: document.querySelectorAll('.kbike').length, own: document.querySelectorAll('.kbike .kmut').length, how: document.querySelectorAll('.kcard ol li').length }));
    ok('map: six districts, only the first open; garage with five bikes, one owned; how to play', m0.n === 6 && m0.open === 1 && m0.bikes === 5 && m0.own === 1 && m0.how === 3, JSON.stringify(m0));
    await shot(pd, 'map', { fullPage: true }); await axe(pd, 'map');
    await pd.click('[data-go="0"]'); await pd.waitForSelector('.kintro');
    const iw = await pd.$$eval('.kintro .kw', (xs) => xs.map((x) => x.textContent));
    ok('intro: twelve words with their article', iw.length === 12 && iw.every((t) => /^(der|die|das)/.test(t)), iw.slice(0, 2).join(' | '));
    await pd.click('.kintro [data-say="0"]'); await pd.waitForTimeout(200); ok('intro: a word is spoken with its article', await pd.evaluate(() => /^(der|die|das) \S+/.test(window.__said[0] || '')), await pd.evaluate(() => window.__said.join()));
    await shot(pd, 'intro'); await axe(pd, 'intro');
    await pd.click('#kstart'); await pd.waitForSelector('#kc'); await pd.waitForFunction(() => __kurier.state().screen === 'ride', null, { timeout: 8000 });
    await pd.waitForFunction(() => __kurier.state().gate > 0.5, null, { timeout: 8000 }); await pd.keyboard.press(String(['der', 'die', 'das'].indexOf((await pd.evaluate(() => __kurier.state().word[0]))) + 1)); await pd.waitForTimeout(250); await shot(pd, 'ride_desktop');
    const r1 = await ride(pd, () => null, 'keys');
    ok('district 1 (keyboard): delivered with 3 stars, 100 %, next district offered', r1.win && r1.stars === 3 && r1.stats[1] === '100%' && r1.next, JSON.stringify(r1));
    const snd = await pd.evaluate(() => ({ osc: window.__osc, said: window.__said.length }));
    ok('sound: synthesised notes played, every delivered word spoken', snd.osc > 50 && snd.said >= 13, JSON.stringify(snd));
    await shot(pd, 'result_3stars'); await axe(pd, 'results');
    await pd.reload(); await pd.waitForSelector('.kmap');
    const m1 = await pd.evaluate(() => ({ open: document.querySelectorAll('.knode [data-go]').length, stars: document.querySelectorAll('.knode:first-child .kstars i.on').length, best: /Score: \d+/.test(document.querySelector('.knode:first-child').textContent) }));
    ok('after a reload: district 2 open, 3 stars and the best score kept', m1.open === 2 && m1.stars === 3 && m1.best, JSON.stringify(m1));
    const save = await pd.evaluate(() => localStorage.getItem('dd_kurier_v1')); await cd.close();

    // ------------------------------------------------ staff, phone (Pixel 7): districts 2-6 with buttons and swipes
    const cp = await b.newContext({ ...devices['Pixel 7'] }); await cp.addInitScript((s) => { localStorage.setItem('dd_lang', 'ar'); if (!localStorage.getItem('dd_kurier_v1')) localStorage.setItem('dd_kurier_v1', s); }, save); await cp.addInitScript(HOOK);
    const pp = await login(cp); await pp.goto(B + '/arcade/kurier/'); await pp.waitForSelector('.kmap');
    const legend = await pp.$$eval('.kleg span', nodes => nodes.sort((a,b)=>a.getBoundingClientRect().x-b.getBoundingClientRect().x).map(el=>el.textContent));
    ok('Arabic map matches road lanes from left to right', legend.join(' ') === 'der die das', legend.join(' '));

    let f = await fits(pp); ok('phone map (Arabic): nothing sideways, every control ≥ 44 px', f.side && !f.small.length, JSON.stringify(f));
    await shot(pp, 'map_phone'); await axe(pp, 'phone map (Arabic)');
    await pp.click('[data-go="1"]'); await pp.waitForSelector('.kintro'); f = await fits(pp); ok('phone intro: fits, controls ≥ 44 px', f.side && !f.small.length, JSON.stringify(f));
    await pp.click('#kstart'); await pp.waitForSelector('#kc');
    const lanes = await pp.$$eval('.klane', (xs) => xs.map((x) => { const r = x.getBoundingClientRect(); return [x.textContent, Math.round(r.height), Math.round(r.left)]; }));
    ok('phone ride: der / die / das buttons left to right (also in Arabic), ≥ 60 px high', lanes.map((l) => l[0]).join() === 'der,die,das' && lanes.every((l) => l[1] >= 60) && lanes[0][2] < lanes[2][2], JSON.stringify(lanes));
    // pause: translation off, resume
    await pp.waitForFunction(() => __kurier.state().screen === 'ride', null, { timeout: 8000 }); await pp.click('#kpause'); await pp.waitForSelector('#kover:not([hidden])'); await shot(pp, 'pause');
    const zp = await pp.evaluate(() => __kurier.state().gate); await pp.waitForTimeout(700); ok('pause stops the street', (await pp.evaluate(() => __kurier.state().gate)) === zp);
    await pp.uncheck('#ktrn'); await pp.click('#kres'); ok('translation switched off from the pause menu', (await pp.textContent('#ktr')) === '');
    // leaving the app (another tab, a phone call): the ride pauses by itself and waits in the pause menu
    await pp.waitForFunction(() => __kurier.state().screen === 'ride', null, { timeout: 8000 });
    await pp.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    await pp.waitForSelector('#kover:not([hidden])', { timeout: 2000 }).catch(() => {});   // drawn with the next frame
    const hid = await pp.evaluate(() => ({ s: __kurier.state().screen, menu: !document.getElementById('kover').hidden }));
    await pp.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
    const back = await pp.evaluate(() => __kurier.state().screen);
    ok('leaving the app pauses the ride (pause menu), coming back keeps it paused until «resume»', hid.s === 'pause' && hid.menu && back === 'pause', JSON.stringify({ hid, back }));
    await pp.click('#kres');
    const bad2 = new Set([2, 6]);
    await pp.waitForFunction(() => __kurier.state().gate > 0.55, null, { timeout: 8000 }); await shot(pp, 'ride_phone');
    const r2 = await ride(pp, (k, w) => (bad2.has(k) ? (ART.indexOf(w[0]) + 1) % 3 : null), 'buttons');
    ok('district 2 (buttons): two wrong doors → 2 stars, both words in the review list', r2.win && r2.stars === 2 && r2.review.length === 2, JSON.stringify(r2));
    await shot(pp, 'result_2stars', { fullPage: true });
    await pp.click('#knext'); await pp.waitForSelector('.kintro'); await pp.click('#kstart'); await pp.waitForSelector('#kc');
    const r3 = await ride(pp, (k, w) => (ART.indexOf(w[0]) + 1) % 3, 'swipe');
    ok('district 3 (swipes): three wrong doors → parcels damaged, no stars, no next district', !r3.win && r3.stars === 0 && !r3.next && r3.review.length === 3, JSON.stringify(r3));
    await shot(pp, 'result_fail');
    await pp.click('#kmap'); await pp.waitForSelector('.kmap'); ok('district 4 stays locked after the failed ride', (await pp.$$('.knode [data-go]')).length === 3);
    await pp.click('[data-go="2"]'); await pp.waitForSelector('.kintro'); await pp.click('#kstart'); await pp.waitForSelector('#kc');
    let coneSeen = false; const watch = setInterval(async () => { try { if ((await pp.evaluate(() => __kurier.state().extras.some((e) => e.t === 'cone')))) coneSeen = true; } catch {} }, 300);
    const r3b = await ride(pp, () => null, 'swipe'); clearInterval(watch);
    ok('district 3 again (swipes, cones avoided): delivered with 3 stars', r3b.win && r3b.stars === 3, JSON.stringify(r3b)); ok('cones appear on the road from district 3', coneSeen);
    for (const i of [3, 4, 5]) {
      await pp.click('#kmap'); await pp.waitForSelector('.kmap'); await pp.click(`[data-go="${i}"]`); await pp.waitForSelector('.kintro'); await pp.click('#kstart'); await pp.waitForSelector('#kc');
      const r = await ride(pp, () => null, i === 4 ? 'swipe' : 'buttons'); ok(`district ${i + 1}: delivered`, r.win && r.stars === 3, JSON.stringify(r));
      if (i === 5) { ok('last district: no «next district» button', !r.next); await shot(pp, 'result_final'); }
    }
    await pp.click('#kmap'); await pp.waitForSelector('.kmap');
    const mf = await pp.evaluate(() => ({ stars: [...document.querySelectorAll('.knode')].map((n) => n.querySelectorAll('.kstars i.on').length), bottles: +document.getElementById('kbt').textContent }));
    ok('map after the playthrough: all six districts delivered', mf.stars.length === 6 && mf.stars.every((s) => s >= 2), JSON.stringify(mf));
    ok('bottles were collected on the way', mf.bottles >= 15, String(mf.bottles));
    await pp.click('[data-buy="mint"]'); await pp.waitForSelector('.kbike.on');
    const gar = await pp.evaluate(() => ({ on: document.querySelector('.kbike.on canvas').dataset.bike, left: +document.getElementById('kbt').textContent, save: JSON.parse(localStorage.getItem('dd_kurier_v1')) }));
    ok('garage: a new bike colour bought with bottles and in use', gar.on === '#34D399' && gar.left === mf.bottles - 15 && gar.save.bike === 'mint' && gar.save.bikes.includes('mint'), JSON.stringify({ on: gar.on, left: gar.left }));
    await shot(pp, 'map_final', { fullPage: true });
    await cp.close();
    ok('no script errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
