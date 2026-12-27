# Tools of the test system

Rule: free, trusted, project-local, pinned. Nothing here is shipped with the site or reads student data.

| Tool | Version | Licence | Used for | Where |
|---|---|---|---|---|
| Node.js | 22 | MIT | runner, server tests, build checks | machine |
| Playwright + Chromium | preinstalled | Apache-2.0 | every browser test, screenshots, device emulation | machine (`playwright`) |
| Wrangler / workerd | 4.176.0 | MIT / Apache-2.0 | the website and the books Worker with a local D1, R2 and KV | `npx wrangler@4.176.0` |
| axe-core | 4.14.1 | MPL-2.0 | WCAG 2.2 A/AA rules | `node_modules` here |
| fast-check | 5.0.1 | MIT | property tests of the server's rules and of the marking | `node_modules` here |
| german-verbs-dict | 3.4.0 | Apache-2.0 | verb forms as a second source | `node_modules` here |
| german-nouns | 1.2.5 | CC-BY-SA-4.0 (data from Wiktionary) | article and plural as a second source | `venv` here |
| LanguageTool | 6.x (jar) | LGPL-2.1 | German language check of the course text | `~/.m2`, optional |
| k6 | 1.4.2 | AGPL-3.0 | load steps, local copy only | `k6/` here |
| Firefox + geckodriver | 162.0 + 0.37.1 | MPL-2.0 | Gecko engine | `firefox/` here (conda-forge, sha256 checked) |
| WebKitGTK + driver | machine package | LGPL / BSD | WebKit engine (closest free match to Safari on Linux) | machine |
| pypdf / poppler | machine | BSD / GPL | links, text and pages of the plan PDFs | machine |
| soundfile | 0.14.0 | BSD-3 | silence, clipping and length of the recordings | `venv` here |

## What is missing, and what that means

- **Real Safari and real iPhones/Android phones**: not available here. WebKitGTK and device emulation were used; audio unlock, the iOS keyboard and the add-to-home-screen flow stay unverified on real devices.
- **Screen readers (NVDA, VoiceOver, TalkBack)**: only roles, names, focus order and live regions are checked by program.
- **The real AI providers**: marking is tested with fixed answers. The tests prove our handling of the answer, not the quality of a provider's judgement.
- **Cloudflare's edge**: load numbers come from one local process and say nothing about the free plan under load.
- **E-mail, WhatsApp and payment providers**: only simulated; nothing is sent or charged.
