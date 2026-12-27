// Run from 10_platform: node tests/life_s04e01.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S04E01 «Das Gruppenprojekt» (season 4 opener) on the server: the life carries over from S03E05
// (the meeting card); a topic chosen, a room booked and the tasks shared on every route; the plan shapes the week (fair
// with a seeded forgetful Jonas, alone costs stress and Amira −1, Amira leads +2); the hook (Frau Neumann recognises Room 0
// in Amira's sketch; an envelope with an old key) on every route.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01'), E7 = epf('s02e02'), E8 = epf('s02e03'), E9 = epf('s02e04'), E10 = epf('s02e05'), E11 = epf('s03e01'), E12 = epf('s03e02'), E13 = epf('s03e03'), E14 = epf('s03e04'), E15 = epf('s03e05'), E16 = epf('s04e01');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x && !c ? ' — ' + x : '')); return c; };
const mk = () => { const jar = {}; const c = () => Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ');
  return async (p, body, method) => { const r = await fetch(B + p, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', cookie: c(), origin: B }, body: body ? JSON.stringify(body) : undefined });
    for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [])) { const [kv] = h.split(';'); const i = kv.indexOf('='); if (i > 0) jar[kv.slice(0, i).trim()] = kv.slice(i + 1); }
    let j = null; try { j = await r.json(); } catch {} return { r, j }; }; };
const day = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
const idem = () => 'k' + Math.random().toString(36).slice(2) + Date.now().toString(36);

