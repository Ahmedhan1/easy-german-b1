// Run from 10_platform: node tests/life_s04e05.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S04E05 «Eine Stimme für das Projekt» (season 4 finale) on the server: the life carries over
// from S04E04 (the house rules); who opens, a structure and a closing request on every route; seeded: the laptop fails
// (journal); three requests (Room 0 / the learning corner / old documents); the hook (an agreement on Room 0 in the
// centre's archive, one signature missing) and the season-4 flag on every route.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01'), E7 = epf('s02e02'), E8 = epf('s02e03'), E9 = epf('s02e04'), E10 = epf('s02e05'), E11 = epf('s03e01'), E12 = epf('s03e02'), E13 = epf('s03e03'), E14 = epf('s03e04'), E15 = epf('s03e05'), E16 = epf('s04e01'), E17 = epf('s04e02'), E18 = epf('s04e03'), E19 = epf('s04e04'), E20 = epf('s04e05');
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
  ok('guest: S04E05 episode file closed', (await G('/arcade/media/germanlife/s04e05/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S04E05 episode file served', (await A('/arcade/media/germanlife/s04e05/episode.json')).r.status === 200);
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
  const e9 = { spots: ['letterboxes', 'behind', 'umbrellas'], decide: 'cafe', say: { sofiatalk: ['exact'] } };
  const EV = (st) => (st.ev && st.ev.s04e05) || {};
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!EV(st)[v] : k === 'nev' ? !EV(st)[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E20.beats.find((x) => x.id === id).when, st));
  async function life(route, label) {
    sql('DELETE FROM hits');   // three full lives (twenty episodes each) in one run: start each with a clean local rate window
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s19 = null, n = 0;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5], [E6, e6], [E7, e7], [E8, e8], [E9, e9], [E10, e10], [E11, e11], [E12, e12], [E13, e13], [E14, e14], [E15, e15], [E16, e16], [E17, e17], [E18, e18], [E19, e19]]) { if (++n % 3 === 0) sql('DELETE FROM hits'); const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, []]; s19 = x; }
    sql('DELETE FROM hits');
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S04E05 unlocked after S04E04`, h.unlocked.includes('s04e05'), JSON.stringify(h.unlocked));
    const [s20, shown] = await play(E20, { spots: ['lectern', 'laptop', 'glasses'], ...route }, label); if (!s20) return [null, shown, s19];
    ok(`${label}: life carries over (house rules)`, s20.inv.includes('house_rules') && s20.flags.hook_s04e04 === true);
    ok(`${label}: roles, structure and request done, presented`, s20.check.roles === 'done' && s20.check.structure === 'done' && s20.check.request === 'done' && s20.flags.presented === true, JSON.stringify(s20.check));
    ok(`${label}: exactly one opener and one request`, ['you_open', 'amira_opens'].filter((f) => s20.flags[f]).length === 1 && ['ask_room0', 'ask_corner', 'ask_archive'].filter((f) => s20.flags[f]).length === 1);
    const lf = !!EV(s20).laptop_fails;
    ok(`${label}: laptop ${lf ? 'fails — sketchbook, journal' : 'works'}`, !!s20.flags.no_slides === lf && (!lf || JSON.stringify(s20.journal).includes('Skizzenbuch präsentiert')));
    ok(`${label}: hook — the agreement, the missing signature; season 4 done`, s20.flags.hook_s04e05 === true && s20.flags.season4_done === true && s20.inv.includes('agreement') && s20.clues.includes('missing_signature') && JSON.stringify(s20.journal).includes('die zweite Unterschrift fehlt'));
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s20[k] >= 0 && s20[k] <= 100) && s20.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s20), shown.join(','));
    return [s20, shown, s19];
  }

  let [r, , r19] = await life({ decide: 'room0', say: { amiratalk: ['open'], neumanntalk: ['example'] } }, 'room0');
  if (r) ok('room0: you open; Amira +2, Neumann +2', r.flags.ask_room0 && r.flags.you_open && r.flags.gave_example && (r.rel.amira || 0) === Math.min(10, (r19.rel.amira || 0) + 2) && (r.rel.neumann || 0) === Math.min(10, (r19.rel.neumann || 0) + 2), JSON.stringify([r19.rel, r.rel]));
  let [c, , c19] = await life({ decide: 'corner', say: { amiratalk: ['amira'], neumanntalk: ['define'] } }, 'corner');
  if (c) ok('corner: Amira opens; Jonas +1, Neumann unchanged', c.flags.ask_corner && c.flags.amira_opens && c.flags.gave_definition && (c.rel.jonas || 0) === Math.min(10, (c19.rel.jonas || 0) + 1) && (c.rel.neumann || 0) === (c19.rel.neumann || 0), JSON.stringify([c19.rel, c.rel]));
  let [a, , a19] = await life({ decide: 'archive' }, 'archive');
  if (a) ok('archive: Lina +2 (welcome, request), Neumann +2', a.flags.ask_archive && (a.rel.lina || 0) === Math.min(10, (a19.rel.lina || 0) + 2) && (a.rel.neumann || 0) === Math.min(10, (a19.rel.neumann || 0) + 2), JSON.stringify([a19.rel, a.rel]));
  ok('the next episode is S05E01', E20.next && E20.next.id === 's05e01');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
