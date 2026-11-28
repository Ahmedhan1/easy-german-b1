# B1 online edition – how it was deployed (2026-11-28)

Production (`easygerman-a1`) already hosted A1 (band1–5, `asset:` keys) and A2 (band6–11, `pack:` keys).
B1 was added as **band12–band18** (B1.1–B1.7) in the same packed format. Nothing existing was changed or deleted.

1. `python3 ../server/pack_b1.py` → `kv_pack/` (22 values: per book `pack:/bandN/<ver>/<i>` chunks + `pack:/bandN/index`;
   book-data.js gets book no 12–18 so browser progress never collides with A2).
2. Values uploaded with the KV REST API (PUT /values/<key>), then `pack:/_meta/books.json` = previous list + 7 B1 entries
   (previous version kept in `kv_pack/meta_backup_prod.json`).
3. Worker = production code of 2026-11-27 20:05 (snapshot in `../cloudflare/prod_2026-11-28/`) + 4 small changes:
   level B1 in LEVELS, route `/b1`, header "A1 · A2 · B1", admin colour + help text. Uploaded with
   keep_bindings (secrets SECRET / ADMIN_PASSWORD and vars untouched).
Checks: `/` 200, `/b1` `/band12/` 302 without session, `/admin` 401; 860/860 packed files byte-identical.
Licences: in /admin, tick "B1" (books 12–18) for B1 buyers.
Rollback: re-upload the snapshot worker.js + admin.html; restore `meta_backup_prod.json` to `pack:/_meta/books.json`.
