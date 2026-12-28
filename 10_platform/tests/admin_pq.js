// Admin on a phone (Pixel 7, and 360 px for PQ-30): recovery fixes PQ-26 (grading queue), PQ-27 (long e-mails), PQ-28 (placement scores),
// PQ-30 (opening a student's enrol form pushed the whole page sideways).
// Run from 10_platform (site on :8788). Creates a synthetic student with overdue homework and a trainer with a long
// e-mail address in the local database only.
const { chromium, devices } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..'), PW = process.env.ADMIN_PW || 'local-test-pass-123';
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const SH = process.env.SHOTS;
(async () => {
  sql('DELETE FROM hits');
  const b = await chromium.launch(), errs = [];
  try {
    const c = await b.newContext({ ...devices['Pixel 7'] }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
    await p.goto(L + '/admin/'); await p.fill('#pw', PW); await p.click('#lf button:not(#lts button)'); await p.waitForSelector('.kpi', { timeout: 20000 });
    const api = (u, m, d) => p.evaluate(([u, m, d]) => fetch(u, { method: m, headers: { 'content-type': 'application/json' }, body: d ? JSON.stringify(d) : undefined }).then((r) => r.json()), [u, m, d]);
    const ts = String(Date.now()).slice(-7);
    // a student enrolled long ago in A1, nothing handed in: all required homework is overdue
    const rc = await b.newContext(), rp = await rc.newPage(); await rp.goto(L + '/account/');
    const r = await rp.evaluate(([ts]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Queue', last_name: 'Late', phone: '0105' + ts, email: `queue${ts}@example.com`, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo' }) }).then((x) => x.json()), [ts]);
    await rc.close();
    const uid = sql(`SELECT id FROM users WHERE email = 'queue${ts}@example.com'`)[0].id;
    const en = await api('/api/admin/students', 'POST', { id: uid, action: 'enroll', levels: ['A1'], package: 'komplett', months: 1, sessions: 0, trainer_id: '' });
    sql(`UPDATE enrollments SET start = '2025-01-01T00:00:00.000Z' WHERE user_id = ${uid}`);
    ok('setup: late student enrolled', r.ok && en.ok, JSON.stringify([r, en]).slice(0, 160));
    // a trainer with a long e-mail address
    const em = `trainer.with.a.really.long.address.${ts}@example-training-center.com`;
    const tr = await api('/api/admin/trainers', 'POST', { name: 'Long Mail', email: em, password: 'secret12345', phone: '0106' + ts });
    ok('setup: trainer with a long e-mail', tr.ok, JSON.stringify(tr));

    // PQ-26 grading queue
    await p.evaluate(() => document.querySelector('.side button[data-v="queue"]').click()); await p.waitForFunction(() => document.body.textContent.includes('Queue Late'), null, { timeout: 15000 });   // wait for the student, not for the new markup, so the old page fails on the checks
    const q = await p.evaluate((name) => { const row = [...document.querySelectorAll('.odrow')].find((x) => x.textContent.includes(name)); if (!row) return null; row.querySelectorAll('details').forEach((d) => { d.open = true; });   // the list is folded, one tap opens it
      const ul = row.querySelector('ul.odl'); if (!ul) return { items: 0, titles: [], note: 'no list' }; const btn = row.querySelector('a.btn'), lr = ul.getBoundingClientRect(), br = btn ? btn.getBoundingClientRect() : null;
      return { items: ul.querySelectorAll('li').length, titles: [...ul.querySelectorAll('li')].map((x) => x.textContent), overlap: br ? !(br.bottom <= lr.top || br.top >= lr.bottom || br.right <= lr.left || br.left >= lr.right) : false,
        btnH: br ? br.height : 0, below: br ? br.top >= lr.bottom - 0.5 : false, inside: [...ul.querySelectorAll('li')].every((li) => { const r = li.getBoundingClientRect(); return r.left >= lr.left - 0.5 && r.right <= lr.right + 0.5; }), sx: Math.max(document.documentElement.scrollWidth, innerWidth) - visualViewport.width }; }, 'Queue');
    const want = ((await api('/api/admin/queue', 'GET')).overdue.find((o) => o.id === uid) || {}).overdue || [];
    ok('PQ-26: each overdue homework is its own list item (exactly the server\'s overdue list)', q && want.length >= 2 && q.items === want.length && JSON.stringify(q.titles) === JSON.stringify(want), `${q && q.items} items, server ${want.length}`);
    ok('PQ-26: the remind button sits under the list (not beside or over it), items stay inside the card, ≥ 44 px, nothing scrolls sideways', q && !q.overlap && q.below && q.inside && q.btnH >= 44 && q.sx <= 1, JSON.stringify({ ...q, titles: undefined }));
    if (SH) await p.screenshot({ path: SH + '/admin_queue.png', fullPage: false });

    // PQ-27 trainers: the long e-mail only breaks before «@» or a dot
    await p.evaluate(() => document.querySelector('.side button[data-v="trainers"]').click()); await p.waitForFunction((em) => document.body.textContent.includes(em), em, { timeout: 15000 });
    const m = await p.evaluate((em) => { const td = [...document.querySelectorAll('td')].find((x) => x.textContent === em); if (!td) return null;
      const parts = [...td.childNodes].filter((n) => n.nodeType === 3); const split = parts.filter((n) => { const rg = document.createRange(); rg.selectNodeContents(n); return new Set([...rg.getClientRects()].map((x) => Math.round(x.top))).size > 1; }).map((n) => n.textContent);
      return { parts: parts.length, split, wbr: td.querySelectorAll('wbr').length }; }, em);
    ok('PQ-27: the long e-mail breaks only before «@» or a dot, or after a hyphen (no piece split across lines)', m && m.wbr >= 5 && !m.split.length, JSON.stringify(m));
    if (SH) await p.screenshot({ path: SH + '/admin_trainers.png' });

    // PQ-28 placement review: a test whose parts are not graded yet shows a plain note, not «G -% · L -%»
    sql(`INSERT INTO leads (created, name, phone, level, scores) VALUES ('${new Date().toISOString()}', 'PQ28 Pending ${ts}', '0107${ts}', 'A2', '{"label":"A2","start":"A2.1","Grammatik":70}')`);
    sql(`INSERT INTO leads (created, name, phone, level, scores) VALUES ('${new Date().toISOString()}', 'PQ28 None ${ts}', '0108${ts}', 'A1', '{"label":"A1","start":"A1.1"}')`);
    await p.evaluate(() => document.querySelector('.side button[data-v="placements"]').click());
    // leads without an account are filed under "anon"; the default filter shows only "pending" (with an account), so pick "all" like an admin would
    await p.waitForSelector('#plf'); await p.selectOption('#plf', 'all');
    await p.waitForFunction((t) => [...document.querySelectorAll('#plList .pkE:not(.hide)')].some((e) => e.innerText.includes('PQ28 None ' + t)), ts, { timeout: 15000 });
    const pl = await p.evaluate((t) => { const row = (n) => { const r = [...document.querySelectorAll('#plList .pkE')].find((x) => x.innerText.includes(n + ' ' + t)); return r ? r.innerText : ''; }; return { part: row('PQ28 Pending'), none: row('PQ28 None') }; }, ts);
    ok('PQ-28: a partly graded test shows only the graded part', /G 70%/.test(pl.part) && !/-%/.test(pl.part), pl.part.replace(/\s+/g, ' ').slice(0, 160));
    ok('PQ-28: an ungraded test says «not graded yet», no «-%» placeholders', /لسه ما اتصححش/.test(pl.none) && !/-%/.test(pl.none), pl.none.replace(/\s+/g, ' ').slice(0, 160));
    ok('placement rows: no empty «· ·» separators when a lead has no e-mail, country or goal', !/·\s*·/.test(pl.part + pl.none), (pl.none.match(/[^\n]*·\s*·[^\n]*/) || [''])[0].slice(0, 120));
    if (SH) await p.screenshot({ path: SH + '/admin_placements.png' });
    sql(`DELETE FROM leads WHERE name IN ('PQ28 Pending ${ts}', 'PQ28 None ${ts}')`);
    // PQ-30 enrol form: on phones each table cell is a two-column grid; the form inside must not push the page sideways
    for (const [dn, dev] of [['Pixel 7', devices['Pixel 7']], ['360 px', { viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }]]) {
      const C = await b.newContext({ ...dev }), q = await C.newPage(), VW = dev.viewport.width; q.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
      await q.goto(L + '/admin/'); await q.fill('#pw', PW); await q.click('#lf button:not(#lts button)'); await q.waitForSelector('.kpi', { timeout: 20000 });
      await q.evaluate(() => document.querySelector('.side button[data-v="students"]').click());
      await q.fill('#flt', 'queue' + ts); await q.waitForTimeout(400);
      const sum = q.locator('#stT tr:not(.hide) details > summary').first(); await sum.click(); await q.locator('#stT details[open]').first().scrollIntoViewIfNeeded();
      const m = await q.evaluate((VW) => { const d = document.querySelector('#stT details[open]'); const out = [...document.querySelectorAll('body *')].filter((e) => (!e.checkVisibility || e.checkVisibility({ visibilityProperty: true })) && e.getBoundingClientRect().width && (e.getBoundingClientRect().right > VW + 1 || e.getBoundingClientRect().left < -1)).map((e) => e.tagName + (e.id ? '#' + e.id : '') + '.' + e.className);
        const btn = d.querySelector('[data-enroll]').getBoundingClientRect(); return { sx: document.documentElement.scrollWidth - VW, out: out.slice(0, 4), btn: [Math.round(btn.left), Math.round(btn.right), Math.round(btn.height)], open: !!d }; }, VW);
      ok(`PQ-30 (${dn}): the open enrol form fits the screen, nothing scrolls sideways, «save» reachable`, m.open && m.sx <= 1 && !m.out.length && m.btn[0] >= 0 && m.btn[1] <= VW && m.btn[2] >= 43.5, JSON.stringify(m));
      if (SH) await q.screenshot({ path: SH + `/admin_enrol_${VW}.png` });
      await C.close();
    }
    ok('no script errors', !errs.length, errs.slice(0, 3).join(' | '));
    sql(`UPDATE users SET status = 'blocked' WHERE id = ${uid}`);   // keep the synthetic late student out of other tests' queues
  } catch (e) { ok('ERROR ' + e.message, false); }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
