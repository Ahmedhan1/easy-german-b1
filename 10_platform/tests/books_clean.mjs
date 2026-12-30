import fs from 'fs';
import { fixChapters, openAnswers, tellScenes } from '../../05_digital/scale/src/book-fixes.js';
const src = fs.readFileSync(new URL('../../05_digital/scale/src/worker.js', import.meta.url),'utf8');
const i = src.indexOf('var AD_UP'), j = src.indexOf('// the Grammar Compass of a level');
const { cleanBook } = new Function('fixChapters', 'openAnswers', 'tellScenes', src.slice(i, j) + '; return { cleanBook };')(fixChapters, openAnswers, tellScenes);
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
console.log(`\n${(ok ? 1 : 0) + (bad ? 1 : 0)} passed, ${(ok ? 0 : 1) + (bad ? 0 : 1)} failed`); process.exit(ok && bad ? 0 : 1);
