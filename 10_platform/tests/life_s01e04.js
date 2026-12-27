// Run from 10_platform: node tests/life_s01e02.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S01E04 «Der Brief unter der Tür» on the server: the life carries over from S01E01–S01E03; the
// house notice is read on every route; going to the office or writing a formal e-mail both clarify it (and show that
// Frau Neumann did not write the room-0 sentence), waiting leaves a deadline and an open checklist item; the cellar door
// appears only when you go down with Jonas; the hook (room 0 on the 1962 plan) is set on every route; beats that belong
// to another route are never shown.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03'), E4 = epf('s01e04');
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
  ok('guest: S01E04 episode file closed', (await G('/arcade/media/germanlife/s01e04/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S01E04 episode file served', (await A('/arcade/media/germanlife/s01e04/episode.json')).r.status === 200);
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
  const hidden = (shown, st) => shown.every((id) => { const b = E4.beats.find((x) => x.id === id); return !b.when || Object.entries(b.when).every(([k, v]) => k === 'nflag' ? !st.flags[v] : st.flags[k] === v); });
  async function life(route, label) {
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    const [s1] = await play(E1, e1, label + ' S01E01'); if (!s1) return [null, []];
    const [s2] = await play(E2, e2, label + ' S01E02'); if (!s2) return [null, []];
    const [s3] = await play(E3, e3, label + ' S01E03'); if (!s3) return [null, []];
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S01E04 unlocked after S01E03`, h.unlocked.includes('s01e04'), JSON.stringify(h.unlocked));
    const [s4, shown] = await play(E4, { spots: ['board', 'plan', 'window'], ...route }, label); if (!s4) return [null, shown];
    ok(`${label}: life carries over (old key, M-0, 7:58 hook, Amira)`, s4.inv.includes('old_key') && s4.clues.includes('label_m0') && s4.flags.hook_s01e03 && s4.flags.met_amira);
    ok(`${label}: notice read, in the inventory`, s4.check.read === 'done' && s4.inv.includes('notice'), JSON.stringify(s4.check));
    ok(`${label}: hook room 0 on the old plan on every route`, s4.clues.includes('room_zero_on_old_plan') && s4.inv.includes('old_plan') && s4.flags.hook_s01e04 === true);
    ok(`${label}: the plan shows no room 0`, s4.clues.includes('no_room_zero'));
    ok(`${label}: met Herr Becker`, s4.flags.met_becker === true);
    ok(`${label}: money unchanged (nothing to buy), values within 0–100`, s4.money === s3.money && ['energy', 'stress', 'confidence'].every((k) => s4[k] >= 0 && s4[k] <= 100), `${s4.money}/${s3.money}`);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s4), shown.join(','));
    return [s4, shown];
  }

  let [o, so] = await life({ decide: 'office', say: { neumanntalk: ['rude', 'check', 'room'], beckertalk: ['du', 'formal'], jonastalk: ['help'] } }, 'office');
  if (o) {
    ok('office: clarified, date noted, Frau Neumann did not write the room-0 sentence', o.check.clarify === 'done' && o.check.date === 'done' && o.clues.includes('second_sentence_not_neumann'), JSON.stringify(o.check));
    ok('office: office, keys and cellar shown; e-mail and waiting hidden', so.includes('atoffice') && so.includes('keys') && so.includes('cellar') && !so.includes('writemail') && !so.includes('waiting'));
    ok('office: cellar door without a number found with Jonas', o.clues.includes('door_without_number'));
  }
  let [m, sm] = await life({ decide: 'mail', say: { writemail: ['hey', 'formal'] } }, 'mail');
  if (m) {
    ok('mail: clarified by phone, no deadline', m.check.clarify === 'done' && m.flags.clarified && !m.deadlines.some((d) => d.id === 'clarify'));
    ok('mail: e-mail shown, office and cellar hidden', sm.includes('writemail') && !sm.includes('neumanntalk') && !sm.includes('cellar'));
  }
  let [w, sw] = await life({ decide: 'wait' }, 'wait');
  if (w) {
    ok('wait: deadline day 5, block 3, clarify still open', w.deadlines.some((d) => d.id === 'clarify' && d.day === 5 && d.block === 3 && d.ep === 's01e04') && w.check.clarify === 'open', JSON.stringify(w.deadlines));
    ok('wait: footsteps at night, office and e-mail hidden', sw.includes('waiting') && w.clues.includes('steps_at_night') && !sw.includes('neumanntalk') && !sw.includes('writemail'));
  }
  const bk = E4.beats.find((b) => b.id === 'beckertalk');
  ok('Herr Becker: the informal «du» is not a model answer', bk.opts.find((x) => x.id === 'du').model === false);

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
