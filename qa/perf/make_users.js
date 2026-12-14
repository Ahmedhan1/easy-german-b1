// Creates N synthetic, enrolled students on the LOCAL copy and writes their session cookies for k6
// (qa/perf/.users.json, git-ignored; local test sessions only).   node qa/perf/make_users.js 200
// Each enrolment needs an admin login (10 per 15 min per address), so the local rate-limit counters (not the usage meters) are reset every 8 students.
const { student, sql, ENV_NAME } = require('../lib/h'); const fs = require('fs');
if (ENV_NAME !== 'local') { console.log('local copy only'); process.exit(2); }
(async () => {
  const n = +process.argv[2] || 100, out = [];
  for (let i = 0; i < n; i++) { if (i % 8 === 0) sql("DELETE FROM hits WHERE k NOT LIKE 'm:%'"); const s = await student('load' + i, { enrol: ['A1'] }); out.push(s.http.cookie); }
  // their verification mails count against the daily mail cap (95 a day, then verification mails pause): move them out of today
  // so later journey suites on the same local copy still get theirs (local fixture only; nothing is deleted)
  sql("UPDATE mail_log SET created = '2000-01-01T00:00:00.000Z' WHERE to_addr LIKE 'qa_load%'");
  fs.writeFileSync(__dirname + '/.users.json', JSON.stringify(out)); console.log(out.length, 'students ready');
})().catch((e) => { console.log('CRASH', e.message); process.exit(1); });
