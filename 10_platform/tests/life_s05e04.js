// Run from 10_platform: node tests/life_s05e04.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S05E04 «Eine Kopie, nicht das Original» on the server: the life carries over from S05E03 (the
// handover note); original or copy, personal data and handing in on every route; in person, a chat photo (seeded: it
// gets forwarded — stress, Neumann −1, journal) or a PDF to one person; the hook («Anlage 2: Mitgliederliste» named on the
// old copy, missing in the binder) always.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01'), E7 = epf('s02e02'), E8 = epf('s02e03'), E9 = epf('s02e04'), E10 = epf('s02e05'), E11 = epf('s03e01'), E12 = epf('s03e02'), E13 = epf('s03e03'), E14 = epf('s03e04'), E15 = epf('s03e05'), E16 = epf('s04e01'), E17 = epf('s04e02'), E18 = epf('s04e03'), E19 = epf('s04e04'), E20 = epf('s04e05'), E21 = epf('s05e01'), E22 = epf('s05e02'), E23 = epf('s05e03'), E24 = epf('s05e04');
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
  ok('guest: S05E04 episode file closed', (await G('/arcade/media/germanlife/s05e04/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S05E04 episode file served', (await A('/arcade/media/germanlife/s05e04/episode.json')).r.status === 200);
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
  const e9 = { spots: ['letterboxes', 'behind', 'umbrellas'], decide: 'cafe', say: { sofiatalk: ['exact'] } };
  const EV = (st) => (st.ev && st.ev.s05e04) || {};
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!EV(st)[v] : k === 'nev' ? !EV(st)[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E24.beats.find((x) => x.id === id).when, st));
  async function life(route, label) {
    sql('DELETE FROM hits');   // three full lives (twenty-four episodes each) in one run: start each with a clean local rate window
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s23 = null, n = 0;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5], [E6, e6], [E7, e7], [E8, e8], [E9, e9], [E10, e10], [E11, e11], [E12, e12], [E13, e13], [E14, e14], [E15, e15], [E16, e16], [E17, e17], [E18, e18], [E19, e19], [E20, e20], [E21, e21], [E22, e22], [E23, e23]]) { if (++n % 3 === 0) sql('DELETE FROM hits'); const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, []]; s23 = x; }
    sql('DELETE FROM hits');
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S05E04 unlocked after S05E03`, h.unlocked.includes('s05e04'), JSON.stringify(h.unlocked));
    const [s24, shown] = await play(E24, { spots: ['cover', 'list', 'tray'], ...route }, label); if (!s24) return [null, shown, s23];
    ok(`${label}: life carries over (handover note)`, s24.inv.includes('handover_note') && s24.flags.hook_s05e03 === true);
    ok(`${label}: original, data and delivery done; folder kept; own form saved from the copier`, s24.check.original === 'done' && s24.check.data === 'done' && s24.check.deliver === 'done' && s24.inv.includes('document_folder') && s24.flags.saved_own_form === true, JSON.stringify(s24.check));
    ok(`${label}: exactly one delivery`, ['deliver_envelope', 'deliver_chat', 'deliver_email'].filter((f) => s24.flags[f]).length === 1);
    ok(`${label}: hook — attachment 2 is missing`, s24.flags.hook_s05e04 === true && s24.clues.includes('missing_attachment') && JSON.stringify(s24.journal).includes('Anlage 2: Mitgliederliste des Lernkreises'));
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s24[k] >= 0 && s24[k] <= 100) && s24.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s24), shown.join(','));
    return [s24, shown, s23];
  }

  let [v, , v23] = await life({ decide: 'envelope', say: { jonastalk: ['copy'], neumanntalk: ['minimal'] } }, 'envelope');
  if (v) ok('envelope: original kept, minimal data; Neumann +2, Jonas +1', v.flags.deliver_envelope && v.flags.kept_original && v.flags.data_minimal && !v.flags.data_leaked && (v.rel.neumann || 0) === Math.min(10, (v23.rel.neumann || 0) + 2) && (v.rel.jonas || 0) === Math.min(10, (v23.rel.jonas || 0) + 1), JSON.stringify([v23.rel, v.rel]));
  let [c, , c23] = await life({ decide: 'chat', say: { jonastalk: ['original'], neumanntalk: ['all'] } }, 'chat');
  if (c) { const fw = !!EV(c).forwarded; ok(`chat: ${fw ? 'forwarded — leak, journal, Neumann −1 more' : 'not forwarded — a warning only'}`, c.flags.deliver_chat && c.flags.gave_original && c.flags.data_all && !!c.flags.data_leaked === fw && (!fw || JSON.stringify(c.journal).includes('nie in Gruppenchats')) && (c.rel.neumann || 0) === Math.max(-10, Math.min(10, (c23.rel.neumann || 0) + 1) - 1 - (fw ? 1 : 0)), JSON.stringify([c23.rel, c.rel])); }
  let [m, , m23] = await life({ decide: 'email' }, 'email');
  if (m) ok('email: Jonas +2 (copy, scan), never leaked', m.flags.deliver_email && !m.flags.data_leaked && (m.rel.jonas || 0) === Math.min(10, (m23.rel.jonas || 0) + 2), JSON.stringify([m23.rel, m.rel]));
  ok('the next episode is S05E05', E24.next && E24.next.id === 's05e05');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
