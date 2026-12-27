// Interview simulator: the real camera/microphone permission paths on a phone (Pixel 7), with the browser's own
// getUserMedia: permission granted for both, camera refused/unavailable with the microphone allowed, and both denied.
// In the «granted» case the browser's real camera request runs first (permission policy + permission); only when no
// camera device exists a drawn picture stands in for the frames. The two other cases use the browser as it is.
// Checks what the student sees in each case, that «Enter» only opens with a working microphone, that a denied
// permission explains how to fix it, and that no script error happens. Run from 10_platform (site on :8788).
const { chromium, devices } = require('playwright'); const { appReady, openTab } = require('./_nav');
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const SH = process.env.SHOTS;
(async () => {
  sql("DELETE FROM hits");
  // the fake devices stand for a phone that has a camera and a microphone; the permission decides what the page gets
  const b = await chromium.launch({ channel: 'chromium', args: ['--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const ts = String(Date.now()).slice(-7), email = `ivperm${ts}@example.com`;
    const s0 = await b.newContext(), q0 = await s0.newPage(); await q0.goto(L + '/account/');
    const r = await q0.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Perm', last_name: 'Test', phone: '0109' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }) }).then((x) => x.json()), [ts, email]);
    ok('setup: student registered', r.ok, JSON.stringify(r)); const cookies = await s0.cookies(); await s0.close();
    const A = await b.newContext(), ap = await A.newPage(); await ap.goto(L + '/admin/');
    await ap.evaluate(() => fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: 'local-test-pass-123' }) }));
    const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    const en = await ap.evaluate((uid) => fetch('/api/admin/students', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: uid, action: 'enroll', levels: ['B1'], package: 'pro', months: 1, sessions: 0, trainer_id: '' }) }).then((x) => x.json()), uid);
    ok('setup: enrolled in the plan with the interview', en.ok, JSON.stringify(en)); await A.close();

    for (const [tag, perms] of [['granted', ['camera', 'microphone']], ['camera-refused', ['microphone']], ['denied', []]]) {
      const c = await b.newContext({ ...devices['Pixel 7'], permissions: perms }); await c.addCookies(cookies);
      await c.addInitScript(() => { try { localStorage.setItem('dd_lang', 'en'); localStorage.setItem('dd_test_skip', String(Date.now())); } catch {} });
      // pass-through record of every stream the page opens (to check nothing stays open after the camera check)
      await c.addInitScript(() => { window.__S = []; const g0 = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = async (cs) => { const s = await g0(cs); window.__S.push(s); return s; }; });
      if (tag === 'granted') await c.addInitScript(() => { const g = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getUserMedia = async (cs) => { if (!cs.video) return g(cs);
          // the real camera request runs first, so the page's permission policy and the browser decide (PQ-36); only a missing device falls back to the drawing
          try { return await g(cs); } catch (e) { if (e.name !== 'NotFoundError' && e.name !== 'NotReadableError') throw e; }
          const s = await g({ audio: cs.audio }); const cv = document.createElement('canvas'); cv.width = 160; cv.height = 120; const x = cv.getContext('2d'); setInterval(() => { x.fillStyle = '#' + Math.floor(Math.random() * 4095).toString(16).padStart(3, '0'); x.fillRect(0, 0, 160, 120); }, 200); s.addTrack(cv.captureStream(5).getVideoTracks()[0]); return s; }; });
      const p = await c.newPage(), errs = []; p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
      await p.goto(L + '/app/'); await appReady(p);
      if (tag === 'granted') ok('the site lets the app use the camera and the microphone (Permissions-Policy)', await p.evaluate(() => !document.featurePolicy || (document.featurePolicy.allowsFeature('camera') && document.featurePolicy.allowsFeature('microphone'))));
      await openTab(p, 'interview'); await p.waitForSelector(`[data-ivgo='["interview","visum"]']`);
      await p.click(`[data-ivgo='["interview","visum"]']`); await p.waitForSelector('#ivGo'); await p.check('#ivSendAudio'); await p.check('#ivDress');
      await p.click('#ivCam'); await p.waitForTimeout(1500);
      const s = async () => p.evaluate(() => ({ video: !!document.querySelector('#ivPrev video'), go: !document.getElementById('ivGo').disabled, err: document.getElementById('ivErr').textContent.trim(), noCam: !document.getElementById('ivNoCam').hidden }));
      let st = await s();
      if (tag === 'granted') {
        ok(`${tag}: camera preview on the phone, enter enabled, no error`, st.video && st.go && !st.err, JSON.stringify(st));
        if (SH) await p.screenshot({ path: `${SH}/ivperm_${tag}.png` });
        await p.click('#ivGo'); await p.waitForSelector('#ivRoom', { timeout: 15000 });
        ok(`${tag}: the room opens with the self view`, !!(await p.$('#ivRoom .ivSelf video')));
      } else if (tag === 'camera-refused') {
        ok(`${tag}: no preview, says the camera is not available (not «allow the microphone»), offers microphone only, enter still closed`, !st.video && !st.go && st.noCam && /camera is not available/i.test(st.err) && !/microphone access/i.test(st.err), JSON.stringify(st));
        ok(`${tag}: the microphone opened by the check is let go again`, await p.evaluate(() => window.__S.length >= 1 && window.__S.every((x) => x.getTracks().every((t) => t.readyState === 'ended'))), String(await p.evaluate(() => window.__S.length)));
        if (SH) { await p.$eval('#ivErr', (e) => e.scrollIntoView({ block: 'center' })); await p.screenshot({ path: `${SH}/ivperm_${tag}_message.png` }); }
        await p.click('#ivNoCam'); await p.waitForTimeout(800); st = await s();
        ok(`${tag}: «microphone only» opens the way in`, st.go && !st.err, JSON.stringify(st));
        if (SH) await p.screenshot({ path: `${SH}/ivperm_${tag}.png` });
        await p.click('#ivGo'); await p.waitForSelector('#ivRoom', { timeout: 15000 });
        ok(`${tag}: the room opens without a self view`, !(await p.$('#ivRoom .ivSelf video')));
      } else {
        ok(`${tag}: no preview, enter stays closed, says how to allow the microphone`, !st.video && !st.go && /microphone/i.test(st.err) && /settings/i.test(st.err), JSON.stringify(st));
        if (st.noCam) { await p.click('#ivNoCam'); await p.waitForTimeout(800); st = await s(); }
        ok(`${tag}: microphone only does not get past a denied microphone`, !st.go && /microphone/i.test(st.err), JSON.stringify(st));
        const box = await p.evaluate(() => { const e = document.getElementById('ivErr').getBoundingClientRect(); return { top: e.top, bottom: e.bottom, vh: innerHeight, sx: Math.max(document.documentElement.scrollWidth, innerWidth) - visualViewport.width }; });
        ok(`${tag}: the message is on the page and nothing scrolls sideways`, box.bottom > box.top && box.sx <= 1, JSON.stringify(box));
        if (SH) await p.screenshot({ path: `${SH}/ivperm_${tag}.png` });
      }
      ok(`${tag}: no script errors`, !errs.length, errs.slice(0, 3).join(' | '));
      await c.close();
    }
  } catch (e) { ok('ERROR ' + e.message, false); }
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
