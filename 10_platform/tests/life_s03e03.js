// Run from 10_platform: node tests/life_s03e03.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S03E03 «Das Lohn-Rätsel» on the server: the life carries over from S03E02 (hired, trial paid
// later, old rota); the fictional payslip is read (net wage arrives), the missing trial hours are found and the mistake
// sorted on every route (Sofia directly – seeded cash now or next wage; Herr Becker first; say nothing – Lina tells
// Sofia); the hook (the neighbourhood fund on every payslip, older than the café, with the circle symbol) on every route.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01'), E7 = epf('s02e02'), E8 = epf('s02e03'), E9 = epf('s02e04'), E10 = epf('s02e05'), E11 = epf('s03e01'), E12 = epf('s03e02'), E13 = epf('s03e03');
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
  ok('guest: S03E03 episode file closed', (await G('/arcade/media/germanlife/s03e03/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S03E03 episode file served', (await A('/arcade/media/germanlife/s03e03/episode.json')).r.status === 200);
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
  const e9 = { spots: ['letterboxes', 'behind', 'umbrellas'], decide: 'cafe', say: { sofiatalk: ['exact'] } };
  const EV = (st) => (st.ev && st.ev.s03e03) || {};
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!EV(st)[v] : k === 'nev' ? !EV(st)[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E13.beats.find((x) => x.id === id).when, st));
  const NET = 29877, TRIAL = 7519;
  async function life(route, label) {
    sql('DELETE FROM hits');   // three full lives (thirteen episodes each) in one run: start each with a clean local rate window
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s12 = null, n = 0;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5], [E6, e6], [E7, e7], [E8, e8], [E9, e9], [E10, e10], [E11, e11], [E12, e12]]) { if (++n % 3 === 0) sql('DELETE FROM hits'); const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, []]; s12 = x; }
    sql('DELETE FROM hits');
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S03E03 unlocked after S03E02`, h.unlocked.includes('s03e03'), JSON.stringify(h.unlocked));
    const [s13, shown] = await play(E13, { spots: ['period', 'hours', 'deduct', 'fund'], ...route }, label); if (!s13) return [null, shown, s12];
    ok(`${label}: life carries over (hired, trial paid later, old rota)`, s12.employment === 'aushilfe' && s13.flags.trial_paid_later && s13.inv.includes('old_rota'));
    ok(`${label}: payslip read, hours checked, mistake sorted`, s13.check.read === 'done' && s13.check.check === 'done' && s13.check.sort === 'done' && s13.flags.found_missing, JSON.stringify(s13.check));
    const cash = !!(s13.flags.trial_paid);
    ok(`${label}: money = before + net wage ${cash ? '+ trial hours in cash' : ''}`, s13.money === s12.money + NET + (cash ? TRIAL : 0), JSON.stringify([s12.money, s13.money]));
    ok(`${label}: exactly one way the trial is paid (cash now or next wage)`, !!s13.flags.trial_paid !== !!s13.flags.trial_next_wage);
    ok(`${label}: hook — neighbourhood fund with the circle`, s13.flags.hook_s03e03 === true && s13.clues.includes('community_fund') && JSON.stringify(s13.journal).includes('Kreis'));
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s13[k] >= 0 && s13[k] <= 100) && s13.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s13), shown.join(','));
    return [s13, shown, s12];
  }

  let [d, sd] = await life({ decide: 'sofia', say: { amiratalk: ['words', 'count'], linatalk: ['polite'] } }, 'sofia');
  if (d) ok(`Sofia directly: no office, Sofia fixes it (${EV(d).sofia_cash ? 'cash now' : 'next wage'})`, d.flags.sort_sofia && sd.includes('sofia_fix') && !sd.includes('becker_office') && !!d.flags.trial_paid === !!EV(d).sofia_cash);
  let [b, sb, b12] = await life({ decide: 'becker', say: { amiratalk: ['fine'], linatalk: ['angry'] } }, 'becker');
  if (b) ok('Becker first: office and advice shown, Becker +1, then Sofia fixes it', b.flags.sort_becker && sb.includes('becker_office') && sb.includes('becker_advice') && sb.includes('sofia_fix') && (b.rel.becker || 0) === Math.min(10, (b12.rel.becker || 0) + 1) && b.flags.amira_found, JSON.stringify([b12.rel, b.rel]));
  let [z, sz] = await life({ decide: 'leave' }, 'leave');
  if (z) ok('say nothing: no Sofia talk, Lina tells Sofia, next wage, journal', z.flags.sort_none && !sz.includes('sofia_fix') && z.flags.lina_told_sofia && z.flags.trial_next_wage && !z.flags.trial_paid && JSON.stringify(z.journal).includes('nichts gesagt'));
  ok('the next episode is S03E04', E13.next && E13.next.id === 's03e04');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
