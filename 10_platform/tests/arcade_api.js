// Run from 10_platform: node tests/arcade_api.js   (site on :8788 or BASE=…; chapter media uploaded locally: bash tools/arcade_r2.sh --local)
// The Arcade rules on the server: switched off by default, staff preview, the one-time 24-hour demo, the daily learning
// mission, the daily allowance per plan (also under parallel requests), idempotent starts, continuing without a second
// charge, checkpoints (newer wins, size limit, closed runs), and that the chapter files open only for the right accounts.
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const jar = (r, c = '') => { const m = {}; for (const p of c.split('; ').filter(Boolean)) { const [k, ...v] = p.split('='); m[k] = v.join('='); }
  for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [r.headers.get('set-cookie') || ''])) { const [kv] = h.split(';'); const [k, ...v] = kv.split('='); if (k) m[k.trim()] = v.join('='); }
  return Object.entries(m).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join('; '); };
const call = async (path, body, cookie = '', method, hdr = {}) => { const r = await fetch(L + path, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}), ...hdr }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' }); let j = null; try { j = await r.clone().json(); } catch {} return { r, j, c: jar(r, cookie) }; };
const reg = async (tag) => { const ts = String(Date.now()).slice(-7) + tag; const x = await call('/api/auth/register', { first_name: 'Arc', last_name: tag, phone: '0109' + ts.slice(-7), email: `arc${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }); if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); return { c: x.c, email: `arc${ts}@example.com` }; };
const day = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
const idem = () => 'k' + Math.random().toString(36).slice(2) + Date.now().toString(36);
(async () => {
  sql('DELETE FROM hits');
  const A = (await call('/api/admin/login', { password: 'local-test-pass-123' })).c;
  const setArc = async (v) => { const r = await call('/api/admin/settings', { arcade: v }, A, 'PUT'); if (!r.j || !r.j.ok) throw new Error('settings ' + JSON.stringify(r.j)); };
  const enrol = async (email, levels, pkg) => { const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; const e = await call('/api/admin/students', { id: uid, action: 'enroll', levels, package: pkg, months: 1, sessions: 0, trainer_id: '' }, A); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j)); return uid; };
  const start = (c, o = {}) => call('/api/me/arcade/start', { game: 'last60', chapter: 'c1', idem: idem(), day, ...o }, c);
  const media = (c, f = 'chapter.json', h) => call('/arcade/media/last60/c1/' + f, null, c, 'GET', h);
  const mission = (c, n) => call('/api/me/learn', { data: { goal: 3, days: { [day]: n } } }, c);
  try {
    // 1 off by default: nobody but staff sees it
    await setArc({});
    const S = await reg('s'), s0 = (await call('/api/me/arcade?day=' + day, null, S.c)).j;
    ok('switched off: students see a closed arcade', s0.ok && s0.arcade.open === false, JSON.stringify(s0.arcade));
    ok('switched off: a student cannot start', (await start(S.c)).r.status === 403);
    ok('switched off: chapter files closed to students', (await media(S.c)).r.status === 403);
    ok('guest: chapter files closed', (await media('')).r.status === 403);
    ok('guest: API asks to sign in', (await call('/api/me/arcade')).r.status === 401);
    // 2 on, but staff only (the default after switching on)
    await setArc({ enabled: true });
    ok('on + staff_only: still closed to students', (await call('/api/me/arcade?day=' + day, null, S.c)).j.arcade.open === false);
    // 3 open for everyone
    await setArc({ enabled: true, staff_only: false, mission_goal: 3, tiers: { entry: { daily: 2, games: ['last60'] }, middle: { daily: 2 }, top: { daily: 3 } } });   // as the admin card saves it: numbers only
    // 3a no plan: the one-time demo
    let a = (await call('/api/me/arcade?day=' + day, null, S.c)).j.arcade;
    ok('no plan: demo offered, nothing playable yet', a.open && !a.paid && a.trial && a.trial.available && a.reason === 'trial', JSON.stringify(a.trial));
    ok('no plan, no demo: start refused', (await start(S.c)).r.status === 403);
    ok('no plan, no demo: files closed', (await media(S.c)).r.status === 403);
    const t1 = await call('/api/me/arcade/trial', {}, S.c);
    ok('demo starts: 24 hours, last60/c1', t1.j.ok && t1.j.trial.game === 'last60' && Math.abs(Date.parse(t1.j.trial.expires) - Date.now() - 864e5) < 6e4, JSON.stringify(t1.j));
    const t2 = await call('/api/me/arcade/trial', {}, S.c); ok('demo only once per account', t2.r.status === 409 && t2.j.error === 'used');
    const ts = await start(S.c); ok('demo: chapter 1 starts (kind trial, no allowance used)', ts.j.ok && ts.j.run.kind === 'trial', JSON.stringify(ts.j));
    ok('demo: other game refused', (await call('/api/me/arcade/start', { game: 'lieordie', chapter: 'c1', idem: idem(), day }, S.c)).r.status === 403);
    ok('demo: chapter file opens', (await media(S.c)).r.status === 200);
    sql(`UPDATE arcade_trial SET expires = '2020-01-01T00:00:00.000Z' WHERE user_id = (SELECT id FROM users WHERE email = '${S.email}')`);
    a = (await call('/api/me/arcade?day=' + day, null, S.c)).j.arcade;
    ok('demo over: not offered again, subscribe instead', !a.trial.active && !a.trial.available && a.reason === 'subscribe', JSON.stringify(a.trial));
    ok('demo over: start refused', (await start(S.c)).r.status === 403);
    ok('demo over: files closed', (await media(S.c)).r.status === 403);
    // 3a2 the default: a paid plan plays every story at once, without a task before it and without a daily limit
    { await setArc({ enabled: true, staff_only: false }); const D = await reg('d'); await enrol(D.email, ['A1'], 'a1'); const d = (await call('/api/me/arcade?day=' + day, null, D.c)).j.arcade;
      ok('default: entry plan has all three stories, no task first, no daily limit', d.paid && d.games.length === 3 && d.mission.done && d.daily === 99, JSON.stringify({ g: d.games, m: d.mission, d: d.daily }));
      ok('default: every chapter released', d.released.last60.length === 35 && d.released.lieordie.length === 35 && d.released.germanlife.length === 35);
      const go = await Promise.all([['last60', 'c1'], ['last60', 'c02'], ['germanlife', 's01e01'], ['lieordie', 's0101']].map(([game, chapter]) => call('/api/me/arcade/start', { game, chapter, idem: idem(), day }, D.c)));
      ok('default: a paying student starts all of them on the same day', go.every((x) => x.j && x.j.ok), JSON.stringify(go.map((x) => [x.r.status, x.j && x.j.error])));
      await setArc({ enabled: true, staff_only: false, mission_goal: 3, tiers: { entry: { daily: 2, games: ['last60'] }, middle: { daily: 2 }, top: { daily: 3 } } }); }
    // 3b paid, entry plan (2 sessions a day, last60 only), mission first
    const P = await reg('p'); await enrol(P.email, ['A1'], 'a1');
    a = (await call('/api/me/arcade?day=' + day, null, P.c)).j.arcade;
    ok('paid a1 -> entry tier: 2 a day, last60 only', a.paid && a.tier === 'entry' && a.daily === 2 && a.games.join() === 'last60' && !a.trial, JSON.stringify({ t: a.tier, d: a.daily, g: a.games }));
    ok('mission not done: start refused with the progress', (await start(P.c)).j.error === 'mission');
    await mission(P.c, 2); ok('2 of 3 activities: still refused', (await start(P.c)).j.error === 'mission');
    ok('paid but mission open: files already open (play needs a session)', (await media(P.c)).r.status === 200);
    await mission(P.c, 3);
    const k = idem(), r1 = await start(P.c, { idem: k }), r1b = await start(P.c, { idem: k });
    ok('mission done: session 1 starts', r1.j.ok && r1.j.run.kind === 'paid');
    ok('same key again (double tap / retry): same run, not charged twice', r1b.j.ok && r1b.j.run.id === r1.j.run.id && (await call('/api/me/arcade?day=' + day, null, P.c)).j.arcade.used === 1);
    const r2 = await start(P.c); ok('open run of the chapter is continued, not charged', r2.j.resumed && r2.j.run.id === r1.j.run.id && (await call('/api/me/arcade?day=' + day, null, P.c)).j.arcade.used === 1);
    ok('game outside the plan refused', (await call('/api/me/arcade/start', { game: 'lieordie', chapter: 'c1', idem: idem(), day }, P.c)).r.status === 403);
    // checkpoints
    const id = r1.j.run.id, sv = (b) => call('/api/me/arcade/save', { id, ...b }, P.c);
    ok('checkpoint ver 3 stored', (await sv({ ver: 3, state: { step: 'investigate' } })).j.ok);
    const old = await sv({ ver: 2, state: { step: 'intro' } }); ok('older copy (another device) refused, newer state returned', old.r.status === 409 && old.j.error === 'stale' && old.j.run.state.step === 'investigate');
    ok('state over 16 KB refused', (await sv({ ver: 4, state: { x: 'a'.repeat(17000) } })).r.status === 413);
    ok('someone else cannot write this run', (await call('/api/me/arcade/save', { id, ver: 9, state: {} }, S.c)).r.status === 404);
    ok('run completed', (await sv({ ver: 5, state: { step: 'debrief' }, status: 'completed' })).j.ok);
    ok('completed run is closed for writes', (await sv({ ver: 6, state: {} })).j.error === 'closed');
    // a new run after finishing = session 2; then the day is used up, also for 6 parallel requests
    const r3 = await start(P.c, { fresh: true }); ok('replay: session 2 of 2', r3.j.ok && !r3.j.resumed && (await call('/api/me/arcade?day=' + day, null, P.c)).j.arcade.used === 2);
    await call('/api/me/arcade/save', { id: r3.j.run.id, ver: 1, state: {}, status: 'completed' }, P.c);
    const lim = await start(P.c, { fresh: true }); ok('third session today refused (limit)', lim.r.status === 429 && lim.j.error === 'limit');
    // parallel: a fresh paid account with 1 session left fires 6 starts at the same moment
    const Q = await reg('q'); await enrol(Q.email, ['A1'], 'a1'); await mission(Q.c, 3);
    const q1 = await start(Q.c); await call('/api/me/arcade/save', { id: q1.j.run.id, ver: 1, state: {}, status: 'completed' }, Q.c);
    const many = await Promise.all([...Array(6)].map(() => start(Q.c, { fresh: true })));
    const won = many.filter((x) => x.j && x.j.ok).length, used = sql(`SELECT used FROM arcade_daily WHERE user_id = (SELECT id FROM users WHERE email = '${Q.email}') AND day = '${day}'`)[0].used;
    const runs = sql(`SELECT COUNT(*) AS n FROM arcade_runs WHERE user_id = (SELECT id FROM users WHERE email = '${Q.email}') AND kind = 'paid'`)[0].n;
    ok('6 parallel starts with 1 session left: exactly 1 wins, used = 2, 2 runs stored', won === 1 && used === 2 && runs === 2, `won ${won}, used ${used}, runs ${runs}, codes ${many.map((x) => x.r.status).join(',')}`);
    // the next day starts fresh (the student's own date, accepted within ±36 h)
    const tmr = new Date(Date.now() + 864e5), d2 = `${tmr.getFullYear()}-${String(tmr.getMonth() + 1).padStart(2, '0')}-${String(tmr.getDate()).padStart(2, '0')}`;
    a = (await call('/api/me/arcade?day=' + d2, null, Q.c)).j.arcade; ok('tomorrow: allowance new, mission open again', a.used === 0 && a.left === 2 && !a.mission.done, JSON.stringify({ u: a.used, m: a.mission }));
    a = (await call('/api/me/arcade?day=2030-01-01', null, Q.c)).j.arcade; ok('a far-away date is replaced by the server date', a.day !== '2030-01-01', a.day);
    // top plan: 3 a day, every game
    const Z = await reg('z'); await enrol(Z.email, ['A1', 'A2', 'B1'], 'komplett'); a = (await call('/api/me/arcade?day=' + day, null, Z.c)).j.arcade;
    ok('komplett -> top tier: 3 a day, all three games', a.tier === 'top' && a.daily === 3 && a.games.length === 3, JSON.stringify({ t: a.tier, d: a.daily }));
    // the files: types, partial content for audio, nothing outside the chapter
    const cj = await media(P.c); ok('chapter.json: JSON, not cached', /json/.test(cj.r.headers.get('content-type')) && /no-store/.test(cj.r.headers.get('cache-control')) && cj.j && cj.j.lines && cj.j.audio);
    const af = Object.values(cj.j.audio)[0].file, full = await media(P.c, af), part = await media(P.c, af, { Range: 'bytes=0-99' });
    ok('audio: audio/mpeg, private cache', full.r.status === 200 && full.r.headers.get('content-type') === 'audio/mpeg' && /private/.test(full.r.headers.get('cache-control')));
    ok('audio range request: 206 with 100 bytes (Safari/iOS)', part.r.status === 206 && (await part.r.arrayBuffer()).byteLength === 100 && /^bytes 0-99\//.test(part.r.headers.get('content-range')), part.r.headers.get('content-range'));
    ok('range past the end: 416', (await media(P.c, af, { Range: 'bytes=99999999-' })).r.status === 416);
    ok('path tricks refused', (await media(P.c, '..%2Fmanifest.json')).r.status >= 400 && (await call('/arcade/media/last60/c1/../../manifest.json', null, P.c)).r.status >= 400);
    ok('unknown file: 404', (await media(P.c, 'nope.mp3')).r.status === 404);
    ok('chapter not released: refused', (await call('/arcade/media/last60/c2/chapter.json', null, P.c)).r.status === 403);
  } finally { await setArc({}); }
  ok('switched off again after the test', !(await call('/api/me/arcade?day=' + day, null, (await reg('x')).c)).j.arcade.open);
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
