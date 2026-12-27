// Run from 10_platform: node tests/placement_score.js  (part 1 needs nothing; parts 2–3 need the site on :8788, see tests/README.md)
// The placement test is conservative (public/test/score.js, after the Goethe/telc pass rules but stricter):
//  1. the decision itself: guessing earns nothing, «nearly B1» is A2+, one weak skill or a weak lower level keeps the level
//     open, writing has to carry the level, the online test never gives more than B2
//  2. the real page (/test/) answered by three robots: all right → B2; first option always → A1 at most; right up to A2 and
//     guessing above → A2 or A2+, never B1; the floor check asks lower levels when a run starts high
//  3. the trainer review on the server: a certificate needs every skill at 15/25 (60 %) besides the total; the level may be
//     one step above the automatic one only with a written reason, never two
const SC = require('../public/test/score.js');
const L = process.env.BASE || 'http://127.0.0.1:8788', ADMIN_PW = process.env.ADMIN_PW || 'local-test-pass-123';
let pass = 0, fail = 0; const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' — ' + extra : '')); };
// k right answers out of n questions at a level, n options each
const items = (lv, k, n, opts = 3, extra = {}) => Array.from({ length: n }, (_, i) => ({ lv, ok: i < k, n: opts, ...extra }));
const good = (lvIdx, min) => ({ text: 'Ich finde, dass Homeoffice viele Vorteile hat, weil man Zeit spart. Außerdem kann man flexibel arbeiten. Trotzdem fehlt mir manchmal der Kontakt zu den Kollegen, denn im Büro spricht man öfter miteinander. Meiner Meinung nach ist eine Mischung am besten, obwohl nicht jeder Chef das gut findet. '.repeat(3), min, taskLevel: lvIdx });
const run = (g, r, h, writing) => SC.decide({ g, r, h, writing });

