// Run from 10_platform: node tests/reading.js  (needs the site on :8788, see tests/README.md)
// Daily reading (docs/social_reading, milestone 1), through the API and in the browser:
//  · access: visitors 401, students without a level 403 while «who = enrolled», students with a level may read; admin only edits
//  · an article is analysed once: lexicon words carry lemma, article, plural, infinitive and separable prefix; an unknown word
//    has no meaning instead of an invented one; the page gets no quiz answer key before a pass
//  · the 7-day life: 7 days minus a minute is active, 7 days plus a second has expired (gone from the list and, for a student who
//    never opened it, from the API); history, the quiz result, saved words and XP stay; republish gives a new life
//  · XP once per event (read, quiz, perfect, day) on the server; replays and expired articles add nothing; points table too
//  · saved words come from the stored article (a tampered token is refused) and outlive the article
//  · the reader: tap a word → popup (lemma, plural, meaning), Esc closes and focus returns; save; quiz; «My words» and review
const { chromium, devices } = require('playwright'); const { openTab } = require('./_nav'); const { sql, enrolEmail } = require('./fixture');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
const cookieOf = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
const call = async (p, body, cookie, method) => { const r = await fetch(L + p, { method: method || (body ? 'POST' : 'GET'), headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
  let j = null; try { j = await r.json(); } catch {} return { s: r.status, j, r }; };
const iso = (ms) => new Date(Date.now() - ms).toISOString(), DAY = 864e5;
const TEXT = 'Lina nimmt jeden Tag an einem Kurs teil. Die Abläufe in der Schule sind klar. Sie lernt eine neue Sprache für ihren Beruf.\n\nIn vielen Städten fängt der Kurs am Abend an. Menschen mit Erfahrung helfen. Das Wort Quantencomputer kennt Lina noch nicht.';
const QUIZ = [{ q: 'Was macht Lina jeden Tag?', o: ['Sie nimmt an einem Kurs teil.', 'Sie kauft ein.', 'Sie arbeitet in Berlin.'], a: 0, x: 'Satz 1: Lina nimmt jeden Tag an einem Kurs teil.' },
  { q: 'Wann fängt der Kurs in vielen Städten an?', o: ['am Abend', 'am Morgen', 'am Mittag'], a: 0, x: 'Absatz 2, Satz 1.' },
  { q: 'Welches Wort kennt Lina noch nicht?', o: ['Quantencomputer', 'Sprache', 'Beruf'], a: 0, x: 'Letzter Satz.' }];
const SRC = { name: 'Wikipedia: Sprachkurs', url: 'https://de.wikipedia.org/wiki/Sprachkurs', lic: 'CC BY-SA 4.0', lic_url: 'https://creativecommons.org/licenses/by-sa/4.0/deed.de' };
const ans = (n) => QUIZ.map((q, i) => (i < n ? q.o[q.a] : q.o[(q.a + 1) % q.o.length]));
const findTok = (a, s) => { for (const [pi, row] of a.paras.entries()) for (const [ti, x] of row.entries()) if (Array.isArray(x) && x[0] === s) return { pi, ti, w: a.words[x[1]] }; return null; };

(async () => {
  const T = Date.now(), tag = String(T).slice(-7);
  const A = cookieOf((await call('/api/admin/login', { password: ADMIN_PW })).r); ok('admin logs in', !!A);
  const before = (await call('/api/admin/settings', null, A)).j || {};
  const put = (reading) => call('/api/admin/settings', { reading }, A, 'PUT');
  await put({ enabled: true, who: 'enrolled', days: 7, pass: 60, xp: { read: 15, quiz: 20, perfect: 10, day: 10 } });
  try {
    // ---- accounts
    const reg = async (email) => { const r = await call('/api/auth/register', { first_name: 'Rana', last_name: 'Leser', phone: '0105' + tag + email.length, email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '2000-01-02', birth_place: 'Cairo', lang: 'en' }); return cookieOf(r.r); };
    const email = `reader${tag}@example.com`, S1 = await reg(email); await enrolEmail(L, email, ['A1']);
    const uid = sql(`SELECT id FROM users WHERE email = '${email}'`)[0].id;
    const F = await reg(`free${tag}@example.com`);
    ok('visitor: 401', (await call('/api/me/reading')).s === 401);
    ok('student without a level: 403 while the module is for enrolled students', (await call('/api/me/reading', null, F)).s === 403);
    ok('student: /api/me says reading is on', (await call('/api/me', null, S1)).j.reading === true);
    ok('student cannot use the admin editor', [401, 403].includes((await call('/api/admin/reading', { action: 'save', lv: 'A1', title: 'x', text: 'x' }, S1)).s));

    // ---- the editor analyses the words once
    let r = await call('/api/admin/reading', { action: 'save', lv: 'A1', cat: 'Bildung', title: 'Lina lernt Deutsch ' + tag, summary: 'Ein Tag im Sprachkurs.', text: TEXT, quiz: QUIZ, src: SRC, alt: 'Ein Kursraum' }, A);
    ok('admin saves an article (draft) with word analysis', r.j && r.j.ok && r.j.stats.words > 30 && r.j.stats.known >= 8, JSON.stringify(r.j));
    const id = r.j.id;
    const AD = (await call('/api/admin/reading?id=' + id, null, A)).j.a;
    const tk = (s) => findTok(AD, s);
    ok('«Abläufe» → der Ablauf, plural Abläufe, checked in the lexicon', tk('Abläufe') && tk('Abläufe').w.l === 'Ablauf' && tk('Abläufe').w.g === 'der' && tk('Abläufe').w.pl === 'Abläufe' && tk('Abläufe').w.src === 'lex', JSON.stringify(tk('Abläufe')));
    ok('«nimmt … teil» → teilnehmen, separable prefix «teil»', tk('nimmt') && tk('nimmt').w.l === 'teilnehmen' && tk('nimmt').w.sep === 'teil', JSON.stringify(tk('nimmt')));
    ok('«fängt … an» → anfangen, separable prefix «an»', tk('fängt') && tk('fängt').w.l === 'anfangen' && tk('fängt').w.sep === 'an', JSON.stringify(tk('fängt')));
    ok('«Städten» → die Stadt, plural Städte (umlaut)', tk('Städten') && tk('Städten').w.l === 'Stadt' && tk('Städten').w.pl === 'Städte' && tk('Städten').w.g === 'die', JSON.stringify(tk('Städten')));
    ok('«Menschen» → der Mensch', tk('Menschen') && tk('Menschen').w.l === 'Mensch' && tk('Menschen').w.g === 'der');
    ok('an unknown word gets no invented meaning', tk('Quantencomputer') && tk('Quantencomputer').w.src === '' && !tk('Quantencomputer').w.ar, JSON.stringify(tk('Quantencomputer')));
    // the same verb forms without their prefix in the sentence are the plain verb, never the prefixed one
    const r2 = await call('/api/admin/reading', { action: 'save', lv: 'A1', cat: 'Bildung', title: 'Ohne Vorsilbe ' + tag, summary: 'Test.', text: 'Er nimmt das Buch. Sie fängt den Ball.', quiz: QUIZ, src: SRC, alt: 'Ein Buch' }, A);
    const AD2 = (await call('/api/admin/reading?id=' + r2.j.id, null, A)).j.a, tk2 = (s) => findTok(AD2, s);
    ok('«nimmt» with no «teil»/«an» in the sentence → nehmen (no prefix)', tk2('nimmt') && tk2('nimmt').w.l === 'nehmen' && tk2('nimmt').w.sep === '', JSON.stringify(tk2('nimmt')));
    ok('«fängt» with no «an» → not anfangen', tk2('fängt') && tk2('fängt').w.l !== 'anfangen', JSON.stringify(tk2('fängt')));
    ok('the text keeps every character (tokens join back to the paragraphs)', AD.paras.map((row) => row.map((x) => (Array.isArray(x) ? x[0] : x)).join('')).join('\n\n') === TEXT);

    // ---- draft → published
    let list = (await call('/api/me/reading', null, S1)).j;
    ok('a draft is not listed', !list.items.some((a) => a.id === id));
    ok('a draft cannot be opened by a student', (await call('/api/me/reading/a?id=' + id, null, S1)).s === 404);
    await call('/api/admin/reading', { action: 'publish', id }, A);
    list = (await call('/api/me/reading', null, S1)).j;
    const card = list.items.find((a) => a.id === id);
    ok('published: listed with level, category, minutes, date, source and status «new»', card && card.lv === 'A1' && card.cat === 'Bildung' && card.minutes >= 1 && card.published_at && card.src.name === SRC.name && card.st === 'new', JSON.stringify(card));
    ok('an article without its own picture shows the photo of its category', card && card.img === '/learn/img/rd/bildung.webp' && (await fetch(L + card.img)).status === 200, card && card.img);
    r = await call('/api/me/reading/a?id=' + id, null, S1);
    ok('the article comes with its words and source, the quiz without answers or explanations', r.j.ok && r.j.a.words.length > 10 && r.j.a.src.lic === 'CC BY-SA 4.0' && r.j.a.quiz.length === 3 && r.j.a.quiz.every((q) => !('a' in q) && !('x' in q)) && !JSON.stringify(r.j.a.quiz).includes('Satz 1'));

    // ---- quiz and XP (server)
    r = await call('/api/me/reading/done', { id, ans: ans(1) }, S1);
    ok('1 of 3 right (33 %) → not passed, no keys, no XP', r.j.ok && !r.j.pass && r.j.score === 33 && r.j.keys === null && r.j.xp === 0 && r.j.right.join() === 'true,false,false', JSON.stringify(r.j));
    r = await call('/api/me/reading/done', { id, ans: ans(2) }, S1);
    ok('2 of 3 right (66 % ≥ 60 %) → passed: article 15 + quiz 20 + day 10 = 45 XP, keys with explanations', r.j.pass && r.j.xp === 45 && r.j.keys.length === 3 && r.j.keys[0].x.startsWith('Satz 1') && r.j.streak === 1, JSON.stringify(r.j));
    r = await call('/api/me/reading/done', { id, ans: ans(3) }, S1);
    ok('then 3 of 3 → only the perfect bonus (10 XP)', r.j.pass && r.j.xp === 10, JSON.stringify(r.j));
    const rep = await Promise.all([1, 2, 3].map(() => call('/api/me/reading/done', { id, ans: ans(3) }, S1)));
    ok('replays (also at the same time) add no XP', rep.every((x) => x.j.ok && x.j.xp === 0));
    let xp = (await call('/api/me/xp', null, S1)).j;
    ok('XP ledger: 55 in 4 events, streak 1', xp.total === 55 && xp.recent.length === 4 && xp.streak === 1, JSON.stringify(xp).slice(0, 160));
    ok('the points table (leaderboard) got the same 55', sql(`SELECT SUM(pts) n FROM points WHERE user_id = ${uid}`)[0].n === 55);
    ok('the browser cannot send points: a request with «xp» is ignored', (await call('/api/me/reading/done', { id, ans: ans(3), xp: 999, pts: 999 }, S1)).j.xp === 0);

    // ---- saved words
    const a1 = (await call('/api/me/reading/a?id=' + id, null, S1)).j.a, ab = findTok(a1, 'Abläufe');
    ok('after the pass the page shows the answers', a1.st === 'done' && a1.quiz[0].a === QUIZ[0].o[0]);
    r = await call('/api/me/vocab', { a: id, pi: ab.pi, ti: ab.ti }, S1);
    ok('save «Abläufe» → my words get «Ablauf»', r.j.ok && r.j.lemma === 'Ablauf');
    r = await call('/api/me/vocab', { a: id, pi: 0, ti: 1 }, S1);
    ok('a token that is not a word is refused (record comes from the server)', r.s === 400);
    let V = (await call('/api/me/vocab', null, S1)).j;
    const vAb = V.items.find((v) => v.lemma === 'Ablauf');
    ok('my words: der Ablauf with plural, meaning, the sentence and the article title', vAb && vAb.info.g === 'der' && vAb.info.pl === 'Abläufe' && vAb.info.ar && vAb.sentence === 'Die Abläufe in der Schule sind klar.' && vAb.title.startsWith('Lina lernt'), JSON.stringify(vAb));
    ok('a new word is due for review', V.due === 1 && V.total === 1);
    await call('/api/me/vocab/review', { id: vAb.id, ok: true }, S1);
    V = (await call('/api/me/vocab?st=due', null, S1)).j;
    ok('«knew it» moves it to tomorrow (not due now)', V.items.length === 0 && V.total === 1);
    ok('search and level filter', (await call('/api/me/vocab?q=Abl', null, S1)).j.items.length === 1 && (await call('/api/me/vocab?lv=B2', null, S1)).j.items.length === 0 && (await call('/api/me/vocab?lv=A1', null, S1)).j.items.length === 1);
    const other = (await call('/api/me/vocab', null, F)).s;
    ok('another account cannot list them (403 without a level; own rows only)', other === 403);

    // ---- the 7-day life (server side, exact boundary)
    r = await call('/api/admin/reading', { action: 'save', lv: 'A2', cat: 'Natur', title: 'Grenze ' + tag, text: 'Der Kurs fängt am Abend an.', quiz: [] }, A); const id2 = r.j.id;
    await call('/api/admin/reading', { action: 'publish', id: id2 }, A);
    sql(`UPDATE reading_articles SET published_at = '${iso(7 * DAY - 60e3)}' WHERE id = ${id2}`);
    ok('7 days minus a minute: still active', (await call('/api/me/reading', null, S1)).j.items.some((a) => a.id === id2));
    sql(`UPDATE reading_articles SET published_at = '${iso(7 * DAY + 1e3)}' WHERE id = ${id2}`);
    ok('7 days plus a second: gone from the active list', !(await call('/api/me/reading', null, S1)).j.items.some((a) => a.id === id2));
    ok('…and a student who never opened it cannot open it by its id', (await call('/api/me/reading/a?id=' + id2, null, S1)).s === 404);
    ok('…the admin sees it as expired, not deleted', (await call('/api/admin/reading?status=expired', null, A)).j.items.some((a) => a.id === id2 && !a.active));
    // the student's own article expires: history, result, words and XP stay; no new XP
    sql(`UPDATE reading_articles SET published_at = '${iso(8 * DAY)}' WHERE id = ${id}`);
    list = (await call('/api/me/reading', null, S1)).j;
    ok('expired article: not in the active list, in the history marked expired and done', !list.items.some((a) => a.id === id) && list.history.some((a) => a.id === id && a.expired && a.st === 'done'));
    r = await call('/api/me/reading/a?id=' + id, null, S1);
    ok('the student can still open it from the history (archived notice)', r.j.ok && r.j.a.expired === true);
    ok('no XP from an expired article', (await call('/api/me/reading/done', { id, ans: ans(3) }, S1)).j.xp === 0);
    ok('saved words and XP survive the expiry', (await call('/api/me/vocab', null, S1)).j.total === 1 && (await call('/api/me/xp', null, S1)).j.total === 55);
    await call('/api/admin/reading', { action: 'archive', id }, A);
    ok('archived: still in the student\'s history, nothing deleted', (await call('/api/me/reading', null, S1)).j.history.some((a) => a.id === id) && sql(`SELECT COUNT(*) n FROM reading_progress WHERE user_id = ${uid} AND article_id = ${id}`)[0].n === 1);
    await call('/api/admin/reading', { action: 'republish', id }, A);
    ok('republish: active again with a new date', (await call('/api/me/reading', null, S1)).j.items.some((a) => a.id === id && Date.parse(a.published_at) > T - 6e4));
    ok('every admin action is in the audit log', sql(`SELECT COUNT(*) n FROM audit WHERE action LIKE 'reading.%' AND target = '${id}'`)[0].n >= 4);

    // ---- report a wrong meaning
    await call('/api/me/reading/report', { a: id, pi: ab.pi, ti: ab.ti, note: 'Abläufe' }, S1);
    const reps = (await call('/api/admin/reading?reports=1', null, A)).j.reports;
    const myRep = reps.find((x) => x.ref === `${id}:${ab.pi}:${ab.ti}`);
    ok('a «wrong meaning» report reaches the admin', !!myRep);
    await call('/api/admin/reading', { action: 'report', id: myRep.id }, A);
    ok('the admin closes it', !(await call('/api/admin/reading?reports=1', null, A)).j.reports.some((x) => x.id === myRep.id));

    // ---- deleting a (test) account removes its reading data too (words, XP, progress, reports)
    const demail = `rdeleted${tag}@example.com`, D = await reg(demail); await enrolEmail(L, demail, ['A1']);
    const du = sql(`SELECT id, phone FROM users WHERE email = '${demail}'`)[0];
    await call('/api/me/reading/a?id=' + id, null, D); await call('/api/me/reading/done', { id, ans: ans(3) }, D);
    await call('/api/me/vocab', { a: id, pi: ab.pi, ti: ab.ti }, D); await call('/api/me/reading/report', { a: id, pi: ab.pi, ti: ab.ti, note: 'x' }, D);
    const rows = () => ['reading_progress', 'user_vocab', 'xp_events', 'reports'].map((t) => sql(`SELECT COUNT(*) n FROM ${t} WHERE user_id = ${du.id}`)[0].n);
    const had = rows();
    const del = await call('/api/admin/students', { id: du.id, action: 'delete', confirm: du.phone, force: true }, A);
    ok('deleting an account removes its reading progress, words, XP and reports', had.every((n) => n > 0) && del.j && del.j.ok && rows().every((n) => n === 0), JSON.stringify({ had, after: rows(), del: del.j }));

    // ---- the reader in the browser: Arabic phone, English desktop
    const b = await chromium.launch(); const errs = [];
    for (const [lg, opt] of [['ar', { ...devices['Pixel 7'] }], ['en', { viewport: { width: 1280, height: 860 } }]]) {
      const c = await b.newContext({ ...opt, locale: lg }); await c.addCookies([{ name: S1.split('=')[0], value: S1.split('=').slice(1).join('='), url: L }]);
      await c.addInitScript((lg) => { try { localStorage.setItem('lang', lg); localStorage.setItem('dd_lang', lg); localStorage.setItem('dd_test_skip', String(Date.now())); } catch (e) {} }, lg);
      const p = await c.newPage(); p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(lg + ': ' + e.message));
      await p.goto(L + '/app/#home'); await openTab(p, 'mag'); await p.waitForSelector('#rdList');
      ok(lg + ': the reading tab lists the article as a card', !!(await p.$(`.rdc[data-rid="${id}"]`)));
      ok(lg + ': list fits the screen', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
      await p.click(`.rdc[data-rid="${id}"]`); await p.waitForSelector('#rdText .w');
      ok(lg + ': article shows the source with its licence link', /CC BY-SA 4\.0/.test(await p.textContent('#rdSrc')) && !!(await p.$('#rdSrc a[href^="https://creativecommons.org"]')));
      const w = p.locator('#rdText .w', { hasText: /^Abläufe$/ }).first(); await w.focus(); await p.keyboard.press('Enter'); await p.waitForSelector('#rdPop');
      const pop = await p.textContent('#rdPop');
      ok(lg + ': tapping «Abläufe» (keyboard) shows der Ablauf, the plural and a meaning', /der\s*Ablauf/.test(pop) && /Abläufe/.test(pop) && (lg === 'ar' ? /سير العمل/.test(pop) : /process/.test(pop)), pop.slice(0, 120));
      if (lg === 'ar') ok('ar: the word sheet sits at the bottom of the phone screen', await p.$eval('#rdPop', (e) => Math.abs(e.getBoundingClientRect().bottom - innerHeight) < 2));
      else ok('en: the popup opens next to the word', await p.$eval('#rdPop', (e) => { const r = e.getBoundingClientRect(), w = [...document.querySelectorAll('#rdText .w')].find((x) => x.textContent === 'Abläufe').getBoundingClientRect(); return Math.abs(r.top - (w.bottom + 8)) < 3 || Math.abs(r.bottom - (w.top - 8)) < 3; }));
      await p.keyboard.press('Escape');
      ok(lg + ': Esc closes it and focus goes back to the word', !(await p.$('#rdPop')) && await p.evaluate(() => document.activeElement && document.activeElement.textContent === 'Abläufe'));
      await p.click('#rdText .w >> text=Quantencomputer'); await p.waitForSelector('#rdPop');
      ok(lg + ': a word without a meaning says so and offers no «save»', !(await p.$('#rdPop [data-save]')) && (await p.textContent('#rdPop')).length > 10);
      await p.click('#rdPop [data-x]');
      await p.click('#rdText .w >> text=Sprache'); await p.waitForSelector('#rdPop [data-save]'); await p.click('#rdPop [data-save]');
      await p.waitForFunction(() => /✓/.test(document.querySelector('#rdPop [data-m]').textContent));
      ok(lg + ': «save» puts the word into my words', true);
      await p.click('#rdPop [data-x]');
      ok(lg + ': passed article shows the answers and its done state', (await p.$$('.rdq .o.ok')).length === 3 && await p.$eval('#rdCheck', (e) => e.disabled));
      ok(lg + ': article page fits the screen', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
      await p.goto(L + '/app/#home'); await openTab(p, 'mag'); await p.waitForSelector('.rdtabs'); await p.click('.rdtabs [data-lgo], .topline [data-lgo]');
      await p.waitForSelector('#vcList');
      ok(lg + ': my words lists Ablauf and Sprache', /Ablauf/.test(await p.textContent('#vcList')) && /Sprache/.test(await p.textContent('#vcList')));
      if (lg === 'ar') { await p.click('#vcRev'); await p.waitForSelector('#vcCard'); await p.click('#vcShow'); ok('ar: review shows the meaning on request', await p.$eval('#vcM', (e) => !e.hidden)); await p.click('[data-k="1"]'); await p.waitForSelector('#vcFin'); ok('ar: review ends', true); }
      await c.close();
    }
    ok('no JS errors', !errs.length, errs.join(' | '));
    await b.close();
  } finally {
    await put(before.reading || {});   // the module goes back to how it was for the other tests
  }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); console.log(`\n${pass} passed, ${fail + 1} failed`); process.exit(1); });
