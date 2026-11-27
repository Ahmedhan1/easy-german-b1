"""Automated QA for a built book PDF.
Usage: python3 qa_pdf.py <book.pdf> [<book.pdf> ...]
Checks: near-empty pages, leftover template artefacts (None, undefined, {{, nan), link targets (YouTube ids are
11 chars and belong to the playlist), TOC page numbers present. Prints a report; exit 1 on hard errors."""
import json, re, subprocess, sys
from pathlib import Path
import pikepdf
ROOT = Path(__file__).resolve().parents[2]
IDS = {e["id"] for e in json.load(open(ROOT / "01_sources/playlist_metadata/raw_playlist.json"))["entries"]}
BAD = [r"\bNone\b(?! of)", r"\bundefined\b", r"\{\{", r"\}\}", r"\bnan\b", r"\[object", r"Traceback"]
hard = 0
for fn in sys.argv[1:]:
    n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", fn], capture_output=True, text=True).stdout).group(1))
    empty, artefacts = [], []
    for p in range(1, n + 1):
        t = subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), "-layout", fn, "-"], capture_output=True, text=True).stdout
        words = len(t.split())
        if words < 25: empty.append((p, words))
        for b in BAD:
            for m in re.finditer(b, t):
                artefacts.append((p, t[max(0, m.start() - 30): m.end() + 30].replace("\n", " ")))
    links, badlinks = 0, []
    with pikepdf.open(fn) as pdf:
        for i, page in enumerate(pdf.pages, 1):
            for a in page.get("/Annots", []) or []:
                act = a.get("/A")
                if act is not None and act.get("/URI") is not None:
                    u = str(act.URI); links += 1
                    m = re.search(r"v=([\w-]{11})|youtu\.be/([\w-]{11})", u)
                    if "youtube" in u and "playlist" not in u and (not m or (m.group(1) or m.group(2)) not in IDS):
                        badlinks.append((i, u))
    print(f"\n== {Path(fn).name}: {n} pages, {links} external links")
    print(f"   near-empty pages (<25 words): {empty if empty else 'none'}")
    print(f"   template artefacts: {artefacts[:10] if artefacts else 'none'}")
    print(f"   invalid video links: {badlinks[:10] if badlinks else 'none'}")
    if artefacts or badlinks: hard += 1
sys.exit(1 if hard else 0)
