// Run from 10_platform: node tests/reading_pipeline.js  (needs the site on :8788 with AI_MOCK=1, see tests/README.md)
// Daily reading pipeline (docs/social_reading, milestone 3), through the admin API, with the mock model:
//  · only an admin adds briefs; a brief needs level, topic, at least 200 characters of facts and a source with its licence
//  · a run takes one brief per category first (variety), at most «target» articles
//  · checks, each with a reason: 12 words in a row copied from the brief, a fact check that is not confirmed, the length for
//    the level, a title nearly the same as a recent article; the article keeps its source and licence
//  · auto off: everything is a draft; auto on: only an article without any issue is published, the rest stay drafts
//  · the daily run starts on the first student visit of the day (no cron in Pages) and runs once per UTC day
//  · the admin page «القراءة اليومية» (desktop and phone): list, editor (save → word analysis, publish), briefs, run, reports, settings
const { chromium } = require('playwright');
const { sql, enrolEmail } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const cookieOf = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
// the local server closes an idle keep-alive connection after a few seconds (this test waits for the database CLI in between);
// fetch then fails on the dead socket before the request is sent (UND_ERR_SOCKET, nothing in the server log): one retry
const go = (p, o) => fetch(L + p, o).catch((e) => { if (e && e.cause && e.cause.code === 'UND_ERR_SOCKET') return fetch(L + p, o); throw e; });
const call = async (p, body, cookie, method) => { const r = await go(p, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
  let j = null; try { j = await r.json(); } catch {} return { s: r.status, j, r }; };
const SRC = { name: 'Wikinews', url: 'https://de.wikinews.org/wiki/Hauptseite', lic: 'CC BY 2.5', lic_url: 'https://creativecommons.org/licenses/by/2.5/deed.de' };
// short A1 sentences (≤ 8 words); every sentence after the first gets a connector in the mock rewrite
const FACTS = (w) => [`In ${w} gibt es seit Montag neue Fahrräder.`, 'Die Stadt hat dreihundert Räder gekauft.', 'Man kann ein Rad mit dem Handy leihen.',
  'Eine Stunde kostet einen Euro.', 'Viele Menschen fahren jetzt zur Arbeit.', 'Die Busse sind am Morgen weniger voll.', 'Kinder dürfen ab zwölf Jahren fahren.',
  'Am Wochenende gibt es einen Kurs.', 'Dort lernen alle die Regeln im Verkehr.', 'Die Polizei hilft bei dem Kurs.', 'Im Sommer kommen noch mehr Räder.',
  'Die Bürger finden die Idee sehr gut.', 'Der Bürgermeister fährt auch jeden Tag.'].join(' ');

(async () => {
  // two letter words from the clock: titles of this run must not look like those of earlier runs on the same local copy
  const t1 = String(Date.now()).slice(-7).replace(/\d/g, (d) => 'abcdefghij'[d]), tag = t1 + ' ' + [...t1].reverse().join('') + 'x';
  const A = cookieOf((await call('/api/admin/login', { password: ADMIN_PW })).r); ok('admin logs in', !!A);
  const before = ((await call('/api/admin/settings', null, A)).j || {}).reading;
  const put = (o) => call('/api/admin/settings', { reading: { enabled: true, who: 'enrolled', days: 7, pass: 60, xp: { read: 15, quiz: 20, perfect: 10, day: 10 }, collect: false, ...o } }, A, 'PUT');
  await put({ auto: false, daily: false, target: 3 });
  const day = new Date().toISOString().slice(0, 10);
  try {
    await call('/api/admin/reading?briefs=1', null, A);   // creates the tables on a fresh copy
    sql("UPDATE reading_briefs SET status = 'skipped' WHERE status = 'new'");   // local copy: briefs left over by earlier runs
    // ---- who may add briefs, and what a brief needs
    ok('a visitor cannot add briefs', (await call('/api/admin/reading', { action: 'brief' })).s === 401);
    // a trainer is staff, but the reading editor, the briefs and the run are the admin's alone
    const tmail = `trp${Date.now()}@example.com`, tph = '017' + String(Date.now()).slice(-8);
    await call('/api/admin/trainers', { name: 'Trainer ' + tag, phone: tph, email: tmail, password: 'trainerpass123' }, A);
    const TR = cookieOf((await call('/api/admin/login', { email: tmail, password: 'trainerpass123' })).r);
    const trs = [(await call('/api/admin/reading', null, TR)).s, (await call('/api/admin/reading?briefs=1', null, TR)).s,
      (await call('/api/admin/reading', { action: 'run' }, TR)).s, (await call('/api/admin/reading', { action: 'brief', lv: 'A1', topic: 'x', facts: 'x' }, TR)).s];
    ok('a trainer logs in, but cannot read, add briefs to or run the reading pipeline', !!TR && trs.every((s) => s === 403), trs.join(','));
    const add = (topic, cat, facts, extra = {}) => call('/api/admin/reading', { action: 'brief', lv: 'A1', topic, cat, facts, src: SRC, ...extra }, A);
    ok('a brief without a source licence is refused', (await add('Ohne Quelle ' + tag, 'Umwelt', FACTS('Ulm'), { src: { name: 'x', url: 'https://x.example' } })).s === 400);
    for (const [label, fields] of [
      ['publisher home page', {url:'https://de.wikinews.org/'}],
      ['unapproved publisher', {url:'https://example.com/wiki/Artikel'}],
      ['wrong licence', {lic:'CC BY-SA 4.0'}],
      ['wrong licence URL', {lic_url:'https://creativecommons.org/licenses/by-sa/4.0/'}],
    ]) {
      ok('a brief is refused for ' + label, (await add('Quelle ' + tag, 'Umwelt', FACTS('Ulm'), {src:{...SRC,...fields}})).s === 400);
    }
    ok('a brief with too few facts is refused', (await add('Zu kurz ' + tag, 'Umwelt', 'Ein Satz. Noch ein Satz.')).s === 400);
    const B1 = (await add(`Leihräder für Ulm ${tag}`, 'Umwelt', FACTS('Ulm'))).j.id;
    const B2 = (await add(`Gärten auf Dächern ${tag}`, 'Umwelt', FACTS('Kiel'))).j.id;   // same category as B1: waits for variety
    const B3 = (await add(`Roboter in Schulen ${tag}`, 'Technologie', FACTS('Bonn'))).j.id;
    const B4 = (await add(`Neues Stadion Bremen ${tag}`, 'Sport', '[mock-copy] ' + FACTS('Bremen'))).j.id;
    const B5 = (await add(`Museum öffnet nachts ${tag}`, 'Kultur', '[mock-unsure] ' + FACTS('Trier'))).j.id;
    const B6 = (await add(`Kurzer Bericht Reisen ${tag}`, 'Reisen', 'In Lübeck gibt es einen neuen Hafen für Fähren. Die Schiffe fahren nach Schweden und Finnland. Eine Fahrt dauert neun Stunden. Viele Touristen kommen im Sommer. Die Tickets bekommt man online oder am Hafen.')).j.id;
    ok('six briefs saved', [B1, B2, B3, B4, B5, B6].every(Boolean));

    // ---- run 1: auto off, target 3, one brief per category first
    let r = (await call('/api/admin/reading', { action: 'run' }, A)).j;
    const st = (id) => sql(`SELECT status, article_id, reason FROM reading_briefs WHERE id = ${id}`)[0];
    const art = (id) => sql(`SELECT a.status, a.checks, a.src, a.paras, a.title FROM reading_articles a JOIN reading_briefs b ON b.article_id = a.id WHERE b.id = ${id}`)[0];
    ok('run 1 makes 3 articles (the target), all drafts while auto is off', r.ok && r.made === 3 && r.drafts === 3 && r.published === 0, JSON.stringify(r).slice(0, 300));
    ok('variety: Umwelt, Technologie and Sport first; the second Umwelt brief waits', ['used', 'used', 'used'].every((s, i) => st([B1, B3, B4][i]).status === s) && st(B2).status === 'new', JSON.stringify([B1, B2, B3, B4].map(st)));
    const a1 = art(B1), c1 = JSON.parse(a1.checks);
    ok('a clean article has no issues, its own wording and the source with its licence', c1.issues.length === 0 && JSON.parse(a1.src).lic === 'CC BY 2.5' && JSON.parse(a1.paras).flat().filter(Array.isArray).length > 60, JSON.stringify(c1.issues));
    const c4 = JSON.parse(art(B4).checks);
    ok('copied text is found: «12 or more words in a row copied from the source»', c4.issues.some((x) => /^wording:/.test(x)), JSON.stringify(c4.issues));

    // ---- run 2: auto on – only an article without issues is published
    await put({ auto: true, daily: false, target: 3 });
    r = (await call('/api/admin/reading', { action: 'run' }, A)).j;
    ok('run 2 takes the remaining briefs (Umwelt, Kultur, Reisen)', r.made === 3 && [B2, B5, B6].every((id) => st(id).status === 'used'), JSON.stringify(r).slice(0, 300));
    ok('auto on: the clean article is published', art(B2).status === 'published');
    const c5 = JSON.parse(art(B5).checks), c6 = JSON.parse(art(B6).checks);
    ok('a fact check that is not confirmed keeps the article a draft, with the reason', art(B5).status === 'draft' && c5.issues.some((x) => /^facts:/.test(x)), JSON.stringify(c5.issues));
    ok('too short for A1 keeps the article a draft, with the reason', art(B6).status === 'draft' && c6.issues.some((x) => /^length:/.test(x)), JSON.stringify(c6.issues));
    ok('the reasons are on the brief too', /facts:/.test(st(B5).reason) && /length:/.test(st(B6).reason));

    // ---- the same topic again within 30 days
    const B7 = (await add(`Leihräder für Ulm ${tag}`, 'Gesundheit', FACTS('Ulm'))).j.id;
    r = (await call('/api/admin/reading', { action: 'run' }, A)).j;
    const c7 = JSON.parse(art(B7).checks);
    ok('nearly the same title as a recent article: draft «duplicate» even with auto on', art(B7).status === 'draft' && c7.issues.some((x) => /^duplicate:/.test(x)), JSON.stringify(c7.issues));
    ok('fewer good briefs make fewer articles, with the reason', r.made === 1 && r.short === 2 && r.why_short === 'not enough new briefs', JSON.stringify(r).slice(0, 200));

    // ---- the daily run: first student visit of the day, once per day
    const reg = async (email) => { const x = await call('/api/auth/register', { first_name: 'Rana', last_name: 'Leser', phone: '0107' + String(Date.now()).slice(-7), email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '2000-01-02', birth_place: 'Cairo', lang: 'en' }); return cookieOf(x.r); };
    const email = `pipe${Date.now()}@example.com`, S1 = await reg(email); await enrolEmail(L, email, ['A1']);
    sql(`DELETE FROM reading_runs WHERE day = '${day}'`);   // local copy: forget today's run
    // the daily run counts today's pipeline articles against the target; those of earlier test runs today should not
    sql(`UPDATE reading_articles SET by = 'pipeline-test' WHERE by = 'pipeline' AND created >= '${day}'`);
    await put({ auto: false, daily: true, target: 10 });
    const B8 = (await add(`Bibliothek mit Café ${tag}`, 'Bildung', FACTS('Jena'))).j.id;
    ok('the student list still answers while the run starts', (await call('/api/me/reading', null, S1)).j.ok === true);
    let row = null; for (let i = 0; i < 20 && !(row && row.finished); i++) { await new Promise((z) => setTimeout(z, 500)); row = sql(`SELECT finished, state FROM reading_runs WHERE day = '${day}'`)[0]; }
    ok('the first visit of the day started the daily run and it finished', !!(row && row.finished) && JSON.parse(row.state).force === false, JSON.stringify(row));
    ok('the daily run used the new brief', st(B8).status === 'used', JSON.stringify(st(B8)));
    ok('the daily run reports what it made and why it is short (target 10, one new brief: 1 made, 9 short)', JSON.parse(row.state).made === 1 && JSON.parse(row.state).short === 9, row.state);
    const B9 = (await add(`Markt am Fluss ${tag}`, 'Lifestyle', FACTS('Passau'))).j.id;
    await call('/api/me/reading', null, S1); await new Promise((z) => setTimeout(z, 2500));
    ok('a second visit on the same day starts no second run (the brief waits for tomorrow)', st(B9).status === 'new');
    await call('/api/admin/reading', { action: 'skip', id: B9 }, A);
    ok('the admin can skip a brief', st(B9).status === 'skipped');

    // ---- admin view and audit
    const V = (await call('/api/admin/reading?briefs=1', null, A)).j;
    ok('the admin sees briefs and runs', V.ok && V.briefs.some((x) => x.id === B8) && V.runs.some((x) => x.day === day));
    const au = sql(`SELECT action FROM audit WHERE action IN ('reading.brief', 'reading.run', 'reading.skip') AND created >= '${day}'`).map((x) => x.action);
    ok('briefs, runs and skips are in the audit log', ['reading.brief', 'reading.run', 'reading.skip'].every((x) => au.includes(x)));
    // ---- the admin page in the browser
    const b = await chromium.launch();
    for (const [vw, vh, tagV] of [[1366, 900, 'desktop'], [390, 844, 'phone']]) {
      const C = await b.newContext({ viewport: { width: vw, height: vh }, isMobile: vw < 500 }), P = await C.newPage(), errs = [];
      P.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(e.message));
      await P.goto(L + '/admin/'); await P.fill('#pw', ADMIN_PW); await P.click('#lf button:not(#lts button)'); await P.waitForSelector('.kpi');
      const side = async (v) => { if (vw < 500) await P.click('#mMenu'); await P.click(`.side button[data-v="${v}"]`); };
      const fits = () => P.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
      await side('reading'); await P.waitForSelector('[data-rt="list"]'); await P.click('[data-rt="list"]'); await P.waitForSelector('#rdT tr[data-id]', { timeout: 8000 }).catch(() => {});
      ok(`${tagV}: the reading page lists the articles with their state`, await P.evaluate(() => !!document.querySelector('#rdT tr[data-id]')) && (await P.textContent('#view')).includes('منشورة'));
      ok(`${tagV}: the list fits the screen`, await fits());
      await P.click('[data-rt="edit"]'); await P.waitForSelector('#reT');
      const title = `Ein Tag im Park ${tag} ${tagV}`;
      await P.fill('#reT', title); await P.selectOption('#reL', 'A1');
      await P.fill('#reX', 'Lina geht in den Park. Die Sonne scheint.\n\nSie trifft Menschen aus vielen Städten. Die Abläufe sind klar.');
      await P.fill('#rsN', 'Eigener Text'); await P.fill('#rsU', 'https://dabeideutsch.com/'); await P.fill('#rsL', 'eigener Text');
      const qs = await P.$$('.rq'); await (await qs[0].$('.qq')).fill('Wohin geht Lina?');
      const os = await qs[0].$$('.qo'); await os[0].fill('In den Park.'); await os[1].fill('In die Schule.'); await os[2].fill('Nach Hause.');
      await P.click('#reSave'); await P.waitForFunction((t) => document.querySelector('#reT') && document.querySelector('#reT').value === t && /التحليل/.test(document.body.innerText), title, { timeout: 8000 }).catch(() => {});
      const row = sql(`SELECT id, status, quiz, words FROM reading_articles WHERE title = '${title}'`)[0];
      ok(`${tagV}: the editor saves a draft with its quiz and word analysis`, row && row.status === 'draft' && JSON.parse(row.quiz).length === 1 && JSON.parse(row.words).some((w) => w.l === 'Ablauf'), JSON.stringify(row || {}).slice(0, 160));
      ok(`${tagV}: the editor fits the screen`, await fits(), await P.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); const u = document.querySelector('#ui').getBoundingClientRect(); return r.width && (r.left < u.left - 1 || r.right > u.right + 1); }).slice(0, 5).map((e) => e.tagName + '#' + e.id + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().left) + '..' + Math.round(e.getBoundingClientRect().right)).join(' | ')));
      await P.click('button[data-ra="publish"]'); await P.waitForTimeout(800);
      ok(`${tagV}: publish from the editor`, sql(`SELECT status FROM reading_articles WHERE id = ${row && row.id}`)[0].status === 'published');
      await P.click('[data-rt="briefs"]'); await P.waitForSelector('#rbRun');
      await P.click('details.card summary'); await P.fill('#rbT', `Neue Brücke ${tag} ${tagV}`); await P.fill('#rbF', FACTS('Görlitz'));
      await P.fill('#rsN', 'Wikinews'); await P.fill('#rsU', SRC.url); await P.fill('#rsL', 'CC BY 2.5');
      await P.click('#rbAdd'); await P.waitForTimeout(900);
      ok(`${tagV}: a brief is added from the form`, sql(`SELECT COUNT(*) n FROM reading_briefs WHERE topic = 'Neue Brücke ${tag} ${tagV}'`)[0].n === 1);
      await P.click('#rbRun'); await P.waitForFunction(() => /اتعمل \d/.test(document.querySelector('#rbM').textContent), null, { timeout: 15000 }).catch(() => {});
      ok(`${tagV}: «run now» reports what it made`, /اتعمل \d/.test(await P.textContent('#rbM')), await P.textContent('#rbM'));
      await P.waitForTimeout(1700); ok(`${tagV}: briefs and runs fit the screen`, await fits());
      await P.click('[data-rt="reports"]'); await P.waitForSelector('#view h2');
      ok(`${tagV}: the reports page opens`, (await P.textContent('#view')).includes('بلاغات الكلمات'));
      await P.click('[data-rt="set"]'); await P.waitForSelector('#rsE');
      ok(`${tagV}: the settings show the module state`, await P.isChecked('#rsE') && (await P.inputValue('#rsG')) === '10');
      ok(`${tagV}: no JS errors on the admin page`, !errs.length, errs.join(' | '));
      await C.close();
    }
    await b.close();
  } catch (e) { ok('no crash', false, e.stack + ' cause: ' + (e.cause && (e.cause.code || e.cause.message))); }
  finally {
    await call('/api/admin/settings', { reading: before || {} }, A, 'PUT');
    try { sql("UPDATE reading_briefs SET status = 'skipped' WHERE status = 'new'"); } catch {}
  }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
