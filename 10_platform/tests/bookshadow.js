// Run from 10_platform: node tests/bookshadow.js  (site on :8788, books Worker on :8797, local licence TEST-READ-ERAA-BCDE)
// Shadowing in the interactive books reaches the trainer: the student records along with a video in a book, taps «Send to
// my trainer»; the recording is uploaded to the private bucket (tied to the student), handed in as book shadowing and shows
// up in the trainer's review queue with the book, chapter and video, plays there, and the trainer's grade and feedback
// come back to the student (homework page + messages). Also: retry after a failed upload, no double hand-in, no hand-in
// of someone else's recording, no hand-in without a subscription or without signing in, CORS only for the books.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', BK = (process.env.BOOKS_BASE || 'http://127.0.0.1:8797').replace(/\/$/, ''), ROOT = __P.resolve(__dirname, '..');
const KEY = process.env.BOOK_KEY || 'TEST-READ-ERAA-BCDE';
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
// the same stand-in for the YouTube player as tests/bookvideos.js (no network)
const FAKE_YT = `window.__csp = []; document.addEventListener('securitypolicyviolation', function (e) { window.__csp.push(e.violatedDirective + ' ' + e.blockedURI); });
window.YT = { Player: function (id, o) { var self = this, t = 0, rate = 1, st = 2, last = Date.now();
  setInterval(function () { var n = Date.now(); if (st === 1) t += (n - last) / 1000 * rate; last = n; }, 50);
  var el = document.getElementById(id), f = document.createElement('iframe'); f.src = 'about:blank#' + o.videoId; el.replaceWith(f);
  self.getCurrentTime = function () { return t; }; self.seekTo = function (s) { t = s; }; self.playVideo = function () { st = 1; }; self.pauseVideo = function () { st = 2; };
  self.setPlaybackRate = function (r) { rate = r; }; self.getPlaybackRate = function () { return rate; }; self.getPlayerState = function () { return st; };
  self.destroy = function () {}; st = 1; setTimeout(function () { o.events && o.events.onReady && o.events.onReady(); }, 10); } };`;
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] }), errs = [];
  try {
    const A = await b.newContext(), ap = await A.newPage(); await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button:not(#lts button)'); await ap.waitForSelector('.kpi');
    const adm = (path, o) => ap.evaluate(([path, o]) => fetch(path, o ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) } : {}).then(async (r) => ({ s: r.status, j: await r.json().catch(() => null) })), [path, o]);
    // a student (A1, 3 months) and the book licence in one browser
    const student = async (tag, enroll, book = true) => {
      const c = await b.newContext({ viewport: { width: 390, height: 844 }, permissions: ['microphone'] }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(tag + ': ' + e.message));
      await p.addInitScript(FAKE_YT);
      const ts = String(Date.now()).slice(-7), email = `shadow${tag}${ts}@example.com`;
      await p.goto(L + '/account/');
      const rg = await p.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Sha', last_name: 'Dow', phone: '0107' + ts, email, password: 'secret123', lang: 'en' }) }).then((r) => r.json()), [ts, email]);
      if (!rg.ok) throw new Error('register ' + JSON.stringify(rg));
      const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
      if (enroll) { const en = await adm('/api/admin/students', { id: uid, action: 'enroll', trainer_id: '', levels: ['A1'], package: 'a1', months: 3, sessions: 0 }); if (!en.j || !en.j.ok) throw new Error('enroll ' + JSON.stringify(en)); }
      if (book) { await p.goto(BK + '/'); await p.fill('#k', KEY); await p.keyboard.press('Enter'); await p.waitForTimeout(1500); }
      return { c, p, uid };
    };
    const openRec = async (p) => {
      await p.goto(BK + '/band2/?lang=en#k1/grammar'); await p.waitForSelector('.dabei-vid .dv-poster', { timeout: 20000 });
      await p.click('.dabei-vid .dv-poster'); await p.waitForSelector('.dabei-vid .dv-tools:not([hidden])');
      await p.click('.dabei-vid [data-act=rec]'); await p.waitForTimeout(1500); await p.click('.dabei-vid [data-act=rec]');
      await p.waitForFunction(() => !document.querySelector('.dabei-vid [data-act=send]').disabled, null, { timeout: 5000 }).catch(() => {});
    };
    const st = (p) => p.$eval('.dabei-vid .dv-st', (e) => e.textContent);
    const sendBtn = (p) => p.$('.dabei-vid [data-act=send]');

    // 1. subscribed student: record, a failed upload, retry, sent
    const S1 = await student('a', true), p = S1.p;
    await openRec(p);
    ok('«Send to my trainer» is offered once there is a recording', !!(await sendBtn(p)) && !(await (await sendBtn(p)).isDisabled()));
    await p.route(L + '/api/upload*', (r) => r.abort());
    await p.click('.dabei-vid [data-act=send]'); await p.waitForFunction(() => /Not sent/.test(document.querySelector('.dabei-vid .dv-st').textContent), null, { timeout: 8000 }).catch(() => {});
    ok('connection lost: clear message, the recording is kept and «Send» stays available', /Not sent/.test(await st(p)) && !(await (await sendBtn(p)).isDisabled()), await st(p));
    await p.unroute(L + '/api/upload*');
    await p.click('.dabei-vid [data-act=send]'); await p.waitForFunction(() => /Sent ✓/.test(document.querySelector('.dabei-vid .dv-st').textContent), null, { timeout: 10000 }).catch(() => {});
    ok('retry: sent, the student is told where the answer comes', /Sent ✓.*messages/.test(await st(p)), await st(p));
    ok('the same recording cannot be sent twice (button off)', await (await sendBtn(p)).isDisabled());
    const sub = sql(`SELECT s.id, s.audio_key, s.status, s.text, a.src, a.active, a.level, a.required FROM submissions s JOIN assignments a ON a.id = s.assignment_id WHERE s.user_id = ${S1.uid}`);
    ok('stored as one submission waiting for review', sub.length === 1 && sub[0].status === 'submitted' && /^hw\//.test(sub[0].audio_key), JSON.stringify(sub));
    ok('book, chapter and video are named for the trainer', sub[0] && /Band 2/.test(sub[0].text) && /Kapitel 1/.test(sub[0].text) && /Video: /.test(sub[0].text), sub[0] && sub[0].text);
    ok('hidden per-level assignment (not in the homework list, never overdue)', sub[0] && sub[0].src === 'shadow' && sub[0].active === 0 && sub[0].required === 0 && sub[0].level === 'A1');
    // the student's homework list stays as it was
    await p.goto(L + '/app/?lang=en#hw'); await p.waitForSelector('#hwSum', { timeout: 20000 });
    const hw = await p.evaluate(() => fetch('/api/me/assignments').then((r) => r.json()));
    ok('homework list does not contain the book-shadowing entry', !hw.items.some((a) => /Shadowing aus den Büchern/.test(a.title)));
    await p.waitForSelector('#shdC', { timeout: 8000 }).catch(() => {});
    ok('homework page lists «Your recordings from the books» with «Sent to the trainer»', /Your recordings from the books[\s\S]*Sent to the trainer/.test(await p.textContent('#shdC').catch(() => '')));

    // 2. the trainer team: queue, playback, review
    const q = await adm('/api/admin/queue');
    const item = q.j.items.find((x) => x.id === sub[0].id);
    ok('in the trainer review queue with its title and context', !!item && item.title === 'Shadowing aus den Büchern' && /Band 2/.test(item.text));
    const play = await ap.evaluate((k) => fetch('/api/admin/hwfile?key=' + encodeURIComponent(k)).then(async (r) => ({ s: r.status, t: r.headers.get('content-type'), n: (await r.arrayBuffer()).byteLength })), sub[0].audio_key);
    ok('the trainer can play it (audio, private)', play.s === 200 && /^audio\//.test(play.t) && play.n > 1000, JSON.stringify(play));
    await ap.goto(L + '/admin/#queue'); await ap.click('.side button[data-v="queue"]').catch(() => {}); await ap.waitForTimeout(1200);
    ok('queue page shows the recording with an audio player', (await ap.locator(`audio[src*="${encodeURIComponent(sub[0].audio_key)}"]`).count()) === 1);
    const rv = await adm('/api/admin/queue', { id: sub[0].id, grade: 85, feedback: 'Gute Betonung, achte auf das lange a.' });
    ok('trainer reviews it', rv.j && rv.j.ok);
    const mine = await p.evaluate(() => fetch('/api/me/shadow').then((r) => r.json()));
    ok('the student sees grade and feedback', mine.items[0] && mine.items[0].status === 'reviewed' && mine.items[0].grade === 85 && /langen? a/.test(mine.items[0].feedback), JSON.stringify(mine.items[0]));
    ok('…and gets it as a message', sql(`SELECT COUNT(*) n FROM messages WHERE user_id = ${S1.uid} AND sender = 'trainer' AND body LIKE '%Betonung%'`)[0].n === 1);

    // 3. protection
    const dup = await p.evaluate((k) => fetch('/api/me/shadow', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ audio_key: k }) }).then((r) => r.status), sub[0].audio_key);
    ok('handing in the same recording again: 409', dup === 409, String(dup));
    const S2 = await student('b', true, false);   // no book needed: a direct call from the platform page
    const steal = await S2.p.evaluate(([L, k]) => fetch(L + '/api/me/shadow', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ audio_key: k }) }).then((r) => r.status), [L, sub[0].audio_key]);
    ok('another student cannot hand in this recording: 403', steal === 403, String(steal));
    const anon = await b.newContext(), an = await anon.newPage(); await an.goto(L + '/account/');
    const a1 = await an.evaluate(() => fetch('/api/me/shadow', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }).then((r) => r.status));
    ok('not signed in: refused (401)', a1 === 401, String(a1));
    await anon.close();
    const S3 = await student('c', false);
    await openRec(S3.p); await S3.p.click('.dabei-vid [data-act=send]'); await S3.p.waitForFunction(() => /subscription/.test(document.querySelector('.dabei-vid .dv-st').textContent), null, { timeout: 10000 }).catch(() => {});
    ok('no subscription: «part of a subscription», nothing stored', /part of a subscription/.test(await st(S3.p)) && sql(`SELECT COUNT(*) n FROM submissions WHERE user_id = ${S3.uid}`)[0].n === 0, await st(S3.p));
    // CORS: the books host only, only these routes
    const pre = (origin, path) => fetch(L + path, { method: 'OPTIONS', headers: { Origin: origin, 'Access-Control-Request-Method': 'POST' } }).then((r) => ({ s: r.status, o: r.headers.get('access-control-allow-origin'), c: r.headers.get('access-control-allow-credentials') }));
    const okP = await pre(BK, '/api/me/shadow'), evil = await pre('https://evil.example', '/api/me/shadow'), other = await pre(BK, '/api/me/profile');
    ok('preflight from the books: allowed with credentials', okP.s === 204 && okP.o === BK && okP.c === 'true', JSON.stringify(okP));
    ok('preflight from another site: refused', evil.s === 403 && !evil.o, JSON.stringify(evil));
    ok('other routes are not opened to the books', !other.o, JSON.stringify(other));
    // 4. length: a recording stops by itself at the limit (shortened here), and «too big» (413) says what to do
    await p.context().addInitScript('window.DABEI_MAXREC = 1500');
    await p.goto(BK + '/band2/?lang=en#k1/grammar'); await p.waitForSelector('.dabei-vid .dv-poster', { timeout: 20000 });
    await p.click('.dabei-vid .dv-poster'); await p.waitForSelector('.dabei-vid .dv-tools:not([hidden])');
    await p.click('.dabei-vid [data-act=rec]');
    await p.waitForFunction(() => /Stopped after/.test(document.querySelector('.dabei-vid .dv-st').textContent), null, { timeout: 8000 }).catch(() => {});
    ok('a recording stops by itself at the longest length, the student is told, and it can be sent', /Stopped after 2½ minutes/.test(await st(p)) && !(await (await sendBtn(p)).isDisabled()), await st(p));
    await p.route(L + '/api/upload*', (r) => r.fulfill({ status: 413, contentType: 'application/json', body: '{"ok":false,"error":"size"}' }));
    await p.click('.dabei-vid [data-act=send]'); await p.waitForFunction(() => /too long/.test(document.querySelector('.dabei-vid .dv-st').textContent), null, { timeout: 8000 }).catch(() => {});
    ok('too big for the platform (413): «too long, record a shorter part»', /too long to send/.test(await st(p)), await st(p));
    await p.unroute(L + '/api/upload*');
    // SEC-04: the books send a Content-Security-Policy, and the pages used above break none of it
    const hdr = await fetch(BK + '/band2/').then((r) => r.headers.get('content-security-policy') || '');
    ok('books: Content-Security-Policy on the book pages', /script-src 'self'/.test(hdr) && /object-src 'none'/.test(hdr) && hdr.includes("connect-src 'self' " + L), hdr.slice(0, 160));
    // Cloudflare injects its Web Analytics beacon into the books zone: blocked by the CSP it was a console error on every page
    const dir = (n) => (hdr.split(';').map((x) => x.trim()).find((x) => x.startsWith(n + ' ')) || '');
    ok('books: the CSP allows the Cloudflare Web Analytics beacon (script + report), like the platform', dir('script-src').includes('https://static.cloudflareinsights.com') && dir('connect-src').includes('https://cloudflareinsights.com'), dir('script-src') + ' | ' + dir('connect-src'));
    const v = [];
    for (const u of ['/', '/band2/?lang=en#k1/grammar', '/band2/kursbuch']) { await p.goto(BK + u); await p.waitForTimeout(1500); v.push(...(await p.evaluate(() => window.__csp || []))); }
    ok('books: no CSP violation on the library, a book with videos, the course book and the send flow', !v.length, v.join(' | '));
    for (const s of [S1, S2, S3]) await s.c.close();
    ok('no JS errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
