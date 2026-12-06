#!/usr/bin/env python3
"""PDF edition of the interactive books (bands 1–16 and 21–27), for the PDF shop of dabeideutsch.com.

Same content as the interactive book (book-data.js), laid out with the book template of the print series
(04_design/templates/book.html.j2): clickable contents and bookmarks, every scene and video link with its time,
vocabulary, grammar, exercises with the answer key at the back, and the alphabetical word list.

  python3 make_pdf.py --data DIR --img DIST --out OUT [--bands 1 2 21]
    DIR   book data: DIR/band<N>.js or DIR/band<N>/book-data.js (window.BOOK = {...})
    DIST  the staged static files of the books site (DIST/band<N>/img/…, built by stage_from_kv.py)
    OUT   OUT/band<N>.pdf + OUT/manifest.json (pages, bytes, sha256 per band)

The PDFs are paid content: never in git, never in the public repository. The check-and-deploy workflow builds them
on the runner and uploads them to the private R2 bucket (pdf/band<N>.pdf); the platform hands them out only to
buyers whose order the admin approved."""
import argparse, datetime, hashlib, html, json, os, re, shutil, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
TPL = ROOT / "04_design" / "templates"
ICONS = ROOT / "03_assets" / "icons"
LEVEL = lambda n: "A1" if n <= 5 else "A2" if n <= 11 else "B2" if n <= 16 else "B1"
BANDS = [*range(1, 17), *range(21, 28)]


def load(data_dir, n):
    for f in (Path(data_dir) / f"band{n}.js", Path(data_dir) / f"band{n}" / "book-data.js"):
        if f.exists():
            s = f.read_text(encoding="utf-8")
            return json.loads(s[s.index("{"):s.rstrip().rstrip(";").rindex("}") + 1])
    raise SystemExit(f"no book data for band {n} in {data_dir}")


def assets(tmp, img, chapters):
    """the asset folder the template expects, put together from the band's static images"""
    A = Path(tmp) / "A"; A.mkdir()
    (A / "icons").symlink_to(ICONS)
    if img.is_dir():
        (A / "authentic_stills").symlink_to(img)
        if (img / "photos").is_dir(): (A / "photos").symlink_to(img / "photos")
    # video frames: the files of the band + frames.json rebuilt from the book data, so build.enrich() finds them again
    vf = A / "video_frames"; vf.mkdir(); fdb = {}
    if (img / "video_frames").is_dir():
        for f in (img / "video_frames").iterdir(): (vf / f.name).symlink_to(f)
        # the «at a glance» banner asks for the caption-free copy of a frame (…_clean.jpg), which the books site does
        # not keep: the frame itself is used instead (same picture)
        for f in list(vf.iterdir()):
            c = vf / (f.stem + "_clean.jpg")
            if f.suffix == ".jpg" and not f.stem.endswith("_clean") and not c.exists(): c.symlink_to(f.resolve())
    for ch in chapters:
        for fr in ch.get("frames") or []:
            m = re.search(r"_(\d+)\.jpg$", fr["file"])
            if m: fdb.setdefault(ch["video_id"], []).append({"n": int(m.group(1)), "t": fr["t"], "approx": fr.get("approx", False), "seg": fr.get("seg"), "ocr_de": fr.get("caption", "")})
    (vf / "frames.json").write_text(json.dumps(fdb))
    import qrcode, qrcode.image.svg
    (A / "qr").mkdir()
    for ch in chapters:
        qrcode.make(f"https://www.youtube.com/watch?v={ch['video_id']}", image_factory=qrcode.image.svg.SvgPathImage,
                    box_size=10, border=1).save(str(A / "qr" / f"{ch['video_id']}.svg"))
    return A


