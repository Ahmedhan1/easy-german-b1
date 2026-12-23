# Kursbuch – the licensed course books inside our bands

Begegnungen A1+, A2+, B1+ and Erkundungen B2 (Schubert-Verlag, used with the publisher's permission) are turned into
electronic pages and distributed over the dabei bands. Every printed page is used, including the
Lösungsschlüssel and the Hörtexte of B2.

| Book | Bands | Distribution |
|---|---|---|
| A1+ | 1–5 | K1+K2 → 1, K3+K4 → 2, K5+K6 → 3, K7 → 4, K8 + Anhang → 5 |
| A2+ | 6–11 | K1 → 6, K2 → 7, K3 → 8, K4 → 9, K5+K6 → 10, K7+K8 + Anhang → 11 |
| B1+ part 1 | 21–24 | one Kapitel per band (K1–K4) |
| B1+ part 2 | 25–27 | **waiting for a complete PDF** (the uploaded B1-2.pdf is cut off) |
| B2 | 12–16 | K1+K2 → 12, K3+K4 → 13, K5+K6 → 14, K7 → 15, K8 + Anhang → 16; key and listening texts per Kapitel at the end of its band |

**Never in git, and never in the public repository:** the PDFs, the extracted page text and the page images. They
live only in the BOOKS KV behind the licence (`dabei:kb:/band<N>` and `dabei:kbimg:<BOOK>:*`). This folder holds
only the tools, the page plans (table of contents) and the hand-written translations of the instructions.
`12_ops/sync_deploy_repo.sh` stops if anything from here reaches the public repository.

## Steps

```bash
python3 extract.py A2 /path/A2.pdf WORK          # page images (webp) + text blocks; scanned pages via tesseract (deu)
python3 extract.py B1-1 /path/B1-1.pdf WORK --ocr  # force OCR (the old text layer of this PDF has no umlauts)
python3 marks.py A2 /path/A2.pdf WORK            # exercise numbers printed in a coloured circle (scanned books)
python3 build_kursbuch.py --work WORK --out OUT  # build; OUT/kv_kursbuch.json is a bulk file for a local KV
CLOUDFLARE_API_TOKEN=… python3 build_kursbuch.py --work WORK --upload   # write the dabei:kb* keys to the live KV
```

The tools need `pdftoppm`/`pdftotext` (poppler), `tesseract-ocr` with `tesseract-ocr-deu`, Pillow (webp), numpy and scipy.
Run tesseract-heavy steps with `OMP_THREAD_LIMIT=1`.

- `plan/<BOOK>.txt` – which printed pages form which unit and band (`U <page> <band> <Kapitel> <Teil> <title>`,
  `OFFSET n` where the scan lost a page, `L <band> <Kapitel> <pdf from>-<pdf to> <title>` for answer key pages).
- `fixes/<BOOK>.json` – optional hand-checked elements for single pages (`{"p012": [elements]}`), they replace the
  automatic text of that page.
- `instr/*.tsv` – German instruction sentence → English → Arabic (Egyptian), written by hand. New sentences: add lines.
- `segment.py` – page blocks → exercises / rows / paragraphs; for scanned pages the circles from `marks.py` split the
  page, OCR noise is dropped, exercise numbers are repaired from their order (an unreadable number stays empty).

## What the publisher offers for free, merged into every unit

| What | Tool | In the band | Reader |
|---|---|---|---|
| Recordings (MP3, schubert-verlag.de/medien.php) | `kb_audio.py`, track lists `audio/<SET>.tsv` | `e.aud` at the exercise whose page prints the track; other tracks of the newer edition in `u.aud`; files in `dabei:kbaud:<BOOK>:<track>` | player under the exercise (speed 1×/0.8×/0.65×), «More listening» per unit; served by `/band<N>/kba/<BOOK>/<track>.mp3` only for tracks of that band, with ranges |
| Answer keys (Lösungsschlüssel PDFs, loesungen.php) | `kb_keys.py` (`score` checks the edition) | `e.key` (with the Hörtexte of listening exercises), `u.key` for the practice test | folded «Solution» at the end of the exercise |
| Online exercises + worksheets (aufgaben.schubert-verlag.de) | `kb_online.py fetch` → `online/<SET>.json` | `u.web` per Kapitel | «Extra practice online» list, opens the publisher's page |

```bash
CLOUDFLARE_API_TOKEN=… python3 kb_audio.py upload MP3_DIR      # once; then build_kursbuch.py attaches the tracks itself
python3 build_kursbuch.py --work WORK --keys KEYS_DIR --upload  # KEYS_DIR: the Lösungsschlüssel PDFs (kb_keys.FILES)
# without a rebuild, on the bands already live:
CLOUDFLARE_API_TOKEN=… python3 kb_audio.py patch-live
CLOUDFLARE_API_TOKEN=… python3 kb_keys.py patch-live KEYS_DIR
CLOUDFLARE_API_TOKEN=… python3 kb_online.py patch-live
```

The publisher allows these files for owners of the book and not for commercial use; using them here rests on the
publisher's permission for the platform (keep it in writing). The MP3s, keys and PDFs never go into git.

The reader is `../reader/kursbuch.js` (`/band<N>/kursbuch`, served by `../src/worker.js`); test: `10_platform/tests/kursbuch.js`.

## Recordings of our own (tracks a book prints but that we have no recording of)

- `voice_tracks.py scripts.json OUT [--only BOOK__track,…] [--part i/n] [--rev]` speaks them with the Supertonic 3 voices (F1–F5, M1–M5; needs `/opt/tts`). `scripts.json` is `{BOOK: {track: [[voice, text], …]}}`; voice `#` is a line to read only, text `~1` a pause of one second. The scripts hold the books' texts or our own ones: paid content, never in git.
- Result per track: an mp3 and `BOOK__track.json` with the sentences and their seconds (`"p": 1` exact text, `"o": 1` recorded by us). The times come from the recording itself, not from speech recognition.
- The mp3 goes to R2 `dabei-uploads/book/<BOOK>/<track>.mp3` (binding `AUDIO` of the books Worker, same licence check as the KV recordings; the KV one wins when both exist). The sentences go into `dabei:kb:/band<N>` with `kb_sync.py patch KBIN KBOUT CUES`; the reader names such a track as recorded by dabei Deutsch.
- Where a track is printed (`audio/lib/<BOOK>.at.tsv`) decides where its play button stands on the page image.
- Before uploading: let Whisper write the recording down and compare it with the script (under 0.95: listen, then record it again).
