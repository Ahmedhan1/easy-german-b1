// Run from 10_platform: node tests/life_s01e02.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S01E05 «Haus Morgen» (season 1 finale) on the server: the life carries over from S01E01–S01E04;
// the house meeting is held on every route; each of the three rotas ends in a consistent life (weekly: rota in hand;
// everyone-does-what-they-see: a review deadline, Lina unhappy; you take on more: less energy); the hook (tag M-0 that
// matches the old key) is set on every route; telling Frau Neumann ticks the checklist, keeping it secret does not;
// beats that belong to another route are never shown.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04'), E5 = epf('s01e05');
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
  ok('guest: S01E05 episode file closed', (await G('/arcade/media/germanlife/s01e05/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S01E05 episode file served', (await A('/arcade/media/germanlife/s01e05/episode.json')).r.status === 200);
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
  const hidden = (shown, st) => shown.every((id) => { const b = E5.beats.find((x) => x.id === id); return !b.when || Object.entries(b.when).every(([k, v]) => k === 'nflag' ? !st.flags[v] : st.flags[k] === v); });
  async function life(route, label) {
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    for (const [E, r] of [[E1, e1], [E2, e2], [E3, e3], [E4, e4]]) { const [x] = await play(E, r, label + ' ' + E.id); if (!x) return [null, []]; }
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S01E05 unlocked after S01E04`, h.unlocked.includes('s01e05'), JSON.stringify(h.unlocked));
    const [s5, shown] = await play(E5, { spots: ['jars', 'table', 'bin'], ...route }, label); if (!s5) return [null, shown];
    ok(`${label}: life carries over (old key, M-0, 1962 plan, Becker)`, s5.inv.includes('old_key') && s5.clues.includes('label_m0') && s5.inv.includes('old_plan') && s5.flags.met_becker);
    ok(`${label}: house meeting held`, s5.check.meeting === 'done', JSON.stringify(s5.check));
    ok(`${label}: rota agreed`, s5.check.rota === 'done');
    ok(`${label}: hook tag M-0 on every route`, s5.inv.includes('tag') && s5.clues.includes('tag_m0') && s5.flags.hook_s01e05 === true);
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s5[k] >= 0 && s5[k] <= 100) && s5.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s5), shown.join(','));
    return [s5, shown];
  }

  let [w, sw] = await life({ decide: 'weekly', say: { linatalk: ['you', 'propose'], amiratalk: ['yes'] } }, 'weekly');
  if (w) {
    ok('weekly: rota in the inventory, weekly plan shown, others hidden', w.inv.includes('rota') && sw.includes('weeklyplan') && !sw.includes('freeplan') && !sw.includes('moreplan'));
    ok('weekly: Frau Neumann told about the tag (checklist done)', w.check.tag === 'done' && w.flags.told_neumann_tag === true);
  }
  let [f, sf] = await life({ decide: 'free', say: { neumanntalk: ['keep'] } }, 'free');
  if (f) {
    ok('free: no rota item, review deadline day 12', !f.inv.includes('rota') && f.deadlines.some((d) => d.id === 'rota_review' && d.day === 12 && d.ep === 's01e05'), JSON.stringify(f.deadlines));
    ok('free: free plan shown, others hidden', sf.includes('freeplan') && !sf.includes('weeklyplan') && !sf.includes('moreplan'));
    ok('free: tag kept secret, checklist item stays open', f.check.tag === 'open' && f.flags.kept_tag_secret === true);
  }
  let [m, sm] = await life({ decide: 'more' }, 'more');
  if (m) ok('more: rota in the inventory, more-plan shown', m.inv.includes('rota') && sm.includes('moreplan') && !sm.includes('weeklyplan'));
  ok('the next episode is season 2', E5.next && E5.next.id === 's02e01');

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
