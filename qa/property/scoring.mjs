// Marking and saving rules with thousands of made-up cases (property-based).   node qa/property/scoring.mjs [cases]
import { SRC, build, run } from './rules.mjs'; const N = +process.argv[2] || 2000, R = await run(build(SRC), N); let bad = 0;
// the check checks itself: a marker that takes every answer must be noticed
const self = await run({ ...build(SRC), cRight: () => true }, 50); R.push(['a wrong marker is noticed', self.slice(0, 3).every((r) => !r[1]), '']); for (const [t, ok, x] of R) { if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + t + (x ? ' — ' + x : '')); } console.log(`${R.length} rules × ${N} cases\n${R.length - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
