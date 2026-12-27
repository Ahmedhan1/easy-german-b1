// Run from 10_platform: node tests/life_s03e01.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S03E01 «Aushilfe gesucht» (season 3 opener) on the server: the life carries over from S02E05
// (the photo of Room 0); the notice is read, the availability said and a trial shift agreed on every route, and the
// trial day fits what the player said (Saturday: course untouched; Tuesday: the course is missed and Amira −1; thinking
// it over: Saturday or – if the seeded second applicant came first – Thursday afternoon); the hook (Sofia remembers the
// learning project in Room 0) is set on every route.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01'), E7 = epf('s02e02'), E8 = epf('s02e03'), E9 = epf('s02e04'), E10 = epf('s02e05'), E11 = epf('s03e01');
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
  ok('guest: S03E01 episode file closed', (await G('/arcade/media/germanlife/s03e01/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S03E01 episode file served', (await A('/arcade/media/germanlife/s03e01/episode.json')).r.status === 200);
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
  const e9 = { spots: ['letterboxes', 'behind', 'umbrellas'], decide: 'cafe', say: { sofiatalk: ['exact'] } };
  const EV = (st) => (st.ev && st.ev.s03e01) || {};
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!EV(st)[v] : k === 'nev' ? !EV(st)[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E11.beats.find((x) => x.id === id).when, st));
  const trialDays = (st) => ['trial_sat', 'trial_tue', 'trial_thu'].filter((f) => st.flags[f]);
  async function life(route, label) {
    sql('DELETE FROM hits');   // three full lives (eleven episodes each) in one run: start each with a clean local rate window
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s10 = null, n = 0;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5], [E6, e6], [E7, e7], [E8, e8], [E9, e9], [E10, e10]]) { if (++n % 3 === 0) sql('DELETE FROM hits'); const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, []]; s10 = x; }
    sql('DELETE FROM hits');
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S03E01 unlocked after S02E05`, h.unlocked.includes('s03e01'), JSON.stringify(h.unlocked));
    const [s11, shown] = await play(E11, { spots: ['machine', 'pastry', 'menu'], ...route }, label); if (!s11) return [null, shown];
    ok(`${label}: life carries over (photo of Room 0)`, s11.inv.includes('room_photo') && s11.clues.includes('room_before_closure') && s11.flags.hook_s02e05 === true);
    ok(`${label}: notice read, availability said, trial agreed`, s11.check.read === 'done' && s11.check.avail === 'done' && s11.check.trial === 'done', JSON.stringify(s11.check));
    ok(`${label}: exactly one trial day, employment = trial, apron and rota`, trialDays(s11).length === 1 && s11.employment === 'trial' && s11.inv.includes('apron') && s11.inv.includes('rota'), JSON.stringify([trialDays(s11), s11.employment]));
    ok(`${label}: hook — Sofia remembers the learning project in Room 0`, s11.flags.hook_s03e01 === true && s11.clues.includes('sofia_remembers') && JSON.stringify(s11.journal).includes('Lernprojekt'));
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s11[k] >= 0 && s11[k] <= 100) && s11.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s11), shown.join(','));
    return [s11, shown, s10];
  }

  let [a, sa, a10] = await life({ decide: 'sat', say: { sofiatalk: ['ask', 'honest'], linatalk: ['calendar'] } }, 'saturday');
  if (a) ok('Saturday: honest answer (Sofia +2), course untouched, no Tuesday keys, no night', a.flags.trial_sat && a.flags.avail_honest && !a.flags.miss_course && !sa.includes('keys') && !sa.includes('night') && (a.rel.sofia || 0) === Math.min(10, (a10.rel.sofia || 0) + 2), JSON.stringify([a10.rel, a.rel]));
  let [t, st, t10] = await life({ decide: 'tue', say: { sofiatalk: ['always'], linatalk: ['go'] } }, 'tuesday');
  if (t) ok('Tuesday: "always" costs stress, course missed, Amira −1, keys shown, journal', t.flags.trial_tue && t.flags.miss_course && t.flags.avail_always && st.includes('keys') && (t.rel.amira || 0) === Math.max(-10, (t10.rel.amira || 0) - 1) && JSON.stringify(t.journal).includes('fehle ich im Kurs'), JSON.stringify([t10.rel, t.rel]));
  let [k, sk] = await life({ decide: 'think' }, 'think');
  if (k) {
    const other = !!EV(k).other_applicant;
    ok(`think it over: night and call shown, the day follows the seeded applicant (${other ? 'came first' : 'none'})`, sk.includes('night') && sk.includes('call') && (other ? k.flags.trial_thu && JSON.stringify(k.journal).includes('Donnerstag, 13–17') : k.flags.trial_sat));
  }
  ok('the next episode is S03E02', E11.next && E11.next.id === 's03e02');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