(async () => {
  sql('DELETE FROM hits');
  const G = mk();
  ok('guest: S04E01 episode file closed', (await G('/arcade/media/germanlife/s04e01/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S04E01 episode file served', (await A('/arcade/media/germanlife/s04e01/episode.json')).r.status === 200);
  const act = (ep, a, id, o = {}) => A('/api/me/arcade/life/act', { ep, act: a, id: id || '', idem: idem(), ...o });
  const start = (ep) => A('/api/me/arcade/start', { game: 'germanlife', chapter: ep, idem: idem(), day });

  // play one episode to its end along a route; returns [final life, ids of the beats shown]
  async function play(E, route, label) {
    const ep = E.id; let st = null, guard = 0; const shown = [];
    ok(`${label}: ${ep} session starts`, (await start(ep)).j.ok);
    while (guard++ < 80) {
      const b = st && st.ep[ep] ? E.beats[st.ep[ep].i] : E.beats[0]; shown.push(b.id);
      let r;
      if (b.kind === 'shot') r = await act(ep, 'next', '', { at: b.id });
      else if (b.kind === 'explore') { for (const s of route.spots) r = await act(ep, 'inspect', s, { at: b.id }); r = await act(ep, 'next', '', { at: b.id }); }
      else if (b.kind === 'talk') {
        const want = (route.say || {})[b.id] || [b.opts.find((o) => !o.keep && !o.when).id];
        for (const o of want) r = await act(ep, 'say', o, { at: b.id });
      } else if (b.kind === 'decide') r = await act(ep, 'decide', route.decide, { at: b.id });
      else if (b.kind === 'recap') { r = await act(ep, 'finish', '', { at: b.id }); st = r.j && r.j.state; break; }
      if (!r || !r.j || !r.j.ok) { ok(`${label}: ${ep}/${b.id} accepted`, false, JSON.stringify(r && r.j).slice(0, 300)); return [null, shown]; }
      st = r.j.state;
    }
    ok(`${label}: ${ep} reached the end`, st && st.ep[ep] && st.ep[ep].done, guard);
    return [st, shown];
  }
  const e1 = { spots: ['mail', 'keys', 'door'], decide: 'call', say: { phone: ['polite'], jonastalk: ['honest'] } };
  const e2 = { spots: ['window', 'chair', 'bath'], decide: 'all' };
  const e3 = { spots: ['timetable', 'machine', 'bench'], decide: 'walk', say: { jonasup: ['how'], amiratalk: ['same'] } };
  const e4 = { spots: ['board', 'plan', 'window'], decide: 'office', say: { neumanntalk: ['room'] } };
  const e5 = { spots: ['jars', 'table', 'bin'], decide: 'weekly', say: { neumanntalk: ['show'] } };
  const e6 = { spots: ['boards', 'map', 'tracks'], decide: 'day', say: { jonastalk: ['repeat'], neumanntalk: ['show'] } };
  const e7 = { spots: ['tomatoes', 'tags', 'zucchini'], decide: 'swap' };
  const e8 = { spots: ['phone', 'cards', 'monitor'], decide: 'call', say: { neumanntalk: ['together'] } };
  const e10 = { spots: ['bandstand', 'family', 'basket'], decide: 'personal' };
  const e11 = { spots: ['machine', 'pastry', 'menu'], decide: 'sat' };
  const e12 = { spots: ['pass', 'machine', 'cups'], decide: 'pad' };
  const e13 = { spots: ['period', 'hours', 'deduct', 'fund'], decide: 'sofia' };
  const e14 = { spots: ['board', 'glass', 'bikes'], decide: 'centre' };
  const e15 = { spots: ['board', 'clock', 'table'], decide: 'other' };
  const e9 = { spots: ['letterboxes', 'behind', 'umbrellas'], decide: 'cafe', say: { sofiatalk: ['exact'] } };
  const EV = (st) => (st.ev && st.ev.s04e01) || {};
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!EV(st)[v] : k === 'nev' ? !EV(st)[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E16.beats.find((x) => x.id === id).when, st));
  async function life(route, label) {
    sql('DELETE FROM hits');   // three full lives (sixteen episodes each) in one run: start each with a clean local rate window
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s15 = null, n = 0;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5], [E6, e6], [E7, e7], [E8, e8], [E9, e9], [E10, e10], [E11, e11], [E12, e12], [E13, e13], [E14, e14], [E15, e15]]) { if (++n % 3 === 0) sql('DELETE FROM hits'); const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, []]; s15 = x; }
    sql('DELETE FROM hits');
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S04E01 unlocked after S03E05`, h.unlocked.includes('s04e01'), JSON.stringify(h.unlocked));
    const [s16, shown] = await play(E16, { spots: ['whiteboard', 'table', 'shelf'], ...route }, label); if (!s16) return [null, shown, s15];
    ok(`${label}: life carries over (meeting card)`, s16.inv.includes('meeting_card') && s16.flags.hook_s03e05 === true);
    ok(`${label}: topic, room and tasks done, project plan`, s16.check.topic === 'done' && s16.check.room === 'done' && s16.check.tasks === 'done' && s16.inv.includes('project_plan'), JSON.stringify(s16.check));
    ok(`${label}: exactly one topic and one plan`, ['topic_centre', 'topic_cafe', 'topic_library'].filter((f) => s16.flags[f]).length === 1 && ['plan_fair', 'plan_alone', 'plan_amira'].filter((f) => s16.flags[f]).length === 1);
    ok(`${label}: hook — Room 0 in the project, the old key`, s16.flags.hook_s04e01 === true && s16.inv.includes('second_key') && s16.clues.includes('project_overlaps_room0') && JSON.stringify(s16.journal).includes('der erste Lernort hier'));
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s16[k] >= 0 && s16[k] <= 100) && s16.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s16), shown.join(','));
    return [s16, shown, s15];
  }

  let [f] = await life({ decide: 'fair', say: { amiratalk: ['centre'], jonastalk: ['interviews'] } }, 'fair');
  if (f) { const forgot = !!EV(f).jonas_forgets; ok(`fair: Amira and Lina +1, Jonas ${forgot ? 'forgets (journal, −1)' : 'is on time'}`, f.flags.plan_fair && f.flags.topic_centre && f.flags.task_interviews && !!f.flags.jonas_forgot === forgot && (!forgot || JSON.stringify(f.journal).includes('vergessen'))); }
  let [a, , a15] = await life({ decide: 'alone', say: { amiratalk: ['cafe'], jonastalk: ['text'] } }, 'alone');
  if (a) ok('alone: Amira −1 (after +1 for the topic), stress up, never the forgotten-Jonas branch', a.flags.plan_alone && a.flags.task_text && !a.flags.jonas_forgot && (a.rel.amira || 0) === Math.max(-10, Math.min(10, (a15.rel.amira || 0) + 1) - 1), JSON.stringify([a15.rel, a.rel]));
  let [m, , m15] = await life({ decide: 'amira', say: { amiratalk: ['library'], jonastalk: ['unsure'] } }, 'amira');
  if (m) ok('Amira leads: Amira +2, interviews after asking what is missing', m.flags.plan_amira && m.flags.topic_library && m.flags.asked_missing && m.flags.task_interviews && (m.rel.amira || 0) === Math.min(10, (m15.rel.amira || 0) + 2), JSON.stringify([m15.rel, m.rel]));
  ok('the next episode is S04E02', E16.next && E16.next.id === 's04e02');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
