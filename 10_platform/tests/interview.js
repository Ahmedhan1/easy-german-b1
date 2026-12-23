// Run from 10_platform: node tests/interview.js  (site on :8788, AI_MOCK=1)
// Interview simulator (section «interview», default packages pro, ziel, komplett, private):
//  - the bank and the feedback endpoint are refused outside the plan (package a1, trial); the tab shows a lock
//  - for package pro: 5 interviews, every interviewer line and model answer has a recording
//  - briefing: «enter» stays disabled until formal dress is confirmed and camera + microphone are open
//  - the room (fake camera/microphone): interviewer drawn and speaking, self view, one recorded answer per question,
//    only audio is uploaded, the report shows the recruiter's scores, transcript, improved answer and model answer
//  - the camera and microphone are switched off after the interview
//  - the endpoint refuses another student's recording and a question that is not in the bank
//  - the admin can open the simulator for the free trial
const { chromium, devices } = require('playwright'); const { appReady, openTab, tabs } = require('./_nav');
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || ''])) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (path, body, cookie = '', method) => { const r = await fetch(L + path, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' }); let j = null; try { j = await r.clone().json(); } catch {} return { r, j, c: jar(r, cookie) }; };
const st = async (path, c) => (await call(path, null, c)).r.status;
const reg = async (tag) => { const ts = String(Date.now()).slice(-7) + tag; const x = await call('/api/auth/register', { first_name: 'Ent', last_name: tag, phone: '0108' + ts.slice(-7), email: `ent${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }); if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); return { c: x.c, email: `ent${ts}@example.com` }; };
const SH = process.env.SHOTS, shot = (p, n) => SH ? p.screenshot({ path: SH + '/iv_' + n + '.png' }) : null;
const cookies = (c) => c.split('; ').filter(Boolean).map((p) => { const [k, ...v] = p.split('='); return { name: k, value: v.join('='), url: L }; });
(async () => {
  sql("DELETE FROM hits"); sql("DELETE FROM settings WHERE key = 'plan_access'");
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  const reset = () => call('/api/admin/settings', { plan_access: { sections: {} } }, A, 'PUT').catch(() => {});   // also empties the worker's one-minute plan cache
  await reset();
  const enrol = async (email, levels, pkg) => { const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels, package: pkg, months: 1, sessions: 0, trainer_id: '' }, A); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j)); return uid; };
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const T = await reg('it'); T.c = (await call('/api/me/trial', {}, T.c)).c;
    const P1 = await reg('i1'); await enrol(P1.email, ['A1'], 'a1');
    const P2 = await reg('i2'); await enrol(P2.email, ['B1'], 'pro');
    ok('trial: interview bank refused', (await st('/learn/lv/paid/interview.json', T.c)) === 403);
    ok('package a1: interview bank refused', (await st('/learn/lv/paid/interview.json', P1.c)) === 403);
    ok('package a1: job German still open', (await st('/learn/lv/paid/beruf.json', P1.c)) === 200);
    ok('package a1: feedback endpoint refused (plan)', (await call('/api/me/interview', { audio_key: 'hw/x.webm', track: 'visum', q: 'vi1' }, P1.c)).r.status === 403);
    ok('guest: bank refused', (await st('/learn/lv/paid/interview.json', '')) === 403);
    const bank = (await call('/learn/lv/paid/interview.json', null, P2.c)).j;
    ok('package pro: bank with 5 interviews', bank && bank.tracks && bank.tracks.length === 5, bank && bank.tracks && bank.tracks.map((t) => t.id).join());
    // every line the interviewer says and every model answer is recorded (no browser voice)
    const c0 = await b.newContext(); await c0.addCookies(cookies(P2.c)); const p0 = await c0.newPage(); await p0.goto(L + '/app/'); await appReady(p0);
    const miss = await p0.evaluate(async (bank) => { await DSpeak.ready; const m = []; const has = (w, t) => DSpeak.split(t).every((s) => DSpeak.has(s, w)) || m.push(w + ': ' + t);
      for (const [w, xs] of Object.entries(bank.fillers)) xs.forEach((x) => has(w, x));
      for (const t of bank.tracks) { const w = t.iv.voice; has(w, t.open); has(w, t.close); t.q.forEach((q) => { has(w, q.de); has('N', q.model); }); } (bank.guides || []).forEach((g) => g.sections.forEach((x) => (x.rp || []).forEach((r) => has('N', r.de)))); return m; }, bank);
    ok('every interviewer line and model answer has a recording', miss.length === 0, miss.slice(0, 3).join(' | '));
    await c0.close();
    // the tab: locked for a1, open for pro
    const c1 = await b.newContext({ ...devices['Pixel 7'] }); await c1.addCookies(cookies(P1.c)); await c1.addInitScript(() => { try { localStorage.setItem('dd_lang', 'en'); localStorage.setItem('dd_welcome_seen', '1'); } catch {} });
    const p1 = await c1.newPage(); await p1.goto(L + '/app/#interview'); await appReady(p1);
    ok('package a1: interview tab shows a lock', await p1.$eval('#nav [data-v="interview"]', (x) => x.classList.contains('lk')));
    await openTab(p1, 'interview'); await p1.waitForTimeout(600);
    ok('package a1: the page offers the packages instead', !!(await p1.$('[data-seclock="interview"]')));
    await c1.close();
    // package pro: the whole interview on a phone
    const c2 = await b.newContext({ ...devices['Pixel 7'] }); await c2.addCookies(cookies(P2.c));
    await c2.addInitScript((real) => { window.__REAL = real; try { localStorage.setItem('dd_lang', 'en'); localStorage.setItem('dd_welcome_seen', '1'); } catch {}
      window.__S = []; const g = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      // headless Chromium gives no fake video: a drawn picture stands in for the phone camera
      navigator.mediaDevices.getUserMedia = async (c) => { const s = await g(c); if (c.video && !s.getVideoTracks().length) { const cv = document.createElement('canvas'); cv.width = 160; cv.height = 120; const x = cv.getContext('2d'); setInterval(() => { x.fillStyle = '#' + Math.floor(Math.random() * 4095).toString(16).padStart(3, '0'); x.fillRect(0, 0, 160, 120); }, 200); s.addTrack(cv.captureStream(5).getVideoTracks()[0]); } window.__S.push(s); return s; };
      // the interviewer's lines take seconds each: the test only shortens their playing time
      const w = setInterval(() => { if (window.DSpeak && !window.__REAL) { clearInterval(w); window.__said = []; DSpeak.speak = (lines, r, o = {}) => { window.__said.push(lines[0][1]); setTimeout(() => o.onEnd && o.onEnd(), 60); }; } }, 5); }, !!process.env.REALVOICE);
    const p2 = await c2.newPage(); const errs = []; p2.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    const ups = []; p2.on('request', (r) => { if (r.url().includes('/api/upload')) ups.push(r.headers()['content-type']); });
    await p2.goto(L + '/app/'); await appReady(p2);
    ok('package pro: interview tab open', !(await p2.$eval('#nav [data-v="interview"]', (x) => x.classList.contains('lk'))));
    await openTab(p2, 'interview'); await p2.waitForSelector('[data-ivgo]');
    ok('5 interviews and 3 career guides listed', (await p2.$$('#view [data-ivgo]')).length === 8);
    await p2.click('[data-ivgo=\'["interview","g:callcenter"]\']'); await p2.waitForSelector('.ivRp');
    const gd = await p2.evaluate(() => ({ co: document.querySelectorAll('#view .grid b[dir=ltr]').length, ext: [...document.querySelectorAll('#view a[target=_blank]')].every((a) => /^https:/.test(a.href) && /noopener/.test(a.rel)), rp: document.querySelectorAll('.ivRp [data-ivsay]').length, ck: document.querySelectorAll('[data-ivck]').length, sx: document.documentElement.scrollWidth <= document.documentElement.clientWidth }));
    ok('guide: companies with sources, mock calls to listen to, ready-to-apply checklist, fits the phone', gd.co >= 5 && gd.ext && gd.rp === 5 && gd.ck >= 5 && gd.sx, JSON.stringify(gd));
    await p2.click('[data-ivck="callcenter:0"]'); await p2.reload(); await p2.waitForSelector('[data-ivgo=\'["interview","g:callcenter"]\']'); await p2.click('[data-ivgo=\'["interview","g:callcenter"]\']'); await p2.waitForSelector('[data-ivck="callcenter:0"]');
    ok('guide: checklist ticks are kept', await p2.$eval('[data-ivck="callcenter:0"]', (x) => x.checked));
    await shot(p2, 'guide'); const TR = (process.env.REALVOICE && process.env.TRACK) || 'visum';   // REALVOICE frame capture may pick another track (e.g. ausbildung for the male interviewer)
    await p2.click('#view [data-ivgo=\'["interview"]\']'); await p2.waitForSelector(`[data-ivgo='["interview","${TR}"]']`);
    await p2.click(`[data-ivgo='["interview","${TR}"]']`); await p2.waitForSelector('#ivGo');
    ok('briefing: enter disabled at first', await p2.$eval('#ivGo', (x) => x.disabled));
    ok('briefing: automatic feedback is opt-in (unchecked)', !(await p2.$eval('#ivSendAudio', (x) => x.checked)));
    await p2.check('#ivDress');
    ok('briefing: still disabled without camera', await p2.$eval('#ivGo', (x) => x.disabled));
    await p2.click('#ivCam'); await p2.waitForSelector('#ivPrev video');
    await shot(p2, 'brief'); ok('briefing: camera preview on the device, enter enabled', !(await p2.$eval('#ivGo', (x) => x.disabled)));
    ok('AI feedback audio is opt-in', !(await p2.isChecked('#ivSendAudio')));
    await p2.check('#ivSendAudio');
    await p2.click('#ivGo'); await p2.waitForSelector('#ivRoom .ivPhoto, #ivRoom .ivAv');
    ok('room: our own photo interviewer (not the drawn fallback)', !!(await p2.$('#ivRoom canvas.ivPhoto')) && !(await p2.$('#ivRoom .ivAv')));
    if (process.env.REALVOICE && SH) { for (let f = 0; f < +(process.env.FRAMES || 6); f++) { await p2.waitForTimeout(+(process.env.STEP || 180)); await p2.locator('#ivRoom canvas.ivPhoto').screenshot({ path: SH + '/iv_face' + f + '.png' }); } console.log('frames saved'); process.exit(0); }
    ok('room: interviewer, self view and captions', !!(await p2.$('#ivRoom .ivSelf video')) && !!(await p2.$('#ivRoom #ivDe')));
    const box = await p2.evaluate(() => { const r = document.getElementById('ivRoom').getBoundingClientRect(); return { w: r.width, h: r.height, vw: innerWidth, vh: innerHeight, sx: document.documentElement.scrollWidth }; });
    ok('room: fills the phone screen, no sideways scroll', box.w === box.vw && Math.abs(box.h - box.vh) < 2 && box.sx <= box.vw, JSON.stringify(box));
    await shot(p2, 'room'); await p2.click('#ivHear');
    const N = bank.tracks.find((t) => t.id === 'visum').q.length;
    // the student presses «done» after 5-9 s of every turn; the interviewer may ask a follow-up or say it heard nothing
    // (live conversation, tests/interview_live.js), so the turns are answered until the report appears
    for (let k = 0; k < N * 4; k++) {
      await p2.waitForFunction(() => document.getElementById('ivSum') || (document.querySelector('#ivDone:not([data-t])') && /· [5-9]s/.test(document.getElementById('ivSt').textContent)), null, { timeout: 30000 });
      if (await p2.$('#ivSum')) break; await p2.evaluate(() => { document.getElementById('ivDone').dataset.t = '1'; document.getElementById('ivDone').click(); });
    }
    await p2.waitForSelector('#ivSum:not([aria-busy])', { timeout: 30000 });
    ok('the interviewer said greeting, all questions and goodbye', await p2.evaluate((n) => window.__said.length >= n * 2 + 1, N), String(await p2.evaluate(() => window.__said.length)));
    ok('only audio was uploaded, one per answer', ups.length === N && ups.every((t) => /^audio\//.test(t)), ups.join());
    ok('report counts graded questions, not just answers', (await p2.textContent('#ivCoverage')).includes(N + ' / ' + N));
    await shot(p2, 'report'); ok('report: overall score', /\d+\s*\/100/.test(await p2.$eval('#ivSum', (x) => x.textContent)));
    const cards = await p2.$$eval('#ivList .card', (xs) => xs.map((x) => x.textContent));
    ok('report: one card per answer with transcript, improved answer and model answer', cards.length === N && cards.every((t) => /What we understood/.test(t) && /improved/.test(t) && /Model answer/.test(t)), String(cards.length));
    ok('camera and microphone switched off after the interview', await p2.evaluate(() => window.__S.length > 0 && window.__S.every((s) => s.getTracks().every((t) => t.readyState === 'ended'))));
    ok('room closed', !(await p2.$('#ivRoom')));
    ok('best result kept for the list', await p2.evaluate(() => Object.keys(localStorage).some((k) => k.startsWith('dd_iv_u') && /visum/.test(localStorage[k]))));
    ok('no script errors', errs.length === 0, errs.slice(0, 2).join(' | '));
    // camera stops when the student leaves the briefing
    await p2.click('[data-ivgo=\'["interview","callcenter"]\']').catch(() => {}); await p2.goto(L + '/app/#interview'); await p2.waitForSelector('[data-ivgo]');
    await p2.click('[data-ivgo=\'["interview","callcenter"]\']'); await p2.waitForSelector('#ivCam'); await p2.click('#ivCam'); await p2.waitForSelector('#ivPrev video');
    await openTab(p2, 'home'); await p2.waitForTimeout(400);
    ok('leaving the briefing switches the camera off', await p2.evaluate(() => window.__S.every((s) => s.getTracks().every((t) => t.readyState === 'ended'))));
    // the endpoint: another student's recording / a question outside the bank
    const key = await p2.evaluate(async () => (await fetch('/api/upload?kind=hw', { method: 'POST', headers: { 'Content-Type': 'audio/webm' }, body: new Uint8Array(4000) }).then((r) => r.json())).key);
    ok('endpoint: unknown question refused', (await call('/api/me/interview', { audio_key: key, track: 'visum', q: 'zz9' }, P2.c)).r.status === 400);
    const P3 = await reg('i3'); await enrol(P3.email, ['B1'], 'pro');
    ok("endpoint: another student's recording refused", (await call('/api/me/interview', { audio_key: key, track: 'visum', q: 'vi1' }, P3.c)).r.status === 403);
    ok('feedback requires audio consent', (await call('/api/me/interview', {audio_key:key, track:'visum', q:'vi1'}, P2.c)).r.status === 403);
    const fb = await call('/api/me/interview', { audio_key: key, track: 'visum', q: 'vi1', lang: 'en', consent:'interview-audio-v1' }, P2.c);
    ok('endpoint: own recording gets feedback', fb.j && fb.j.ok && typeof fb.j.ai.score === 'number' && !!fb.j.ai.transcript, JSON.stringify(fb.j).slice(0, 120));
    await c2.close();
    // the admin opens it for the free trial
    await call('/api/admin/settings', { plan_access: { sections: { interview: { trial: true, pkgs: ['pro'] } } } }, A, 'PUT');
    ok('admin opens the simulator for the trial: bank readable', (await st('/learn/lv/paid/interview.json', T.c)) === 200);
    ok('package a1 still refused', (await st('/learn/lv/paid/interview.json', P1.c)) === 403);
  } finally { await reset(); sql("DELETE FROM settings WHERE key = 'plan_access'"); await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); sql("DELETE FROM settings WHERE key = 'plan_access'"); process.exit(1); });