(async () => {
  // ---------- 1. the decision ----------
  // a guesser: one in three right everywhere (3 options), half of richtig/falsch
  let D = run([...items('A1', 3, 9), ...items('A2', 3, 9), ...items('B1', 2, 6)], [...items('A1', 2, 4, 2), ...items('A2', 2, 4, 2)], items('A1', 1, 4), good(1, 50));
  ok('guessing earns no level (1/3 right on 3 options = 0 % above chance)', D.level === -1 && D.label === 'unter A1', D.label + ' ' + JSON.stringify(D.byLv.A1));
  // the old rule took 60 % right as a level: here A2 with 6/9 grammar, 3/4 reading, 3/4 listening is 66 % raw – not secure any more
  D = run([...items('A1', 9, 9), ...items('A2', 6, 9)], items('A2', 3, 4, 2), items('A2', 3, 4), good(1, 50));
  ok('66 % raw on A2 (old rule: A2) is not enough: A1+', D.label === 'A1+' && D.byLv.A2.c < 60, D.label + ' c=' + D.byLv.A2.c);
  // A2 secure, B1 nearly: result A2+, never B1
  D = run([...items('A1', 6, 6), ...items('A2', 6, 6), ...items('B1', 5, 9)], [...items('A2', 4, 4, 2), ...items('B1', 3, 4)], [...items('A2', 4, 4), ...items('B1', 3, 4)], good(2, 80));
  ok('nearly B1 (≈ 65 % raw at B1) is A2+, start B1.2', D.label === 'A2+' && D.overall === 'A2' && D.start === 'B1.2', `${D.label} ${D.start} B1=${JSON.stringify(D.byLv.B1)}`);
  // B1 strong in grammar and reading but weak listening: like a failed module, B1 stays open
  D = run([...items('A1', 3, 3), ...items('A2', 3, 3), ...items('B1', 9, 9)], items('B1', 4, 4), items('B1', 1, 4), good(2, 80));
  ok('one weak skill at B1 (listening 1/4) keeps B1 open: A2+', D.label === 'A2+' && D.byLv.B1.weak.includes('h'), D.label + ' ' + JSON.stringify(D.byLv.B1));
  // B1 secure in every skill, writing good → B1
  const B1ok = () => [[...items('A1', 3, 3), ...items('A2', 3, 3), ...items('B1', 8, 9)], items('B1', 4, 4), items('B1', 4, 4)];
  D = run(...B1ok(), good(2, 80));
  ok('B1 secure in grammar, reading and listening with a B1 text: B1, start B2.1', D.label === 'B1' && D.start === 'B2.1', D.label + ' ' + D.start);
  // the same with a thin text: the writing does not carry B1
  D = run(...B1ok(), { text: 'Homeoffice ist gut. Ich mag es.', min: 80, taskLevel: 2 });
  ok('B1 answers with a thin text (7 words): A2+', D.label === 'A2+', D.label + ' ' + D.why.join(' | '));
  D = run(...B1ok(), { text: '', min: 80, taskLevel: 2 });
  ok('B1 answers without any writing: A2+', D.label === 'A2+', D.label);
  D = run(...B1ok(), good(1, 50));
  ok('a text written for an A2 task cannot confirm B1: A2+', D.label === 'A2+', D.label);
  // the routing climbed to B1 on lucky guesses, so the writing task was B1 (80 words): a good 56-word A2 email still carries
  // A2 (measured against the A2 length, 50), but can never carry B1 (CI run 49800005923 gave A1+ here before the fix)
  const A2mail = 'Liebe Mona, am Samstag war ich auf der Hochzeit von meinem Cousin. Viele Leute waren da, weil die Familie sehr groß ist. Wir haben getanzt und viel gegessen, aber die Musik war zu laut. Trotzdem war es ein schöner Abend und ich bin erst um drei Uhr nach Hause gekommen. Wie war dein Wochenende? Viele Grüße';
  const A2ok = () => [[...items('A1', 6, 6), ...items('A2', 6, 6), ...items('B1', 3, 9)], items('A2', 4, 4, 2), items('A2', 4, 4)];
  D = run(...A2ok(), { text: A2mail, min: 80, taskLevel: 2, mins: [30, 50, 80, 120] });
  ok('A2 answers, a 56-word A2 email written for the B1 task (routing climbed): A2 or A2+, not A1+', /^A2\+?$/.test(D.label), D.label + ' ' + D.why.join(' | '));
  D = run([...items('A1', 3, 3), ...items('A2', 3, 3), ...items('B1', 8, 9)], items('B1', 4, 4), items('B1', 4, 4), { text: A2mail, min: 80, taskLevel: 2, mins: [30, 50, 80, 120] });
  ok('…the same 56-word text cannot carry B1 (B1 keeps its own 80 words): A2+', D.label === 'A2+', D.label);
  // the floor: B1 answered well, but A2 badly → no B1
  D = run([...items('A1', 3, 3), ...items('A2', 1, 3), ...items('B1', 8, 9)], items('B1', 4, 4), items('B1', 4, 4), good(2, 80));
  ok('B1 answered well but A2 only 1/3: not B1 (A1 at most)', D.level <= 0, D.label);
  D = run(items('B1', 9, 9), items('B1', 4, 4), items('B1', 4, 4), good(2, 80));
  ok('B1 without any question at A1/A2 (no floor): not B1', D.level === -1, D.label);
  // too little evidence
  D = run([...items('A1', 3, 3), ...items('A2', 3, 3), ...items('B1', 3, 3)], [], [], good(2, 80));
  ok('three right B1 questions alone are not B1 (needs ≥ 6 questions)', D.label !== 'B1' && !D.byLv.B1.enough, D.label);
  // everything right: B2 – the online test never says C1
  D = run([...items('A1', 3, 3), ...items('A2', 3, 3), ...items('B1', 6, 6), ...items('B2', 9, 9)], [...items('B1', 4, 4), ...items('B2', 4, 4)], [...items('B1', 4, 4), ...items('B2', 4, 4)], good(3, 120));
  ok('all right with a B2 text: B2, start B2.4, never C1', D.label === 'B2' && D.start === 'B2.4' && !/C/.test(D.label), D.label + ' ' + D.start);
  ok('the B2 text must reach 120 words', SC.writingConfirms(3, { ...SC.writingOf('Ich finde das gut, weil es hilft, aber es ist teuer.', 120), min: 120, taskLevel: 3 }) === false);
  ok('chance correction: 2 of 3 right on 3 options is 50 % above chance; 4 of 4 richtig/falsch 100 %', Math.round(SC.corrected(items('A1', 2, 3)) * 100) === 50 && SC.corrected(items('A1', 4, 4, 2)) === 1);

  // ---------- 2. the real page ----------
  let chromium; try { ({ chromium } = require('playwright')); } catch { console.log('(playwright not found: page and server parts skipped)'); }
  const up = chromium && await fetch(L + '/test/').then((r) => r.ok).catch(() => false);
  // without the site the run fails (a skipped part must not look green); UNIT_ONLY=1 runs part 1 alone on purpose
  if (!up) { if (!process.env.UNIT_ONLY) ok('the local site answers on ' + L + ' (parts 2–3)', false); else console.log('(UNIT_ONLY: page and server parts not run)'); }
  else {
    const browser = await chromium.launch();
    // robot: 'right' answers every question right; 'first' always the first option shown; 'toA2' right up to A2, first option above
    const robot = async (mode, self, text) => {
      const ctx = await browser.newContext({ locale: 'de-DE' }), p = await ctx.newPage(), errs = [];
      p.on('pageerror', (e) => e.message === 'gis is not defined' || errs.push(String(e)));
      await p.addInitScript(() => { window.speechSynthesis && (window.speechSynthesis.speak = () => {}); });
      await p.addInitScript({ path: require.resolve('../public/test/bank.js') });   // the robot's own copy of the answers: the page need not have them as a global
      await p.goto(L + '/test/?lang=de'); await p.waitForSelector('#go');
      await p.selectOption('#goal', { index: 1 }); await p.selectOption('#self', String(self)); await p.click('#go');
      const seen = [], moved = [0, 0];
      for (let step = 0; step < 40; step++) {
        await p.waitForSelector('#nx, #rf, #sendL, #skip', { timeout: 15000 });
        const t = await p.$eval('#app', (e) => (e.querySelector('.tcard .eyebrow') || e).textContent.slice(0, 120));
        if (/Sprechen/.test(t) && await p.$('#skip')) { await p.click('#skip'); await p.click('#skip'); break; }
        if (/Schreiben/.test(t)) { await p.fill('#wt', text); await p.click('#nx'); if (await p.$('#wwarn')) await p.click('#nx'); continue; }
        if (!/Grammatik|Lesen|Hören/.test(t)) break;
        const lvs = await p.evaluate((mode) => {
          const B = window.BANK, norm = (s) => String(s).replace(/[\s _]/g, '').replace(/^\d+\./, ''), out = [];
          const pool = []; for (const lv of B.levels) { B.grammar[lv].forEach((x) => pool.push({ ...x, lv })); B.reading[lv].items.forEach((x) => pool.push({ ...x, lv })); B.listening[lv].forEach((c) => c.items.forEach((x) => pool.push({ ...x, lv }))); }
          document.querySelectorAll('.qq').forEach((q) => {
            const qt = norm(q.querySelector('.qt').textContent), it = pool.find((x) => norm(x.q) === qt), ins = q.querySelectorAll('input');
            const right = it && [...ins].find((i) => +i.value === it.a);
            const low = it && (it.lv === 'A1' || it.lv === 'A2');
            (mode === 'right' || (mode === 'toA2' && low) ? right : ins[0]).click(); out.push(it ? it.lv : '?');
            if (ins.length > 2) window.__moved = (window.__moved || 0) + ([...ins].some((x, k) => +x.value !== k) ? 1 : 0), window.__multi = (window.__multi || 0) + 1;
          });
          return out;
        }, mode);
        if (/Grammatik/.test(t)) seen.push(...lvs);
        const mv = await p.evaluate(() => [window.__moved || 0, window.__multi || 0]); moved[0] += mv[0]; moved[1] += mv[1]; await p.evaluate(() => { window.__moved = 0; window.__multi = 0; });
        await p.click('#nx');
      }
      await p.waitForSelector('#rf, #sendL', { timeout: 15000 });
      const lvl = await p.evaluate(() => localStorage.getItem('dd_level'));
      await ctx.close(); return { lvl: String(lvl || ''), seen, errs, moved };
    };
    const essay = 'Sehr geehrte Damen und Herren, ich habe im letzten Monat einen Intensivkurs an Ihrer Schule besucht und bin leider sehr unzufrieden. Obwohl im Prospekt zwölf Teilnehmer versprochen wurden, waren wir fast zwanzig Personen im Raum. Außerdem fiel der Unterricht dreimal aus, ohne dass wir rechtzeitig informiert wurden. Deshalb konnte ich mich nicht richtig auf meine Prüfung vorbereiten, und ich musste einen neuen Termin bezahlen. Einerseits verstehe ich, dass Lehrkräfte krank werden können, andererseits erwarte ich als Kundin eine zuverlässige Organisation. Ich bitte Sie daher, mir einen Teil der Kursgebühr zu erstatten oder mir einen kostenlosen Aufbaukurs anzubieten. Sollte ich bis Ende des Monats nichts von Ihnen hören, werde ich mich an die Verbraucherzentrale wenden. Ich freue mich auf Ihre baldige Antwort, weil ich die Angelegenheit gern schnell klären möchte. Mit freundlichen Grüßen';
    ok('the B2 letter of the robot is long enough (≥ 120 words)', SC.writingOf(essay, 120).words >= 120, String(SC.writingOf(essay, 120).words));
    let R = await robot('right', 3, essay);
    ok('page: every answer right with a B2 complaint letter → B2', /^B2 /.test(R.lvl), R.lvl);
    ok('page: a run that climbs to B2 also asks A1 (floor check)', R.seen.includes('A1') && R.seen.includes('A2'), R.seen.join(','));
    ok('page: no script errors (right)', !R.errs.length, R.errs.join(' | '));
    ok('page: options of 3+ choices appear in a new order (the right answer is not always in the same place)', R.moved[1] >= 10 && R.moved[0] >= R.moved[1] / 2, R.moved.join(' of '));
    R = await robot('first', 1, 'Hallo Anna, ich kann am Samstag nicht kommen, weil ich arbeiten muss. Hast du am Sonntag Zeit?');
    ok('page: always the first option (options shuffled) → A1 at most', /A1\.[12]$/.test(R.lvl), R.lvl);
    R = await robot('toA2', 1, 'Liebe Mona, am Samstag war ich auf der Hochzeit von meinem Cousin. Viele Leute waren da, weil die Familie sehr groß ist. Wir haben getanzt und viel gegessen, aber die Musik war zu laut. Trotzdem war es ein schöner Abend und ich bin erst um drei Uhr nach Hause gekommen. Wie war dein Wochenende? Viele Grüße');
    ok('page: right up to A2, guessing above → A2 or A2+, never B1', /^A2\+? /.test(R.lvl), R.lvl);
    await browser.close();

    // ---------- 3. the trainer review on the server ----------
    const { sql } = require('./fixture');
    const ck = (r) => (r.headers.get('set-cookie') || '').split(';')[0];
    const call = async (path, body, cookie) => { const r = await fetch(L + path, { method: body ? 'POST' : 'GET', headers: { 'content-type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) }, body: body ? JSON.stringify(body) : undefined }); let j = {}; try { j = await r.json(); } catch {} return { r, j }; };
    const T = String(Date.now()).slice(-8), email = `pls${T}@example.com`;
    const reg = await call('/api/auth/register', { first_name: 'Placement', last_name: 'Test', phone: '0155' + T.slice(-7), email, password: 'secret123', country: 'Egypt', city: 'Cairo', birth_date: '1999-01-01', birth_place: 'Cairo', lang: 'ar' });
    const S = ck(reg.r), A = ck((await call('/api/admin/login', { password: ADMIN_PW })).r);
    await call('/api/placement', { goal: 'Arbeit', level: 'A2', scores: { label: 'A2+', start: 'B1.2', Grammatik: 70, Lesen: 75, Hören: 70, Schreiben: 60 }, detail: { rule: 'v2' }, writing: 'Text', lang: 'ar' }, S);
    const lead = sql(`SELECT id FROM leads WHERE email = '${email}' ORDER BY id DESC LIMIT 1`)[0].id;
    const rel = (o) => call('/api/admin/placements', { id: lead, action: 'release', start: 'B1.1', note: '', ...o }, A).then((x) => x.j);
    const pts = { Hören: 20, Lesen: 20, Schreiben: 18, Sprechen: 18 };
    let r = await rel({ level: 'B2', points: pts, note: 'Spricht sehr flüssig und sicher im Gespräch.' });
    ok('server: two levels above the automatic A2+ (B2) is refused, even with a reason', !r.ok && r.code === 'raise2', JSON.stringify(r).slice(0, 160));
    r = await rel({ level: 'B1', points: pts, note: 'gut' });
    ok('server: one level above (B1) without a written reason is refused', !r.ok && r.code === 'raise', JSON.stringify(r).slice(0, 160));
    r = await rel({ level: 'A2', points: { Hören: 25, Lesen: 25, Schreiben: 14, Sprechen: 20 } });
    ok('server: total 84 but writing 14/25 (< 60 %) → no certificate', !r.ok && r.code === 'skill', JSON.stringify(r).slice(0, 160));
    r = await rel({ level: 'A2', points: { Hören: 25, Lesen: 25, Schreiben: 14, Sprechen: 20 }, report_only: true });
    ok('server: the same as a report without certificate is allowed', r.ok && !r.cert_id, JSON.stringify(r).slice(0, 160));
    r = await rel({ level: 'B1', points: { Hören: 25, Lesen: 25, Schreiben: 14, Sprechen: 20 }, note: 'Im Gespräch klar B1: begründet Meinungen, nutzt Nebensätze.', report_only: true });
    ok('server: after a release, the base stays the automatic level (A2+ → B1 one step, with reason)', r.ok, JSON.stringify(r).slice(0, 160));
    r = await rel({ level: 'B2', points: pts, note: 'Im Gespräch klar B2: begründet Meinungen, nutzt Nebensätze.', report_only: true });
    ok('server: …and a second release cannot climb further (B2 refused)', !r.ok && r.code === 'raise2', JSON.stringify(r).slice(0, 160));
  }
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
