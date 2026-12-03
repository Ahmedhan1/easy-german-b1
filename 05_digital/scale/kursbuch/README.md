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

The reader is `../reader/kursbuch.js` (`/band<N>/kursbuch`, served by `../src/worker.js`); test: `10_platform/tests/kursbuch.js`.
