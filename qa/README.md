# Quality checks

One command per question; results go to `qa/results/`, one log per test.

```bash
npm run qa:setup        # pinned tools inside qa/tooling
npm run qa:smoke        # quick
npm run qa:all          # everything that can run here
python3 qa/report/build.py OUT   # the audit report from the newest results
```

- The site copy must run on `http://127.0.0.1:8788` (see `10_platform/tests/README.md`), the books on `:8797`, book 21 as plain files on `:8799`.
- A missing tool or server is reported as **blocked** (exit code 3), never as passed.
- Only `npm run qa:live` reads the live site. Load, population and fault tests refuse any address that is not local.
- `qa/registry.mjs` is the list of all tests; after adding a test run `node qa/registry.mjs`.
- Tools: `qa/tooling/TOOLS.md`. Findings: `docs/qa/QA_2026-12.md`. Open points: `qa/report/data/open.py`.
