// Booking integrity (external audit, «حجز الجلسات»): run from 10_platform: node tests/booking_atomic.js  (site on :8788)
// The seat counter of a slot and the booking row are written together or not at all: when storing the booking fails
// (forced here by a local-only trigger), the seat is not taken; after normal bookings and a full slot the counter equals
// the number of bookings. Local copy only; the trigger and the slot are removed at the end.
const { execSync } = require('child_process'); const __P = require('path');
const L = process.env.BASE || 'http://127.0.0.1:8788', ROOT = __P.resolve(__dirname, '..');
const sql = (q) => JSON.parse(execSync(`npx wrangler@4.176.0 d1 execute dabei --local --json --command "${q.replace(/"/g, '\\"')}"`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString())[0].results;
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const book = (slot, name, i) => fetch(L + '/api/book', { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': '10.9.8.' + i }, body: JSON.stringify({ slot_id: slot, name, phone: '0109' + String(1000000 + i), note: 'test' }) }).then((r) => r.status);
(async () => {
  sql('DELETE FROM hits'); sql('DROP TRIGGER IF EXISTS test_fail_booking');
  const at = new Date(Date.now() + 9 * 864e5).toISOString();
  const slot = sql(`INSERT INTO slots (starts_at, minutes, capacity) VALUES ('${at}', 20, 2) RETURNING id`)[0].id;
  const st = () => { const s = sql(`SELECT booked FROM slots WHERE id = ${slot}`)[0].booked, n = sql(`SELECT COUNT(*) n FROM bookings WHERE slot_id = ${slot}`)[0].n; return { booked: s, rows: n }; };
  try {
    sql("CREATE TRIGGER test_fail_booking BEFORE INSERT ON bookings WHEN NEW.name = 'FAILME' BEGIN SELECT RAISE(ABORT, 'forced'); END");
    const s1 = await book(slot, 'FAILME', 1), a = st();
    ok('storing the booking fails → the seat is not taken (counter unchanged, no booking)', s1 !== 200 && a.booked === 0 && a.rows === 0, JSON.stringify({ status: s1, ...a }));
    sql('DROP TRIGGER IF EXISTS test_fail_booking');
    const s2 = await book(slot, 'Test Eins', 2), s3 = await book(slot, 'Test Zwei', 3), s4 = await book(slot, 'Test Drei', 4), b = st();
    ok('two bookings fill the slot, the third is refused (409); counter = bookings', s2 === 200 && s3 === 200 && s4 === 409 && b.booked === 2 && b.rows === 2, JSON.stringify({ s2, s3, s4, ...b }));
  } finally { sql('DROP TRIGGER IF EXISTS test_fail_booking'); sql(`DELETE FROM bookings WHERE slot_id = ${slot}`); sql(`DELETE FROM slots WHERE id = ${slot}`); }
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})().catch((e) => { try { sql('DROP TRIGGER IF EXISTS test_fail_booking'); } catch {} console.log('FAIL', e.message); console.log(`\n${pass} passed, ${fail + 1} failed`); process.exit(1); });
