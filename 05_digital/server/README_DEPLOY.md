# Online edition (A1 + B1) – deploy

The live Worker `easygerman-a1` serves the protected interactive books. B1 adds band6–band12 to the SAME Worker,
KV namespaces and secrets. Nothing is recreated and no existing key or licence is changed.

Changes vs. production backup (05_digital/cloudflare/backup_prod_2026-11-27):
- book list 1–5 → 1–12; route `/band(\d)` → `/band(\d{1,2})`; licence book filter ≤ 9 → ≤ 12
- library page groups books under A1 / B1; header "EASY GERMAN"
- admin: book codes A1.x / B1.x, buttons "A1 (1–5)" / "B1 (6–12)", no books pre-ticked

Steps (only after the owner's approval):
1. `python3 kv_bulk_books.py` (after `build.py --only web`)
2. for N in 6..12: `npx wrangler kv bulk put --namespace-id 300c649da8424f6e86522549cb0b89f4 kv/kv_bandN.json --remote`
3. `npx wrangler deploy` (keep_vars = true; secrets SECRET / ADMIN_PASSWORD are untouched)
4. Check: `/` 200, `/band6/` 302 without session, `/admin` 401.
Rollback: redeploy `05_digital/cloudflare/backup_prod_2026-11-27/worker.js` (+ admin.html).
