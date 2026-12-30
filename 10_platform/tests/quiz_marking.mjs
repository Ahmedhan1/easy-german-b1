import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const worker = readFileSync(new URL('../public/_worker.js', import.meta.url), 'utf8');
const cRight = runInNewContext(worker.slice(worker.indexOf('const cRight ='), worker.indexOf('/** @param {string} key')) + '\ncRight');
for (const correct of [0, 1]) {
  const q = {t:'rf', a:correct};
  assert(cRight(q, correct));
  for (const invalid of [1-correct, null, undefined, false, true, '', '0', '1', [], {}]) assert(!cRight(q, invalid));
}
assert(cRight({o:['richtig'],a:0}, 'richtig'));
assert(!cRight({o:['42'],a:0}, 42));
assert(cRight({t:'order',o:['A','B']}, ['A','B']));
assert(!cRight({t:'order',o:['A','B']}, ['B','A']));
assert(!cRight({t:'order',o:['A','B']}, ['A']));
console.log('PASS binary, choice and ordering answer types');

// The words themselves are checked in platform/tests/unit/word-questions.test.ts, against the code that is delivered now: the old
// one below takes «Verb: er verbreitet, …» for the word «verbreiten», because both begin with "verb".
// every vocabulary question names its word (not only «Adjektiv» or «Verb»), and no text asks the same thing twice
{ const fs = await import('node:fs'), src = fs.readFileSync(new URL('../public/_worker.js', import.meta.url), 'utf8').split('\n').find((l) => l.startsWith('const vocWord'));
  const vocWord = new Function(src + '; return vocWord;')(), R = JSON.parse(fs.readFileSync(new URL('../public/learn/reading.json', import.meta.url), 'utf8')); let n = 0;
  for (const t of R.texts) { const Q = (t.voc || []).map((i) => vocWord(/^verb[a-z]/.test(R.lex[i][0]) ? [R.lex[i][0], ''] : R.lex[i]));
    if (Q.some((q) => !q || /^(Adjektiv|Adverb|Verb|Nomen|trennbar|\+)/.test(q)) || new Set(Q).size !== Q.length) throw new Error('vocabulary question without its word: ' + t.id + ' ' + Q.join(' | ')); n += Q.length; }
  console.log('PASS ' + n + ' vocabulary questions name their word'); }
