// TEST 4 – Arcade (local copy). Two parts:
// A. A paying student in the browser: the arcade is closed while the flag is off; after the (local) switch-on the
//    daily learning mission gates play; then the hub, each game's entry, start, save & exit, continue, restart, and
//    the run history and points the server keeps. The local arcade settings are restored at the end.
// B. Every game and every stage, played by the existing deep tests as the staff preview account (they are executed here,
//    their logs are the evidence): last60 all 35 chapters (API) + chapter 1/2 in the browser, LIE OR DIE 35 stages (API)
//    + stage 1 in the browser, BUILD YOUR GERMAN LIFE every episode test (s01e02 … s07e05) + S01E01 in the browser.
// Screens of the games show paid media: they go to qa/evidence-private/.
const { suite, sql, student, login, http, BASE, ENV_NAME, ADMIN_PW, ROOT } = require('../lib/h');
const { spawnSync } = require('child_process'); const fs = require('fs'), path = require('path');
if (ENV_NAME !== 'local') { console.log('TEST 4 changes local arcade settings: local copy only'); process.exit(2); }
const day = new Date().toISOString().slice(0, 10);
// a paying student is asked «this costs one session – start?» before a new run: answer it like a student would
const yes = async (p) => { const b = await p.waitForSelector('.ov[role=dialog] [data-v="1"]', { timeout: 5000 }).catch(() => null); if (b) await b.click(); return !!b; };

