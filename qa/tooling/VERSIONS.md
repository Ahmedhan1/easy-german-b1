# Pinned versions

| What | Pin | Where it is pinned |
|---|---|---|
| Wrangler | 4.176.0 | `package.json`, `qa/run.sh`, CI |
| axe-core, fast-check, german-verbs-dict | exact, with integrity hashes | `qa/tooling/package-lock.json` |
| german-nouns 1.2.5, zstandard 0.25.0, numpy 2.5.5, soundfile 0.14.0 | exact | `qa/tooling/setup.sh` |
| k6 1.4.2 | exact release file | `qa/tooling/setup.sh` |
| Firefox 162.0, geckodriver 0.37.1 | exact build + sha256 | `qa/tooling/setup.sh` |

To raise a version: change it here and in the file named above, run `npm run qa:setup`, then `npm run qa:regression`.
