// Trainer permissions chosen by the admin, and «عرض المنصة» (preview as a student subscribed to everything).
// Run from 10_platform against the local copy: node tests/perms.js   (BASE=… to change the address)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const ANS = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'a1ans.json')));
let pass = 0, fail = 0, BR;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ ' + m); } };
const ctx = async () => { const c = await BR.newContext({ viewport: { width: 1366, height: 860 } }); const pg = await c.newPage(); pg.on('pageerror', (e) => { fail++; console.log('  ✗ JS error: ' + e.message); }); await pg.goto(L + '/robots.txt'); return { c, pg,
  call: (u, method, data) => pg.evaluate(async ([u, method, data]) => { const r = await fetch(u, { method, headers: { 'content-type': 'application/json' }, body: data == null ? undefined : JSON.stringify(data) }); let j = null; try { j = await r.json(); } catch {} return { s: r.status, j }; }, [u, method, data]) }; };
const post = (c, u, d) => c.call(u, 'POST', d), get = (c, u) => c.call(u, 'GET');

(async () => {
  BR = await chromium.launch();
  const T = Date.now(), tag = String(T).slice(-7);
  const A = await ctx(); await post(A, '/api/admin/login', { password: ADMIN_PW });
  const email = `perm_${T}@example.com`;
  await post(A, '/api/admin/trainers', { name: 'Perm ' + tag, phone: '0128' + tag, email, password: 'trainerpass123' });
  const tr = (await get(A, '/api/admin/trainers')).j.find((x) => x.email === email);
  ok(JSON.stringify(tr.perms) === '["placements"]' && tr.catalog && tr.catalog.assign_students, 'new trainer starts with the default permission; catalogue sent to the admin');
  // a student of another trainer (or none)
  const S = await ctx(); await post(S, '/api/auth/register', { name: 'PermStudent ' + tag, phone: '0159' + tag, email: `ps_${T}@example.com`, password: 'secret1234' });
  const sid = (await get(A, '/api/admin/students')).j.students.find((x) => x.phone === '0159' + tag).id;
  // a second trainer of its own, so the test does not depend on trainers created by tests that ran before it (CI shards)
  await post(A, '/api/admin/trainers', { name: 'PermOther ' + tag, phone: '0129' + tag, email: `permo_${T}@example.com`, password: 'trainerpass123' });
  const other = (await get(A, '/api/admin/trainers')).j.find((x) => x.email === `permo_${T}@example.com` && x.status === 'active' && !(x.perms || []).includes('staff_only'));   // staff-only accounts (payments etc.) are not offered as trainers
  ok(!!other, 'a second active trainer exists for the student');
  await post(A, '/api/admin/students', { id: sid, action: 'enroll', levels: ['A1'], months: 3, sessions: 12, trainer_id: String(other.id) });
  const P = await ctx(); await post(P, '/api/admin/login', { email, password: 'trainerpass123' });
  // without permissions
  ok(!(await get(P, '/api/admin/students')).j.students.some((x) => x.id === sid), 'without permission: does not see another trainer\'s student');
  ok((await post(P, '/api/admin/students', { id: sid, action: 'trainer', trainer_id: String(tr.id) })).s === 403, 'without permission: cannot move students');
  ok((await post(P, '/api/admin/students', { id: sid, action: 'status', status: 'paused' })).s === 403, 'without permission: cannot pause students');
  ok((await get(P, '/api/admin/overview')).s === 403 && (await get(P, '/api/admin/settings')).s === 403, 'without permission: no overview, no settings');
  ok((await post(P, '/api/admin/sessions', { starts: [new Date(Date.now() + 864e5).toISOString()] })).s === 403, 'without permission: cannot add sessions');
  ok((await post(P, '/api/admin/assignments', { level: 'A1', title: 'Test', task: 'Schreib etwas.' })).s === 403, 'without permission: cannot edit homework');
  ok((await get(P, '/api/admin/placements')).s === 200, 'default permission: placement review open');
  // admin grants: distribute students + overview + sessions, and removes placements
  const g = await post(A, '/api/admin/trainers', { perms: tr.id, list: ['assign_students', 'overview', 'sessions', 'nonsense'] });
  ok(g.j?.ok && JSON.stringify(g.j.perms) === '["assign_students","overview","sessions"]', 'admin saves permissions (unknown ones dropped)');
  ok((await get(P, '/api/admin/whoami')).j.perms.includes('assign_students'), 'trainer gets the new permissions without logging in again');
  ok((await get(P, '/api/admin/students')).j.students.some((x) => x.id === sid), 'distribute: sees every student');
  ok((await post(P, '/api/admin/students', { id: sid, action: 'trainer', trainer_id: String(tr.id) })).j?.ok, 'distribute: moves a student to a trainer');
  ok((await post(P, '/api/admin/students', { id: sid, action: 'status', status: 'paused' })).s === 403, 'distribute only: still cannot pause students');
  ok((await post(P, '/api/admin/students', { id: sid, action: 'enroll', levels: ['A1'], trainer_id: String(tr.id) })).s === 403, 'distribute only: cannot activate/re-subscribe');
  ok((await get(P, '/api/admin/overview')).s === 200 && (await get(P, '/api/admin/settings')).s === 403 && (await get(P, '/api/admin/ai-keys')).j?.admin === false, 'overview allowed; settings never; keys page shows only the trainer\'s own keys');
  ok((await get(P, '/api/admin/placements')).s === 403, 'placement review removed');
  ok((await post(P, '/api/admin/trainers', { perms: tr.id, list: Object.keys(tr.catalog) })).s === 403, 'a trainer can never change permissions');
  // panel shows exactly the allowed pages
  const pg = P.pg; await pg.goto(L + '/admin/'); await pg.waitForSelector('.side button[data-v]'); await pg.waitForTimeout(800);
  const vs = await pg.$$eval('.side button[data-v]', (b) => b.map((x) => x.dataset.v));
  ok(vs.includes('overview') && vs.includes('students') && !vs.includes('placements') && !vs.includes('settings') && !vs.includes('trainers') && !vs.includes('ai'), 'trainer panel: ' + vs.join(','));
  await pg.click('.side button[data-v=students]'); await pg.waitForSelector(`select[data-tr="${sid}"]`, { state: 'attached', timeout: 15000 }).catch(() => {});
  ok(await pg.locator(`select[data-tr="${sid}"]`).count() === 1 && await pg.locator('[data-enroll], #stT summary').count() === 0, 'students page: trainer picker shown, activation hidden');
  await pg.selectOption(`select[data-tr="${sid}"]`, String(other.id)); await pg.waitForTimeout(1200);
  ok((await get(A, '/api/admin/students')).j.students.find((x) => x.id === sid).trainer_id === other.id, 'trainer moves a student from the page');
  // admin UI for permissions
  const ap = A.pg; await ap.goto(L + '/admin/'); await ap.waitForSelector('.kpi'); await ap.click('.side button[data-v=trainers]'); await ap.waitForSelector(`[data-tperm="${tr.id}"]`);
  await ap.click(`[data-tperm="${tr.id}"]`); await ap.waitForSelector('#pbox'); await ap.check('#pbox [data-pk="manage_students"]'); await ap.click('#pbox [data-psave]'); await ap.waitForTimeout(1200);
  ok((await get(A, '/api/admin/trainers')).j.find((x) => x.id === tr.id).perms.includes('manage_students'), 'admin ticks a permission in the panel and saves it');
  ok((await post(P, '/api/admin/students', { id: sid, action: 'note', note: 'ok' })).j?.ok, 'with "manage students" the trainer can now edit students');
  // ---------- preview ----------
  for (const [who, C] of [['admin', A], ['trainer', P]]) {
    const r = await post(C, '/api/admin/preview', {});
    ok(r.j?.ok && r.j.url === '/app/', `${who}: preview account ready`);
    const me = (await get(C, '/api/me')).j;
    ok(me.user.role === 'preview' && me.enrollment && JSON.parse(JSON.stringify(me.enrollment.levels)).length === 5 && me.user.lic_key, `${who}: subscribed to all 5 levels with a book key (${me.user.lic_key})`);
    ok((await post(C, '/api/me/preview-level', { level: 'B1' })).j?.ok && (await get(C, '/api/me')).j.level === 'B1', `${who}: switches the level to B1`);
    const ex = (await get(C, '/api/me/exam')).j; ok(ex.exam && ex.exam.level === 'B1', `${who}: B1 exam opens without doing the homework`);
    await post(C, '/api/me/preview-level', { level: 'A1' });
    const res = await post(C, '/api/me/exam', { answers: ANS, writing: '' });
    ok(res.j?.ok && res.j.preview && !res.j.cert, `${who}: exam result shown, no certificate`);
    const sl = (await get(C, '/api/me/sessions')).j; if (sl.open && sl.open[0]) ok((await post(C, '/api/me/sessions', { slot_id: sl.open[0].id })).s === 400, `${who}: booking a session is blocked (no real seat taken)`);
    await post(C, '/api/me/messages', { body: 'preview message' });
  }
  const studs = (await get(A, '/api/admin/students')).j.students, inbox = (await get(A, '/api/admin/messages')).j;
  ok(!studs.some((x) => /^معاينة/.test(x.name)) && !inbox.some((x) => /^معاينة/.test(x.name)), 'preview accounts never show in students or messages');
  const lb = (await get(S, '/api/me/leaderboard')).j; ok(!JSON.stringify(lb).includes('معاينة'), 'preview accounts never on the leaderboard');
  // the button in the panel opens the platform in a new tab
  const [tab] = await Promise.all([ap.context().waitForEvent('page'), ap.click('#pvGo')]); await tab.waitForURL(/\/app\//, { timeout: 15000 }); await tab.waitForSelector('#pvBar', { timeout: 15000 });
  ok(/وضع المعاينة/.test(await tab.locator('#pvBar').innerText()), 'admin button opens the student platform in preview mode');
  const tabs = await tab.$$eval('#nav button[data-v]', (b) => b.map((x) => x.dataset.v)); ok(tabs.includes('hw') && tabs.includes('exam') && tabs.includes('files'), 'all course tabs open: ' + tabs.join(','));
  await Promise.all([tab.waitForNavigation(), tab.selectOption('#pvLv', 'A2')]); await tab.waitForSelector('#pvBar'); ok((await tab.$eval('#pvLv', (e) => e.value)) === 'A2', 'level switch in the bar works');
  // review fixes
  ok((await post(A, '/api/placement', {})).s === 400, 'preview: a placement test is never stored as a lead');
  const ov1 = (await get(A, '/api/admin/overview')).j; await post(A, '/api/admin/preview', {}); const ov2 = (await get(A, '/api/admin/overview')).j;
  ok(ov1.won === ov2.won && ov1.queue === ov2.queue, 'overview counters ignore preview accounts');
  await post(A, '/api/admin/trainers', { perms: tr.id, list: ['assign_students'] });
  const anyLead = (await get(A, '/api/admin/placements')).j.find((x) => x.speaking_key);
  if (anyLead) ok((await P.call('/api/admin/file?key=' + encodeURIComponent(anyLead.speaking_key), 'GET')).s === 403, 'without the placements permission, placement recordings are refused');
  ok((await post(A, '/api/admin/trainers', { edit: tr.id, name: 'Perm ' + tag, email, phone: '0128' + tag, password: 'newtrainerpass1' })).j?.ok, 'admin sets a new trainer password');
  ok((await get(P, '/api/admin/whoami')).s === 401, 'the old trainer session ends after the password change');
  const P2 = await ctx(); ok((await post(P2, '/api/admin/login', { email, password: 'newtrainerpass1' })).j?.role === 'trainer', 'the trainer logs in with the new password');
  await BR.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