(async () => {
  // T4_PART=student (part A only) | deep (part B only) | all (default); each part has its own evidence folder when split
  const PART = process.env.T4_PART || 'all';
  const S = await suite(PART === 'all' ? 't4_arcade' : `t4_arcade_${PART}`, { title: `TEST 4 – Arcade (every game and stage)${PART === 'all' ? '' : ' – part ' + PART}` }).start();
  sql('DELETE FROM hits');
  const admin = http(); await admin.call('/api/admin/login', { password: ADMIN_PW });
  const before = (sql("SELECT value FROM settings WHERE key = 'arcade'")[0] || {}).value || null;
  const setArc = async (v) => { const r = await admin.call('/api/admin/settings', { arcade: v }, 'PUT'); if (!(r.j && r.j.ok)) throw new Error('settings ' + r.t.slice(0, 160)); };
  if (PART !== "deep") try {
    await setArc({ enabled: false });
    const st = await student('t4', { enrol: ['A1', 'A2', 'B1', 'B2'], pkg: 'komplett' });
    const A = await S.person('student', 'desktop', { keep: true }), p = A.page;
    await S.step(A, 'arcade closed while the feature flag is off (student)', async () => {
      await login(A, st.email, st.password); const j = await p.evaluate(() => fetch('/api/me/arcade').then((r) => r.json()));
      await p.goto(BASE + '/arcade/'); await p.waitForTimeout(1500);
      return (j.arcade && j.arcade.open === false && !(await p.$('[data-play]'))) || JSON.stringify(j.arcade).slice(0, 160);
    }, { at: '/arcade/ (flag off)' });
    await setArc({ enabled: true, staff_only: false });
    let A0 = null;
    await S.step(A, 'flag on: the hub shows the games of the plan', async () => {
      A0 = (await p.evaluate(() => fetch('/api/me/arcade').then((r) => r.json()))).arcade;
      await p.goto(BASE + '/arcade/'); await p.waitForSelector('.games', { timeout: 15000 });
      return (A0.open && A0.games.length > 0) || JSON.stringify(A0).slice(0, 200);
    }, { at: '/arcade/', private: true });
    await S.step(A, 'mission not done: a start is refused with the reason, no session used', async () => {
      const r = await p.evaluate(() => fetch('/api/me/arcade/start', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ game: 'last60', chapter: 'c1', idem: 'qa-' + Date.now() }) }).then(async (x) => ({ s: x.status, j: await x.json() })));
      return (r.s === 403 && /mission/.test(r.j.error)) || (A0.paid === false ? { skip: 'plan without paid arcade' } : JSON.stringify(r));
    });
    await S.step(A, 'learning mission done (3 learning activities today) → play opens', async () => {
      await p.evaluate((d) => fetch('/api/me/learn', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ data: { goal: 3, days: { [d]: 3 } } }) }), day);
      const j = (await p.evaluate(() => fetch('/api/me/arcade').then((r) => r.json()))).arcade; return (j.mission ? j.mission.done !== false : true) && j.left > 0 || JSON.stringify(j).slice(0, 200);
    });
    if ((A0.games || []).includes('last60')) {
      await S.step(A, 'last60 chapter 1: start, level choice, first scene', async () => {
        await p.goto(BASE + '/arcade/'); await p.waitForSelector('[data-play="last60/c1"]', { timeout: 15000 });
        // «Später» first: nothing starts and no session is used
        const left0 = (await p.evaluate(() => fetch('/api/me/arcade').then((r) => r.json()))).arcade.left;
        await p.click('[data-play="last60/c1"]'); const no = await p.waitForSelector('.ov[role=dialog] [data-v="0"]', { timeout: 5000 }).catch(() => null);
        if (!no) return 'no «costs one session» question before a new run'; await no.click(); await p.waitForTimeout(600);
        const left1 = (await p.evaluate(() => fetch('/api/me/arcade').then((r) => r.json()))).arcade.left; if (left1 !== left0 || (await p.$('.stage'))) return `«Später» used a session (${left0} → ${left1}) or started the game`;
        await p.click('[data-play="last60/c1"]'); await yes(p);
        await p.waitForSelector('.stage', { timeout: 15000 }); const lv = await p.waitForSelector('.ch [data-c="a"]', { timeout: 8000 }).catch(() => null); if (lv) await lv.click();
        await p.waitForTimeout(800); return true;
      }, { at: '/arcade/ last60 c1', private: true });
      await S.step(A, 'last60: save & exit → hub offers Continue → continue from the checkpoint', async () => {
        await p.click('#exitB'); await p.waitForSelector('.games', { timeout: 15000 }); const t = await p.textContent('[data-play="last60/c1"]');
        await p.click('[data-play="last60/c1"]'); if (await yes(p)) return 'continuing a saved run asked for a new session'; await p.waitForSelector('.stage', { timeout: 15000 }); await p.click('#exitB'); await p.waitForSelector('.games', { timeout: 15000 });
        return /Weiter|Continue|كمّل|Fortsetzen/i.test(t) || `button: ${t.trim()}`;
      }, { private: true });
    } else S.skip('last60 chapter 1 as a student', `not in this plan's games (${(A0.games || []).join(',')})`, '/arcade/ last60 c1');
    if ((A0.games || []).includes('lieordie')) {
      await S.step(A, 'LIE OR DIE: level map and stage 1 intro open', async () => {
        await p.goto(BASE + '/arcade/'); await p.waitForSelector('[data-lod]', { timeout: 15000 }); await p.click('[data-lod]');
        await p.waitForSelector('.ltile[data-s="s0101"]', { timeout: 15000 }); await p.click('.ltile[data-s="s0101"]'); await yes(p); await p.waitForSelector('.lintro button, .lstage', { timeout: 15000 }); return true;
      }, { at: '/arcade/ lieordie s0101', private: true });
    } else S.skip('LIE OR DIE as a student', 'not in this plan', '/arcade/ lieordie');
    if ((A0.games || []).includes('germanlife')) {
      await S.step(A, 'BUILD YOUR GERMAN LIFE: not released to students yet → card marked «soon», no play button; released → episode list', async () => {
        await p.goto(BASE + '/arcade/'); await p.waitForSelector('.games', { timeout: 15000 });
        const rel = ((A0.released || {}).germanlife || []).length, btn = await p.$('[data-life]');
        if (!rel) return (!btn && (await p.$$('.game.soon')).length >= 1) || `unreleased game: play button ${!!btn}, soon cards ${(await p.$$('.game.soon')).length}`;
        await btn.click(); await yes(p); await p.waitForTimeout(1500); return (await p.$$('.gep')).length > 0 || 'no episode list';
      }, { at: '/arcade/ germanlife', private: true });
    } else S.skip('BUILD YOUR GERMAN LIFE as a student', 'not in this plan', '/arcade/ germanlife');
    await S.step(A, 'run history and points are kept by the server', async () => {
      const j = (await p.evaluate(() => fetch('/api/me/arcade').then((r) => r.json()))).arcade; return (Array.isArray(j.runs) && j.runs.length >= 1) || `runs ${JSON.stringify(j.runs)}`;
    }, { at: 'GET /api/me/arcade' });
    await S.step(A, 'unreleased chapter (last60 c35) refused for a student', async () => {
      const r = await p.evaluate(() => fetch('/api/me/arcade/start', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ game: 'last60', chapter: 'c35', idem: 'qa-x-' + Date.now() }) }).then((x) => x.status));
      return r === 403 || `HTTP ${r}`;
    });
    const M = await S.person('student', 'phone');
    await S.step(M, 'phone: hub fits the screen, controls reachable', async () => {
      await login(M, st.email, st.password); await M.page.goto(BASE + '/arcade/'); await M.page.waitForSelector('.games', { timeout: 15000 });
      const over = await M.page.evaluate(() => document.documentElement.scrollWidth - innerWidth); return over <= 2 || `horizontal overflow ${over}px`;
    }, { at: '/arcade/ (phone)', private: true });
    await A.close(); await M.close();
  } finally {
    if (before) sql(`UPDATE settings SET value = '${before.replace(/'/g, "''")}' WHERE key = 'arcade'`); else sql("DELETE FROM settings WHERE key = 'arcade'");
  }
  // ---------- B. every game and stage: the deep tests, executed now
  const LOGS = path.join(S.EV, 'logs'); fs.mkdirSync(LOGS, { recursive: true });
  const env = { ...process.env, AXE: process.env.AXE || '' };
  const deep = [['l60_chapters.js', 'last60: all 35 chapters played through the API (every beat, checklist, ending)', 60], ['l60_play.js', 'last60 chapter 2 in the browser (desktop EN, phone AR), axe', 20],
    ['arcade_play.js', 'last60 chapter 1 in the browser to the debrief', 15], ['lod_all.js', 'LIE OR DIE: all 35 stages through the API', 15], ['lod_play.js', 'LIE OR DIE stage 1 in the browser (desktop + phone), axe', 20],
    ['life_play.js', 'GERMAN LIFE S01E01 in the browser (desktop + phone), axe', 20], ['life_api.js', 'GERMAN LIFE server rules', 10],
    ...fs.readdirSync(path.join(ROOT, '10_platform', 'tests')).filter((f) => /^life_s\d\de\d\d\.js$/.test(f)).sort().map((f) => [f, `GERMAN LIFE episode ${f.slice(5, 11).toUpperCase()} played through`, 10])];
  for (const [f, label, mins] of (PART === "student" ? [] : deep)) {
    await S.step(null, label, async () => {
      sql('DELETE FROM hits');
      const r = spawnSync('node', [`tests/${f}`], { cwd: path.join(ROOT, '10_platform'), env, encoding: 'utf8', timeout: mins * 60e3, maxBuffer: 64 << 20 });
      const out = (r.stdout || '') + (r.stderr || ''); fs.writeFileSync(path.join(LOGS, f.replace('.js', '.log')), out);
      const m = out.match(/(\d+) passed, (\d+) failed/g); const last = m ? m[m.length - 1] : '';
      const fails = out.split('\n').filter((l) => /^FAIL/.test(l)).slice(0, 3).join(' | ');
      if (r.error && r.error.code === 'ETIMEDOUT') return `timed out after ${mins} min`;
      return (/ 0 failed/.test(last) && r.status === 0) || `${last || 'no summary'} ${fails}`.slice(0, 300);
    }, { at: `deep: ${f}`, shots: false });
    S.results.at(-1).evidence = [path.relative(ROOT, path.join(LOGS, f.replace('.js', '.log')))];
  }
  const sum = await S.end(); process.exit(sum.failed ? 1 : 0);
})().catch((e) => { console.log('CRASH', e.stack); process.exit(1); });
