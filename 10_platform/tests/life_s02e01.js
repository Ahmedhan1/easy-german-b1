// Run from 10_platform: node tests/life_s02e01.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S02E01 «Eine Fahrkarte, drei Fragen» (season 2 opener) on the server: the life carries over
// from season 1 (old key, tag M-0); the three questions (route, ticket, platform) end done on every route; each ticket
// costs exactly its fictional fare (single: there and back, day ticket: once, no ticket: the evening ticket plus the
// 60 Taler fine only when the seeded inspection happens); the wrong platform costs time but still ends at Nordpark;
// the hook (the same symbol on an old station photo) is set on every route; beats for other routes are never shown.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05'), E6 = epf('s02e01');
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
  ok('guest: S02E01 episode file closed', (await G('/arcade/media/germanlife/s02e01/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S02E01 episode file served', (await A('/arcade/media/germanlife/s02e01/episode.json')).r.status === 200);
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
  const W = (w, st) => !w || Object.entries(w).every(([k, v]) => k === 'nflag' ? !st.flags[v] : k === 'ev' ? !!(st.ev && st.ev.s02e01 || {})[v] : k === 'nev' ? !(st.ev && st.ev.s02e01 || {})[v] : st.flags[k] === v);
  const hidden = (shown, st) => shown.every((id) => W(E6.beats.find((x) => x.id === id).when, st));
  async function life(route, label) {
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    let s5 = null;
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4], [E5, e5]]) { const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, [], 0]; s5 = x; }
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S02E01 unlocked after S01E05`, h.unlocked.includes('s02e01'), JSON.stringify(h.unlocked));
    const [s6, shown] = await play(E6, { spots: ['boards', 'map', 'tracks'], ...route }, label); if (!s6) return [null, shown, 0];
    ok(`${label}: life carries over (old key, tag M-0, season-1 hook)`, s6.inv.includes('old_key') && s6.inv.includes('tag') && s6.flags.hook_s01e05 === true);
    ok(`${label}: three questions answered (route, ticket, platform)`, s6.check.route === 'done' && s6.check.ticket === 'done' && s6.check.platform === 'done', JSON.stringify(s6.check));
    ok(`${label}: hook — same symbol on the old photo, old ticket in hand`, s6.flags.hook_s02e01 === true && s6.clues.includes('photo_symbol') && s6.clues.includes('symbol_circle') && s6.inv.includes('old_ticket'));
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s6[k] >= 0 && s6[k] <= 100) && s6.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s6), shown.join(','));
    return [s6, shown, s5.money - s6.money];
  }

  let [d, sd, cd] = await life({ decide: 'day', say: { linatalk: ['luck', 'together'], jonastalk: ['gig', 'repeat'], neumanntalk: ['show'] } }, 'day');
  if (d) {
    ok('day ticket: costs 7,80 once', cd === 780, String(cd));
    ok('day ticket: printed ticket shown, right platform, no detour', sd.includes('printed') && d.flags.right_platform === true && !d.flags.wrong_platform);
  }
  let [s, ss, cs] = await life({ decide: 'single', say: { jonastalk: ['rush'], neumanntalk: ['house'] } }, 'single');
  if (s) {
    ok('single ticket: 3,40 there and 3,40 back', cs === 680, String(cs));
    ok('wrong platform: detour noted in the journal, platform still done', s.flags.wrong_platform === true && JSON.stringify(s.journal || []).includes('Falsches Gleis'));
  }
  let [n, sn, cn] = await life({ decide: 'none', say: { linatalk: ['where'] } }, 'none');
  if (n) {
    const caught = !!(n.ev && n.ev.s02e01 && n.ev.s02e01.control);
    ok('no ticket: no printed ticket, an evening ticket is bought', !sn.includes('printed') && n.inv.includes('ticket'));
    ok(`no ticket: fine only when inspected (${caught ? 'inspected' : 'not inspected'})`, cn === (caught ? 6340 : 340), String(cn));
  }
  ok('the next episode is S02E02', E6.next && E6.next.id === 's02e02');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
