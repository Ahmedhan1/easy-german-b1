// Run from 10_platform: node tests/life_s02e03.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S02E03 «Ein Termin, der zählt» on the server: the life carries over from S02E02 (the 3 a.m.
// receipt); the appointment is booked on every route; the clash with the course ends in a consistent life (call and
// move it: clash solved, new slot shown; miss the course once: clash solved, Amira's homework shown; no-show: clash
// open, Herr Becker less friendly, a new-appointment deadline in three weeks); the hook (note «Raum 0 – Freitag, drei
// Uhr») is set on every route and the Room-0 note is sorted with Frau Neumann.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01'), E7 = epf('s02e02'), E8 = epf('s02e03');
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
  ok('guest: S02E03 episode file closed', (await G('/arcade/media/germanlife/s02e03/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S02E03 episode file served', (await A('/arcade/media/germanlife/s02e03/episode.json')).r.status === 200);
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
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!(st.ev && st.ev.s02e03 || {})[v] : k === 'nev' ? !(st.ev && st.ev.s02e03 || {})[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E8.beats.find((x) => x.id === id).when, st));
  async function life(route, label) {
    sql('DELETE FROM hits');   // three full lives (eight episodes each) in one run: start each with a clean local rate window
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s7 = null;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5], [E6, e6], [E7, e7]]) { const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, []]; s7 = x; }
    sql('DELETE FROM hits');
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S02E03 unlocked after S02E02`, h.unlocked.includes('s02e03'), JSON.stringify(h.unlocked));
    const [s8, shown] = await play(E8, { spots: ['phone', 'cards', 'monitor'], ...route }, label); if (!s8) return [null, shown];
    ok(`${label}: life carries over (3 a.m. receipt, shopping)`, s8.inv.includes('receipt') && s8.clues.includes('receipt_3am') && s8.flags.hook_s02e02 === true);
    ok(`${label}: appointment booked, card in hand`, s8.check.book === 'done' && s8.inv.includes('card'), JSON.stringify(s8.check));
    ok(`${label}: hook — note «Raum 0 – Freitag, drei Uhr», sorted with Frau Neumann`, s8.flags.hook_s02e03 === true && s8.inv.includes('note') && s8.clues.includes('note_room0') && s8.check.note === 'done');
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s8[k] >= 0 && s8[k] <= 100) && s8.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s8), shown.join(','));
    return [s8, shown, s7];
  }

  let [c, sc] = await life({ decide: 'call', say: { beckertalk: ['slow', 'polite'], linatalk: ['congrats', 'together'], neumanntalk: ['together'] } }, 'call');
  if (c) {
    ok('call: clash solved, new slot shown, other outcomes hidden', c.check.clash === 'done' && c.flags.rescheduled && sc.includes('newslot') && !sc.includes('homework') && !sc.includes('emptyroom'));
    ok('call: journal has the new slot (Friday 14:00)', JSON.stringify(c.journal).includes('Freitag, 14 Uhr'));
    ok('call: Lina helped and Friday planned together', c.flags.helped_lina && c.flags.friday_together);
  }
  let [k, sk] = await life({ decide: 'skipcourse', say: { linatalk: ['phrase'], neumanntalk: ['owner'] } }, 'skip');
  if (k) ok('miss the course: clash solved, Amira\'s homework shown', k.check.clash === 'done' && k.flags.missed_course && sk.includes('homework') && !sk.includes('newslot'));
  let [n, sn, n7] = await life({ decide: 'noshow', say: { beckertalk: ['direct'] } }, 'noshow');
  if (n) {
    ok('no-show: clash left open, empty room shown', n.check.clash === 'open' && sn.includes('emptyroom') && !sn.includes('newslot'));
    ok('no-show: new-appointment deadline on day 36', n.deadlines.some((d) => d.id === 'becker_again' && d.day === 36 && d.ep === 's02e03'), JSON.stringify(n.deadlines));
    ok('no-show: Herr Becker: +1 for the call, −3 for the no-show', (n.rel.becker || 0) === (n7.rel.becker || 0) + 1 - 3, JSON.stringify([n7.rel, n.rel]));
  }
  ok('the next episode is S02E04', E8.next && E8.next.id === 's02e04');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
