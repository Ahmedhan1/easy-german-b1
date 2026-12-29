// Run from 10_platform: node tests/life_api.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE on the server: the life is created on the first action and owned by the server; every path
// through S01E01 (four practical decisions, Lina staying or leaving) ends in a consistent life; actions are idempotent,
// belong to the beat they were made on (double tap / second tab cannot skip), wrong actions change nothing, money can
// never go below zero and a choice you cannot afford is refused, the seeded surprise is the same every time, the life
// survives a new sign-in (save/resume), the reset is only for the preview account, and the game stays closed to
// students (switched off by default; when switched on only the top package opens it; media protected).
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const EP = JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', 's01e01', 'episode.json'), 'utf8'));
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x && !c ? ' — ' + x : '')); return c; };
const mk = () => { const jar = {}; const c = () => Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ');
  const call = async (p, body, method) => { const r = await fetch(B + p, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', cookie: c(), origin: B }, body: body ? JSON.stringify(body) : undefined });
    for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [])) { const [kv] = h.split(';'); const i = kv.indexOf('='); if (i > 0) jar[kv.slice(0, i).trim()] = kv.slice(i + 1); }
    let j = null; try { j = await r.json(); } catch {} return { r, j }; };
  return call; };
const day = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
const idem = () => 'k' + Math.random().toString(36).slice(2) + Date.now().toString(36);
const beatAt = (st) => EP.beats[st.ep.s01e01.i];

