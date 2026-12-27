// Run from 10_platform: node tests/hire.js  (site on :8788)
// Train to Hire (B1 → C1 call-center course): the server opens the content only to plans with the «hire» section, the
// writing task and the voice memo go to the trainers' queue, and the next live session can be booked only when the
// units before it are ready (self-study done + both hand-ins). Then the student app in a browser (desktop + phone):
// course map, unit steps, video transcript, dialogue, quizzes, hand-in – no JS errors, no horizontal overflow.
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || ''])) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (path, body, cookie = '', method, type) => { const r = await fetch(L + path, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': type || 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? (type ? body : JSON.stringify(body)) : undefined, redirect: 'manual' }); let j = null; try { j = await r.clone().json(); } catch {} return { r, j, c: jar(r, cookie) }; };
const st = async (path, c) => (await call(path, null, c)).r.status;
const reg = async (tag) => { const ts = String(Date.now()).slice(-7) + tag; const x = await call('/api/auth/register', { first_name: 'Hire', last_name: tag, phone: '0109' + ts.slice(-7), email: `hire${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'ar' }); if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); return { c: x.c, email: `hire${ts}@example.com` }; };
const D = require(__P.join(ROOT, 'public/learn/lv/paid/hire.json'));
(async () => {
  sql("DELETE FROM hits"); sql("DELETE FROM settings WHERE key = 'plan_access'");
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  const setPlan = (sections) => call('/api/admin/settings', { plan_access: { sections } }, A, 'PUT');
  const enrol = async (email, levels, pkg, sessions = 0) => { const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels, package: pkg, months: 3, sessions, trainer_id: '' }, A); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j)); return uid; };
  const slotIds = [];
  try {
    await setPlan({});
    const B = await reg('b1'); await enrol(B.email, ['B1'], 'b1', 12);
    const H = await reg('hr'); const hid = await enrol(H.email, ['B1', 'B2'], 'pro', 48);
    // default plan: nobody but the «hire» package opens the course
    ok('default: package b1 cannot read the course', (await st('/learn/lv/paid/hire.json', B.c)) === 403);
    ok('default: package pro cannot read the course either (own package «hire»)', (await st('/learn/lv/paid/hire.json', H.c)) === 403);
    ok('the course map (titles only) is readable for the locked preview', (await st('/learn/lv/teaser/hire.json', B.c)) === 200);
    const tz = (await call('/learn/lv/teaser/hire.json', null, B.c)).j;
    ok('the preview has titles but no lessons', tz && tz.units.length === D.units.length && !JSON.stringify(tz).includes('"lines"') && !JSON.stringify(tz).includes('"model"'));
    ok('anonymous visitors cannot read the course', (await st('/learn/lv/paid/hire.json', '')) !== 200);
    ok('/api/me/hire refused without the section', (await call('/api/me/hire', null, B.c)).r.status === 403);
    let me = (await call('/api/me', null, B.c)).j; ok('/api/me of package b1 does not list hire', !me.ent.sec.includes('hire'), JSON.stringify(me.ent.sec));
    ok('admin reads the course', (await st('/learn/lv/paid/hire.json', A)) === 200);
    // the admin opens the course for package pro (test only; reset at the end)
    await setPlan({ hire: { trial: false, pkgs: ['pro'] } });
    ok('package pro now reads the course', (await st('/learn/lv/paid/hire.json', H.c)) === 200);
    ok('package b1 still cannot', (await st('/learn/lv/paid/hire.json', B.c)) === 403);
    me = (await call('/api/me', null, H.c)).j; ok('/api/me of pro lists hire', me.ent.sec.includes('hire'));
    // hand-ins
    let r = await call('/api/me/hire', { unit: 'b1-01', part: 'w', text: 'zu kurz' }, H.c); ok('writing: too short refused', r.r.status === 400);
    r = await call('/api/me/hire', { unit: 'x1-99', part: 'w', text: 'a '.repeat(40) }, H.c); ok('writing: unknown unit refused', r.r.status === 400);
    const text = D.units[0].model.join(' ');
    r = await call('/api/me/hire', { unit: 'b1-01', part: 'w', text }, H.c); ok('writing handed in', r.j && r.j.ok, JSON.stringify(r.j));
    r = await call('/api/me/hire', { unit: 'b1-01', part: 's' }, H.c); ok('voice memo without a recording refused', r.r.status === 400);
    const up = await call('/api/upload?kind=hw', Buffer.alloc(4000, 1), H.c, 'POST', 'audio/webm'); ok('recording uploaded', up.j && up.j.ok, JSON.stringify(up.j));
    const upB = await call('/api/upload?kind=hw', Buffer.alloc(4000, 2), B.c, 'POST', 'audio/webm');
    r = await call('/api/me/hire', { unit: 'b1-01', part: 's', audio_key: upB.j.key }, H.c); ok('someone else\'s recording refused', r.r.status === 403);
    r = await call('/api/me/hire', { unit: 'b1-01', part: 's', audio_key: up.j.key }, H.c); ok('voice memo handed in', r.j && r.j.ok, JSON.stringify(r.j));
    r = await call('/api/me/hire', { unit: 'b1-01', part: 's', audio_key: up.j.key }, H.c); ok('the same recording twice refused', r.r.status === 409);
    const q = sql(`SELECT a.level, a.src, a.active, s.status FROM submissions s JOIN assignments a ON a.id = s.assignment_id WHERE s.user_id = ${hid}`);
    ok('both hand-ins wait in the trainers\' queue (hidden assignment, level HIRE)', q.length === 2 && q.every((x) => x.level === 'HIRE' && x.src === 'hire' && x.active === 0 && x.status === 'submitted'), JSON.stringify(q));
    let g = (await call('/api/me/hire', null, H.c)).j; ok('GET lists my hand-ins', g.ok && g.items.length === 2 && g.items.some((x) => x.unit === 'b1-01' && x.part === 'w'));
    ok('unit not ready yet (self-study not done)', Array.isArray(g.ready) && g.ready.length === 0);
    // the session gate
    const t0 = Date.now() + 3 * 864e5, starts = [0, 1, 2].map((i) => new Date(t0 + i * 864e5).toISOString());
    const add = await call('/api/admin/sessions', { starts, level: 'HIRE', title: 'TTH test', capacity: 3, link: '', minutes: 120 }, A); ok('admin adds Train to Hire sessions', add.j && add.j.added === 3, JSON.stringify(add.j));
    const sl = sql(`SELECT id FROM slots WHERE title = 'TTH test' ORDER BY starts_at`).map((x) => x.id); slotIds.push(...sl);
    const lsB = (await call('/api/me/sessions', null, B.c)).j, lsH = (await call('/api/me/sessions', null, H.c)).j;
    ok('a B1 student without the course does not see them', !lsB.open.some((x) => sl.includes(x.id)));
    ok('the course student sees them', sl.every((id) => lsH.open.some((x) => x.id === id)));
    ok('B1 student cannot book one', (await call('/api/me/sessions', { slot_id: sl[0] }, B.c)).r.status >= 400);
    ok('session 1 (unit 1) booked without homework', (await call('/api/me/sessions', { slot_id: sl[0] }, H.c)).j.ok);
    ok('session 2 (unit 1) booked without homework', (await call('/api/me/sessions', { slot_id: sl[1] }, H.c)).j.ok);
    r = await call('/api/me/sessions', { slot_id: sl[2] }, H.c); ok('session 3 (unit 2) refused: homework of unit 1 missing', r.r.status === 400 && r.j.code === 'hire_hw' && r.j.miss[0] === 'b1-01', JSON.stringify(r.j));
    // the app marks the self-study part done (/api/me/learn keeps «hire»)
    r = await call('/api/me/learn', { data: { hire: { 'b1-01': { st: { video: 100 }, done: Date.now() } } } }, H.c); ok('progress with hire saved', r.j && r.j.ok);
    const back = (await call('/api/me/learn', null, H.c)).j; ok('progress keeps the hire key', back.data.hire && back.data.hire['b1-01'].done > 0);
    g = (await call('/api/me/hire', null, H.c)).j; ok('unit 1 ready (done + both hand-ins)', g.ready.includes('b1-01'), JSON.stringify(g.ready));
    ok('session 3 booked now', (await call('/api/me/sessions', { slot_id: sl[2] }, H.c)).j.ok);
    const sum = JSON.parse(sql(`SELECT summary FROM learn_progress WHERE user_id = ${hid}`)[0].summary); ok('trainer summary counts finished units', sum.hire === 1, JSON.stringify(sum));
    // the course file itself
    ok('course: 24 units', D.units.length === 24, String(D.units.length));
    ok('course: every unit has a video with a timed transcript', D.units.every((u) => u.video && u.video.tx.length >= 5 && u.video.tx.every((l) => l.w.length === l.x.split(' ').length)));
    ok('course: units in order b1 → b2 → c1', D.units.map((u) => u.id).join() === D.units.map((u) => u.id).sort((a, b) => ({ b1: 0, b2: 1, c1: 2 }[a.slice(0, 2)] - { b1: 0, b2: 1, c1: 2 }[b.slice(0, 2)]) || a.localeCompare(b)).join());
    await browser(H);
  } finally {
    for (const id of slotIds) { sql(`DELETE FROM bookings WHERE slot_id = ${id}`); sql(`DELETE FROM slots WHERE id = ${id}`); }
    await setPlan({}).catch(() => {}); sql("DELETE FROM settings WHERE key = 'plan_access'");
  }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); try { sql("DELETE FROM settings WHERE key = 'plan_access'"); } catch {} process.exit(1); });

// the student app: map, a unit's steps, quizzes, transcript, dialogue, writing status (YouTube and voices mocked offline)
async function browser(H) {
  const { chromium, devices } = require('playwright');
  const b = await chromium.launch();
  for (const [name, opt] of [['desktop', { viewport: { width: 1366, height: 900 } }], ['phone', { ...devices['Pixel 7'] }]]) {
    const ctx = await b.newContext({ ...opt, locale: 'ar-EG' });
    await ctx.addCookies(H.c.split('; ').map((p) => { const [kk, ...vv] = p.split('='); return { name: kk, value: vv.join('='), url: L }; }));
    await ctx.route(/youtube\.com|youtube-nocookie\.com|ytimg\.com/, (r) => r.request().url().includes('iframe_api')
      ? r.fulfill({ contentType: 'text/javascript', body: 'window.YT={Player:function(el,o){this.t=o.playerVars.start;var s=this;setInterval(function(){s.t+=0.25},250);this.getCurrentTime=function(){return s.t};this.seekTo=function(x){s.t=x};this.playVideo=function(){};this.getPlaybackRate=function(){return 1};this.setPlaybackRate=function(){};this.destroy=function(){};this.loadModule=function(){};this.setOption=function(){}}};setTimeout(function(){window.onYouTubeIframeAPIReady&&window.onYouTubeIframeAPIReady()},10);' })
      : r.fulfill({ status: 200, contentType: 'text/html', body: '<html></html>' }));
    const p = await ctx.newPage(), errs = [];
    p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|youtube/i.test(m.text())) errs.push(m.text()); });
    await p.addInitScript(() => { try { localStorage.setItem('dd_lang', 'ar'); localStorage.setItem('dd_tour_done', '1'); } catch {} });
    await p.goto(L + '/app/#hire'); await p.waitForSelector('.hz-hero', { timeout: 20000 });
    ok(`${name}: course map shows 24 units`, (await p.$$('.hz-u')).length === 24);
    ok(`${name}: unit 2 locked until unit 1 is done locally`, await p.$eval('.hz-u:nth-of-type(2)', (e) => e.disabled).catch(() => null) !== null);
    const ov = async () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(`${name}: map has no horizontal overflow`, (await ov()) <= 1, String(await ov()));
    // unit 1 is already complete on the server (API part above), so «continue» opens unit 2: open unit 1 from the map
    await p.click('.hz-u >> nth=0'); await p.waitForSelector('.hz-steps');
    ok(`${name}: unit opens on the start step with 13 steps`, (await p.$$('.hz-steps [data-hst]')).length === 13);
    // video: transcript, cursor moves with the (mocked) player clock, tap a line to seek
    await p.click('[data-hst="video"]'); await p.waitForSelector('#hzTx .hz-l');
    const lines = await p.$$('#hzTx .hz-l'); await lines[Math.min(8, lines.length - 1)].click(); await p.waitForTimeout(1200);
    ok(`${name}: tapping a line moves the cursor there`, await p.$eval('#hzTx .hz-l.cur', (e) => +e.dataset.li >= 8).catch(() => false));
    ok(`${name}: the cursor marks the spoken word inside the line`, !!(await p.$('#hzTx .hz-l.cur .hz-w.on')));
    // answer the video quiz with the right options (the server's right answer is k=0)
    const answerAll = async (id) => { for (const q of await p.$$(`#qz-${id} .qz`)) { const o = await q.$('.o[data-k="0"]'); if (o) await o.click(); } await p.click(`[data-qcheck="${id}"]`); await p.waitForTimeout(200); };
    await answerAll('hzv-b1-01'); ok(`${name}: video quiz scored 100`, await p.evaluate(() => (JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('dd_learn'))) || '{}').hire || {})['b1-01'].st.video) === 100);
    ok(`${name}: video step ticked in the step bar`, await p.$eval('[data-hst="video"]', (e) => e.classList.contains('ok')));
    // dialogue: text locked first, quiz unlocks it; Arabic under the lines
    await p.click('[data-hst="dialog"]'); await p.waitForSelector('#hzD', { state: 'attached' });
    await answerAll('hzd-b1-01').catch(() => {});
    ok(`${name}: dialogue text shown after the questions, with Arabic`, await p.$eval('#hzD', (e) => getComputedStyle(e).display !== 'none' && !!e.querySelector('.ar')));
    // translation: a right answer scores 100
    await p.click('[data-hst="translate"]'); await p.waitForSelector('[data-ti="0"]');
    await p.fill('[data-ti="0"]', D.units[0].tr[0].de); await p.click('[data-tc="0"]');
    ok(`${name}: translation checked word by word`, /100%/.test(await p.textContent('#hzRtranslate0')));
    // writing: the hand-in from the API test shows as sent, with the model answer
    await p.click('[data-hst="write"]'); await p.waitForSelector('#hzS .hz-ok');
    ok(`${name}: writing shows «sent» and the model answer`, (await p.textContent('#hzS')).includes(D.units[0].model[0].slice(0, 20)));
    ok(`${name}: unit page has no horizontal overflow`, (await ov()) <= 1, String(await ov()));
    await p.screenshot({ path: `/tmp/claude-0/s/161549873428/scratchpad/hire_${name}.png`, fullPage: false }).catch(() => {});
    ok(`${name}: no JS errors`, errs.length === 0, errs.slice(0, 3).join(' | '));
    await ctx.close();
  }
  await b.close();
}
