#!/usr/bin/env python3
"""Adds each page's images to public/sitemap.xml (Google image sitemap: <image:image><image:loc>), so Google Search and
Google Images know the pictures of the public pages – the share image (og:image) and the large pictures on the page.

  python3 tools/sitemap_images.py          rewrite the image entries (idempotent; run after tools/landing.py)
  python3 tools/sitemap_images.py --check  exit 1 if a page in the sitemap has no image entry

A URL is mapped to its file in public/ (…/ → …/index.html, ?lang=… is the same file). Only images on dabeideutsch.com
are listed (Google allows other hosts, but these are the ones we own), at most 10 per page."""
import html, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public")
SM, D = os.path.join(ROOT, "sitemap.xml"), "https://dabeideutsch.com"
NS = 'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'


def page_file(loc):
    p = loc[len(D):].split("?")[0].split("#")[0] or "/"
    f = os.path.join(ROOT, p.lstrip("/"))
    return os.path.join(f, "index.html") if p.endswith("/") else (f if f.endswith(".html") else f + ".html")


def images(f):
    if not os.path.exists(f): return []
    s = open(f, encoding="utf-8").read(); out = []
    m = re.search(r'<meta property="og:image" content="([^"]+)"', s)
    if m: out.append(m.group(1))
    for src in re.findall(r'<img[^>]+src="([^"]+)"', s):   # pictures in the page (not icons: svg and tiny files are skipped)
        if src.startswith("data:") or src.endswith(".svg"): continue
        u = src if src.startswith("http") else D + "/" + src.split("?")[0].lstrip("/") if src.startswith("/") else None
        if not u or not u.startswith(D): continue
        loc = os.path.join(ROOT, u[len(D) + 1:].split("?")[0])
        if os.path.exists(loc) and os.path.getsize(loc) > 8000 and u not in out: out.append(u)
    return out[:10]


def main():
    s = open(SM, encoding="utf-8").read()
    s = re.sub(r"<image:image>.*?</image:image>", "", s)
    if NS not in s: s = s.replace("<urlset ", "<urlset " + NS + " ", 1)
    missing = []
    def fix(m):
        block = m.group(0); loc = html.unescape(re.search(r"<loc>(.*?)</loc>", block).group(1))
        im = images(page_file(loc))
        if not im: missing.append(loc); return block
        return block.replace("</url>", "".join(f"<image:image><image:loc>{html.escape(u)}</image:loc></image:image>" for u in im) + "</url>")
    new = re.sub(r"<url>.*?</url>", fix, s, flags=re.S)
    if "--check" in sys.argv:
        cur = open(SM, encoding="utf-8").read()
        bad = new != cur
        print(("FAIL sitemap image entries are out of date – run: python3 tools/sitemap_images.py" if bad else "PASS sitemap lists the images of every page") + (f" ({len(missing)} pages without an image: {', '.join(missing[:5])})" if missing else ""))
        sys.exit(1 if bad else 0)
    open(SM, "w", encoding="utf-8").write(new)
    n = len(re.findall(r"<url>", new)); k = len(re.findall(r"<image:image>", new))
    print(f"sitemap: {n} pages, {k} image entries, {len(missing)} pages without an image" + (f": {', '.join(missing)}" if missing else ""))


if __name__ == "__main__":
    main()
