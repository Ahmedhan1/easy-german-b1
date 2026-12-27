// What one whole study day asks of the server (the free plan of the host allows 100,000 requests a day for everything together).
// Walks day 1 on a phone with an empty browser (tests/daywalk.js), then counts only what really reaches the server: addresses of
// public/_routes.json on the website; on the books site everything that is not a plain file. Fails when a day needs more than the limit.
// Local only:  node tests/study_day_calls.js      (servers on :8788 and :8797)
const { spawnSync } = require('child_process'), fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const R = JSON.parse(fs.readFileSync(ROOT + '/public/_routes.json', 'utf8')), hit = (l, p) => l.some((r) => (r.endsWith('*') ? p.startsWith(r.slice(0, -1)) : r === p));
const DIST = ROOT + '/../05_digital/scale/dist', MAX = { site: 10, books: 9 }; let bad = 0; const ok = (n, c, x = '') => { console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); if (!c) bad++; };
const o = spawnSync(process.execPath, [__dirname + '/daywalk.js'], { env: { ...process.env, COUNT: '2', MODE: 'st', FROM: '1', DAYS: '1' }, encoding: 'utf8', timeout: 110000 }).stdout || '';
const L = [...o.matchAll(/^CALL (site|books) (\w+) (\S+)$/gm)].map((m) => ({ on: m[1], m: m[2], p: m[3] })), S = (on) => L.filter((x) => x.on === on && (on === 'site' ? hit(R.include, x.p) && !hit(R.exclude, x.p) : !fs.existsSync(DIST + x.p) || x.p.endsWith('/')));
const site = S('site'), books = S('books'), say = (a) => a.map((x) => x.m + ' ' + x.p).join(', ');
ok('the whole day was walked to its end', /REACHED/.test(o), (o.match(/REACHED.*/) || ['not reached'])[0]);
ok(`website: at most ${MAX.site} requests to the server`, site.length > 0 && site.length <= MAX.site, site.length + ': ' + say(site));
ok(`books: at most ${MAX.books} requests to the server`, books.length > 0 && books.length <= MAX.books, books.length + ': ' + say(books));
ok('open pages are plain files: none of them reaches the server', !['/', '/shop/', '/test/', '/app/', '/account/', '/contact', '/verify/', '/arcade/'].some((p) => hit(R.include, p)));
console.log(`one study day = ${site.length + books.length} requests; 100,000 a day carry about ${Math.floor(1e5 / (site.length + books.length)).toLocaleString('en')} full days`);
console.log(`${4 - bad} passed, ${bad} failed`); process.exit(bad ? 1 : 0);
