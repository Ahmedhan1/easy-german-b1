// Creates N synthetic, enrolled students on the LOCAL copy and writes their session cookies for k6
// (qa/perf/.users.json, git-ignored; local test sessions only).   node qa/perf/make_users.js 200
const { student, sql, ENV_NAME } = require('../lib/h'); const fs = require('fs');
if (ENV_NAME !== 'local') { console.log('local copy only'); process.exit(2); }
(async () => {
  const n = +process.argv[2] || 100, out = [];
  for (let i = 0; i < n; i++) { if (i % 20 === 0) sql('DELETE FROM hits'); const s = await student('load' + i, { enrol: ['A1'] }); out.push(s.http.cookie); }
  fs.writeFileSync(__dirname + '/.users.json', JSON.stringify(out)); console.log(out.length, 'students ready');
})().catch((e) => { console.log('CRASH', e.message); process.exit(1); });
