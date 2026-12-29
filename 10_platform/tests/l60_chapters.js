// Run from 10_platform: node tests/l60_chapters.js   (site on :8788 or BASE=…; chapter files in the local bucket:
//   ARCADE_ONLY='^last60/' bash tools/arcade_r2.sh --local;  CH=c05 plays one chapter only)
// THE LAST 60 SECONDS chapters 2–35 on the story engine (game last60), every built chapter in order, as the staff
// preview account: its own life (l60_state/l60_log), a German Life life is never touched. Each chapter file: 20
// pictures used and built, a voice file for every line, de/ar/en everywhere, 3+ language tasks, one 60-second
// decision with a default, a hook flag. On the server: language tasks are checked there (choose, type, put in order):
// a wrong answer costs a try, puts the topic on the review list and +1 nerves; a hint costs a point; after three
// tries the answer can be shown (0 points); the 60-second decision takes its default when time runs out and records
// it; points per chapter and in total match; each session ends completed.
const { execSync } = require('child_process'); const path = require('path'), fs = require('fs');
const B = process.env.BASE || 'http://127.0.0.1:8788', ROOT = path.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
const IDX = JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'last60', 'index.json'), 'utf8')).episodes.map((e) => e.id);
const CHS = process.env.CH ? [process.env.CH] : IDX;
const epf = (id) => JSON.parse(fs.readFileSync(path.join(ROOT, 'arcade_media', 'last60', id, 'episode.json'), 'utf8'));
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x && !c ? ' — ' + x : '')); return c; };
const mk = () => { const jar = {}; const c = () => Object.entries(jar).map(([k, v]) => k + '=' + v).join('; ');
  return async (p, body, method) => { const r = await fetch(B + p, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', cookie: c(), origin: B }, body: body ? JSON.stringify(body) : undefined });
    for (const h of (r.headers.getSetCookie ? r.headers.getSetCookie() : [])) { const [kv] = h.split(';'); const i = kv.indexOf('='); if (i > 0) jar[kv.slice(0, i).trim()] = kv.slice(i + 1); }
    let j = null; try { j = await r.json(); } catch {} return { r, j }; }; };
const day = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
const idem = () => 'k' + Math.random().toString(36).slice(2) + Date.now().toString(36);

(async () => {
  sql('DELETE FROM hits');
  ok('index: chapters in order, c02 first, ids cNN', IDX.length >= 1 && IDX[0] === 'c02' && IDX.every((x, i) => x === `c${String(i + 2).padStart(2, '0')}`), IDX.join());
  // ---- the chapter files ----
  const titles = new Set();
  for (const CH of CHS) {
    const E = epf(CH), files = new Set(fs.readdirSync(path.join(ROOT, 'arcade_media', 'last60', CH)));
    const pics = new Set(); for (const b of E.beats) { pics.add(b.img); for (const s of b.spots || []) pics.add(s.insert); if (b.hot) pics.add(b.hot.insert); for (const o of b.opts || []) if (o.img) pics.add(o.img); }
    for (const p of E.people) pics.add(p.img); pics.add(E.map.img); pics.add(E.checkimg); pics.delete(undefined);
    const n = Number(CH.slice(1)), pre = `S${String(Math.floor((n - 1) / 5) + 1).padStart(2, '0')}-${String((n - 1) % 5 + 1).padStart(2, '0')}-`;
    ok(`${CH}: the 20 pictures of ${pre.slice(0, 5)} are used`, pics.size === 20 && [...pics].every((p) => p.startsWith(pre)), pics.size);
    ok(`${CH}: every picture is built (full + small)`, [...pics].every((p) => files.has(p + '.webp') && files.has(p + '_s.webp')));
    const lines = E.beats.flatMap((b) => [...(b.lines || []), ...(b.spots || []).flatMap((s) => s.lines), ...(b.hot ? b.hot.lines : []), ...(b.opts || []).flatMap((o) => o.reply || [])]);
    ok(`${CH}: every voice line has its audio file`, lines.length > 20 && lines.every((l) => l.audio && files.has(l.audio)), lines.filter((l) => !l.audio || !files.has(l.audio)).map((l) => l.de).slice(0, 2).join(' | '));
    ok(`${CH}: every line has de, ar and en`, lines.every((l) => l.de && l.ar && l.en));
    const tasks = E.beats.filter((b) => ['quiz', 'order', 'type'].includes(b.kind));
    ok(`${CH}: 3+ language tasks with question, hint and review`, tasks.length >= 3 && tasks.every((b) => b.q.de && b.q.ar && b.q.en && b.hint && b.review && b.tag), tasks.map((b) => b.kind).join());
    ok(`${CH}: one 60-second decision with a default`, E.beats.filter((b) => b.kind === 'timed').length === 1 && E.beats.some((b) => b.kind === 'timed' && b.opts.some((o) => o.id === b.timeout)));
    ok(`${CH}: the closing shot sets hook_${CH}`, E.beats.some((b) => b.fx && b.fx.flags && b.fx.flags['hook_' + CH]));
    const setChecks = new Set(); (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (o.check && typeof o.check === 'object') Object.keys(o.check).forEach((k) => setChecks.add(k)); Object.values(o).forEach(walk); } })(E.beats);
    const listIds = new Set(E.checklist.map((c) => c.id));
    ok(`${CH}: every checklist item can be ticked and every tick is on the list`, [...listIds].every((k) => setChecks.has(k)) && [...setChecks].every((k) => listIds.has(k)), `list ${[...listIds]} / set ${[...setChecks]}`);
    ok(`${CH}: title unique`, !titles.has(E.title.de)); titles.add(E.title.de);
    ok(`${CH}: season ${Math.floor((n - 1) / 5) + 1}, episode ${(n - 1) % 5 + 1}, ends with a recap`, E.season === Math.floor((n - 1) / 5) + 1 && E.episode === (n - 1) % 5 + 1 && E.beats[E.beats.length - 1].kind === 'recap');
    ok(`${CH}: next chapter named unless it is the last`, n === 35 ? !E.next : !!(E.next && E.next.de));
  }

  // ---- access ----
  const CH0 = CHS[0];
  const G = mk();
  ok('guest: chapter file closed', (await G(`/arcade/media/last60/${CH0}/episode.json`)).r.status === 403);
  ok('guest: no play', (await G('/api/me/arcade/life/act', { game: 'last60', ep: CH0, act: 'next', idem: idem() })).r.status === 401);
  const A = mk();
  ok('admin login', (await A('/api/admin/login', { password: 'local-test-pass-123' })).r.status === 200);
  ok('preview account', (await A('/api/admin/preview', {})).r.status === 200);
  ok('staff: chapter file served', (await A(`/arcade/media/last60/${CH0}/episode.json`)).r.status === 200);
  const me = (await A('/api/me')).j; const uid = me && (me.user ? me.user.id : me.id);
  ok('preview: last60 life reset', (await A('/api/me/arcade/life/reset', { game: 'last60' })).j.ok);
  const H = (await A('/api/me/arcade/life?game=last60')).j;
  ok('home: game last60, every chapter listed for staff', H.ok && H.game === 'last60' && IDX.every((c) => H.episodes.some((e) => e.id === c)), JSON.stringify(H).slice(0, 200));
  const H0 = (await A('/api/me/arcade/life?game=germanlife')).j, glBefore = JSON.stringify(H0.state), glVer = H0.ver;
  ok('home: German Life is a separate list', H0.ok && H0.game === 'germanlife' && !H0.episodes.some((e) => e.id === CH0));

  let st = null, total = 0; const seen = { wrong: false, hint: false, reveal: false, type: false, order: false, late: false, chosen: false, explore: false, hot: false };
  for (const [ci, CH] of CHS.entries()) {
    sql('DELETE FROM hits');   // one staff account plays all chapters back to back; the per-user limit (400 actions / 10 min) is real, so reset the local counter per chapter
    const E = epf(CH);
    const act = (a, id, o = {}) => A('/api/me/arcade/life/act', { game: 'last60', ep: CH, act: a, id: id || '', idem: idem(), ...o });
    if (ci === 0) {
      ok('no session yet: refused', (await act('next', '', { at: E.beats[0].id })).r.status === 409);
    }
    ok(`${CH}: session starts`, (await A('/api/me/arcade/start', { game: 'last60', chapter: CH, idem: idem(), day })).j.ok);
    if (ci === 0) {
      ok('germanlife name does not open a last60 chapter', (await A('/api/me/arcade/life/act', { game: 'germanlife', ep: CH, act: 'next', idem: idem() })).r.status === 404);
      ok('an action for another beat is refused (moved)', (await act('next', '', { at: 'nope' })).j.error === 'moved');
    }
    const beat = () => E.beats[st && st.ep[CH] ? st.ep[CH].i : 0];
    const step = async (name, r, want = true) => { const good = r.j && r.j.ok === want; if (!good) ok(name, false, JSON.stringify(r.j).slice(0, 300)); else pass++; if (r.j && r.j.state) st = r.j.state; return r; };
    if (ci === 0) {
      const b0 = E.beats[0], k = idem(); ok('first beat is a shot', b0.kind === 'shot');
      if (b0.hot) await step(`${b0.id}: close-up`, await act('inspect', b0.hot.id, { at: b0.id }));
      const r1 = await A('/api/me/arcade/life/act', { game: 'last60', ep: CH, act: 'next', idem: k, at: b0.id }), r2 = await A('/api/me/arcade/life/act', { game: 'last60', ep: CH, act: 'next', idem: k, at: b0.id });
      ok('the same action twice counts once', r1.j.ok && r2.j.ok && r2.j.repeat && r2.j.ver === r1.j.ver && r2.j.state.ep[CH].i === r1.j.state.ep[CH].i, JSON.stringify(r2.j).slice(0, 200)); st = r1.j.state;
    }
    let pts = 0, guard = 0, quizN = 0, ended = false;
    while (guard++ < 80) {
      const b = beat();
      if (b.kind === 'shot') {
        if (b.hot) { await step(`${CH}/${b.id}: close-up ${b.hot.id}`, await act('inspect', b.hot.id, { at: b.id })); seen.hot = true; }
        await step(`${CH}/${b.id}: next`, await act('next', '', { at: b.id }));
      } else if (b.kind === 'explore') {
        ok(`${CH}/${b.id}: cannot leave before looking around`, (await act('next', '', { at: b.id })).j.error === 'explore');
        for (const s of b.spots) await step(`${CH}/${b.id}: look at ${s.id}`, await act('inspect', s.id, { at: b.id }));
        await step(`${CH}/${b.id}: next`, await act('next', '', { at: b.id })); seen.explore = true;
      } else if (b.kind === 'talk') {
        const keep = b.opts.find((o) => o.keep && !o.when), go = b.opts.find((o) => !o.keep && !o.when);
        if (keep) { await step(`${CH}/${b.id}: ask again keeps the scene`, await act('say', keep.id, { at: b.id })); ok(`${CH}/${b.id}: still here after ${keep.id}`, beat().id === b.id); }
        await step(`${CH}/${b.id}: say ${go.id}`, await act('say', go.id, { at: b.id }));
      } else if (b.kind === 'quiz') {
        const mode = (ci + quizN++) % 3, wrong = b.opts.filter((o) => !o.ok), right = b.opts.find((o) => o.ok);
        ok(`${CH}/${b.id}: exactly one right answer, every answer explained`, b.opts.filter((o) => o.ok).length === 1 && b.opts.every((o) => o.why && o.why.de && o.why.ar && o.why.en));
        if (mode === 0) {   // wrong, hint, right → 1 point
          const s0 = st.stress;
          let r = await step(`${CH}/${b.id}: wrong answer`, await act('answer', wrong[0].id, { at: b.id }));
          ok(`${CH}/${b.id}: wrong → right:false, tries 1, review, nerves +1, still here`, r.j.right === false && r.j.tries === 1 && st.ep[CH].review.includes(b.tag) && st.stress === Math.min(100, s0 + 1) && beat().id === b.id, JSON.stringify({ r: r.j.right, t: r.j.tries, s0, s: st.stress }));
          ok(`${CH}/${b.id}: show-answer refused before three tries`, (await act('answer', '_reveal', { at: b.id })).j.error === 'wrong');
          await step(`${CH}/${b.id}: hint`, await act('hint', '', { at: b.id }));
          r = await step(`${CH}/${b.id}: right answer`, await act('answer', right.id, { at: b.id }));
          ok(`${CH}/${b.id}: 1 point (3 − 1 try − hint)`, r.j.right === true && st.ep[CH].q[b.id].pts === 1); pts += 1; seen.wrong = seen.hint = true;
        } else if (mode === 1 && !seen.reveal) {   // three wrong, then show the answer → 0 points
          for (let i = 0; i < 3; i++) await step(`${CH}/${b.id}: wrong ${i + 1}`, await act('answer', wrong[i % wrong.length].id, { at: b.id }));
          ok(`${CH}/${b.id}: an unknown answer id is refused`, (await act('answer', 'nope', { at: b.id })).j.error === 'wrong');
          await step(`${CH}/${b.id}: show the answer`, await act('answer', '_reveal', { at: b.id }));
          ok(`${CH}/${b.id}: revealed, 0 points, story goes on`, st.ep[CH].q[b.id].revealed && st.ep[CH].q[b.id].pts === 0 && beat().id !== b.id); seen.reveal = true;
        } else { await step(`${CH}/${b.id}: right first time`, await act('answer', right.id, { at: b.id })); ok(`${CH}/${b.id}: 3 points`, st.ep[CH].q[b.id].pts === 3); pts += 3; }
      } else if (b.kind === 'type') {
        const a = b.accept[b.accept.length > 1 ? 1 : 0];
        const r0 = await step(`${CH}/${b.id}: a wrong word`, await act('answer', 'xyzzy', { at: b.id }));
        ok(`${CH}/${b.id}: wrong word → right:false`, r0.j.right === false);
        await step(`${CH}/${b.id}: typed answer in capitals with spaces`, await act('answer', '  ' + a.toUpperCase() + ' ', { at: b.id }));
        ok(`${CH}/${b.id}: 2 points (one try)`, st.ep[CH].q[b.id].pts === 2); pts += 2; seen.type = true;
      } else if (b.kind === 'order') {
        ok(`${CH}/${b.id}: items not shown in the right order`, b.items.map((x) => x.id).join() !== b.answer.join());
        const r = await step(`${CH}/${b.id}: shown order`, await act('answer', b.items.map((x) => x.id).join(','), { at: b.id }));
        ok(`${CH}/${b.id}: shown order is wrong`, r.j.right === false);
        await step(`${CH}/${b.id}: right order`, await act('answer', b.answer.join(','), { at: b.id }));
        ok(`${CH}/${b.id}: 2 points (one try)`, st.ep[CH].q[b.id].pts === 2); pts += 2; seen.order = true;
      } else if (b.kind === 'timed') {
        ok(`${CH}/${b.id}: unknown option refused`, (await act('decide', 'xyz', { at: b.id })).j.error === 'wrong');
        ok(`${CH}/${b.id}: answer act refused on a decision`, (await act('answer', b.timeout, { at: b.id })).j.error === 'wrong');
        const late = ci % 2 === 0, pickId = late ? b.timeout : b.opts.find((o) => o.id !== b.timeout).id;
        await step(`${CH}/${b.id}: ${late ? 'time ran out → default' : 'chosen'} ${pickId}`, await act('decide', pickId, { at: b.id, late }));
        ok(`${CH}/${b.id}: choice recorded${late ? ' as late' : ''}`, st.ep[CH].choice[b.id] === pickId && (st.ep[CH].late || []).includes(b.id) === late);
        ok(`${CH}/${b.id}: flags of the choice`, Object.keys(b.opts.find((o) => o.id === pickId).fx.flags || {}).every((k) => st.flags[k]));
        if (late) seen.late = true; else seen.chosen = true;
      } else if (b.kind === 'recap') {
        ok(`${CH}: recap is not a task`, (await act('answer', 'x', { at: b.id })).j.error === 'wrong');
        await step(`${CH}: finish`, await act('finish', '', { at: b.id })); ended = true; break;
      } else { ok(`${CH}: unknown beat kind ${b.kind}`, false); break; }
    }
    total += pts;
    const e = st.ep[CH];
    ok(`${CH}: played to the end`, ended && e.done === true, guard);
    ok(`${CH}: points ${pts}, life total ${total}`, e.pts === pts && st.pts === total, `${e.pts} / ${st.pts}`);
    ok(`${CH}: hook flag set`, st.flags['hook_' + CH] === true);
    { const r = await act('next', '', {}); ok(`${CH}: a done chapter refuses more actions`, r.r.status === 409 && ['done', 'session'].includes(r.j.error), JSON.stringify(r.j).slice(0, 100)); }
    const runs = sql(`SELECT status FROM arcade_runs WHERE user_id = '${uid}' AND game = 'last60' AND chapter = '${CH}' ORDER BY updated DESC LIMIT 1`);
    ok(`${CH}: session completed`, runs.length && runs[0].status === 'completed', JSON.stringify(runs));
  }
  ok('every path was played (wrong+hint, reveal, type, order, late default, chosen, explore, close-up)', Object.values(seen).every(Boolean) || CHS.length < 2, JSON.stringify(seen));
  // the steps of a chapter stand together in one row
  const logs = sql(`SELECT COUNT(*) AS n FROM l60_log l, json_each(l.delta) WHERE l.user_id = '${uid}'`)[0].n;
  ok('every action is in the last60 log', logs > 15 * CHS.length, logs);
  ok('nothing written to the German Life log for these chapters', sql(`SELECT COUNT(*) AS n FROM life_log WHERE user_id = '${uid}' AND ep LIKE 'c%'`)[0].n === 0);
  const H1 = (await A('/api/me/arcade/life?game=germanlife')).j;
  ok('German Life life unchanged', JSON.stringify(H1.state) === glBefore && H1.ver === glVer);
  const H2 = (await A('/api/me/arcade/life?game=last60')).j;
  ok('home shows the finished chapters and the points', H2.state && CHS.every((c) => H2.state.ep[c].done) && H2.state.pts === total);
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
