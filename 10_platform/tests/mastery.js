// Run from 10_platform: node tests/mastery.js  (needs the site on :8788, see tests/README.md)
// The mastery course on the server (courseState / courseFilter / course check in _worker.js), through the real API:
//  · a new student starts at lesson 1: lesson 2 and week 2 are locked, and the lesson files hold no answer key and no
//    locked content (no skipping by address, by the lesson file or by the API)
//  · the 80 % mark: below stays locked, exactly 80 % unlocks (quiz, AI homework mark and trainer grade: 79 vs 80)
//  · the number of attempts per lesson is limited; failed homework can be handed in again; «redo» locks the next week again
//  · the next week opens only when the week is complete; the week's session can be booked only then (API and slot week)
//  · progress is the same after a new login (another device); the admin and the student's trainer see the same state
//  · exams, sessions per package and the exemption (admin only, with a reason, in the audit log) keep their rules
const fs = require('fs'), path = require('path');
const { sql } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
const finalGrades = process.env.FINAL_GRADES_TEST === '1';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const J = (f) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'learn', f + '.json'), 'utf8'));
const F = { grammar: J('grammar'), reading: J('reading'), listening: J('listening'), fun: J('fun'), exams: J('exams') };
// Isolate rate limits for this local fixture, like the session tests.
if (!['localhost','127.0.0.1'].includes(new URL(L).hostname)) throw new Error('Mastery fixture needs localhost');
const fixtureIP = '192.0.2.' + (1 + Date.now() % 250);
const cookieOf = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
const call = async (path_, body, cookie, method) => { const r = await fetch(L + path_, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', 'CF-Connecting-IP':fixtureIP, ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' });
  let j = null; try { j = await r.json(); } catch {}
  if (path_ === '/api/me/submit' && j && j.need === 'audio' && !body.audio_key) {   // a speaking task: record and send again, like a student
    const up = await (await fetch(L + '/api/upload?kind=hw', { method: 'POST', headers: { 'content-type': 'audio/webm', 'CF-Connecting-IP': fixtureIP, Cookie: cookie }, body: Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(4000, 7)]) })).json();
    if (up.key) return call(path_, { ...body, audio_key: up.key }, cookie, method); }
  return { s: r.status, j, r }; };
// the questions of a lesson with their answers, read from the content files on disk (the browser never gets them)
const arr = (q) => (q || []).map((x) => Array.isArray(x) ? { t: 'mc', q: x[0], o: x[1], a: x[2] } : x);
function keyOf(lv, k, id) {
  const f = (list) => list.find((x) => x.lv === lv && x.id === id);
  if (k === 'gram') return arr(f(F.grammar.topics).q); if (k === 'read') return arr(f(F.reading.texts).q);
  if (k === 'hear') return arr(f(F.listening.items).q); if (k === 'fun') return arr(f(F.fun.items).q);
  if (k === 'test') return arr(F.exams.tests[lv].find((x) => x.id === id).items);
  if (k === 'voc') { const t = f(F.reading.texts); return t.voc.map((i) => F.reading.lex[i]).filter(Boolean).map((e) => ({ t: 'mc', a: 0, o: [String(e[3])] })); }
}
const right = (q) => q.t === 'order' ? q.o : q.t === 'gap' ? q.o[0] : q.t === 'rf' ? q.a : q.o[q.a];
const wrong = (q) => q.t === 'order' ? [...q.o].reverse() : q.t === 'rf' ? 1 - q.a : '—';
// answers with exactly `good` right ones
const answers = (Q, good) => Q.map((q, i) => (i < good ? right(q) : wrong(q)));
const check = (c, lv, k, id, ans) => call('/api/me/course/check', { lv, k, id, ans, lang: 'en' }, c);
const items = (S, w) => S.weeks[w - 1].items;
const core = (S, w) => items(S, w).filter((o) => !o.opt && o.k !== 'exam');
const QK = ['gram', 'voc', 'read', 'hear', 'fun', 'test'];

