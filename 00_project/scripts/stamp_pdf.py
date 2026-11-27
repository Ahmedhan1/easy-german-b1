"""Personalise a PDF for one buyer (anti-piracy deterrent): adds "Lizenziert für <Name> · <ID>" to the bottom margin of
every page, a very faint diagonal watermark, and the buyer ID in the PDF metadata. Original file is not changed.
Usage: python3 stamp_pdf.py <input.pdf> "<Buyer name>" "<licence key or order no>" [output.pdf]"""
import io, sys, datetime
from pathlib import Path
import pikepdf
from reportlab.pdfgen import canvas
from reportlab.lib.colors import Color
src, name, lid = sys.argv[1], sys.argv[2], sys.argv[3]
out = sys.argv[4] if len(sys.argv) > 4 else str(Path(src).with_name(Path(src).stem + f"_{lid.replace('/', '-')}.pdf"))
pdf = pikepdf.open(src)
cache = {}
def stamp(w, h):
    key = (round(w), round(h))
    if key not in cache:
        buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(w, h))
        c.setFont("Helvetica", 6.5); c.setFillColor(Color(.35, .35, .35, alpha=.9))
        c.drawCentredString(w / 2, 6, f"Lizenziert für {name} · {lid} · persönliche Kopie – Weitergabe nicht gestattet")
        c.saveState(); c.setFillColor(Color(.2, .4, .2, alpha=.045)); c.setFont("Helvetica-Bold", 30)
        c.translate(w / 2, h / 2); c.rotate(52); c.drawCentredString(0, 0, f"{name} · {lid}"); c.restoreState()
        c.save(); cache[key] = pikepdf.open(io.BytesIO(buf.getvalue()))
    return cache[key]
for page in pdf.pages:
    box = page.trimbox if "/TrimBox" in page else page.mediabox
    w, h = float(box[2] - box[0]), float(box[3] - box[1])
    st = stamp(w, h)
    page.add_overlay(st.pages[0], pikepdf.Rectangle(float(box[0]), float(box[1]), float(box[2]), float(box[3])))
with pdf.open_metadata() as m:
    m["dc:rights"] = f"Licensed to {name} ({lid})"; m["xmp:ModifyDate"] = datetime.datetime.now().isoformat()
pdf.docinfo["/Licensee"] = f"{name} ({lid})"
pdf.save(out); print(out)