def render(d, n, A):
    sys.path.insert(0, str(ROOT / "00_project" / "scripts"))
    import jinja2
    import build as B
    from build import mmss, gaps, build_wordlist
    B.ASSETS = A                                     # enrich() looks up frames and photos here
    d["chapters"] = [B.enrich(ch, i) for i, ch in enumerate(d["chapters"], 1)]
    lv, b = LEVEL(n), d["book"]
    env = jinja2.Environment(loader=jinja2.FileSystemLoader(str(TPL)), autoescape=True, trim_blocks=True, lstrip_blocks=True)
    env.filters["mmss"] = mmss; env.filters["gaps"] = gaps
    series = d.get("series") or f"Easy German {lv}"
    page = env.get_template("book.html.j2").render(
        book={**b, "title": f"{series} · {b.get('label', '')} ({b['code']}) – {b.get('subtitle', '')}"},
        chapters=d["chapters"], A=A.as_uri(), CSS=(TPL / "book.css").as_uri(), wordlist=build_wordlist(d["chapters"]),
        playlist_url="https://www.youtube.com/@EasyGerman", edition="dabei Deutsch · PDF-Ausgabe",
        build_date=datetime.date.today().isoformat(),
        verif_note="caption-based and editorially corrected.", photo_credits=[])
    # the template was written for the B1 series: level words follow the band
    page = (page.replace("CEFR B1", "CEFR " + lv).replace('"Deutsch, DaF, B1', '"Deutsch, DaF, ' + lv)
            .replace("EASY GERMAN B1", series.upper()).replace("<b>B1</b>", f"<b>{lv}</b>")
            .replace("der B1-Playlist", f"der {lv}-Playlist")
            .replace("playlist „German B1 | For Absolute Beginners“: ", "YouTube channel: "))
    # cover: the band's cover picture, title and level (the print series has its cover as a separate file)
    cov = A / "authentic_stills" / "cover.jpg"
    cover = ('<style>@page cover{margin:0;@top-left{content:none}@top-center{content:none}@top-right{content:none}'
             '@bottom-left{content:none}@bottom-center{content:none}@bottom-right{content:none}}'
             '.PDF-COVER{page:cover;height:297mm;width:210mm;position:relative;background:#14112b;color:#fff;overflow:hidden;break-after:page}'
             '.PDF-COVER img{width:100%;height:190mm;object-fit:cover;display:block}'
             '.PDF-COVER .t{padding:12mm 16mm}.PDF-COVER .lv{display:inline-block;background:#fff;color:#14112b;font:700 14pt sans-serif;padding:1.5mm 4mm;border-radius:2mm}'
             '.PDF-COVER h1{font:700 30pt sans-serif;margin:5mm 0 2mm}.PDF-COVER p{font:13pt sans-serif;margin:0;opacity:.9}'
             '.PDF-COVER .by{position:absolute;bottom:10mm;left:16mm;right:16mm;font:10pt sans-serif;opacity:.75;display:flex;justify-content:space-between}</style>'
             f'<section class="PDF-COVER" style="bookmark-level:1;bookmark-label:\'{html.escape(b["code"])}\'">'
             + (f'<img src="{cov.as_uri()}" alt="">' if cov.exists() else '')
             + f'<div class="t"><span class="lv">{lv} · {html.escape(b["code"])}</span><h1>{html.escape(series)}</h1>'
             f'<p>{html.escape(b.get("label", ""))} – {html.escape(b.get("subtitle", ""))}</p><p>{len(d["chapters"])} Kapitel · Videos, Transkripte, Wortschatz, Grammatik, Übungen, Lösungen</p></div>'
             '<div class="by"><span>dabei Deutsch · dabeideutsch.com</span><span>PDF-Ausgabe · persönliche Kopie</span></div></section>')
    page = re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + cover, page, count=1)
    return page


def check_images(page):
    """Every picture the page refers to must exist, or the PDF silently loses it. Returns (page without the broken
    <img> tags, number of picture references, missing book pictures). The print template's own decoration that this
    edition does not ship (original_illustrations/…) is dropped without counting as a loss."""
    from urllib.parse import unquote, urlparse
    refs, missing = 0, []
    def fix(m):
        nonlocal refs
        src = m.group(1)
        if not src.startswith("file:"): return m.group(0)
        f = Path(unquote(urlparse(src).path))
        if "/original_illustrations/" in str(f): return "" if not f.exists() else m.group(0)
        refs += 1
        if f.exists(): return m.group(0)
        missing.append(str(f).split("/A/", 1)[-1]); return ""
    page = re.sub(r'<img\b[^>]*?\bsrc="([^"]+)"[^>]*>', fix, page)
    return page, refs, missing