(async () => {
  sql('DELETE FROM hits');
  const G = mk();
  ok('guest: life API asks to sign in', (await G('/api/me/arcade/life')).r.status === 401);
  ok('guest: episode file closed', (await G('/arcade/media/germanlife/s01e01/episode.json')).r.status === 403);
  ok('guest: pictures closed', (await G('/arcade/media/germanlife/s01e01/BYGL_S01_E01_ENV_01.webp')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  const act = (a, id, o = {}) => A('/api/me/arcade/life/act', { ep: 's01e01', act: a, id: id || '', idem: idem(), ...o });
  const start = () => A('/api/me/arcade/start', { game: 'germanlife', chapter: 's01e01', idem: idem(), day });
  const life = async () => (await A('/api/me/arcade/life?day=' + day)).j;

  // play S01E01 to the end along a given route; returns the final life
  async function play(route, label) {
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let h = await life();
    ok(`${label}: no life yet, episode 1 open`, h.ok && h.open && h.state === null && h.unlocked.includes('s01e01'), JSON.stringify(h).slice(0, 200));
    ok(`${label}: no action without a session`, (await act('next')).j.error === 'session');
    ok(`${label}: session starts`, (await start()).j.ok);
    let st = null, guard = 0;
    while (guard++ < 60) {
      const b = st ? beatAt(st) : EP.beats[0];
      let r;
      if (b.kind === 'shot') r = await act('next', '', { at: b.id });
      else if (b.kind === 'explore') {
        for (const s of route.spots || ['mail', 'keys', 'door']) r = await act('inspect', s, { at: b.id });
        r = await act('next', '', { at: b.id });
      } else if (b.kind === 'talk') {
        const want = (route.say || {})[b.id] || [b.opts.find((o) => !o.keep && (!o.when)).id];
        for (const o of want) r = await act('say', o, { at: b.id });
      } else if (b.kind === 'decide') r = await act('decide', route.decide, { at: b.id });
      else if (b.kind === 'recap') { r = await act('finish', '', { at: b.id }); st = r.j.state; break; }
      if (!r.j || !r.j.ok) { ok(`${label}: ${b.id} accepted`, false, JSON.stringify(r.j).slice(0, 300)); return null; }
      st = r.j.state;
    }
    ok(`${label}: reached the end`, st && st.ep.s01e01.done, guard);
    return st;
  }
  const base = (st, label) => {
    ok(`${label}: housing is now a room in the flat share`, st.housing === 'shared_room');
    ok(`${label}: old key with tag 0 in the inventory, key ring gone`, st.inv.includes('old_key') && !st.inv.includes('keyring'));
    ok(`${label}: clue "tag_zero" + hook flag`, st.clues.includes('tag_zero') && st.flags.hook_s01e01);
    ok(`${label}: met Jonas, Frau Neumann`, st.flags.met_jonas && st.flags.met_neumann && st.rel.jonas >= 1);
    ok(`${label}: checklist keys + room done, name plate + return key open`, st.check.keys === 'done' && st.check.room === 'done' && st.check.nameplate === 'open' && st.check.return_key === 'open', JSON.stringify(st.check));
    ok(`${label}: journal and learned phrases filled`, st.journal.length >= 3 && st.learned.length >= 10, `${st.journal.length}/${st.learned.length}`);
    ok(`${label}: game values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => st[k] >= 0 && st[k] <= 100) && st.money >= 0);
  };

  // route 1: polite phone call to Frau Neumann
  let s1 = await play({ decide: 'call', say: { meetlina: ['slow', 'slow', 'help'], linagoal: ['where', 'number', 'bye'], phone: ['rude', 'polite'], jonastalk: ['honest'] } }, 'call');
  if (s1) {
    base(s1, 'call');
    ok('call: deadline to return the old key (day 2, midday)', s1.deadlines.some((d) => d.id === 'return_key' && d.day === 2 && d.block === 1));
    ok('call: one time block used (afternoon → evening)', s1.day === 1 && s1.block === 3, `${s1.day}/${s1.block}`);
    ok('call: money untouched (420,00)', s1.money === 42000, s1.money);
    ok('call: asking slowly twice counts once (+1), help +1, bye +1, phone +3', s1.confidence === 30 + 1 + 1 + 1 + 3, s1.confidence);
    ok('call: Frau Neumann +1 met, +2 call, +1 polite = 4', s1.rel.neumann === 4, s1.rel.neumann);
    ok('call: clue "locked_room" from Lina', s1.clues.includes('locked_room'));
    ok('call: Jonas promises to take his key out', s1.flags.jonas_promise_key === true);
  }
  // route 2: locksmith (expensive; Jonas pays half)
  let s2 = await play({ decide: 'locksmith' }, 'locksmith');
  if (s2) {
    base(s2, 'locksmith');
    ok('locksmith: 420,00 − 89,00 + 44,50 = 375,50', s2.money === 42000 - 8900 + 4450, s2.money);
    ok('locksmith: no time block used, stress +10', s2.block === 2 && s2.stress === 50, `${s2.block}/${s2.stress}`);
    ok('locksmith: Frau Neumann −2 (1 − 2 = −1)', s2.rel.neumann === -1, s2.rel.neumann);
    ok('locksmith: no deadline (Frau Neumann was not called)', !s2.deadlines.length);
  }
  // route 3: Lina stays, both wait in the courtyard (Lina is late for her meeting)
  let s3 = await play({ decide: 'yard', say: { linagoal: ['stay'] } }, 'yard+lina');
  if (s3) {
    base(s3, 'yard+lina');
    ok('yard+lina: Lina +2 (intro) +1 (stays) +2 (waits) = 5, lina_late', s3.rel.lina === 5 && s3.flags.lina_late, s3.rel.lina);
    ok('yard+lina: energy 55 − 10 stairs + 10 rest = 55, stress 35', s3.energy === 55 && s3.stress === 35, `${s3.energy}/${s3.stress}`);
  }
  // route 3b: Lina leaves, the player waits alone in the courtyard; Jonas talks about music
  let s3b = await play({ decide: 'yard', say: { linagoal: ['bye'], jonastalk: ['music'] } }, 'yard alone');
  if (s3b) {
    base(s3b, 'yard alone');
    ok('yard alone: Lina left, not late, Lina +2 (intro) only', s3b.flags.lina_left && !s3b.flags.lina_late && s3b.rel.lina === 2, JSON.stringify([s3b.flags, s3b.rel]));
    ok('yard alone: Jonas +1 met +2 music', s3b.flags.jonas_music && s3b.rel.jonas === 3, s3b.rel.jonas);
  }
  // route 4: alone to the kiosk; the day's offer is decided by the player's seed (same every time)
  let s4 = await play({ decide: 'kiosk', say: { meetlina: ['silent'], linagoal: ['bye'], kiosk: ['meal'] } }, 'kiosk');
  if (s4) {
    base(s4, 'kiosk');
    const offer = s4.ev.s01e01.kiosk_offer;
    ok(`kiosk: price follows the seeded offer (${offer ? '2,90' : '3,80'})`, s4.money === 42000 - (offer ? 290 : 380), s4.money);
    ok('kiosk: Lina 0 after saying nothing', s4.rel.lina === 0, s4.rel.lina);
    const again = await play({ decide: 'kiosk', spots: ['lamp', 'case', 'mail'], say: { kiosk: ['water'] } }, 'kiosk again');
    if (again) ok('kiosk: the seeded surprise is the same in a new life', again.ev.s01e01.kiosk_offer === offer);
  }

  // rules: idempotency, wrong actions, beat guard, money gate, save/resume, prefs
  await A('/api/me/arcade/life/reset', {}); await start();
  const k = idem(), r1 = await A('/api/me/arcade/life/act', { ep: 's01e01', act: 'next', idem: k, at: 'arrive' }), r2 = await A('/api/me/arcade/life/act', { ep: 's01e01', act: 'next', idem: k, at: 'arrive' });
  ok('same key twice: applied once', r1.j.ok && r2.j.repeat && r2.j.state.ep.s01e01.i === r1.j.state.ep.s01e01.i && r2.j.ver === r1.j.ver, JSON.stringify([r1.j.ver, r2.j.ver]));
  const w = await act('say', 'intro', { at: 'house' });
  ok('wrong kind of action at a shot: refused, nothing changes', w.r.status === 409 && w.j.error === 'wrong' && w.j.state.ep.s01e01.i === r1.j.state.ep.s01e01.i);
  const par = await Promise.all([0, 1, 2, 3, 4].map(() => act('next', '', { at: 'house' })));
  const okN = par.filter((x) => x.j.ok).length, moved = par.filter((x) => x.j.error === 'moved').length;
  ok('5 taps at once on the same beat: exactly one moves the story', okN === 1 && moved === 4, JSON.stringify(par.map((x) => x.j.error || 'ok')));
  // exploring: "next" only after three things
  let h = await life(); while (beatAt(h.state).kind !== 'explore') { await act('next', '', { at: beatAt(h.state).id }); h = await life(); }
  await act('inspect', 'mail', { at: 'explore' });
  ok('explore: continue refused after 1 of 3', (await act('next', '', { at: 'explore' })).j.error === 'explore');
  const ins2 = await act('inspect', 'mail', { at: 'explore' });
  ok('explore: same hotspot twice adds nothing', ins2.j.ok && ins2.j.state.clues.filter((c) => c === 'mailbox_weber').length === 1 && !ins2.j.delta.clues);
  ok('explore: unknown hotspot refused', (await act('inspect', 'nope', { at: 'explore' })).j.error === 'wrong');
  // save/resume: a new sign-in sees the same place
  const before = (await life()).state;
  const A2 = mk(); await A2('/api/admin/login', { password: 'local-test-pass-123' }); await A2('/api/admin/preview', {});
  const after = (await A2('/api/me/arcade/life?day=' + day)).j.state;
  ok('save/resume: new sign-in, same beat, same life', after && after.ep.s01e01.i === before.ep.s01e01.i && JSON.stringify(after.ep.s01e01.seen) === JSON.stringify(before.ep.s01e01.seen) && after.money === before.money);
  // money gate: a choice you cannot afford is refused (set the money low on purpose)
  const pid = sql("SELECT s.user_id AS id FROM life_state s JOIN users u ON u.id = s.user_id WHERE u.role = 'preview' ORDER BY s.updated DESC LIMIT 1")[0].id;
  for (const s of ['keys', 'door']) await act('inspect', s, { at: 'explore' });
  h = await life(); while (!['decide', 'talk'].includes(beatAt(h.state).kind) || beatAt(h.state).id !== 'decide') {
    const b = beatAt(h.state); if (b.kind === 'talk') await act('say', b.opts.find((o) => !o.keep).id, { at: b.id }); else await act('next', '', { at: b.id }); h = await life(); }
  sql(`UPDATE life_state SET state = json_set(state, '$.money', 5000), ver = ver + 1 WHERE user_id = ${pid}`);
  const poor = await act('decide', 'locksmith', { at: 'decide' });
  ok('cannot afford the locksmith: refused, money unchanged', poor.j.error === 'money' && poor.j.state.money === 5000);
  ok('…but another way is open (recovery)', (await act('decide', 'yard', { at: 'decide' })).j.ok);
  ok('unknown decision refused', (await act('decide', 'x', { at: 'decide' })).r.status === 409);
  // prefs
  const pr = await A('/api/me/arcade/life/prefs', { level: 'B1.2', tr: false, speed: 0.9 });
  ok('prefs: level, translation and speed saved with the life', pr.j.ok && pr.j.state.level === 'B1.2' && pr.j.state.prefs.tr === false && pr.j.state.prefs.speed === 0.9);
  ok('prefs: unknown level ignored', (await A('/api/me/arcade/life/prefs', { level: 'C2' })).j.state.level === 'B1.2');
  // audit log: every accepted action is written down — first with the life, at the end of an episode all together in the log
  const n = sql(`SELECT (SELECT COUNT(*) FROM life_log l, json_each(l.delta) WHERE l.user_id = s.user_id) + json_array_length(s.state, '$.trail.steps') AS n FROM life_state s WHERE s.user_id = ${pid}`)[0].n;
  ok('audit log has the accepted actions', n >= 10, n);

  // students: closed by default; switched on → only the top package opens this game
  const reg = async (tag) => { const C = mk(), ts = String(Date.now()).slice(-7) + tag; const x = await C('/api/auth/register', { first_name: 'Life', last_name: tag, phone: '0108' + ts.slice(-7), email: `life${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }); if (!x.j || !x.j.ok) throw new Error('register ' + JSON.stringify(x.j)); return { C, email: `life${ts}@example.com` }; };
  const setArc = async (v) => { const r = await A('/api/admin/settings', { arcade: v }, 'PUT'); if (!r.j || !r.j.ok) throw new Error('settings ' + JSON.stringify(r.j)); };
  const enrol = async (email, pkg) => { const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id; const e = await A('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1'], package: pkg, months: 1, sessions: 0, trainer_id: '' }); if (!e.j.ok) throw new Error('enrol ' + JSON.stringify(e.j)); };
  try {
    await setArc({});
    const S = await reg('a');
    ok('switched off: a student sees nothing', (await S.C('/api/me/arcade/life?day=' + day)).j.open === false);
    ok('switched off: a student cannot act', (await S.C('/api/me/arcade/life/act', { ep: 's01e01', act: 'next', idem: idem() })).r.status === 403);
    ok('switched off: media closed to a student', (await S.C('/arcade/media/germanlife/s01e01/episode.json')).r.status === 403);
    ok('a student cannot reset a life', (await S.C('/api/me/arcade/life/reset', {})).r.status === 403);
    await setArc({ enabled: true, staff_only: false, mission_goal: 3, released: { germanlife: ['s01e01'] }, tiers: { entry: { games: ['last60'], daily: 2 } } });
    await enrol(S.email, 'a1');
    const e1 = (await S.C('/api/me/arcade/life?day=' + day)).j;
    ok('switched on, entry package: listed but not playable', e1.open && e1.may === false, JSON.stringify(e1).slice(0, 160));
    ok('entry package: media closed', (await S.C('/arcade/media/germanlife/s01e01/episode.json')).r.status === 403);
    const T = await reg('b'); await enrol(T.email, 'komplett');
    const e2 = (await T.C('/api/me/arcade/life?day=' + day)).j;
    ok('top package: playable', e2.open && e2.may === true && e2.unlocked.includes('s01e01'));
    ok('top package: media open', (await T.C('/arcade/media/germanlife/s01e01/episode.json')).r.status === 200);
    const st2 = await T.C('/api/me/arcade/start', { game: 'germanlife', chapter: 's01e01', idem: idem(), day });
    ok('top package: the daily learning mission gates the session', st2.j.error === 'mission', JSON.stringify(st2.j));
    await T.C('/api/me/learn', { data: { goal: 3, days: { [day]: 3 } } });
    ok('…after the mission the session starts', (await T.C('/api/me/arcade/start', { game: 'germanlife', chapter: 's01e01', idem: idem(), day })).j.ok);
    const t1 = await T.C('/api/me/arcade/life/act', { ep: 's01e01', act: 'next', idem: idem(), at: 'arrive' });
    ok('top package: the first action creates the life', t1.j.ok && t1.j.state.money === 42000 && t1.j.state.ep.s01e01.i === 1);
    ok('a student life is separate from the preview life', t1.j.state.level === 'A1.1');
    sql(`DELETE FROM life_state WHERE user_id IN (SELECT id FROM users WHERE email IN ('${S.email}','${T.email}'))`);
  } finally { await setArc({}); }
  console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message); console.log(`${pass} passed, ${fail + 1} failed`); process.exit(1); });
