// Run from 10_platform: node tests/life_s01e02.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S01E02 «Ein Zimmer für dich» on the server: the life carries over from S01E01 (same money, key,
// clues, relationships); every one of the four practical decisions ends in a consistent life; the hardware-shop price
// follows the seeded offer; "later" leaves a deadline and an open checklist item; Jonas keeps his S01E01 promise only
// when he made it; the hook (label M-0) is set on every route; beats that belong to another route are never shown.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02');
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
  ok('guest: S01E02 episode file closed', (await G('/arcade/media/germanlife/s01e02/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S01E02 episode file served', (await A('/arcade/media/germanlife/s01e02/episode.json')).r.status === 200);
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
  // S01E01 first (polite call: Jonas promises to take his key out, or the locksmith: no promise)
  // ("honest" to Jonas is the answer that makes him promise to take his key out; "nice" makes no promise)
  const e1 = { call: { decide: 'call', spots: ['mail', 'keys', 'door'], say: { phone: ['polite'], jonastalk: ['honest'] } }, locksmith: { decide: 'locksmith', spots: ['mail', 'keys', 'door'], say: { jonastalk: ['nice'] } } };
  const COFFEE = 280;   // the first answer at the café buys a coffee (2,80)
  const E2SPOTS = ['window', 'chair', 'bath'];
  async function life(e1route, route, label) {
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    const [s1] = await play(E1, e1[e1route], label + ' S01E01'); if (!s1) return [null, []];
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S01E02 unlocked after S01E01`, h.unlocked.includes('s01e02'), JSON.stringify(h.unlocked));
    const [s2, shown] = await play(E2, { spots: E2SPOTS, ...route }, label); if (!s2) return [null, shown];
    // carried over from S01E01, never lost
    ok(`${label}: life carries over (old key, clue tag_zero, met Jonas)`, s2.inv.includes('old_key') && s2.clues.includes('tag_zero') && s2.flags.met_jonas);
    ok(`${label}: hook M-0 on every route`, s2.clues.includes('label_m0') && s2.flags.hook_s01e02 === true);
    ok(`${label}: inspected the room`, s2.check.inspect === 'done', JSON.stringify(s2.check));
    ok(`${label}: values within 0–100, money ≥ 0, money never above S01E01`, ['energy', 'stress', 'confidence'].every((k) => s2[k] >= 0 && s2[k] <= 100) && s2.money >= 0 && s2.money <= s1.money, `${s2.money}/${s1.money}`);
    ok(`${label}: met Sofia`, s2.flags.met_sofia === true);
    ok(`${label}: beats for other routes are hidden`, shown.every((id) => { const b = E2.beats.find((x) => x.id === id); return !b.when || Object.entries(b.when).every(([k, v]) => s2.flags[k] === v); }), shown.join(','));
    return [s2, shown, s1];
  }

  let [a, sa, a1] = await life('call', { decide: 'all' }, 'all');
  if (a) {
    ok('all: protocol + report done, protocol in the inventory', a.check.protocol === 'done' && a.check.report === 'done' && a.inv.includes('protocol'));
    ok('all: sign-the-report beat shown, shop/repair/later hidden', sa.includes('signall') && !sa.includes('shop') && !sa.includes('repaired') && !sa.includes('laterform'));
    ok('all: only the coffee paid (2,80)', a.money === a1.money - COFFEE, `${a.money}/${a1.money}`);
    ok('all: no protocol deadline', !a.deadlines.some((d) => d.id === 'protocol'));
  }
  let [d, sd, d1] = await life('call', { decide: 'diy' }, 'diy');
  if (d) {
    const offer = d.ev.s01e02 && d.ev.s01e02.shop_offer;
    ok(`diy: price follows the seeded offer (${offer ? '9,90' : '12,50'}) + coffee`, d.money === d1.money - (offer ? 990 : 1250) - COFFEE, `${d.money}/${d1.money}`);
    ok('diy: shop + repaired shown', sd.includes('shop') && sd.includes('repaired') && !sd.includes('signall'));
    ok('diy: protocol signed with only part of the damage (window reported to Frau Neumann, the rest not written down)', d.check.protocol === 'done' && d.flags.protocol_partial && !d.flags.protocol_full && d.flags.reported_window, JSON.stringify(d.flags));
    const [d2] = await life('call', { decide: 'diy' }, 'diy again');
    if (d2) ok('diy: the seeded offer is the same in a new life', !!(d2.ev.s01e02 && d2.ev.s01e02.shop_offer) === !!offer);
  }
  let [j, , j1] = await life('call', { decide: 'jonas' }, 'jonas+promise');
  let [jn, , jn1] = await life('locksmith', { decide: 'jonas' }, 'jonas no promise');
  if (j && jn) {
    ok('jonas: report done, Jonas helped', j.check.protocol === 'done' && j.flags.asked_jonas);
    ok('jonas: promise made in S01E01 (call route) and not on the other route', j1.flags.jonas_promise_key === true && !jn1.flags.jonas_promise_key);
    ok('jonas: in S01E02 the kept promise adds +1 Jonas on top', (j.rel.jonas - j1.rel.jonas) - (jn.rel.jonas - jn1.rel.jonas) === 1, `${j.rel.jonas - j1.rel.jonas}/${jn.rel.jonas - jn1.rel.jonas}`);
  }
  let [l, sl] = await life('call', { decide: 'later' }, 'later');
  if (l) {
    ok('later: protocol deadline day 4, block 2', l.deadlines.some((x) => x.id === 'protocol' && x.day === 4 && x.block === 2 && x.ep === 's01e02'), JSON.stringify(l.deadlines));
    ok('later: protocol still open, nothing in the inventory', l.check.protocol === 'open' && !l.inv.includes('protocol'));
    ok('later: later-form beat shown, sign/shop hidden', sl.includes('laterform') && !sl.includes('signall') && !sl.includes('shop'));
  }
  // Sofia: the M-0 question only after the label was seen; it gives the clue
  let [m] = await life('call', { decide: 'all', say: { cafe: ['ask'] } }, 'ask M-0');
  if (m) ok('ask M-0: Sofia knows something (flag sofia_m0)', m.flags.sofia_m0 === true);
  // the key talk is offered only once
  const key = E2.beats.find((b) => b.id === 'neumanntalk').opts.find((o) => o.when && o.when.nflag === 'key_talked');
  ok('key talk is a one-time option', !!key);

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
