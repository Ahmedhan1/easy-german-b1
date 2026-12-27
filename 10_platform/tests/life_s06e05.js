// Run from 10_platform: node tests/life_s06e05.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S06E05 «Der Vorschlag für alle» (season 6 finale) on the server: the life carries over from
// S06E04 (Frau Neumann's timeline); material gathered, the responsibility sentence written, a core chosen and the
// proposal presented on every route (a learning room, a meeting place, a weekly plan); Herr Albers (seeded: asks who
// pays for damage — Lina +1 — or wants everything in writing by Monday — journal); the hook (why it is called Room 0,
// the old opening card) and season 6 done always.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01'), E7 = epf('s02e02'), E8 = epf('s02e03'), E9 = epf('s02e04'), E10 = epf('s02e05'), E11 = epf('s03e01'), E12 = epf('s03e02'), E13 = epf('s03e03'), E14 = epf('s03e04'), E15 = epf('s03e05'), E16 = epf('s04e01'), E17 = epf('s04e02'), E18 = epf('s04e03'), E19 = epf('s04e04'), E20 = epf('s04e05'), E21 = epf('s05e01'), E22 = epf('s05e02'), E23 = epf('s05e03'), E24 = epf('s05e04'), E25 = epf('s05e05'), E26 = epf('s06e01'), E27 = epf('s06e02'), E28 = epf('s06e03'), E29 = epf('s06e04'), E30 = epf('s06e05');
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
  ok('guest: S06E05 episode file closed', (await G('/arcade/media/germanlife/s06e05/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S06E05 episode file served', (await A('/arcade/media/germanlife/s06e05/episode.json')).r.status === 200);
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
  const e16 = { spots: ['whiteboard', 'table', 'shelf'], decide: 'fair' };
  const e17 = { spots: ['phone', 'notebook', 'cups'], decide: 'meet' };
  const e18 = { spots: ['board', 'slips', 'counter'], decide: 'late' };
  const e19 = { spots: ['machines', 'basket', 'keyhook'], decide: 'times' };
  const e20 = { spots: ['lectern', 'laptop', 'glasses'], decide: 'archive' };
  const e21 = { spots: ['left', 'right', 'grid'], decide: 'german' };
  const e22 = { spots: ['sender', 'deadline', 'task'], decide: 'label' };
  const e23 = { spots: ['checklist', 'notebook', 'card'], decide: 'both' };
  const e24 = { spots: ['cover', 'list', 'tray'], decide: 'envelope' };
  const e25 = { spots: ['agreement', 'two', 'pen'], decide: 'meeting' };
  const e26 = { spots: ['folders', 'notebook', 'keys'], decide: 'career' };
  const e27 = { spots: ['folder', 'menu', 'coach'], decide: 'schedule' };
  const e28 = { spots: ['flyer', 'phone', 'price'], decide: 'ask' };
  const e29 = { spots: ['programme', 'notes', 'planner'], decide: 'vhs' };
  const e9 = { spots: ['letterboxes', 'behind', 'umbrellas'], decide: 'cafe', say: { sofiatalk: ['exact'] } };
  const EV = (st) => (st.ev && st.ev.s06e05) || {};
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!EV(st)[v] : k === 'nev' ? !EV(st)[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E30.beats.find((x) => x.id === id).when, st));
  const R = (a, b, who, d) => (b.rel[who] || 0) === Math.max(-10, Math.min(10, (a.rel[who] || 0) + d));
  async function life(route, label) {
    sql('DELETE FROM hits');   // three full lives (thirty episodes each) in one run: start each with a clean local rate window
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s29 = null, n = 0;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5], [E6, e6], [E7, e7], [E8, e8], [E9, e9], [E10, e10], [E11, e11], [E12, e12], [E13, e13], [E14, e14], [E15, e15], [E16, e16], [E17, e17], [E18, e18], [E19, e19], [E20, e20], [E21, e21], [E22, e22], [E23, e23], [E24, e24], [E25, e25], [E26, e26], [E27, e27], [E28, e28], [E29, e29]]) { if (++n % 3 === 0) sql('DELETE FROM hits'); const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, []]; s29 = x; }
    sql('DELETE FROM hits');
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S06E05 unlocked after S06E04`, h.unlocked.includes('s06e05'), JSON.stringify(h.unlocked));
    const [s30, shown] = await play(E30, { spots: ['plan', 'folders', 'keys'], ...route }, label); if (!s30) return [null, shown, s29];
    ok(`${label}: life carries over (the timeline)`, s30.inv.includes('timeline') && s30.flags.hook_s06e04 === true);
    ok(`${label}: material, sentence, core and presentation done`, ['material', 'sentence', 'core', 'present'].every((k) => s30.check[k] === 'done'), JSON.stringify(s30.check));
    ok(`${label}: exactly one core`, ['proposal_learning', 'proposal_meeting', 'proposal_mixed'].filter((f) => s30.flags[f]).length === 1);
    const hq = !!EV(s30).hard_question;
    ok(`${label}: ${hq ? 'who pays for damage — answered' : 'in writing by Monday — journal'}`, !!s30.flags.answered_liability === hq && !!s30.flags.proposal_by_monday === !hq && (hq || JSON.stringify(s30.journal).includes('bis Montag')));
    ok(`${label}: Sofia +1, Amira +1`, R(s29, s30, 'sofia', 1) && R(s29, s30, 'amira', 1), JSON.stringify([s29.rel, s30.rel]));
    ok(`${label}: hook — start from zero; season 6 done`, s30.flags.hook_s06e05 === true && s30.flags.season6_done === true && s30.inv.includes('old_invitation') && s30.clues.includes('room0_purpose') && JSON.stringify(s30.journal).includes('bei null anfangen'));
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s30[k] >= 0 && s30[k] <= 100) && s30.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s30), shown.join(','));
    return [s30, shown, s29];
  }
  const lina = (st) => (EV(st).hard_question ? 1 : 0);

  let [l, , l29] = await life({ decide: 'learning' }, 'learning');
  if (l) ok('learning: clear sentence (Lina +1), Frau Neumann +2, Jonas +1', l.flags.proposal_learning && l.flags.clear_sentence && R(l29, l, 'lina', 1 + lina(l)) && R(l29, l, 'neumann', 2) && R(l29, l, 'jonas', 1), JSON.stringify([l29.rel, l.rel]));
  let [m, , m29] = await life({ decide: 'meeting', say: { linatalk: ['two'] } }, 'meeting');
  if (m) ok('meeting: two sentences (Lina +1), Jonas +2, Frau Neumann +1', m.flags.proposal_meeting && m.flags.two_sentences && R(m29, m, 'lina', 1 + lina(m)) && R(m29, m, 'jonas', 2) && R(m29, m, 'neumann', 1), JSON.stringify([m29.rel, m.rel]));
  let [x, , x29] = await life({ decide: 'mixed', say: { linatalk: ['ask', 'copy'] } }, 'mixed');
  if (x) ok('mixed: the old sentence (Lina +0), Frau Neumann +1, Jonas +1', x.flags.proposal_mixed && x.flags.copy_old && R(x29, x, 'lina', lina(x)) && R(x29, x, 'neumann', 1) && R(x29, x, 'jonas', 1), JSON.stringify([x29.rel, x.rel]));
  ok('the next episode is S07E01', E30.next && E30.next.id === 's07e01');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
