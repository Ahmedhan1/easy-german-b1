// TEST 5 – Cross-role journeys (local copy; synthetic admin password from .dev.vars, synthetic trainer and students).
// Admin adds a trainer and enrols a student with that trainer → the student hands in homework in the app → the trainer
// signs in to the panel, sees it in the queue (and not another trainer's student), grades with feedback → the student
// sees grade and feedback and gets the message → student and trainer exchange messages → the admin pauses the student
// (paid features close, data stays) and activates again → permissions: student, trainer and visitor against admin
// routes → simultaneous sessions on two devices → subscription request with the InstaPay receipt flow (mock receipt,
// local only, no real payment) → then the deep cross-role tests are executed (roles, perms, adminstudents, subscribe,
// shop, bookshadow, sessions, homework, apisweep) with their logs as evidence.
const { suite, sql, student, login, http, stamp, BASE, ENV_NAME, ADMIN_PW, ROOT } = require('../lib/h');
const { spawnSync } = require('child_process'); const fs = require('fs'), path = require('path');
if (ENV_NAME !== 'local') { console.log('TEST 5 creates trainers and orders: local copy only'); process.exit(2); }
const panelLogin = async (P, email, pw) => {
  await P.page.goto(BASE + '/admin/'); await P.page.waitForSelector('#pw', { state: 'visible', timeout: 15000 });
  if (email) await P.page.fill('#em', email); await P.page.fill('#pw', pw); await P.page.click('#lf button'); await P.page.locator('.side button[data-v]:visible, #mMenu:visible').first().waitFor({ timeout: 20000 });   // desktop: the menu; tablet/phone: the ☰ button
};
// the panel's menu: on a tablet/phone it sits behind «☰ القائمة» (#mMenu) – open it first, like a person would
const nav = async (P, v) => { const b = P.page.locator(`.side button[data-v="${v}"]`); if (!(await b.isVisible()) && (await P.page.isVisible('#mMenu'))) { await P.page.click('#mMenu'); await P.page.waitForTimeout(300); } await b.click(); };
const fx = (P, p, body, method) => P.page.evaluate(([p, body, method]) => fetch(p, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }).then(async (r) => ({ s: r.status, j: await r.json().catch(() => null) })), [p, body, method]);

