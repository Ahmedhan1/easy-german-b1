// Run from 10_platform: node tests/homework.js  (site on :8788)
// Homework by level and week: the weekly plan (reading, listening, writing with model answer, speaking, mock exam) for an
// enrolled A1 student; weeks with progress, skill filter, «open the exercise», practice done at once, required work to the
// trainer, model answer only after handing in, «redo» with feedback, new version, history, review, deadlines/late,
// only required homework counts for the level exam, the editor keeps week/model on a partial edit. Phone size.
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
(async () => {
  sql("DELETE FROM hits"); sql("UPDATE submissions SET status = 'reviewed' WHERE status = 'submitted'");   // local test data only: the queue lists the 200 oldest
  const b = await chromium.launch(), errs = [];
  try {
    const A = await b.newContext({ viewport: { width: 1366, height: 900 } }), ap = await A.newPage(); ap.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('admin: ' + e.message));
    await ap.goto(L + '/admin/'); await ap.fill('#pw', 'local-test-pass-123'); await ap.click('#lf button'); await ap.waitForSelector('.kpi');
    const adm = (path, body) => ap.evaluate(([path, body]) => fetch('/api/admin/' + path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}).then(async (r) => ({ s: r.status, ...(await r.json().then((j) => (Array.isArray(j) ? { list: j } : j))) })), [path, body]);
    const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push('student: ' + e.message));
    const ts = String(Date.now()).slice(-7), email = `hw${ts}@example.com`;
    await p.goto(L + '/account/');
    await p.evaluate(([ts, email]) => fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ first_name: 'Hana', last_name: 'Work', phone: '0108' + ts, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1995-01-01', birth_place: 'Cairo', lang: 'en' }) }).then((r) => r.json()), [ts, email]);
    const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    const en = await adm('students', { id: uid, action: 'enroll', levels: ['A1'], package: 'a1', months: 2, sessions: 0, trainer_id: '' }); if (!en.ok) throw new Error('enroll ' + JSON.stringify(en));
    const me = () => p.evaluate(() => fetch('/api/me/assignments').then((r) => r.json()));
    let r = await me();
    const plan = r.items.filter((a) => a.ref);
    ok('weekly plan for A1: 8 weeks, reading/listening/writing/speaking each week + mock exam', r.week === 1 && new Set(plan.map((a) => a.week)).size === 8 && ['lesen', 'hoeren', 'schreiben', 'sprechen', 'pruefung'].every((k) => plan.some((a) => a.skill === k)), `week ${r.week}, ${plan.length} items`);
    ok('writing and speaking are required, reading/listening practice', plan.filter((a) => a.skill === 'schreiben' || a.skill === 'sprechen').every((a) => a.required === 1) && plan.filter((a) => a.skill === 'lesen' || a.skill === 'hoeren').every((a) => a.required === 0));
    const w1 = plan.find((a) => a.week === 1 && a.skill === 'schreiben'), l1 = plan.find((a) => a.week === 1 && a.skill === 'lesen');
    ok('model answer hidden before handing in', w1.has_model && w1.model === null);
    ok('deadline: week 1 = start + 7 days', Math.abs(Date.parse(w1.due) - Date.now() - 7 * 864e5) < 864e5);
    // dashboard: this week + first-week guide
    await p.goto(L + '/app/?lang=en#home'); await p.reload(); await p.waitForSelector('#weekCard', { timeout: 20000 });
    const wc = await p.textContent('#weekCard');
    ok('dashboard: «This week · Week 1 of 8», the week\'s homework with deadlines and the next step', /Week 1 of 8/.test(wc) && (await p.$$('#weekCard li')).length >= 4 && /Next step/.test(wc) && /Due/.test(wc), wc.slice(0, 120));
    ok('dashboard: first-week guide', !!(await p.$('#onbCard')));
    await p.click('#onbOk'); await p.reload(); await p.waitForSelector('#weekCard'); ok('guide stays closed after a reload', !(await p.$('#onbCard')));
    ok('dashboard on the phone: no horizontal overflow', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    // the page
    await p.goto(L + '/app/?lang=en#hw'); await p.reload(); await p.waitForSelector('#wk1', { timeout: 20000 });
    ok('page: weeks with «This week» open and a progress bar', await p.$eval('#wk1', (d) => d.open && /This week/.test(d.querySelector('summary').innerText)) && !(await p.$eval('#wk5', (d) => d.open)));
    await p.click('[data-hsk="schreiben"]'); await p.waitForTimeout(600);
    const sk = await p.$$eval('.hw > small.muted', (x) => x.map((e) => e.textContent));
    ok('skill filter: only writing', sk.length >= 8 && sk.every((t) => /Writing/.test(t)), sk.length + ' ' + sk.filter((t) => !/Writing/.test(t)).join(' / '));
    await p.click('[data-hsk=""]'); await p.waitForTimeout(600);
    await p.click(`#a${l1.id} [data-lgo]`); await p.waitForTimeout(1500);
    ok('«Open the exercise» opens the reading text in the app', /Lina|Kairo/.test(await p.textContent('#view')));
    ok('phone: no horizontal overflow', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    // hand in: practice is done at once
    const sub = (id, text) => p.evaluate(([id, text]) => fetch('/api/me/submit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ assignment_id: id, text }) }).then((r) => r.json()), [id, text]);
    await sub(l1.id, 'Lina wohnt in Kairo. Sie arbeitet in einem Büro. Sie lernt Deutsch.');
    // writing through the page
    await p.goto(L + '/app/?lang=en#hw'); await p.reload(); await p.waitForSelector(`#a${w1.id} [data-t]`);
    await p.fill(`#a${w1.id} textarea[data-t]`, 'Liebe Frau Wagner, es tut mir leid, ich kann morgen nicht kommen. Ich bin krank. Was sind die Hausaufgaben? Viele Grüße, Hana');
    await p.click(`#a${w1.id} [data-send]`); await p.waitForTimeout(2500);
    r = await me(); let W = r.items.find((a) => a.id === w1.id), Lr = r.items.find((a) => a.id === l1.id);
    ok('practice (reading) is done at once', Lr.status === 'done', Lr.status);
    ok('writing waits for the trainer, model answer now visible', W.status === 'submitted' && !!W.model, W.status);
    ok('page shows the model answer after handing in', !!(await p.$(`#a${w1.id} details.mdl`)));
    // trainer queue
    let q = await adm('queue'); const qi = q.items.find((x) => x.user_id === uid);
    ok('trainer queue: writing with model answer and week; reading practice not in the queue', qi && qi.assignment_id === w1.id && !!qi.model && qi.week === 1 && !q.items.some((x) => x.user_id === uid && x.assignment_id === l1.id));
    // redo through the admin page
    await ap.click('[data-v="queue"]'); await ap.waitForSelector(`[data-redo="${qi.id}"]`);
    await ap.fill(`[data-fb="${qi.id}"]`, 'Bitte schreib noch einen Satz: Wann kommst du wieder?'); await ap.click(`[data-redo="${qi.id}"]`); await ap.waitForTimeout(1200);
    r = await me(); W = r.items.find((a) => a.id === w1.id);
    ok('«redo»: student sees «Please revise» with the feedback, model hidden again', W.status === 'redo' && /Wann kommst/.test(W.submission.feedback) && W.model === null, W.status);
    const ex1 = await p.evaluate(() => fetch('/api/me/exam').then((r) => r.json()));
    await sub(w1.id, 'Liebe Frau Wagner, es tut mir leid, ich kann morgen nicht kommen. Ich bin krank. Ich komme am Montag wieder. Was sind die Hausaufgaben? Viele Grüße, Hana');
    r = await me(); W = r.items.find((a) => a.id === w1.id);
    ok('new version: submitted again, the earlier one in the history with the feedback', W.status === 'submitted' && W.history.length === 1 && W.history[0].status === 'redo' && /Wann kommst/.test(W.history[0].feedback));
    q = await adm('queue'); const q2 = q.items.find((x) => x.user_id === uid && x.assignment_id === w1.id);
    ok('queue shows the second try', q2 && q2.tries === 1);
    await adm('queue', { id: q2.id, grade: 88, feedback: 'Sehr gut!' });
    r = await me(); W = r.items.find((a) => a.id === w1.id);
    ok('reviewed with grade and feedback', W.status === 'reviewed' && W.submission.grade === 88);
    // exam: only required homework counts
    const ex = await p.evaluate(() => fetch('/api/me/exam').then((r) => r.json()));
    const req = r.items.filter((a) => a.required).length;
    ok('level exam: only required homework counts (practice does not)', ex.status.total === req && ex.status.open === req - 1 && ex1.status.open === req, `total ${ex.status.total}, open ${ex.status.open}, required ${req}`);
    // late
    sql(`UPDATE enrollments SET start = '${new Date(Date.now() - 30 * 864e5).toISOString()}' WHERE user_id = ${uid}`);
    r = await me();
    ok('after 30 days: week 5, weeks 1–4 open work is late', r.week === 5 && r.items.filter((a) => a.week <= 4 && a.status === 'late').length >= 6 && r.items.find((a) => a.id === w1.id).status === 'reviewed', `week ${r.week}`);
    await p.goto(L + '/app/?lang=en#home'); await p.reload(); await p.waitForSelector('#weekCard');
    ok('dashboard after 30 days: week 5 of 8 and the late warning', /Week 5 of 8/.test(await p.textContent('#weekCard')) && /late/.test(await p.textContent('#weekCard')));
    q = await adm('queue'); const od = q.overdue.find((o) => o.id === uid);
    ok('trainer overdue list: required work only', od && od.overdue.length > 0 && od.overdue.every((t) => /^(Schreiben|Sprechen)|Ich stelle|Mein Tag|Einkaufen/.test(t)), od && od.overdue.slice(0, 3).join(' | '));
    // editor: partial edit keeps week/model; a new item with week and skill
    const list = (await adm('assignments?level=A1')).list, it = list.find((a) => a.id === w1.id);
    await adm('assignments', { id: it.id, title: it.title + ' ', task: it.task, due_days: it.due_days, sort: it.sort, active: true });
    const it2 = (await adm('assignments?level=A1')).list.find((a) => a.id === w1.id);
    ok('editor: an edit without week/model keeps them', it2.week === it.week && it2.model === it.model && it2.required === 1);
    await adm('assignments', { id: it.id, title: it.title, task: it.task, due_days: it.due_days, sort: it.sort, active: true });
    await ap.click('[data-v="assign"]').catch(() => {}); await ap.waitForTimeout(1200);
    ok('editor page: week, skill, required and model fields', !!(await ap.$(`[data-aw="${w1.id}"]`)) && !!(await ap.$(`[data-am="${w1.id}"]`)) && !!(await ap.$(`[data-ask="${w1.id}"]`)));
    ok('no JS errors', !errs.length, errs.join(' | '));
  } finally { await b.close(); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
