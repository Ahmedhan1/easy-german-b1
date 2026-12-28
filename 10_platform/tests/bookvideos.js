// Run from 10_platform: node tests/bookvideos.js  (see tests/README.md – needs the site on :8788 and the books Worker on :8797,
// the dabei:* keys of the books in the local KV and a local licence TEST-READ-ERAA-BCDE for books 1–5)
// Books: explanations in English by default, switch EN / ع / DE in every book, native-speaker videos at every grammar rule
// (played inside the page, German subtitles, speed, A–B loop, record & compare), Grammar Compass in three languages,
// the admin changes the videos in the platform and the books show the change, the student app lists the videos.
const __P = require('path');
const { chromium } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav'); const { execSync } = require('child_process');
const L = process.env.BASE || 'http://127.0.0.1:8788', BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), PW = 'local-test-pass-123', ROOT = __P.resolve(__dirname, '..');
const KEY = process.env.BOOK_KEY || 'TEST-READ-ERAA-BCDE';
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
// a stand-in for the YouTube IFrame API: a player whose clock runs while it plays (no network needed)
const FAKE_YT = `window.__ytCalls = []; window.YT = { Player: function (id, o) { var self = this, t = 0, rate = 1, st = 2, last = Date.now();
  setInterval(function () { var n = Date.now(); if (st === 1) t += (n - last) / 1000 * rate; last = n; }, 50);
  var el = document.getElementById(id), f = document.createElement('iframe'); f.src = 'about:blank#' + o.videoId; f.dataset.cc = o.playerVars.cc_load_policy + ':' + o.playerVars.cc_lang_pref; el.replaceWith(f);
  self.getCurrentTime = function () { return t; }; self.seekTo = function (s) { __ytCalls.push('seek:' + Math.round(s * 10) / 10); t = s; };
  self.playVideo = function () { __ytCalls.push('play'); st = 1; }; self.pauseVideo = function () { __ytCalls.push('pause'); st = 2; };
  self.setPlaybackRate = function (r) { rate = r; __ytCalls.push('rate:' + r); }; self.getPlaybackRate = function () { return rate; }; self.getPlayerState = function () { return st; };
  self.destroy = function () {}; self.__vid = o.videoId; window.__yt = self; st = 1; setTimeout(function () { o.events && o.events.onReady && o.events.onReady(); }, 10); } };`;
