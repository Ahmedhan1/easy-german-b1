// Offline checks of the DR tool (no Cloudflare): S3 signature (AWS test vector), standby configs never point at
// production, KV plan writes only changed keys, row counts from a dump. Run: node 12_ops/dr/dr_test.mjs (fast check).
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { sign } from './s3.mjs';
import { bulkChunks, kvPlan, tableCounts } from './dr.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..', '..');
let pass = 0, fail = 0; const ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (x ? ' — ' + x : '')); };
const s = sign({ method: 'GET', host: 'examplebucket.s3.amazonaws.com', path: '/test.txt', headers: { range: 'bytes=0-9' }, body: '', region: 'us-east-1',
  keys: { id: 'AKIAIOSFODNN7EXAMPLE', secret: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY' }, now: new Date('2013-05-24T00:00:00Z') });
ok('S3 signature equals the AWS documented example', s.authorization.endsWith('Signature=f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41'));
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'dr-'));
fs.writeFileSync(path.join(out, 'ids.json'), JSON.stringify({ d1: 'aaaaaaaa-1111-2222-3333-444444444444', kv: { LIC: 'lic000000000000000000000000000001', BOOKS: 'bks000000000000000000000000000001' }, site: 'https://dabei-standby.pages.dev', books: null }));
const stb = path.join(ROOT, '05_digital', 'scale', 'wrangler.standby.toml'), had = fs.existsSync(stb) ? fs.readFileSync(stb) : null;
try {
  execFileSync(process.execPath, [path.join(HERE, 'dr.mjs'), 'config'], { env: { ...process.env, OUT: out, BK_TOKEN: 'x', BK_ACCOUNT: 'y', CLOUDFLARE_API_TOKEN: '' }, stdio: 'pipe' });
  const site = fs.readFileSync(path.join(out, 'wrangler.site.toml'), 'utf8'), books = fs.readFileSync(stb, 'utf8');
  ok('standby site: backup D1 + KV, no production ids, no Google/Turnstile keys, own project name', site.includes('aaaaaaaa-1111') && site.includes('lic0000') && !/efae6fd4|17a4d700/.test(site) && /GOOGLE_CLIENT_ID = ""/.test(site) && /TURNSTILE_SITEKEY = ""/.test(site) && /name = "dabei-standby"/.test(site));
  ok('standby books: no custom domains, backup D1 + both KV, no redirect to the real books host', !/custom_domain|routes/.test(books) && books.includes('aaaaaaaa-1111') && books.includes('bks0000') && books.includes('lic0000') && /CANONICAL_HOST = ""/.test(books) && /MAIN_URL = "https:\/\/dabei-standby\.pages\.dev"/.test(books) && /name = "dabei-books-standby"/.test(books));
} finally { if (had) fs.writeFileSync(stb, had); else fs.rmSync(stb, { force: true }); fs.rmSync(out, { recursive: true, force: true }); }
const dump = [{ n: 'a', v: 'AA==' }, { n: 'b', v: 'Ag==' }, { n: 'old', v: 'Aw==', exp: 1000 }];
const bc = bulkChunks([...Array(250)].map((_, i) => ({ n: 'k' + i, v: 'x'.repeat(i < 5 ? 15e6 : 10) })));
ok('bulk writes: at most 100 keys and 40 MB per request, nothing lost', bc.flat().length === 250 && bc.every((g) => g.length <= 100 && g.reduce((a, e) => a + e.v.length, 0) <= 40e6));
const p1 = kvPlan(dump, {}, 5000);
ok('KV plan: new keys written, expired keys skipped', p1.put.map((e) => e.n).join() === 'a,b' && !p1.del.length);
const st = Object.fromEntries(p1.put.map((e) => [e.n, e.h])); st.gone = 'x';
const p2 = kvPlan([{ n: 'a', v: 'AA==' }, { n: 'b', v: 'Bg==' }], st, 5000);
ok('KV plan: unchanged keys not written again, changed and removed keys handled', p2.put.map((e) => e.n).join() === 'b' && p2.del.join() === 'gone');
const tc = tableCounts('PRAGMA defer_foreign_keys=TRUE;\nCREATE TABLE users (id INTEGER);\nCREATE TABLE IF NOT EXISTS "empty" (x);\nINSERT INTO "users" VALUES(1);\nINSERT INTO users VALUES(2);\n');
ok('row counts per table from a D1 dump (empty tables included)', tc.users === 2 && tc.empty === 0, JSON.stringify(tc));
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
