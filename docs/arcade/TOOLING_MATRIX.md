# Dabei Arcade – tooling matrix (zero-cost policy)

Every line below was run on this machine; the evidence files are in `docs/arcade/evidence/`.
No paid API, subscription, trial, GPU instance or SaaS was used or enabled.

## Hardware (evidence/hardware_audit.txt)

| | |
|---|---|
| CPU | 4 vCPU Intel Xeon @ 2.10 GHz (AVX-512), 1 thread per core |
| RAM | 15 GiB, no swap |
| GPU | **none** (no nvidia-smi, no /dev/dri, no VGA/3D device) |
| Disk | 19 GB free at the time of the audit |
| OS | Ubuntu 24.04.5 LTS |

## Matrix

| Area | Tool (licence) | Version | Real test on this machine | Result | Used for | Limitation / fallback |
|---|---|---|---|---|---|---|
| Image generation | ComfyUI (GPL-3.0) + ComfyUI-GGUF (Apache-2.0), FLUX.1 schnell Q4_K_S GGUF (Apache-2.0), T5-XXL Q5_K_M, CLIP-L, VAE `ae.safetensors` (Apache-2.0 mirror, sha256 in evidence/licences) | ComfyUI 0.47.0, torch 2.15.0+cpu | 512×512, 4 steps: **840 s**; 768×432: 1030 / 891 s; 512×640: 970 s (evidence/flux/*.log) | Works on CPU, about 15–17 min per image | Chapter 1 key art: platform, notice, avatar of Mira + underpass | No GPU: ~4 images/hour at most. Enough for a few hero images per chapter, not for many variants. The official FLUX VAE repo is gated (HTTP 401); the identical Apache-2.0 file from Comfy-Org was used (hash recorded). Generated text on signs is unreadable → prompts ask for no text; anything readable is drawn in HTML instead. |
| 3D / backplates | Blender (GPL) + Poly Haven HDRIs (CC0) | 4.0.2 | 960×540 Cycles CPU, 4 samples: **2.2 s render, 3.8 s wall** (evidence/blender) | Works | Spare backplates (not used in chapter 1) | Poly Haven photos show real places: a real number plate is readable in `street_0_thumb_blurred.jpg (full render removed: real number plate readable)` → crop/blur real identifiers, avoid real operators' liveries (the story's operator is fictional). |
| 2D editing | Krita (GPL) | 5.2.2 | headless export under `xvfb-run` (no display otherwise): 64×64 PNG → JPG OK | Works headless | Manual retouching when needed | Needs Xvfb in this container. Batch steps use ImageMagick 6.9.12 (resize, crop, WebP). |
| Speech (offline TTS) | Piper (piper1-gpl, GPL-3.0) | 1.9.0 | 10.2 s of speech in 2.4 s (thorsten-medium), 11.2 s in 2.6 s (kerstin-medium), incl. model load (evidence/tts/piper_speed.txt) | Fast enough to rebuild a chapter in minutes | All chapter-1 voices | Licence of every voice checked from its model card (evidence/licences): **cleared** thorsten-medium (CC0, rdh base), kerstin-medium (CC0 + base hifi_tts_92 CC BY 4.0), mls-medium (CC BY 4.0). **Not cleared for commercial use**: thorsten-high, thorsten_emotional, ramona-low, karlsson-low (lessac/ryan lineage), pavoque (CC BY-NC-SA). Recorded human dialogue with written permission stays the preferred source; none was available here. |
| Speech QA | faster-whisper small (MIT), ctranslate2 | 1.2.1 / 4.9.1 | Chapter 1: **47 of 48 lines** understood ≥ 80 % (evidence/tts/c1_whisper_qa.txt); the one below is the deliberately broken loudspeaker line | Works | Gate for every voice line | Word-match is strict on compounds ("Vermisstenmeldung") – three lines were reworded and re-recorded. Loudspeaker voice test of 8 variants in evidence/tts/pa_voice_test.txt (MLS speakers 0.30–0.39 → thorsten lowered 0.92). |
| Depth maps (2.5D) | Depth-Anything-V2-Small (Apache-2.0) via transformers, CPU | V2-Small-hf | 700 stills of LIE OR DIE → 800×450 depth maps (`tools/lod_assets.py`) | Works on CPU in one batch | Parallax camera in the LIE OR DIE player | Depth is estimated, not measured: edges are softened (blur 1.2) so the parallax does not tear faces. |
| LIE OR DIE voice QA | Piper (kerstin/thorsten medium) + faster-whisper small | as above | 35 stages, **980 voice lines** (evidence/lod/voice_qa_all_stages.txt) | 921 lines ≥ 0.8 word match, 58 between 0.6 and 0.8, **1 below 0.6** (Whisper spells «Vier-Augen-Prinzip» wrongly) | Gate for every stage build | Low scores are mostly Whisper spelling names (Signaltechnik, Tessa, SDF). Fixed by the build: times and dates spoken as words, «K. E.» as «Ka Eh», «Override» in English. |
| LIE OR DIE tests | Node + Playwright | – | `tests/lod_content.js` (3,521 checks, all 35 stages), `tests/lod_all.js` (all 35 stages through the server: 424 checks, every stage 100/100 with the right answers), `tests/lod_play.js` (UI desktop + phone, axe: 90 passed) | **all passed, 0 failed** | Full check before every deploy | – |
| Sound effects | Sonniss GDC bundle (free licence) | – | Download page answers **403 behind a Cloudflare browser challenge** (evidence/licences/sonniss_*.html) | **Blocked here** | – | Not bypassed. Fallback used: Mixkit SFX (Mixkit Free License: allowed in video games, no standalone redistribution; files served only inside the game, behind sign-in) + Kenney (CC0) + sounds made with SoX. The owner can download the Sonniss bundle in a browser and add it later. |
| Audio processing | SoX, ffmpeg | 14.4.2 / 6.1.1 | Voice effects (room, phone, loudspeaker), ambience levelling, MP3 encoding for 60 files | Works | Build of chapter 1 | – |
| E2E | Playwright (Apache-2.0), Chromium | 1.63.0 | `tests/arcade_play.js`: full play-through desktop (EN) + mobile Pixel 7 (AR), save & exit, resume, refused save retried | **54 passed, 0 failed** | Regression test | – |
| Accessibility | axe-core (MPL-2.0) | 4.14.1 | WCAG 2.0/2.1 A+AA on 22 player screens (evidence/play/axe.json) | **0 violations at any impact level** on all 22 screens, after one fix (clue bar `role="toolbar"`) | Part of the play test | Automated checks only; a screen-reader pass by a person is still recommended. |
| Performance | Lighthouse (Apache-2.0) | 13.7.0 | `/arcade/` signed in, mobile + desktop (evidence/qa/lighthouse_*) | Perf **100/100**, A11y **100/100**, Best practices **100/100**; SEO 63 by design (`noindex`, members only); LCP 1.5 s mobile / 0.4 s desktop, CLS 0, TBT 0 | Hub page | Lighthouse audits one URL; the player screens are covered by axe + Playwright. Two runs failed with NO_FCP/NO_NAVSTART while the CPU was busy with FLUX; rerun with `--max-wait-for-fcp` passed. |
| Load | k6 (AGPL-3.0) | 2.4.0 | 20 VUs, 50 s, status + chapter + audio range + guest (evidence/qa/k6_output.txt) | 3,072 requests, **0 % errors, p95 34 ms**, 3,840/3,840 checks | Read paths | Local dev server, one process: shows the code paths hold, not Cloudflare capacity. |
| Race | k6 | 2.4.0 | 20 VUs press Play at once on one account with 2 sessions/day (docs/arcade/qa/k6_race.js) | **exactly 2 won, 18 × 429 limit, ledger used = 2** | Daily allowance | Also covered by `tests/arcade_api.js` (6 parallel). |
| Security (DAST) | OWASP ZAP baseline (Apache-2.0), Docker | zaproxy:stable | Passive scan of the local site from `/arcade/` (evidence/qa/zap_baseline.*) | **0 FAIL, 54 PASS, 8 WARN** | – | Fixed: missing `nosniff` on `/trial/book-data.js`. Remaining warnings are known site-wide choices (inline scripts in CSP, Google Fonts without SRI, no CSRF token – the API uses SameSite cookies + JSON bodies). Baseline = passive only; an authenticated active scan was not run. |
| Security (SCA/secrets) | Trivy (Apache-2.0) | 0.77.0 | `trivy fs --scanners vuln,secret,misconfig` on the repository (evidence/qa/trivy_fs.txt) | **0 secrets, 0 misconfigurations**; 26 vulnerabilities (10 HIGH) only in `12_ops/selfhost/package-lock.json` (undici, ws) | – | The self-host kit is not part of the Cloudflare deployment; update queued as a separate task. |
| Hosting | Cloudflare Pages + Workers, D1, R2, KV (existing free allocations) | – | **Not checked**: this session has no read access to the account's usage dashboard | – | – | Missing: a look at Workers/Pages Functions requests per day, D1 rows read/written and R2 operations in the Cloudflare dashboard (Account → Usage). Estimate per played session: ~1 hub request, 1 start, ~8–12 batched checkpoints, ~60 chapter files through the Worker (each is a function request and an R2 class-B read). No paid feature is needed. |

## What is not met, and the strongest free alternative

1. **No GPU** → FLUX at ~15 min per image. Alternative used: a small set of hero images per chapter, generated in the background; HTML/SVG for everything with text (documents, departure board, map), Blender + CC0 HDRI for spare backplates.
2. **Sonniss blocked by a browser challenge** → Mixkit + Kenney + original SoX sounds; the owner can add Sonniss files by hand.
3. **No recorded human dialogue with documented permission yet** → licence-cleared Piper voices with Whisper QA; replace line by line when recordings exist (the build keeps the same file names per line and level).
4. **Cloudflare usage not visible from here** → needs the owner (dashboard) before the Arcade is switched on for students.
5. **Existing platform audio** (outside the Arcade) was made with thorsten-high, ramona-low and karlsson-low, which are **not cleared for commercial use** → needs re-recording with the cleared voices (separate job).
