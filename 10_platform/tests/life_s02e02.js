// Run from 10_platform: node tests/life_s02e02.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S02E02 «Die Einkaufsliste» on the server: the life carries over from S02E01 (old ticket, the
// symbol); the shopping for six ends in a consistent life on each of the three cheese choices (other cheese: list and
// budget done, no own money; pay the rest: exactly 3,00 – or 4,20 after the dearer bread – from your own money, budget
// not kept; no cheese: budget kept, list not complete); the hook (receipt timed 3:00 a.m.) is set on every route.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01'), E7 = epf('s02e02');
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
  ok('guest: S02E02 episode file closed', (await G('/arcade/media/germanlife/s02e02/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S02E02 episode file served', (await A('/arcade/media/germanlife/s02e02/episode.json')).r.status === 200);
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
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!(st.ev && st.ev.s02e02 || {})[v] : k === 'nev' ? !(st.ev && st.ev.s02e02 || {})[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E7.beats.find((x) => x.id === id).when, st));
  async function life(route, label) {
    sql('DELETE FROM hits');   // three full lives (seven episodes each) in one run: start each with a clean local rate window
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s6 = null;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5], [E6, e6]]) { const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, [], 0]; s6 = x; }
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S02E02 unlocked after S02E01`, h.unlocked.includes('s02e02'), JSON.stringify(h.unlocked));
    const [s7, shown] = await play(E7, { spots: ['tomatoes', 'tags', 'zucchini'], ...route }, label); if (!s7) return [null, shown, 0];
    ok(`${label}: life carries over (old ticket, the symbol on the photo)`, s7.inv.includes('old_ticket') && s7.clues.includes('photo_symbol') && s7.flags.hook_s02e01 === true);
    ok(`${label}: shopping in hand, receipt checked`, s7.inv.includes('groceries') && s7.inv.includes('receipt') && s7.check.bon === 'done', JSON.stringify(s7.check));
    ok(`${label}: hook — receipt timed 3:00 a.m.`, s7.flags.hook_s02e02 === true && s7.clues.includes('receipt_3am'));
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s7[k] >= 0 && s7[k] <= 100) && s7.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s7), shown.join(','));
    return [s7, shown, s6.money - s7.money];
  }

  let [w, sw, cw] = await life({ decide: 'swap', say: { linatalk: ['who', 'kilo'], sofiatalk: ['rest', 'farmer'] } }, 'swap');
  if (w) {
    ok('other cheese: list and budget done, no own money spent', w.check.list === 'done' && w.check.budget === 'done' && cw === 0, JSON.stringify(w.check) + ' ' + cw);
    ok('other cheese: journal notes the substitution', JSON.stringify(w.journal).includes('Gouda statt Bergkäse'));
  }
  let [p, sp, cp] = await life({ decide: 'pay', say: { sofiatalk: ['spelt'], jonastalk: ['carry'] } }, 'pay');
  if (p) ok('pay the rest after the spelt bread: 4,20 from own money, list done, budget not kept', cp === 420 && p.check.list === 'done' && p.check.budget === 'open', JSON.stringify(p.check) + ' ' + cp);
  let [k, sk, ck] = await life({ decide: 'skip', say: { amiratalk: ['together'] } }, 'skip');
  if (k) ok('no cheese: budget kept, list left open, no money spent, Jonas line shown', k.check.budget === 'done' && k.check.list === 'open' && ck === 0 && sk.includes('afternoon'), JSON.stringify(k.check) + ' ' + ck);
  if (w && p) {
    const ev = !!(w.ev && w.ev.s02e02 && w.ev.s02e02.basil);
    ok(`seeded basil event is the same for the same player (${ev ? 'basil' : 'no basil'})`, ev === !!(p.ev && p.ev.s02e02 && p.ev.s02e02.basil));
  }
  ok('the next episode is S02E03', E7.next && E7.next.id === 's02e03');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
