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
