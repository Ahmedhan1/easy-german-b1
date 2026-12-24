// Run from 10_platform: node tests/rec_leave.js  (needs the site on :8788, see tests/README.md)
// A student records and opens another page before pressing stop: no red error, the microphone goes off, the student is told,
// and a homework recording waits on the homework page and can be sent. Also: the tip for a phone set to «desktop site».
const { chromium } = require('playwright'); const { sql } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const ip = '192.0.2.' + (1 + Date.now() % 250), call = async (p, body, cookie) => { const r = await fetch(L + p, { method: 'POST', headers: { 'content-type': 'application/json', 'CF-Connecting-IP': ip, ...(cookie ? { Cookie: cookie } : {}) }, body: JSON.stringify(body) }); return (r.headers.get('set-cookie') || '').split(';')[0]; };
(async () => {
  const T = String(Date.now()).slice(-7), email = `recl${T}@example.com`, A = await call('/api/admin/login', { password: ADMIN_PW });
  const S = await call('/api/auth/register', { first_name: 'Rana', last_name: 'Test', phone: '0109' + T, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-02', birth_place: 'Cairo', lang: 'ar' });
  const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
  await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1', 'A2'], package: 'komplett', months: 6, sessions: 0, trainer_id: '', course_gate: false }, A);
  const b = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] }), errs = [], i = S.indexOf('=');
  const open = async (o) => { const c = await b.newContext({ serviceWorkers: 'block', permissions: ['microphone'], hasTouch: true, ...o }); await c.addCookies([{ name: S.slice(0, i), value: S.slice(i + 1), url: L }]);
    await c.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); } catch {} const g = navigator.mediaDevices && navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); window.__mic = []; if (g) navigator.mediaDevices.getUserMedia = async (x) => { if (window.__wait) await new Promise((r) => setTimeout(r, window.__wait)); const s = await g(x); window.__mic.push(...s.getTracks()); return s; }; });
    const p = await c.newPage(); p.setDefaultTimeout(15000); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); return p; };
  try {
    const p = await open({ viewport: { width: 390, height: 800 }, isMobile: true }), live = () => p.evaluate(() => window.__mic.filter((t) => t.readyState === 'live').length), red = () => p.evaluate(() => [...document.querySelectorAll('body > [role=alert]')].map((x) => x.textContent).join('|'));
    const tap = (v) => p.evaluate((v) => document.querySelector(`#nav button[data-v="${v}"]`).click(), v), subs = () => sql(`SELECT COUNT(*) n FROM submissions WHERE user_id = ${uid} AND audio_key IS NOT NULL`)[0].n;
    await p.goto(L + '/app/'); await p.waitForSelector('#nav button[data-v]', { state: 'attached' }); await p.waitForTimeout(1500);
    ok('no «desktop site» tip on a normal phone', !(await p.$('#dskTip')));
    // 1. homework page → speaking page while recording (the case a trainer saw on 23 December)
    await tap('hw'); await p.waitForSelector('[data-rec]', { state: 'attached' }); const id = await p.evaluate(() => document.querySelector('[data-rec]').dataset.rec);
    // one homework is open at a time: open the one with this recorder
    const openHw = (id) => p.evaluate((id) => { for (let e = document.querySelector(`[data-rec="${id}"]`); e; e = e.parentElement) if (e.tagName === 'DETAILS') e.open = true; }, id); await openHw(id);
    await p.click(`[data-rec="${id}"]`); await p.waitForTimeout(5300); ok('homework: the recorder counts', /\ds…/.test(await p.textContent(`[data-rs="${id}"]`)) && (await live()) === 1);
    await tap('speak'); await p.waitForTimeout(400); const said = await p.evaluate(() => [...document.querySelectorAll('body > .card[role=status]')].map((x) => x.textContent).join('|'));
    ok('leaving: the student is told that the recording stopped and is kept', /أوقفنا التسجيل/.test(said) && /محفوظ/.test(said), said); await p.waitForTimeout(3200);
    ok('leaving: microphone off, no red error, no script error', (await live()) === 0 && !(await red()) && !errs.length, `${await live()} ${await red()} ${errs[0] || ''}`); ok('nothing was sent behind the student\'s back', subs() === 0);
    await tap('hw'); await p.waitForSelector(`[data-rec="${id}"]`, { state: 'attached' }); await p.waitForTimeout(300); await openHw(id); ok('back on the homework page the recording is there', await p.evaluate((id) => /محفوظ/.test(document.querySelector(`[data-rs="${id}"]`).textContent) && /^blob:/.test(document.querySelector(`[data-pb="${id}"]`).src) && document.querySelector(`[data-pb="${id}"]`).offsetWidth > 0, id));
    if (process.env.SHOTS) { await p.$eval(`[data-rec="${id}"]`, (e) => e.scrollIntoView({ block: 'center' })); await p.screenshot({ path: process.env.SHOTS + '/recl_back.png' }); }
    await p.click(`[data-send="${id}"]`); for (let k = 0; k < 40 && !subs(); k++) await p.waitForTimeout(500); ok('and it can be sent', subs() === 1);
    await p.waitForTimeout(1500); ok('after sending it is not offered again', await p.evaluate((id) => { const x = document.querySelector(`[data-rs="${id}"]`); return !x || !x.textContent; }, id));
    // 2. a second recorder ends the first one
    const two = await p.evaluate(() => [...document.querySelectorAll('[data-rec]')].slice(0, 2).map((x) => x.dataset.rec));
    if (two.length > 1) { await openHw(two[0]); await p.click(`[data-rec="${two[0]}"]`); await p.waitForTimeout(1200); await openHw(two[1]); await p.click(`[data-rec="${two[1]}"]`); await p.waitForTimeout(900); ok('two recorders: only one microphone', (await live()) === 1); }
    // 3. speaking lesson → home, and leaving while the browser still asks for the microphone
    await p.evaluate(() => { const e = document.createElement('button'); e.dataset.lgo = '["speak","A1","s-a1-vorstellen"]'; document.body.append(e); e.click(); e.remove(); }); await p.waitForTimeout(1500); ok('leaving with the second one: microphone off', (await live()) === 0);
    const unit = await p.$('#spRc'); if (unit) { await p.click('#spRc'); await p.waitForTimeout(1500); await tap('home'); await p.waitForTimeout(2500); ok('speaking lesson → home: microphone off, no error', (await live()) === 0 && !(await red())); await p.evaluate(() => history.back()); await p.waitForSelector('#spRc'); await p.evaluate(() => { window.__wait = 1500; }); await p.click('#spRc'); await p.waitForTimeout(200); await tap('home'); await p.waitForTimeout(2600); ok('left while the permission question was open: the microphone does not stay on', (await live()) === 0 && !(await red())); }
    else ok('speaking lesson opens', false, await p.evaluate(() => document.querySelector('main').innerText.slice(0, 120)));
    // 4. a phone with «desktop site»: wide page on a small screen
    const d = await open({ viewport: { width: 980, height: 1700 }, screen: { width: 390, height: 844 } }); await d.goto(L + '/app/'); await d.waitForSelector('#dskTip'); ok('«desktop site» on a phone: a tip says how to switch it off', /موقع سطح المكتب/.test(await d.textContent('#dskTip'))); if (process.env.SHOTS) await d.screenshot({ path: process.env.SHOTS + '/recl_dsk.png' });
    await d.click('#dskTip'); await d.reload(); await d.waitForSelector('#nav button[data-v]'); await d.waitForTimeout(1500); ok('the tip comes once a day', !(await d.$('#dskTip')));
    ok('no script errors', !errs.length, errs.join(' | '));
  } catch (e) { ok('crash', false, e.message.slice(0, 300)); }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