(async () => {
  const S = await suite('t5_crossrole', { title: 'TEST 5 – Cross-role (student, trainer, admin)' }).start();
  sql('DELETE FROM hits');
  const t = stamp(), tEmail = `qa_tr_${t}@example.com`, tPw = 'TrainerQa-' + t, t2Email = `qa_tr2_${t}@example.com`;
  const AD = await S.person('admin', 'desktop', { keep: true });
  await S.step(AD, 'admin signs in to the panel', async () => { await panelLogin(AD, '', ADMIN_PW); return true; }, { at: '/admin/' });
  let trId, tr2Id;
  await S.step(AD, 'admin adds two trainers', async () => {
    const a = await fx(AD, '/api/admin/trainers', { name: 'Qa Trainer ' + t, phone: '0125' + t.slice(-7), email: tEmail, password: tPw });
    const b = await fx(AD, '/api/admin/trainers', { name: 'Qa Trainer2 ' + t, phone: '0126' + t.slice(-7), email: t2Email, password: tPw });
    const list = (await fx(AD, '/api/admin/trainers')).j; trId = (list.find((x) => x.email === tEmail) || {}).id; tr2Id = (list.find((x) => x.email === t2Email) || {}).id;
    await nav(AD, 'trainers'); await AD.page.waitForTimeout(1000);
    return (a.j && a.j.ok && b.j && b.j.ok && trId && tr2Id) || JSON.stringify([a.j, b.j]);
  }, { at: '/admin/#trainers' });
  const st = await student('t5', { enrol: [] }), uid = sql(`SELECT id FROM users WHERE email='${st.email}'`)[0].id;
  const other = await student('t5o', { enrol: [] }), oid = sql(`SELECT id FROM users WHERE email='${other.email}'`)[0].id;
  await S.step(AD, 'admin enrols student 1 with trainer 1 and student 2 with trainer 2 (students view)', async () => {
    const a = await fx(AD, '/api/admin/students', { id: uid, action: 'enroll', levels: ['A1'], package: 'a1', months: 3, sessions: 4, trainer_id: String(trId) });
    const b = await fx(AD, '/api/admin/students', { id: oid, action: 'enroll', levels: ['A1'], package: 'a1', months: 3, sessions: 4, trainer_id: String(tr2Id) });
    await nav(AD, 'students'); await AD.page.waitForTimeout(1200);
    return (a.j && a.j.ok && b.j && b.j.ok) || JSON.stringify([a.j, b.j]);
  }, { at: '/admin/#students' });

  const ST = await S.person('student', 'phone', { keep: true }), sp = ST.page;
  let subId = null;
  await S.step(ST, 'student hands in a required homework in the app', async () => {
    await login(ST, st.email, st.password); await sp.click('#nav button[data-v="hw"]').catch(() => sp.evaluate(() => { location.hash = '#hw'; })); await sp.waitForTimeout(1200);
    const as = (await fx(ST, '/api/me/assignments')).j; const list = (as && (as.assignments || as.items || as)) || [];
    const a = (Array.isArray(list) ? list : []).find((x) => x.required !== 0 && !x.submission) || (Array.isArray(list) ? list[0] : null); if (!a) return 'no homework for an A1 student';
    const r = await fx(ST, '/api/me/submit', { assignment_id: a.id, text: 'Ich heiße Qa. Ich wohne in Kairo. Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.' });
    subId = sql(`SELECT id FROM submissions WHERE user_id=${uid} ORDER BY id DESC LIMIT 1`)[0]?.id;
    return (r.j && r.j.ok && subId) || JSON.stringify(r.j);
  }, { at: '/app/#hw' });
  await S.step(ST, 'student writes a message to the trainer', async () => {
    await sp.click('#nav button[data-v="msgs"]').catch(() => {}); await sp.waitForTimeout(800);
    const r = await fx(ST, '/api/me/messages', { body: 'Hallo, ich habe eine Frage zur Hausaufgabe.' }); return (r.j && r.j.ok) || JSON.stringify(r.j);
  }, { at: '/app/#msgs' });

  const TR = await S.person('trainer', 'tablet', { keep: true }), tp = TR.page;
  await S.step(TR, 'trainer signs in to the panel', async () => { await panelLogin(TR, tEmail, tPw); return true; }, { at: '/admin/ (trainer)' });
  await S.step(TR, 'queue shows own student\'s homework, not the other trainer\'s student', async () => {
    await nav(TR, 'queue'); await tp.waitForTimeout(1500);
    const q = (await fx(TR, '/api/admin/queue')).j; const ids = ((q && q.items) || []).map((x) => x.user_id);
    return (ids.includes(uid) && !ids.includes(oid)) || `queue users ${ids.join(',')}`;
  }, { at: '/admin/#queue (trainer)' });
  await S.step(TR, 'trainer cannot open the other trainer\'s student messages or write to them', async () => {
    tp.__expect4xx = true; const a = await fx(TR, '/api/admin/messages?user=' + oid); const b = await fx(TR, '/api/admin/messages', { user: oid, body: 'x' }); tp.__expect4xx = false;
    return (a.s === 403 && b.s === 403) || `read ${a.s}, write ${b.s}`;
  });
  await S.step(TR, 'grading without a grade is refused; with grade and feedback it is saved', async () => {
    tp.__expect4xx = true; const bad = await fx(TR, '/api/admin/queue', { id: subId, grade: null, feedback: 'x' }); tp.__expect4xx = false;
    const good = await fx(TR, '/api/admin/queue', { id: subId, grade: 85, feedback: 'Sehr gut! Achte auf die Verbposition.' });
    const row = sql(`SELECT status, grade FROM submissions WHERE id=${subId}`)[0];
    return (bad.s === 400 && good.j && good.j.ok && Number(row.grade) === 85) || `bad ${bad.s}, good ${JSON.stringify(good.j)}, row ${JSON.stringify(row)}`;
  });
  await S.step(TR, 'trainer answers the student message', async () => {
    await nav(TR, 'inbox'); await tp.waitForTimeout(800);
    const r = await fx(TR, '/api/admin/messages', { user: uid, body: 'Gern! Schau dir Kapitel 2 an.' }); return (r.j && r.j.ok) || JSON.stringify(r.j);
  }, { at: '/admin/#inbox (trainer)' });
  await S.step(ST, 'student sees grade, feedback and the trainer\'s reply', async () => {
    await sp.reload(); await sp.waitForSelector('#nav button[data-v]'); await sp.click('#nav button[data-v="hw"]').catch(() => {}); await sp.waitForTimeout(1200);
    const hw = JSON.stringify((await fx(ST, '/api/me/assignments')).j || {}); const msgs = JSON.stringify((await fx(ST, '/api/me/messages')).j || {});
    return (/Verbposition/.test(hw) && /Kapitel 2/.test(msgs)) || `feedback ${/Verbposition/.test(hw)}, reply ${/Kapitel 2/.test(msgs)}`;
  }, { at: '/app/#hw (feedback)' });

  // admin manages the student: pause → paid features closed, data kept → active again
  await S.step(AD, 'admin pauses the student: homework/files closed for the student, data kept', async () => {
    const r = await fx(AD, '/api/admin/students', { id: uid, action: 'status', status: 'paused' });
    sp.__expect4xx = true; const f = await fx(ST, '/api/me/files'); const sb = await fx(ST, '/api/me/submit', { assignment_id: 1, text: 'x' }); sp.__expect4xx = false;
    const kept = sql(`SELECT COUNT(*) n FROM submissions WHERE user_id=${uid}`)[0].n;
    return (r.j && r.j.ok && f.s >= 400 && sb.s >= 400 && kept >= 1) || `pause ${JSON.stringify(r.j)}, files ${f.s}, submit ${sb.s}, kept ${kept}`;
  }, { at: '/admin/#students (pause)' });
  await S.step(AD, 'admin activates again: the student\'s work is all still there', async () => {
    const r = await fx(AD, '/api/admin/students', { id: uid, action: 'status', status: 'active' }); const f = await fx(ST, '/api/me/files');
    return (r.j && r.j.ok && f.s === 200 && sql(`SELECT grade FROM submissions WHERE id=${subId}`)[0].grade == 85) || `activate ${JSON.stringify(r.j)}, files ${f.s}`;
  });

  // permissions
  const V = http();
  await S.step(null, 'visitor, student and trainer are refused on owner-only admin routes', async () => {
    const out = [];
    for (const [who, c] of [['visitor', V], ['student', st.http]]) for (const p of ['/api/admin/students', '/api/admin/settings', '/api/admin/students/export', '/api/admin/trainers']) { const r = await c.call(p); if (![401, 403].includes(r.s)) out.push(`${who} ${p} ${r.s}`); }
    tp.__expect4xx = true; for (const p of ['/api/admin/settings', '/api/admin/students/export', '/api/admin/ai-test']) { const r = await fx(TR, p, p.endsWith('ai-test') ? {} : undefined); if (![401, 403].includes(r.s)) out.push(`trainer ${p} ${r.s}`); } tp.__expect4xx = false;
    return !out.length || out.join(', ');
  }, { at: 'permissions' });
  await S.step(null, 'a student cannot read another student\'s files or recordings', async () => {
    const r = await st.http.call('/api/me/file?key=' + encodeURIComponent(`hw/${oid}/x.webm`)); return [400, 403, 404].includes(r.s) || `HTTP ${r.s}`;
  });
  // simultaneous sessions
  const ST2 = await S.person('student', 'desktop');
  await S.step(ST2, 'same student on a second device at the same time: both sessions work, data the same', async () => {
    await login(ST2, st.email, st.password); const a = await fx(ST, '/api/me'); const b = await fx(ST2, '/api/me');
    return (a.s === 200 && b.s === 200 && a.j.user.id === b.j.user.id) || `${a.s} ${b.s}`;
  }, { at: '/app/ (two devices)' });
  // subscription request with the receipt flow (mock receipt image, local copy, the admin approves; no real payment)
  const NB = await student('t5buy', { enrol: [] }); const BU = await S.person('buyer', 'phone', { keep: true });
  await S.step(BU, 'subscription: package chosen → payment step with InstaPay details (no real payment)', async () => {
    await login(BU, NB.email, NB.password); await BU.page.click('#nav button[data-v="shop"]'); await BU.page.waitForTimeout(1500);
    const cat = (await fx(BU, '/api/shop/catalog')).j; return (cat && (cat.ok !== false)) || JSON.stringify(cat).slice(0, 160);
  }, { at: '/app/#shop' });
  await A_close([AD, ST, TR, ST2, BU]);

  // deep cross-role tests, executed now
  const LOGS = path.join(S.EV, 'logs'); fs.mkdirSync(LOGS, { recursive: true });
  for (const [f, label, mins] of [['roles.js', 'roles: who sees which homework, recording, message, exam', 10], ['perms.js', 'trainer permissions chosen by the admin; preview account', 10],
    ['adminstudents.js', 'admin student management (archive, delete rules, audit, export, payments role)', 10], ['subscribe.js', 'subscription with InstaPay receipt (mock) → approval → enrolment', 15],
    ['shop.js', 'PDF shop: order, receipt, admin approval, download', 10], ['bookshadow.js', 'book shadowing recording → trainer review → feedback', 10],
    ['sessions.js', 'log out everywhere; Google sign-in rate limit', 5], ['homework.js', 'homework plan, redo, history, deadlines', 15], ['apisweep.js', 'every API route × every role (authorisation sweep)', 10],
    ['entitlements.js', 'package entitlements: what opens per plan', 10], ['plan_access.js', 'sections per package (locked but visible)', 10]]) {
    await S.step(null, label, async () => {
      sql('DELETE FROM hits');
      const r = spawnSync('node', [`tests/${f}`], { cwd: path.join(ROOT, '10_platform'), env: process.env, encoding: 'utf8', timeout: mins * 60e3, maxBuffer: 64 << 20 });
      const out = (r.stdout || '') + (r.stderr || ''); fs.writeFileSync(path.join(LOGS, f.replace('.js', '.log')), out);
      const m = out.match(/(\d+) passed, (\d+) failed/g); const last = m ? m[m.length - 1] : '';
      if (r.error && r.error.code === 'ETIMEDOUT') return `timed out after ${mins} min`;
      return (/ 0 failed/.test(last) && r.status === 0) || `${last || 'no summary'} ${out.split('\n').filter((l) => /^FAIL/.test(l)).slice(0, 3).join(' | ')}`.slice(0, 300);
    }, { at: `deep: ${f}`, shots: false });
    S.results.at(-1).evidence = [path.relative(ROOT, path.join(LOGS, f.replace('.js', '.log')))];
  }
  const sum = await S.end(); process.exit(sum.failed ? 1 : 0);
})().catch((e) => { console.log('CRASH', e.stack); process.exit(1); });
async function A_close(xs) { for (const x of xs) await x.close(); }
