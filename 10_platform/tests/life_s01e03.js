// Run from 10_platform: node tests/life_s01e02.js   (site on :8788 or BASE=…; episode files in the local bucket:
//   ARCADE_ONLY='^germanlife/' bash tools/arcade_r2.sh --local)
// BUILD YOUR GERMAN LIFE S01E03 «Der erste Morgen» on the server: the life carries over from S01E01 and S01E02 (key,
// M-0, handover report); breakfast and the ticket cost exactly their prices (the free pretzel costs nothing); each of
// the three ways to school ends in a consistent life (walk: on time, tram: late, message: late but the school knows);
// everyone gets the course timetable; the hook (7:58 in the hallway-note handwriting) is set on every route; Amira's
// "line 4" answer needs Jonas's tip first; beats that belong to another route are never shown.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'germanlife', id, 'episode.json'), 'utf8'));
const E1 = epf('s01e01'), E2 = epf('s01e02'), E3 = epf('s01e03');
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
  ok('guest: S01E03 episode file closed', (await G('/arcade/media/germanlife/s01e03/episode.json')).r.status === 403);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: S01E03 episode file served', (await A('/arcade/media/germanlife/s01e03/episode.json')).r.status === 200);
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
  const ROLLS = 90, TICKET = 320;
  const hidden = (shown, st) => shown.every((id) => { const b = E3.beats.find((x) => x.id === id); return !b.when || Object.entries(b.when).every(([k, v]) => k === 'nflag' ? !st.flags[v] : st.flags[k] === v); });
  async function life(route, label) {
    ok(`${label}: reset (preview account)`, (await A('/api/me/arcade/life/reset', {})).j.ok);
    const [s1] = await play(E1, e1, label + ' S01E01'); if (!s1) return [null, []];
    const [s2] = await play(E2, e2, label + ' S01E02'); if (!s2) return [null, []];
    const h = (await A('/api/me/arcade/life?day=' + day)).j;
    ok(`${label}: S01E03 unlocked after S01E02`, h.unlocked.includes('s01e03'), JSON.stringify(h.unlocked));
    const [s3, shown] = await play(E3, { spots: ['timetable', 'machine', 'bench'], ...route }, label); if (!s3) return [null, shown];
    ok(`${label}: life carries over (old key, M-0, handover report)`, s3.inv.includes('old_key') && s3.clues.includes('label_m0') && s3.inv.includes('protocol'));
    ok(`${label}: rolls and ticket bought, exact prices`, s3.inv.includes('rolls') && s3.inv.includes('ticket') && s3.money === s2.money - ROLLS - TICKET, `${s3.money}/${s2.money}`);
    ok(`${label}: breakfast and ticket ticked, course timetable received`, s3.check.breakfast === 'done' && s3.check.ticket === 'done' && s3.check.schedule === 'done' && s3.inv.includes('schedule'), JSON.stringify(s3.check));
    ok(`${label}: hook 7:58 on every route`, s3.clues.includes('same_handwriting') && s3.clues.includes('timetable_correction') && s3.flags.hook_s01e03 === true);
    ok(`${label}: met Amira`, s3.flags.met_amira === true);
    ok(`${label}: values within 0–100, money ≥ 0`, ['energy', 'stress', 'confidence'].every((k) => s3[k] >= 0 && s3[k] <= 100) && s3.money >= 0);
    ok(`${label}: beats for other routes are hidden`, hidden(shown, s3), shown.join(','));
    return [s3, shown, s2];
  }

  let [w, sw] = await life({ decide: 'walk', say: { jonasup: ['time', 'how'], amiratalk: ['same'], amiraworry: ['ask'] } }, 'walk');
  if (w) {
    ok('walk: on time (school done), market and Lina shown, tram hidden', w.check.school === 'done' && sw.includes('market') && sw.includes('linamarket') && !sw.includes('tram') && !sw.includes('message'));
    ok("walk: Jonas's tip lets Amira hear «line 4»", w.flags.knows_line4 && w.rel.amira >= 2);
  }
  let [t, st] = await life({ decide: 'wait' }, 'wait');
  if (t) ok('wait: tram shown, late (school still open), market and message hidden', st.includes('tram') && t.check.school === 'open' && !st.includes('market') && !st.includes('message'), JSON.stringify(t.check));
  let [m, sm] = await life({ decide: 'write', say: { message: ['short', 'polite'], evening: ['timetable'] } }, 'write');
  if (m) {
    ok('write: message and tram shown, the school was informed', sm.includes('message') && sm.includes('tram') && m.flags.school_informed === true);
    ok('write: Sofia hints that someone knows more', m.flags.asked_sofia_timetable === true && m.clues.includes('sofia_knows_more'));
  }
  const same = E3.beats.find((b) => b.id === 'amiratalk').opts.find((o) => o.id === 'same');
  ok("Amira's «line 4» answer needs Jonas's tip", same && same.when && same.when.knows_line4 === true);
  const tq = E3.beats.find((b) => b.id === 'evening').opts.find((o) => o.id === 'timetable');
  ok('the timetable question to Sofia only after the hook', tq && tq.when && tq.when.hook_s01e03 === true);

  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
