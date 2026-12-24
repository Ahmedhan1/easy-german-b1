#!/usr/bin/env python3
"""Line icons for the picture characters in the texts (lock, bell, loudspeaker ...), so they look like the icon set of the
menu instead of the coloured emoji of the phone. Source: Tabler Icons webfont (MIT licence), the same set as assets/icons.svg.
Usage: npm pack @tabler/icons-webfont && tar xzf *.tgz
       python3 tools/build_icon_font.py package/dist        -> public/assets/fonts/dd-icons.woff2 (+ prints the unicode-range)
The characters stay in the texts (screen readers, search, tests); only their shape changes. Not mapped: 🎉 👋 👏 (kept as they are)."""
import re, sys, pathlib
from fontTools.ttLib import TTFont, newTable
from fontTools.ttLib.tables._c_m_a_p import CmapSubtable
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.fontBuilder import FontBuilder
MAP = {"🔒": "lock", "🔐": "lock-password", "🔑": "key", "✅": "circle-check", "✔": "check", "✖": "x", "❌": "circle-x", "🎙": "microphone", "🎤": "microphone", "📝": "clipboard-text",
 "⏳": "hourglass", "▶": "player-play", "🔊": "volume", "🔉": "volume-2", "⚠": "alert-triangle", "📚": "books", "✍": "writing", "🎧": "headphones", "🔁": "repeat", "💬": "message-circle", "⭐": "star",
 "📰": "news", "📖": "book", "🎓": "school", "⏹": "player-stop", "■": "player-stop", "✏": "pencil", "🎥": "video", "🎬": "movie", "🎯": "target", "💼": "briefcase", "🏆": "trophy", "⏱": "stopwatch",
 "🔥": "flame", "👪": "users", "👥": "users", "👤": "user", "📘": "book-2", "📗": "book-2", "📕": "book-2", "📙": "book-2", "📈": "chart-line", "📊": "chart-bar", "🧾": "receipt", "⬇": "download", "⬆": "upload",
 "👀": "eye", "👁": "eye", "📌": "pin", "💡": "bulb", "🔤": "letter-case", "🏠": "home", "🗓": "calendar", "📅": "calendar", "🤖": "robot", "⚙": "settings", "📱": "device-mobile", "📲": "device-mobile",
 "🎁": "gift", "📂": "folder-open", "🗂": "cards", "📤": "send", "📨": "mail-forward", "📧": "mail", "✉": "mail", "📬": "mailbox", "👍": "thumb-up", "👎": "thumb-down", "🧭": "compass", "➕": "plus", "✈": "plane",
 "💳": "credit-card", "📦": "package", "🗑": "trash", "📞": "phone", "☎": "phone", "▾": "chevron-down", "👆": "hand-click", "📄": "file-text", "🔔": "bell", "🎮": "device-gamepad-2", "⌨": "keyboard",
 "🚀": "rocket", "🛒": "shopping-cart", "🔍": "search", "🔎": "search", "📐": "ruler-2", "☁": "cloud", "👑": "crown", "⏰": "alarm", "🕒": "clock", "🗣": "speakerphone", "📣": "speakerphone", "⚡": "bolt",
 "🏁": "flag", "🧩": "puzzle", "🛠": "tools", "⏸": "player-pause", "👂": "ear", "🖨": "printer", "📋": "clipboard-list", "🩺": "stethoscope", "🙂": "mood-smile", "☰": "menu-2", "🖥": "device-desktop", "📷": "camera", "🌍": "world", "🔗": "link"}
d = pathlib.Path(sys.argv[1]); src = TTFont(d / "fonts/tabler-icons-outline.ttf"); css = (d / "tabler-icons-outline.css").read_text()
code = {n: int(c, 16) for n, c in re.findall(r'\.ti-([a-z0-9-]+):before\s*\{\s*content:\s*"\\([0-9a-f]+)"', css)}
cm, gs, upm = src.getBestCmap(), src.getGlyphSet(), src["head"].unitsPerEm
S, ADV, DY = 1.18 * 1000 / upm, 1180, -205     # a little larger than the letters and centred on them
names, glyphs, cmap = [".notdef"], {".notdef": TTGlyphPen(None).glyph()}, {}
ymin = min(src["glyf"][cm[code[n]]].yMin for n in set(MAP.values())); ymid = (src["hhea"].ascent + src["hhea"].descent) / 2
for ch, n in MAP.items():
    g = "i_" + n.replace("-", "_")
    if g not in glyphs:
        pen = TTGlyphPen(None); src_g = gs[cm[code[n]]]
        src_g.draw(TransformPen(pen, (S, 0, 0, S, (ADV - src_g.width * S) / 2, 360 - ymid * S))); glyphs[g] = pen.glyph(); names.append(g)
    cmap[ord(ch)] = g
fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(names); fb.setupCharacterMap(cmap); fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics({n: (ADV if n != ".notdef" else 500, fb.font["glyf"][n].xMin if hasattr(fb.font["glyf"][n], "xMin") else 0) for n in names})
fb.setupHorizontalHeader(ascent=970, descent=-240); fb.setupNameTable({"familyName": "dd icons", "styleName": "Regular", "licenseDescription": "Tabler Icons, MIT"}); fb.setupOS2(sTypoAscender=970, sTypoDescender=-240, usWinAscent=970, usWinDescent=240); fb.setupPost()
t = CmapSubtable.newSubtable(14); t.platformID, t.platEncID, t.language, t.cmap = 0, 5, 0, {}; t.uvsDict = {0xFE0F: [(c, None) for c in sorted(cmap)]}; fb.font["cmap"].tables.append(t)   # also with the «emoji style» mark
out = pathlib.Path(__file__).parents[1] / "public/assets/fonts/dd-icons.woff2"; fb.font.flavor = "woff2"; fb.save(out)
print(out, out.stat().st_size, "bytes,", len(cmap), "characters"); print(",".join(f"U+{c:X}" for c in sorted(cmap)))