(async () => {
  sql(`DELETE FROM settings WHERE key = 'videos'`);
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] }), errs = [];
  try {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, permissions: ['microphone'] }), p = await c.newPage();
    p.on('pageerror', (e) => /^(gis|solveSimpleChallenge) is not defined$/.test(e.message) || errs.push(e.message));
    await p.addInitScript(FAKE_YT);
    await p.goto(BK + '/'); await p.fill('#k', KEY); await p.keyboard.press('Enter'); await p.waitForTimeout(2000);
    await p.evaluate(() => localStorage.removeItem('dabei-explain'));
    // 1. default English, three buttons, all enabled
    await p.goto(BK + '/band2/#k1/grammar'); await p.waitForSelector('#dabeiLang button'); await p.waitForSelector('.dabei-vid');
    const sw = await p.$$eval('#dabeiLang button', (a) => a.map((x) => x.textContent + (x.getAttribute('aria-pressed') === 'true' ? '*' : '') + (x.disabled ? '!' : '')));
    ok('switch EN / ع / DE, English is the default, nothing disabled', sw.join(',') === 'EN*,ع,DE', sw.join(','));
    const en = await p.$eval('.gbox .b p', (e) => e.innerText);
    ok('English explanation by default (no Arabic letters)', !/[؀-ۿ]/.test(en), en.slice(0, 60));
    // a browser in Arabic must still start in English
    const c2 = await b.newContext({ locale: 'ar-EG', storageState: await c.storageState() }), p2 = await c2.newPage(); await p2.addInitScript(FAKE_YT);
    await p2.goto(BK + '/band2/#k2/grammar'); await p2.waitForSelector('#dabeiLang button[aria-pressed=true]');
    ok('Arabic browser language does not switch the book to Arabic', (await p2.$eval('#dabeiLang button[aria-pressed=true]', (e) => e.dataset.l)) === 'en');
    await c2.close();
    // 2. Arabic and German
    await p.click('#dabeiLang button[data-l=ar]'); await p.waitForTimeout(700);
    ok('ع: grammar explanation in Arabic', /[؀-ۿ]/.test(await p.$eval('.gbox .b p:not(.dabei-fb)', (e) => e.innerText)));
    ok('ع: page marked for right-to-left paragraphs', await p.evaluate(() => document.documentElement.classList.contains('dabei-ar')));
    await p.click('#dabeiLang button[data-l=de]'); await p.waitForTimeout(700);
    const de = await p.$eval('.gbox .b p:not(.dabei-fb)', (e) => e.innerText), sub = await p.$eval('.gbox h3 small', (e) => e.innerText);
    ok('DE: explanation in German', /\b(der|die|das|und|ist|man|mit)\b/.test(de) && !/[؀-ۿ]/.test(de) && !/\b(the|with|and|is)\b/.test(de), de.slice(0, 80));
    ok('DE: no English subtitle under the German title', sub.trim() === '', sub);
    await p.reload(); await p.waitForSelector('#dabeiLang button[aria-pressed=true]');
    ok('choice is remembered', (await p.$eval('#dabeiLang button[aria-pressed=true]', (e) => e.dataset.l)) === 'de');
    await p.goto(BK + '/band2/?lang=en#k1/grammar'); await p.waitForSelector('#dabeiLang button[aria-pressed=true]');
    ok('?lang=en switches back', (await p.$eval('#dabeiLang button[aria-pressed=true]', (e) => e.dataset.l)) === 'en');
    // 3. every grammar box with a topic has its videos (once per topic and chapter)
    const J = await p.evaluate(() => fetch('/band2/dabei.json').then((r) => r.json()));
    const counts = await p.evaluate(() => ({ boxes: document.querySelectorAll('.gbox').length, vid: document.querySelectorAll('.dabei-vid').length, same: document.querySelectorAll('.dabei-vsame').length, kp: document.querySelectorAll('.dabei-kp:not(.dabei-les)').length }));
    ok('videos or a pointer to them in every linked grammar box', counts.vid + counts.same === counts.kp && counts.vid >= 1, JSON.stringify(counts));
    ok('dabei.json: videos for every topic used in the book', Object.values(J.k || {}).every((t) => (J.vids[t] || []).length > 0));
    // 4. player with German subtitles and shadowing tools
    await p.click('.dabei-vid .dv-poster'); await p.waitForSelector('.dabei-vid .dv-tools:not([hidden])');
    ok('video plays inside the page with German subtitles', (await p.$eval('.dabei-vid iframe', (f) => f.dataset.cc)) === '1:de');
    await p.click('.dv-sp button[data-r="0.75"]'); await p.waitForTimeout(300);
    ok('speed 0.75×', (await p.evaluate(() => __yt.getPlaybackRate())) === 0.75 && (await p.$eval('.dv-sp button[data-r="0.75"]', (e) => e.getAttribute('aria-pressed'))) === 'true');
    await p.evaluate(() => __yt.seekTo(10)); await p.click('[data-act=a]'); await p.evaluate(() => __yt.seekTo(11.2)); await p.click('[data-act=b]');
    ok('A–B marked and repeating', /A 0:10 – B 0:11 🔁/.test(await p.$eval('.dv-st', (e) => e.textContent)), await p.$eval('.dv-st', (e) => e.textContent));
    await p.evaluate(() => __yt.playVideo()); await p.waitForTimeout(2600);
    const tm = await p.evaluate(() => __yt.getCurrentTime());
    ok('loop jumps back to A', tm >= 10 && tm < 11.6 && (await p.evaluate(() => __ytCalls.filter((x) => x === 'seek:10').length)) >= 2, 't=' + tm.toFixed(2));
    await p.click('[data-act=rec]'); await p.waitForFunction(() => /■/.test(document.querySelector('[data-act=rec]').textContent), null, { timeout: 3000 }).catch(() => {}); // the fake microphone can take >400 ms to start on a busy machine
    ok('record: sentence plays from A while recording', /■/.test(await p.$eval('[data-act=rec]', (e) => e.textContent)));
    await p.waitForFunction(() => !/■/.test(document.querySelector('[data-act=rec]').textContent), null, { timeout: 8000 }).catch(() => {});
    ok('record stops by itself after B', !/■/.test(await p.$eval('[data-act=rec]', (e) => e.textContent)) && !(await p.$eval('[data-act=cmp]', (e) => e.disabled)));
    await p.click('[data-act=cmp]'); await p.waitForTimeout(300);
    ok('compare plays the sentence from A first', (await p.evaluate(() => __ytCalls.slice(-3).join(','))).includes('seek:10'));
    ok('no horizontal overflow with the player at 390 px', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    // 5. Grammar Compass in three languages with videos
    for (const [lg, re] of [['en', /\b(the|is|and)\b/], ['ar', /[؀-ۿ]/], ['de', /\b(der|die|das|ist|und)\b/]]) {
      await p.goto(BK + '/kompass/a1?lang=' + lg); await p.waitForSelector('.tp');
      ok(`Compass ${lg}: explanation in ${lg}`, re.test(await p.$eval('#a1-akkusativ p[dir=auto]:not(.t2)', (e) => e.innerText)));
    }
    ok('Compass: videos for every topic', (await p.$$eval('section.tp', (a) => a.filter((x) => !x.querySelector('.vids')).length)) === 0);
    await p.click('#a1-akkusativ .vp'); await p.waitForSelector('#a1-akkusativ iframe');
    ok('Compass: video plays inside the page with German subtitles', /youtube-nocookie\.com\/embed\/[\w-]{11}\?.*cc_load_policy=1&cc_lang_pref=de/.test(await p.$eval('#a1-akkusativ iframe', (f) => f.src)));
    // 6. admin changes the videos of a topic → the book shows the change
    const a = await b.newContext(), ap = await a.newPage(); ap.on('pageerror', (e) => /^(gis|solveSimpleChallenge) is not defined$/.test(e.message) || errs.push('admin: ' + e.message));
    await ap.goto(L + '/admin/'); await ap.waitForSelector('#pw', { state: 'visible' }); await ap.fill('#pw', PW); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    await ap.click('.side button[data-v=videos]'); await ap.waitForSelector('#vt-a1-negation');
    ok('admin: videos page lists the topics of the level', (await ap.$$('[id^=vt-a1-]')).length === 22);
    const tid = J.k['1:g1'], first = (await ap.evaluate(() => fetch('/app/videos.json').then((r) => r.json()))).topics.find((t) => t.id === tid).vids;   // subscribers/staff only
    await ap.click('.side button[data-v=videos]'); await ap.waitForSelector('#vt-' + tid);
    await ap.click(`#vt-${tid} [data-rm="${tid}"][data-i="0"]`); await ap.click('#dlg:not(.hide) #dlgY', { timeout: 5000 });   // the panel's own confirm dialog
    let ov = {}; for (let i = 0; i < 20 && !(tid in ov); i++) { await ap.waitForTimeout(500); ov = JSON.parse((sql(`SELECT value FROM settings WHERE key = 'videos'`)[0] || { value: '{}' }).value); }
    ok('admin: removing a video is saved', Array.isArray(ov[tid]) && ov[tid].length === first.length - 1 && ov[tid][0].id === (first[1] || {}).id);
    const bad = await ap.evaluate(() => fetch('/api/admin/videos', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ topic: 'a1-negation', vids: [{ id: 'x"><script>' }] }) }).then((r) => r.status));
    ok('admin: a broken video id is refused', bad === 400);
    await p.waitForTimeout(+process.env.VID_WAIT || 61000); // the books cache the admin list for one minute
    const J2 = await p.evaluate(() => fetch('/band2/dabei.json', { cache: 'no-store' }).then((r) => r.json()));
    ok('book shows the admin change', (J2.vids[tid] || []).map((x) => x.id).join() === ov[tid].map((x) => x.id).join(), (J2.vids[tid] || []).length + ' videos');
    await ap.click(`#vt-${tid} [data-reset="${tid}"]`); await ap.waitForTimeout(1000);
    ok('admin: back to the default list', !(tid in JSON.parse((sql(`SELECT value FROM settings WHERE key = 'videos'`)[0] || { value: '{}' }).value)));
    await a.close();
    // 7. student app: grammar videos by level
    const sc = await b.newContext({ viewport: { width: 360, height: 780 } }), sp = await sc.newPage(); sp.on('pageerror', (e) => /^(gis|solveSimpleChallenge) is not defined$/.test(e.message) || errs.push('app: ' + e.message));
    const ts = String(Date.now()).slice(-7);
    await sp.goto(L + '/account/');
    await sp.evaluate((ts) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Vid', last_name: 'Test', phone: '0109' + ts, email: 'vid' + ts + '@example.com', password: 'secret123', country: 'Egypt', city: 'Giza', birth_date: '1995-01-01', birth_place: 'Giza', lang: 'en' }) }), ts);
    await require('./fixture').enrolEmail(L, 'vid' + ts + '@example.com');   // the videos are for subscribers
    await sp.goto(L + '/app/'); await appReady(sp); await openTab(sp, 'watch'); await sp.waitForSelector('details.gvt');
    ok('app: grammar videos of A1 listed', (await sp.$$('details.gvt')).length === 22);
    await sp.click('[data-glv=B2]'); await sp.waitForSelector('#gv-b2-passiv');
    ok('app: level switch to B2', (await sp.$$('details.gvt')).length === 17);
    await sp.click('#gv-b2-passiv summary'); await sp.click('#gv-b2-passiv .gvp'); await sp.waitForSelector('#gv-b2-passiv iframe');
    ok('app: video plays inside the page', /youtube-nocookie\.com\/embed\//.test(await sp.$eval('#gv-b2-passiv iframe', (f) => f.src)));
    ok('app: no overflow at 360 px', await sp.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    ok('no AI wording on the new pages', !/\b(AI|KI)\b|ذكاء اصطناعي/.test(await sp.$eval('#view', (e) => e.innerText)));
    await sc.close();
    ok('no JS errors', errs.length === 0, errs.join(' | '));
  } finally { sql(`DELETE FROM settings WHERE key = 'videos'`); await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