def pdf_pictures(path):
    """pictures per page of the finished PDF (page-by-page check that the illustrations made it into the file)"""
    import pikepdf
    per = []
    with pikepdf.open(path) as pdf:
        for pg in pdf.pages:
            xo = (pg.obj.get("/Resources") or {}).get("/XObject") or {}
            per.append(sum(1 for k in xo.keys() if xo[k].get("/Subtype") == "/Image" or (xo[k].get("/Subtype") == "/Form")))
    return per


def build(n, data_dir, dist, out):
    import weasyprint, pikepdf
    d = load(data_dir, n)
    with tempfile.TemporaryDirectory() as tmp:
        # absolute: the asset folder links to these files from a temporary folder (a relative path made every link
        # dangle, and the PDFs lost all book pictures – stills, photos, video frames – keeping only icons and QR codes)
        A = assets(tmp, (Path(dist) / f"band{n}" / "img").resolve(), d["chapters"])
        page, refs, missing = check_images(render(d, n, A))
        h = Path(tmp) / "book.html"; h.write_text(page, encoding="utf-8")
        doc = weasyprint.HTML(filename=str(h)).render()
        raw = Path(tmp) / "raw.pdf"
        doc.write_pdf(str(raw), optimize_images=True, jpeg_quality=78, dpi=150)
        f = Path(out) / f"band{n}.pdf"
        with pikepdf.open(raw) as pdf:
            pdf.docinfo["/Title"] = f"{d.get('series', '')} {d['book']['code']} – {d['book'].get('subtitle', '')}"
            pdf.docinfo["/Author"] = "dabei Deutsch"
            pdf.save(f, object_stream_mode=pikepdf.ObjectStreamMode.generate, compress_streams=True, recompress_flate=True)
    data = f.read_bytes(); per = pdf_pictures(f)
    return {"band": n, "code": d["book"]["code"], "pages": len(doc.pages), "bytes": len(data),
            "sha256": hashlib.sha256(data).hexdigest(), "chapters": len(d["chapters"]),
            "pictures": {"referenced": refs, "missing": len(missing), "missing_list": missing[:20],
                         "pages_with_pictures": sum(1 for x in per if x), "per_page": per}}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", required=True); ap.add_argument("--img", required=True); ap.add_argument("--out", required=True)
    ap.add_argument("--bands", nargs="*", type=int); ap.add_argument("--jobs", type=int, default=1)
    a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
    man, bad = [], []
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(a.jobs) as ex:
        futs = {n: ex.submit(build, n, a.data, a.img, a.out) for n in (a.bands or BANDS)}
        for n, f in futs.items():
            try:
                m = f.result(); P = m["pictures"]
                print(f"band {n}: {m['pages']} pages, {m['bytes'] / 1e6:.1f} MB, pictures {P['referenced'] - P['missing']}/{P['referenced']} on {P['pages_with_pictures']} pages", flush=True)
                if P["missing"]:   # a PDF that lost book pictures is not sold: it is not uploaded, the band is reported
                    os.remove(os.path.join(a.out, f"band{n}.pdf")); bad.append(n); m["withheld"] = "missing pictures"
                    print(f"band {n}: WITHHELD – {P['missing']} pictures missing, e.g. {P['missing_list'][:5]}", flush=True)
                man.append(m)
            except Exception as e:  # one band failing must not stop the others; the manifest says which are missing
                bad.append(n); print(f"band {n}: FAILED {e!r}", flush=True)
    json.dump({"built": datetime.datetime.now(datetime.timezone.utc).isoformat(), "bands": man, "failed": bad},
              open(os.path.join(a.out, "manifest.json"), "w"), indent=1)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