(async () => {
  const T = Date.now(), tag = String(T).slice(-7);
  const A = cookieOf((await call('/api/admin/login', { password: ADMIN_PW })).r); ok('admin logs in', !!A);
  // a trainer for the student (sees the student's course)
  const tmail = `mtr_${T}@example.com`; await call('/api/admin/trainers', { name: 'Mastery Trainer ' + tag, phone: '0128' + tag, email: tmail, password: 'trainerpass123' }, A);
  const trid = ((await call('/api/admin/trainers', null, A)).j || []).find((x) => x.email === tmail).id;
  const TR = cookieOf((await call('/api/admin/login', { email: tmail, password: 'trainerpass123' })).r); ok('trainer logs in', !!TR);
  // a new student in the real course (course_gate: no exemption)
  const email = `mastery${tag}@example.com`;
  let r = await call('/api/auth/register', { first_name: 'Mona', last_name: 'Test', phone: '0107' + tag, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-02', birth_place: 'Cairo', lang: 'en' });
  ok('student registered', r.j && r.j.ok, JSON.stringify(r.j).slice(0, 80)); let S1 = cookieOf(r.r);
  const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
  r = await call('/api/admin/students', { id: uid, action: 'enroll', levels: ['A1'], package: 'test', months: 6, sessions: 3, trainer_id: String(trid), course_gate: true }, A);
  ok('student enrolled in A1 with 3 sessions (real course, no exemption)', r.j && r.j.ok, JSON.stringify(r.j).slice(0, 80));
  ok('no exemption row for this student', !sql(`SELECT 1 x FROM course_override WHERE user_id = ${uid}`).length);

  // ---- 1. the start: lesson 1 open, lesson 2 locked, week 2 locked
  let S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('course state: A1, 8 weeks, under the course rules, 0 %', S && S.ok && S.n === 8 && S.gate === true && S.pct === 0, S && JSON.stringify({ n: S.n, gate: S.gate, pct: S.pct }));
  const c1 = core(S, 1), first = c1[0], li = c1.findIndex((o) => o.lock), second = c1[li];   // the lessons of today and the next three days of the plan are open, the first one after them is locked
  ok('lesson 1 is open and is the «continue» step', !first.lock && S.next && S.next.k === first.k && S.next.id === first.id, JSON.stringify(S.next));
  ok('a lesson of a later day stays locked before lesson 1 is passed (reason: the lesson before)', li > 0 && second.lock.r === 'prev', JSON.stringify(second.lock));
  ok('week 2 is locked (reason: week 1)', !S.weeks[1].open && items(S, 2).filter((o) => o.k !== 'exam').every((o) => o.lock && o.lock.r === 'week' && o.lock.w === 1));
  ok('week 1 lessons follow the course order (grammar first, homework lessons inside)', first.k === 'gram' && c1.some((o) => o.k === 'write' && o.hw) && c1.some((o) => o.k === 'speak' && o.hw));
  // ---- 2. no skipping: the lesson files and the API
  const GJ = (await call('/learn/lv/A1/grammar.json', null, S1)).j, RJ = (await call('/learn/lv/A1/reading.json', null, S1)).j;
  const g1 = GJ.topics.find((g) => g.id === first.id), gL = GJ.topics.find((g) => g.id === items(S, 2).find((o) => o.k === 'gram').id);
  ok('lesson file: the open lesson comes without answer key and explanations', g1 && g1.kx === 1 && g1.q.length && g1.q.every((q) => !('a' in q) && !('x' in q)));
  ok('lesson file: options are mixed with a server secret (the answer is not always first)', g1.q.some((q, i) => q.o[0] !== keyOf('A1', 'gram', g1.id)[i].o[0]));
  ok('lesson file: a lesson of week 2 is a title card (no questions, no rule, no videos)', gL && gL.lock === 1 && !gL.q && !gL.r && !gL.v && !!gL.de);
  const rL = RJ.texts.find((t) => t.id === items(S, 2).find((o) => o.k === 'read').id);
  ok('lesson file: a reading text of week 2 has no text and no questions', rL && rL.lock === 1 && !rL.paras && !rL.q && !!rL.title);
  r = await check(S1, 'A1', second.k, second.id, answers(keyOf('A1', second.k, second.id) || [], 99));
  ok('API: marking a locked lesson is refused (403 locked)', r.s === 403 && r.j && r.j.error === 'locked', r.s + ' ' + JSON.stringify(r.j).slice(0, 60));
  r = await call('/api/me/learn', { data: { gram: { [first.id]: 100, [second.id]: 100 } } }, S1);
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('API: writing «100 %» into the progress store does not pass a lesson', core(S, 1)[0].st !== 'pass' && core(S, 1)[li].lock, core(S, 1)[0].st);
  const hwr = (await call('/api/me/assignments', null, S1)).j, w2hw = hwr.items.find((a) => a.week === 2 && a.required);
  ok('homework list: required homework of week 2 is shown locked', w2hw && w2hw.lock && w2hw.lock.r === 'week', JSON.stringify(w2hw && w2hw.lock));
  r = await call('/api/me/submit', { assignment_id: w2hw.id, text: 'Ich heiße Mona und ich wohne in Kairo. [mock-score:95]', lang: 'en' }, S1);
  ok('API: homework of week 2 cannot be handed in before week 1 is complete', r.s === 403 && r.j.error === 'locked', r.s + '');

  // ---- 3. the 80 % mark on a quiz: below fails, exactly 80 % (or the next possible score above it) passes
  const Q1 = keyOf('A1', first.k, first.id), n = Q1.length, need = Math.ceil(n * 0.8);
  r = await check(S1, 'A1', first.k, first.id, answers(Q1, need - 1));
  ok(`quiz: ${need - 1}/${n} (${Math.floor(((need - 1) * 100) / n)} %) stays locked`, r.j && r.j.ok && r.j.pass === false && r.j.keys === null && r.j.res.filter(Boolean).length === need - 1, JSON.stringify(r.j).slice(0, 80));
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('after a failed try the later lesson is still locked, best score kept', core(S, 1)[li].lock && core(S, 1)[0].best === r.j.score);
  r = await check(S1, 'A1', first.k, first.id, answers(Q1, need));
  ok(`quiz: ${need}/${n} (${Math.floor((need * 100) / n)} %, ≥ 80 %) passes and sends the answers and explanations`, r.j && r.j.pass === true && Array.isArray(r.j.keys) && r.j.keys.length === n, JSON.stringify(r.j).slice(0, 80));
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('lesson 2 opens automatically after the pass; «continue» moves to it', core(S, 1)[0].st === 'pass' && !core(S, 1)[1].lock && S.next && S.next.id === core(S, 1)[1].id && S.pct > 0);
  const g1b = (await call('/learn/lv/A1/grammar.json', null, S1)).j.topics.find((g) => g.id === first.id);
  ok('the passed lesson stays open for revision, now with its answer key', g1b && !g1b.kx && !g1b.lock && g1b.q.every((q) => q.t === 'order' || (q.t === 'gap' ? q.o.length > 0 : 'a' in q)));
  // the exact 80 % rule for every length 1..100 (5 → 4, 10 → 8, 24 → 20: 19/24 = 79.2 % fails)
  { const src = fs.readFileSync(path.join(__dirname, '..', 'public', '_worker.js'), 'utf8'), m = src.match(/const coursePass = [^;]+;/);
    const cp = new Function('CPASS', m[0].replace(/\/\*\*[^*]*\*\//g, '') + ' return coursePass;')(80), bad = [];
    for (let k = 1; k <= 100; k++) for (let g = 0; g <= k; g++) { const pct = (g * 100) / k; if (cp(g, k) !== (pct >= 80)) bad.push(g + '/' + k); }
    ok('the pass rule is exact for every quiz length 1–100 (79.x % never passes, 80 % always does)', m && !bad.length && cp(4, 5) && !cp(19, 24), bad.slice(0, 5).join(' ')); }

  // ---- 4. attempts: ten per lesson and hour
  { const it = core(S, 1)[1]; let last = null;
    if (QK.includes(it.k)) { const Q = keyOf('A1', it.k, it.id); for (let i = 0; i < 10; i++) last = await check(S1, 'A1', it.k, it.id, answers(Q, 0));
      const sixth = await check(S1, 'A1', it.k, it.id, answers(Q, Q.length));
      ok('attempts: after 10 failed tries in one hour the 11th is refused (429) with the waiting time', last.j.ok && sixth.s === 429 && sixth.j.error === 'tries' && sixth.j.wait_ms > 0, sixth.s + '');
      sql(`DELETE FROM course_tries WHERE user_id = ${uid}`);   // the test goes on (the limit is counted from this log)
    } else ok('attempts: lesson 2 is a quiz lesson', false, it.k); }

  // ---- 5. the whole of week 1: every lesson, the homework (AI mark 79 → stays locked, resubmit 80 → open)
  const passAll = async (w) => { const s = (await call('/api/me/course?lv=A1', null, S1)).j; for (const o of core(s, w)) if (QK.includes(o.k) && o.st !== 'pass' && (!finalGrades || !o.lock)) {
    const Q = o.k === 'voc' ? (await call(`/api/me/course/voc?lv=A1&id=${o.id}&lang=en`, null, S1)).j.items : keyOf('A1', o.k, o.id);
    const ans = o.k === 'voc' ? keyOf('A1', 'voc', o.id).map((q) => q.o[0]) : answers(Q, Q.length); const x = await check(S1, 'A1', o.k, o.id, ans); if (!x.j || !x.j.pass) return o.k + ':' + o.id + ' ' + x.s; } return ''; };
  const hwOf = async (w) => (await call('/api/me/assignments', null, S1)).j.items.filter((a) => a.week === w && a.required);
  // the homework lessons open in their place in the week: hand in each as soon as it is open, then the lessons after it
  if (finalGrades) {
    for (let round = 0; round < 6; round++) {
      const error = await passAll(1);
      if (error) throw new Error(error);
      const hw = await hwOf(1);
      for (const a of hw.filter(a => !a.lock && !a.submission)) {
        const send = (score) => call('/api/me/submit', { assignment_id: a.id, text: 'Ich lerne Deutsch in Kairo und übe jeden Tag. [mock-score:' + score + ']', lang:'en' }, S1);
        const submitted = await send(95);
        ok('required submission recorded', submitted.j.ok);
        const pending = (await hwOf(1)).find(x => x.id === a.id);
        const course = (await call('/api/me/course?lv=A1', null, S1)).j;
        const list = core(course, 1), next = list[list.findIndex(x => x.asg === a.id) + 1];
        ok('AI 95 stays pending and blocks the next required step and week', pending.mark.st === 'wait' && (!next || next.st === 'pass' || next.lock) && !course.weeks[1].open);
        if (list.some(x => x.asg === a.id) && process.env.SHOTS) {
          const { chromium } = require('playwright');
          const { openTab } = require('./_nav');
          const b = await chromium.launch();
          try {
            const page = await b.newPage({ viewport:{ width:390, height:844 }, isMobile:true, hasTouch:true, locale:'en' });
            const eq = S1.indexOf('=');
            await page.context().addCookies([{ name:S1.slice(0,eq), value:S1.slice(eq+1), url:L }]);
            await page.addInitScript(() => localStorage.setItem('dd_lang','en'));
            await page.goto(L+'/app/');
            await openTab(page,'learn');
            await page.locator("#cw1").evaluate(el => { el.open = true; });
            const waiting = page.locator('#cw1 .cst').filter({hasText:/waiting|review|مستني|wartet/i}).first();
            await waiting.waitFor();
            await waiting.scrollIntoViewIfNeeded();
            ok('mobile roadmap shows pending review without horizontal scrolling', await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
            await page.screenshot({path:process.env.SHOTS+'/mastery-pending-en.png'});
          } finally { await b.close(); }
        }
        const sub = pending.submission.id;
        const grade = (await call('/api/admin/queue', { id:sub, grade:79, feedback:'Bitte noch einmal.' }, TR)).j;
        ok('final grade 79 stays below threshold', grade.ok && (await hwOf(1)).find(x => x.id === a.id).mark.st === 'low');
        const corrected = (await call('/api/admin/queue', { id:sub, grade:80, feedback:'Gut gemacht.' }, TR)).j;
        ok('final grade 80 passes the requirement', corrected.ok && (await hwOf(1)).find(x => x.id === a.id).mark.st === 'pass');
      }
    }
    const required = await hwOf(1);
    const last = required.at(-1);
    await call('/api/admin/queue', { id:last.submission.id, grade:79, feedback:'Bitte noch einmal.' }, TR);
  } else {
    for (let round = 0; round < 6; round++) { const e = await passAll(1); if (e) { ok('week 1: every graded lesson passes', false, e); break; }
      for (const a of await hwOf(1)) if (!a.lock && !a.submission) await call('/api/me/submit', { assignment_id: a.id, text: 'Ich heiße Mona. Ich komme aus Kairo und lerne Deutsch. [mock-score:79]', lang: 'en' }, S1); }
  }
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('week 1: every graded lesson is passed', core(S, 1).filter((o) => QK.includes(o.k)).every((o) => o.st === 'pass'), core(S, 1).filter((o) => o.st !== 'pass').map((o) => o.k + o.st).join(','));
  ok('a handed-in homework with a low mark does not hold the student: week 2 is open', S.weeks[1].open && !S.weeks[0].miss.length, JSON.stringify(S.weeks[0].miss));
  // the trainer asks for a new version: only this closes the week again
  const back = await call('/api/admin/queue', { id: (await hwOf(1)).at(-1).submission.id, redo: 1, feedback: 'Bitte noch einmal schreiben.' }, TR); ok('the trainer sends one homework back', back.j && back.j.ok, JSON.stringify(back.j));
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('sent back: week 2 waits for the new version', !S.weeks[1].open && S.weeks[0].miss.length === 1 && S.weeks[0].miss[0].st === 'redo', JSON.stringify(S.weeks[0].miss));
  ok('the student sees why: the course waits / names the homework to improve', !!(S.next && S.next.st === 'redo') || !!S.waiting, JSON.stringify(S.next || S.waiting));
  { const sess = (await call('/api/me/sessions', null, S1)).j; ok('sessions: before week 1 is complete the next session (week 1) is not bookable', sess.ok && sess.total === 3, JSON.stringify(sess).slice(0, 80)); }
  // a session for the student's level (no own week: the student's first session = week 1) and one for week 2
  const day = (d) => new Date(Date.now() + d * 864e5).toISOString().slice(0, 10) + 'T17:00:00.000Z';
  await call('/api/admin/sessions', { starts: [day(3)], level: 'A1', ...(finalGrades ? {week:1} : {}), title: 'A1 Sprechen ' + tag, capacity: 4, link: 'https://meet.example.com/a1-' + tag, minutes: 45 }, A);
  await call('/api/admin/sessions', { starts: [day(4)], level: 'A1', week: 2, title: 'A1 Woche 2 ' + tag, capacity: 4, link: 'https://meet.example.com/a1w2-' + tag, minutes: 45 }, A);
  let sess = (await call('/api/me/sessions', null, S1)).j; const s1 = sess.open.find((o) => o.title === 'A1 Sprechen ' + tag), s2 = sess.open.find((o) => o.title === 'A1 Woche 2 ' + tag);
  ok('sessions: each one shows its course week (1 = next session, 2 = set by the team) and is closed', s1 && s1.cw === 1 && s1.cw_ok === false && s2 && s2.cw === 2 && s2.cw_ok === false, JSON.stringify([s1 && [s1.cw, s1.cw_ok], s2 && [s2.cw, s2.cw_ok]]));
  r = await call('/api/me/sessions', { slot_id: s1.id, lang: 'en' }, S1);
  ok('API: booking the week-1 session before week 1 is complete is refused (403) with the reason', r.s === 403 && /week 1/.test(r.j.error || '') && r.j.need && r.j.need.w === 1, r.s + ' ' + (r.j && r.j.error));
  // resubmission after a low mark: the newest hand-in counts
  if (finalGrades) {
    const last = (await hwOf(1)).at(-1);
    await call('/api/admin/queue', { id:last.submission.id, grade:80, feedback:'Gut gemacht.' }, TR);
    S = (await call('/api/me/course?lv=A1', null, S1)).j;
    ok('all final grades at 80 unlock week 2', S.weeks[0].done && S.weeks[1].open);
  } else {
    // twice: while the sent-back one is open, the homework after it waits for it
    for (let k = 0; k < 2; k++) for (const a of await hwOf(1)) if (!a.lock && (a.mark || {}).st !== 'pass') await call('/api/me/submit', { assignment_id: a.id, text: 'Ich heiße Mona. Ich komme aus Kairo, ich bin 25 und lerne Deutsch. [mock-score:80]', lang: 'en' }, S1);
    // a recording is marked by what is heard, so the trainer gives the speaking task its 80
    for (const a of await hwOf(1)) if (a.kind === 'audio' && a.submission) await call('/api/admin/queue', { id: a.submission.id, grade: 80, feedback: 'Gut gemacht.' }, TR);
    S = (await call('/api/me/course?lv=A1', null, S1)).j;
    ok('failed homework handed in again: AI mark exactly 80 % completes week 1 (provisional)', S.weeks[0].done && S.weeks[1].open && core(S, 1).filter((o) => o.asg).every((o) => o.st === 'pass' && (o.k === 'speak' || o.by === 'ai') && o.g === 80), JSON.stringify(core(S, 1).filter((o) => o.asg).map((o) => [o.k, o.st, o.by, o.g])));
  }
  ok('week 2 opens automatically: its first lesson is open, «continue» points to it', !core(S, 2)[0].lock && S.next && S.next.w === 2);
  sess = (await call('/api/me/sessions', null, S1)).j;
  ok('sessions: the week-1 session is now bookable, the week-2 one still closed', sess.open.find((o) => o.id === s1.id).cw_ok === true && sess.open.find((o) => o.id === s2.id).cw_ok === false);
  r = await call('/api/me/sessions', { slot_id: s2.id, lang: 'en' }, S1);
  ok('API: the week-2 session cannot be booked yet (403)', r.s === 403, r.s + '');
  if (finalGrades) {
    const unboundTitle = 'No week ' + tag;
    await call('/api/admin/sessions', { starts:[day(6)],level:'A1',title:unboundTitle,capacity:4,link:'https://meet.example.com/unbound',minutes:45 }, A);
    const unbound = (await call('/api/me/sessions',null,S1)).j.open.find(x => x.title === unboundTitle);
    ok('unassigned week is unavailable after mastery', unbound && !unbound.cw_ok && (await call('/api/me/sessions',{slot_id:unbound.id},S1)).s === 403);
    const result = await Promise.all([1,2].map(() => call('/api/me/sessions',{slot_id:s1.id},S1)));
    ok('concurrent duplicate claims reserve exactly one seat', result.filter(x => x.j.ok).length === 1 &&
      sql(`SELECT booked FROM slots WHERE id = ${s1.id}`)[0].booked === 1);
    ok('join requires its time window', (await call('/api/me/sessions/join',{slot_id:s1.id},S1)).s === 409);
    const starts = new Date(Date.now() + 30*60000).toISOString();
    sql(`UPDATE slots SET starts_at = '${starts}' WHERE id = ${s1.id}`);
    const listed = (await call('/api/me/sessions',null,S1)).j.mine.find(x => x.id === s1.id);
    ok('course session omits meeting address from list and home', listed.link === null && listed.join_ready && (await call('/api/me',null,S1)).j.next_session.link === null);
    const joined = await call('/api/me/sessions/join',{slot_id:s1.id},S1);
    ok('booked learner can join through a fresh check', joined.j.ok && joined.j.link === 'https://meet.example.com/a1-' + tag && joined.r.headers.get('cache-control') === 'private, no-store');
    ok('signed-out join is denied', (await call('/api/me/sessions/join',{slot_id:s1.id})).s === 401);
    if (process.env.SHOTS) {
      const { chromium } = require('playwright');
      const { openTab } = require('./_nav');
      const b = await chromium.launch();
      try {
        const page = await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
        const eq = S1.indexOf('=');
        await page.context().addCookies([{name:S1.slice(0,eq),value:S1.slice(eq+1),url:L}]);
        await page.route('https://meet.example.com/**', r => r.fulfill({body:'Fixture meeting'}));
        await page.goto(L+'/app/');
        await openTab(page,'sess');
        const joinBtn = page.locator('[data-join="'+s1.id+'"]');
        await joinBtn.waitFor();
        await joinBtn.scrollIntoViewIfNeeded();
        ok('mobile sessions fit viewport and require a Join button', await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
        await page.screenshot({path:process.env.SHOTS+'/session-join-mobile.png'});
        await Promise.all([page.waitForURL('https://meet.example.com/a1-'+tag),joinBtn.click()]);
        ok('mobile Join opened the simulated meeting after authorization', await page.locator('body').innerText()==='Fixture meeting');
      } finally { await b.close(); }
    }
  } else {
    r = await call('/api/me/sessions', { slot_id: s1.id, lang: 'en' }, S1);
    ok('API: the week-1 session is booked', r.j && r.j.ok, JSON.stringify(r.j));
  }
  // ---- 6. the trainer's grade replaces the AI mark: 79 keeps the week, «redo» locks, 80 opens
  const subs = sql(`SELECT s.id, a.week FROM submissions s JOIN assignments a ON a.id = s.assignment_id WHERE s.user_id = ${uid} AND a.week = 1 AND a.required = 1 ORDER BY s.id DESC`);
  const lastSub = subs[0].id;
  r = await call('/api/admin/queue', { id: lastSub, grade: 79, feedback: 'Fast gut – bitte noch einmal.' }, TR);
  ok('trainer grades a week-1 homework 79', r.j && r.j.ok, JSON.stringify(r.j));
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('trainer grade 79 %: the mark is shown, week 2 stays open', S.weeks[1].open && core(S, 1).some((o) => o.st === 'low' && o.g === 79));
  await call('/api/admin/queue', { id: lastSub, redo: 1, feedback: 'Bitte noch einmal.' }, TR); S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('«redo» closes week 2 again; the passed lessons of week 1 stay open', !S.weeks[1].open && core(S, 1).filter((o) => QK.includes(o.k)).every((o) => o.st === 'pass' && !o.lock));
  sess = (await call('/api/me/sessions', null, S1)).j; const mine1 = sess.mine.find((m) => m.id === s1.id);
  ok('the booked week-1 session hides its link while week 1 is not complete', mine1 && mine1.cw === 1 && mine1.cw_ok === false && mine1.link === null);
  if (finalGrades) ok('a regrade blocks fresh entry for a booked student', (await call('/api/me/sessions/join',{slot_id:s1.id},S1)).s === 403);
  r = await call('/api/admin/queue', { id: lastSub, grade: 80, feedback: 'Gut!' }, TR);
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('trainer grade exactly 80 % completes week 1 again', S.weeks[0].done && S.weeks[1].open && core(S, 1).filter((o) => o.asg).some((o) => o.by === 'trainer' && o.g === 80));
  r = await call('/api/admin/queue', { id: lastSub, redo: 1, feedback: 'Bitte den letzten Satz korrigieren.' }, TR);
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('trainer «redo» locks week 2 again and asks for a new hand-in', !S.weeks[1].open && S.weeks[0].miss.some((m) => m.st === 'redo'));
  const redoA = (await hwOf(1)).find((a) => a.mark && a.mark.st === 'redo');
  r = await call('/api/me/submit', { assignment_id: redoA.id, text: 'Ich heiße Mona. Ich komme aus Kairo und lerne jeden Tag Deutsch. [mock-score:88]', lang: 'en' }, S1);
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  if (finalGrades) {
    ok('resubmission with AI 88 remains pending', r.j.ok && !S.weeks[0].done && !S.weeks[1].open && S.weeks[0].miss.some(m => m.st === 'wait'));
    const latest = (await hwOf(1)).find(a => a.id === redoA.id);
    await call('/api/admin/queue', { id:latest.submission.id, grade:80, feedback:'Gut gemacht.' }, TR);
    S = (await call('/api/me/course?lv=A1', null, S1)).j;
  } else ok('the corrected version (AI 88 %) opens week 2 again until the trainer grades it', r.j.ok && S.weeks[0].done && S.weeks[1].open);

  // ---- 7. another device: a new login sees exactly the same course
  const S2c = cookieOf((await call('/api/auth/login', { login: email, password: 'secret123' })).r);
  const Sb = (await call('/api/me/course?lv=A1', null, S2c)).j;
  ok('second device (new login): same progress, same open week, same next step', Sb.pct === S.pct && Sb.cur === S.cur && JSON.stringify(Sb.next) === JSON.stringify(S.next) && Sb.weeks[1].open);
  await call('/api/auth/logout', {}, S1); S1 = S2c;
  // ---- 8. the admin and the trainer see the same state; the exemption is the admin's, with a reason, audited
  const AV = (await call(`/api/admin/course?user=${uid}`, null, A)).j, TV = (await call(`/api/admin/course?user=${uid}`, null, TR)).j;
  ok('admin sees the course: progress, current week, what is missing', AV.ok && AV.courses.A1.pct === S.pct && AV.courses.A1.cur === S.cur && AV.courses.A1.weeks[0].done === true);
  ok('the student\'s trainer sees the same', TV.ok && TV.courses.A1.pct === S.pct && JSON.stringify(TV.courses.A1.weeks.map((w) => w.done)) === JSON.stringify(AV.courses.A1.weeks.map((w) => w.done)));
  ok('admin view lists the graded attempts', AV.tries.length > 0 && AV.tries.every((t) => t.level === 'A1'));
  r = await call('/api/admin/course', { user: uid, level: 'A1', upto: 3, note: 'test' }, TR);
  ok('a trainer cannot record an exemption (403)', r.s === 403);
  r = await call('/api/admin/course', { user: uid, level: 'A1', upto: 3, note: '' }, A);
  ok('an exemption needs a reason', r.s === 400);
  r = await call('/api/admin/course', { user: uid, level: 'A1', upto: 3, note: 'transfer from another school (test)' }, A);
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('admin exemption for weeks 1–3: weeks 1–3 complete, week 4 open, recorded in the audit log', r.j.ok && S.weeks.slice(0, 3).every((w) => w.done && w.staff) && S.weeks[3].open && sql(`SELECT 1 x FROM audit WHERE action = 'course.override' AND target = '${uid}'`).length === 1);
  await call('/api/admin/course', { user: uid, level: 'A1', upto: 0, note: 'end of the test' }, A);
  S = (await call('/api/me/course?lv=A1', null, S1)).j;
  ok('removing the exemption goes back to the real progress', S.weeks[1].open && !S.weeks[2].open);
  // ---- 9. what stays as it was
  const me = (await call('/api/me', null, S1)).j;
  ok('subscription unchanged: A1, 3 sessions, 1 used', me.enrollment && me.enrollment.sessions_total === 3 && me.enrollment.sessions_used === 1 && JSON.stringify(me.enrollment.levels) === '["A1"]');
  ok('level exam rules unchanged (required homework open → not eligible yet)', me.exam && me.exam.eligible === false && me.exam.open > 0, JSON.stringify(me.exam));
  ok('other levels are not reachable (403)', (await call('/api/me/course?lv=B1', null, S1)).s === 403);
  ok('signed out: no course (401)', (await call('/api/me/course?lv=A1')).s === 401);
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
