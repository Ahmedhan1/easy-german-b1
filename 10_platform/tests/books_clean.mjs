import fs from 'fs';
import { fixChapters, openAnswers, tellScenes, wordBanks, filmGaps } from '../../05_digital/scale/src/book-fixes.js';
const src = fs.readFileSync(new URL('../../05_digital/scale/src/worker.js', import.meta.url),'utf8');
const i = src.indexOf('var AD_UP'), j = src.indexOf('// the Grammar Compass of a level');
const { cleanBook } = new Function('fixChapters', 'openAnswers', 'tellScenes', 'wordBanks', 'filmGaps', src.slice(i, j) + '; return { cleanBook };')(fixChapters, openAnswers, tellScenes, wordBanks, filmGaps);
const T = (t, text, flag) => ({ id: 's' + t, t, text, ...(flag ? { flag: 'unclear', note: 'x' } : {}) });
const book = { edition: 'Pilot edition 0.9 (pre-QA)', chapters: [
  { kap: 8, title_de: 'Wie siehst du aus?', transcript: [T(0, 'Hallo!'), T(300, 'Dieses Video wird unterstützt von NordVPN (WERBUNG).'), T(320, 'Mit NordVPN surft ihr sicher.'), T(340, 'Zwischenzeile zum Angebot'), T(360, 'Code EASYGERMAN bei NordVPN.'), T(400, 'Zurück zum Thema', true), T(700, 'Für nur 5 Euro im Monat seid ihr dabei.'), T(900, 'Die Werbung ist vorbei, der Film geht weiter.')] },
  { kap: 9, title_de: 'Wie siehst du aus?', transcript: [] } ] };
const out = cleanBook('window.BOOK = ' + JSON.stringify(book) + ';');
const d = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1));
const texts = d.chapters[0].transcript.map((x) => x.text);
console.log(d.edition, '|', d.chapters[1].title_de, '|', JSON.stringify(texts), '|', d.chapters[0].transcript.some((x) => x.flag));
const ok = d.edition === 'dabei Deutsch' && /Teil 2/.test(d.chapters[1].title_de) && !/Teil/.test(d.chapters[0].title_de) && texts.length === 3 && texts.includes('Die Werbung ist vorbei, der Film geht weiter.') && !d.chapters[0].transcript.some((x) => x.flag) && out.endsWith(';');
console.log((ok ? 'PASS' : 'FAIL') + ' pilot label, editor marks and ads removed, duplicate titles numbered, real dialogue kept');
const bad = cleanBook('window.BOOK=null;') === 'window.BOOK=null;'; console.log((bad ? 'PASS' : 'FAIL') + ' a book that cannot be read is passed on unchanged');
// exercises: several lines with one time, words in brackets, pieces of film sentences, the place of the right option
const gaps = (title, qs) => ({ type: 'gap', title_de: title, items: qs.map(([q, a, t]) => ({ q, answers: [a], t })) });
const film = [{ video_id: 'x', transcript: [T(0, 'Hallo, das ist ein ziemlich langer erster Satz, der hier nur steht.'), T(50, 'Ich hatte früher zu Hause 22 Tauben.'), T(50, 'Das war schön.'), T(60, 'Ich lerne gern.')],
  viewing_tasks: { first_watch: { items: [{ q: 'Wie viele?', options: ['22', '2'], answer: 0, t: 50 }] } },
  exercises: [gaps('Wörter in neuen Sätzen', [['Ich ___ dir. (helfen)', 'helfe'], ['Der ___ ist voll. (Zug)', 'Zug'], ['Es ist ___. (kalt)', 'kalt']]),
    gaps('Wörter aus dem Video', [['22 ___', 'Tauben', 50], ['___ gern', 'lerne', 60], ['war ___', 'schön', 50]])] }];
tellScenes(film); wordBanks(film); filmGaps(film);
const [neu, aus] = film[0].exercises, tests = [
  [/„Ich hatte früher zu Hause 22 Tauben\./.test(film[0].viewing_tasks.first_watch.items[0].explain), 'the explanation starts with the first line of its time'],
  [neu.items[0].q === 'Ich ___ dir.' && neu.wordbank.join() === 'helfen,kalt,Zug', 'words stand above the sentences, not behind them'],
  [aus.items.map((x) => x.q).join('|') === 'Ich hatte früher zu Hause 22 ___.|Ich ___ gern.|Das war ___.' && aus.wordbank.join() === 'lerne,schön,Tauben', 'a piece of a film sentence stands in its sentence, with the words above']];
const reader = fs.readFileSync(new URL('../../05_digital/scale/reader/reader.js', import.meta.url), 'utf8'), from = reader.indexOf('  function uiMix()'), to = reader.indexOf('  // «match» and «choose');
const button = (j, text) => ({ j, textContent: text }), places = [0, 0, 0]; let kept = true;
for (let n = 0; n < 300; n++) {
  const g = { dataset: {}, opts: ['a) ja', 'b) nein', 'c) Beides passt.'].slice(0, 3).map((x, j) => button(j, n % 2 ? x : x.replace('Beides passt.', 'vielleicht'))), parentNode: { textContent: 'Frage ' + n }, out: [], appendChild(b) { this.out.push(b); } };
  new Function('$$', reader.slice(from, to) + ';uiMix();')((sel, root) => (root ? [...root.opts] : [g]));
  places[g.out.findIndex((b) => b.j === 0)]++; kept &&= g.out.map((b) => b.textContent[0]).join('') === 'abc' && g.out.every((b) => b.textContent.slice(3) === { 0: 'ja', 1: 'nein' }[b.j] || b.j === 2);
}
tests.push([kept && places.every((x) => x > 30), 'the right option stands in every place, with the letters in order: ' + places]);
for (const [good, name] of tests) console.log((good ? 'PASS' : 'FAIL') + ' ' + name);
const good = 2 - (ok ? 0 : 1) - (bad ? 0 : 1) + tests.filter(([x]) => x).length, all = 2 + tests.length;
console.log(`\n${good} passed, ${all - good} failed`); process.exit(good === all ? 0 : 1);
