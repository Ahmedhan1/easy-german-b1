#!/usr/bin/env python3
"""Draws the illustrations of the reading texts (our own flat SVG scenes) into public/learn/img/."""
import os

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "learn", "img")
W, H = 720, 320


def svg(title, body, sky=("#BFE3FF", "#EAF6FF")):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="{title}">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky[0]}"/><stop offset="1" stop-color="{sky[1]}"/></linearGradient></defs>
<rect width="{W}" height="{H}" fill="url(#s)"/>
{body}
</svg>
'''


def person(x, y, skin="#C98E63", shirt="#2F5BD3", hair="#2B1B12", s=1.0, hijab=None):
    head = f'<circle cx="{x}" cy="{y}" r="{16*s}" fill="{skin}"/>'
    if hijab: head = f'<circle cx="{x}" cy="{y+1*s}" r="{19*s}" fill="{hijab}"/><circle cx="{x}" cy="{y+2*s}" r="{13*s}" fill="{skin}"/>'
    else: head += f'<path d="M{x-16*s},{y-2*s} q{16*s},{-22*s} {32*s},0 q{-6*s},{-8*s} {-16*s},{-8*s} q{-10*s},0 {-16*s},{8*s}z" fill="{hair}"/>'
    return (f'<rect x="{x-18*s}" y="{y+18*s}" width="{36*s}" height="{50*s}" rx="{12*s}" fill="{shirt}"/>'
            f'<rect x="{x-14*s}" y="{y+64*s}" width="{11*s}" height="{40*s}" rx="4" fill="#243047"/><rect x="{x+3*s}" y="{y+64*s}" width="{11*s}" height="{40*s}" rx="4" fill="#243047"/>' + head)


def ground(c="#9AD08A", y=250): return f'<rect y="{y}" width="{W}" height="{H-y}" fill="{c}"/>'


def sun(x=620, y=60, r=30): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFD54A"/>'


def cloud(x, y, s=1): return f'<g fill="#fff" opacity=".9"><ellipse cx="{x}" cy="{y}" rx="{40*s}" ry="{16*s}"/><ellipse cx="{x+28*s}" cy="{y-10*s}" rx="{26*s}" ry="{16*s}"/><ellipse cx="{x-24*s}" cy="{y-6*s}" rx="{20*s}" ry="{12*s}"/></g>'


SCENES = {
 "a1-kairo": ("Lina in Kairo: Pyramiden, Stadt und Metro", svg("Lina in Kairo",
   ground("#E9C98A", 240) + sun(640, 60, 34) +
   '<polygon points="40,240 130,120 220,240" fill="#D9A95B"/><polygon points="130,120 220,240 170,240" fill="#C28F43"/>'
   '<polygon points="190,240 250,160 310,240" fill="#D9A95B"/><polygon points="250,160 310,240 280,240" fill="#C28F43"/>'
   + "".join(f'<rect x="{x}" y="{y}" width="46" height="{240-y}" fill="{c}"/>' + "".join(f'<rect x="{x+8+(i%2)*18}" y="{y+10+(i//2)*22}" width="10" height="12" fill="#FFF1B8"/>' for i in range(int((240-y)/22)*2-2)) for x, y, c in [(340, 110, "#8A9BB8"), (392, 140, "#6F82A3"), (444, 90, "#7E90AF"), (496, 150, "#8A9BB8"), (548, 120, "#6F82A3")]) +
   '<rect x="320" y="250" width="380" height="34" rx="10" fill="#E0E6F0"/><rect x="320" y="262" width="380" height="8" fill="#D33"/>' + "".join(f'<rect x="{x}" y="256" width="26" height="16" rx="3" fill="#9CC7F0"/>' for x in range(336, 690, 40)) +
   person(250, 170, shirt="#E2574C", hijab="#7B4FA3"),
   sky=("#FFD9A0", "#FFF3DC"))),
 "a1-wohnung": ("Karims Zimmer: Bett, Tisch mit Laptop, großes Fenster", svg("Karims Zimmer",
   '<rect width="720" height="320" fill="#F6EEDF"/><rect y="250" width="720" height="70" fill="#C99A6B"/>'
   '<rect x="270" y="40" width="180" height="150" rx="6" fill="#8FD0FF" stroke="#fff" stroke-width="10"/><line x1="360" y1="40" x2="360" y2="190" stroke="#fff" stroke-width="8"/>' + cloud(320, 90, .6) +
   '<rect x="40" y="200" width="200" height="50" rx="8" fill="#5B7BD5"/><rect x="40" y="180" width="70" height="30" rx="10" fill="#fff"/><rect x="30" y="150" width="20" height="100" fill="#8B5E3C"/>'
   '<rect x="480" y="180" width="170" height="14" fill="#8B5E3C"/><rect x="490" y="194" width="10" height="56" fill="#8B5E3C"/><rect x="630" y="194" width="10" height="56" fill="#8B5E3C"/>'
   '<rect x="530" y="140" width="70" height="40" rx="4" fill="#2B3445"/><rect x="535" y="145" width="60" height="30" fill="#7FB4FF"/><rect x="520" y="178" width="90" height="5" rx="2" fill="#555"/>'
   '<rect x="610" y="160" width="12" height="20" fill="#E2574C"/><rect x="624" y="164" width="10" height="16" fill="#2F5BD3"/>'
   '<rect x="455" y="190" width="30" height="60" fill="#B5835A"/><rect x="455" y="160" width="30" height="34" fill="#B5835A" opacity=".8"/>'
   + person(420, 150, shirt="#2E9E6A"))),
 "a2-ausbildung": ("Youssef in der Werkstatt mit Auto und Werkzeug", svg("Werkstatt",
   '<rect width="720" height="320" fill="#DDE3EC"/><rect y="250" width="720" height="70" fill="#8D96A6"/>'
   '<rect x="0" y="30" width="720" height="16" fill="#F2B233"/>' + "".join(f'<rect x="{x}" y="30" width="30" height="16" fill="#222"/>' for x in range(0, 720, 60)) +
   '<path d="M300,230 q10,-60 80,-64 h120 q50,0 80,40 l40,8 q20,4 20,20 v20 h-340z" fill="#E2574C"/><rect x="400" y="176" width="70" height="34" rx="6" fill="#BFE3FF"/><rect x="480" y="176" width="40" height="34" rx="6" fill="#BFE3FF"/>'
   '<circle cx="360" cy="256" r="26" fill="#222"/><circle cx="360" cy="256" r="11" fill="#bbb"/><circle cx="580" cy="256" r="26" fill="#222"/><circle cx="580" cy="256" r="11" fill="#bbb"/>'
   '<rect x="40" y="90" width="150" height="110" rx="6" fill="#59647A"/>' + "".join(f'<rect x="{50+i*24}" y="100" width="6" height="40" fill="#C9D1DE"/>' for i in range(6)) + '<rect x="50" y="150" width="130" height="8" fill="#F2B233"/>'
   + person(240, 150, shirt="#2F5BD3", skin="#B57A50") + person(660, 150, shirt="#2F5BD3", skin="#F1C8A5", hair="#C98B3A"))),
 "a2-hamburg": ("Hamburg: Hafen mit Schiff, Kränen und der Elbphilharmonie", svg("Hamburger Hafen",
   '<rect y="220" width="720" height="100" fill="#3D7FB8"/>' + cloud(120, 60) + cloud(470, 50, .8) +
   '<rect x="420" y="120" width="190" height="100" fill="#A0522D"/><path d="M420,120 q30,-40 60,-10 q30,-40 60,-8 q30,-36 70,-6 v24 h-190z" fill="#CFE6F7" stroke="#fff" stroke-width="3"/>' + "".join(f'<rect x="{430+i*22}" y="{140+j*24}" width="12" height="14" fill="#F7E3B5"/>' for i in range(8) for j in range(3)) +
   "".join(f'<g stroke="#D33" stroke-width="7" fill="none"><path d="M{x},220 v-120 h80"/><path d="M{x},120 l50,-20"/></g><line x1="{x+70}" y1="100" x2="{x+70}" y2="150" stroke="#333" stroke-width="2"/>' for x in (60, 180)) +
   '<path d="M60,260 h260 l-20,30 h-220z" fill="#1F2B44"/><rect x="100" y="230" width="60" height="30" fill="#E2574C"/><rect x="165" y="230" width="60" height="30" fill="#2F9E6A"/><rect x="230" y="236" width="50" height="24" fill="#F2B233"/>'
   + "".join(f'<path d="M{x},{y} q10,-6 20,0" stroke="#fff" stroke-width="2" fill="none"/>' for x, y in [(380, 270), (520, 290), (640, 260), (30, 300)]),
   sky=("#9FC9EA", "#E4F1FB"))),
 "b1-pflege": ("Mona als Pflegefachfrau auf der Station", svg("Krankenhaus",
   '<rect width="720" height="320" fill="#EAF4F2"/><rect y="250" width="720" height="70" fill="#CFDCE0"/>'
   '<rect x="420" y="170" width="230" height="40" rx="10" fill="#fff" stroke="#9FB5BC" stroke-width="3"/><rect x="420" y="150" width="20" height="100" fill="#9FB5BC"/><rect x="630" y="160" width="20" height="90" fill="#9FB5BC"/><rect x="440" y="158" width="60" height="22" rx="8" fill="#DCEBF0"/>'
   '<rect x="440" y="176" width="190" height="30" rx="8" fill="#7FB4FF"/>'
   '<line x1="370" y1="60" x2="370" y2="250" stroke="#9FB5BC" stroke-width="5"/><rect x="352" y="60" width="36" height="50" rx="6" fill="#DFF3FF" stroke="#9FB5BC" stroke-width="3"/><path d="M370,110 q-10,40 40,70" stroke="#9FB5BC" stroke-width="2" fill="none"/>'
   '<rect x="60" y="40" width="70" height="70" rx="10" fill="#fff"/><rect x="88" y="52" width="14" height="46" fill="#E2574C"/><rect x="72" y="68" width="46" height="14" fill="#E2574C"/>'
   + person(250, 150, shirt="#4FB3A6", hijab="#1F4E79", skin="#B57A50") + '<rect x="268" y="190" width="26" height="34" rx="3" fill="#fff" stroke="#999"/>')),
 "b1-muell": ("Mülltonnen in vier Farben vor einem Haus", svg("Mülltrennung",
   ground("#A8D59A", 250) + sun(80, 60, 28) + cloud(560, 60) +
   '<rect x="420" y="70" width="260" height="180" fill="#F4D7B5"/><polygon points="400,72 550,10 700,72" fill="#B5523B"/>' + "".join(f'<rect x="{440+i*60}" y="{100+j*70}" width="36" height="44" fill="#BFE3FF" stroke="#fff" stroke-width="4"/>' for i in range(4) for j in range(2) if not (i == 1 and j == 1)) + '<rect x="502" y="180" width="40" height="70" fill="#8B5E3C"/>'
   + "".join(f'<rect x="{x}" y="160" width="70" height="92" rx="8" fill="{c}"/><rect x="{x-4}" y="150" width="78" height="16" rx="5" fill="{c}" stroke="#0003" stroke-width="2"/><circle cx="{x+14}" cy="256" r="8" fill="#333"/><circle cx="{x+56}" cy="256" r="8" fill="#333"/><text x="{x+35}" y="215" font-family="Arial" font-size="13" font-weight="700" fill="#fff" text-anchor="middle">{t}</text>' for x, c, t in [(30, "#2F5BD3", "Papier"), (120, "#E8C21C", "Plastik"), (210, "#8B5A2B", "Bio"), (300, "#3A3F4A", "Rest")]))),
 "b2-homeoffice": ("Homeoffice: Laptop am Küchentisch, Kaffee und Pflanze", svg("Homeoffice",
   '<rect width="720" height="320" fill="#F3EFE8"/><rect y="230" width="720" height="90" fill="#D9C3A5"/>'
   '<rect x="460" y="40" width="200" height="140" rx="6" fill="#BFE3FF" stroke="#fff" stroke-width="10"/>' + cloud(540, 100, .6) +
   '<rect x="120" y="200" width="420" height="16" rx="4" fill="#8B5E3C"/><rect x="140" y="216" width="14" height="80" fill="#8B5E3C"/><rect x="506" y="216" width="14" height="80" fill="#8B5E3C"/>'
   '<rect x="250" y="120" width="140" height="80" rx="6" fill="#2B3445"/><rect x="258" y="128" width="124" height="64" fill="#EAF2FF"/>' + "".join(f'<rect x="{266+(i%2)*60}" y="{136+(i//2)*18}" width="50" height="12" rx="3" fill="{c}"/>' for i, c in enumerate(["#7FB4FF", "#F2B233", "#4FB3A6", "#E2574C"])) +
   '<rect x="230" y="198" width="180" height="6" rx="3" fill="#555"/><rect x="430" y="172" width="26" height="28" rx="4" fill="#fff"/><path d="M456,180 q12,0 12,10 q0,10 -12,10" stroke="#fff" stroke-width="4" fill="none"/>'
   '<rect x="160" y="168" width="30" height="32" rx="4" fill="#C1683B"/>' + "".join(f'<ellipse cx="{175+dx}" cy="{150+dy}" rx="10" ry="20" fill="#3E9B5A" transform="rotate({r} {175+dx} {150+dy})"/>' for dx, dy, r in [(-10, 0, -30), (10, 0, 30), (0, -10, 0)]) +
   person(600, 140, shirt="#7B4FA3", skin="#E0B38F", hair="#5A3A22"))),
 "b2-anerkennung": ("Dokumente, Stempel und Zeugnis für die Anerkennung", svg("Anerkennung",
   '<rect width="720" height="320" fill="#EEF1F7"/><rect y="240" width="720" height="80" fill="#C9CFDB"/>'
   '<rect x="90" y="60" width="200" height="250" rx="6" fill="#fff" stroke="#AEB8CC" stroke-width="3" transform="rotate(-6 190 185)"/>'
   '<rect x="130" y="50" width="200" height="250" rx="6" fill="#fff" stroke="#AEB8CC" stroke-width="3"/><text x="230" y="90" font-family="Arial" font-size="18" font-weight="700" fill="#1F2B44" text-anchor="middle">Zeugnis</text>'
   + "".join(f'<rect x="150" y="{110+i*22}" width="{160-(i%3)*30}" height="8" rx="4" fill="#D5DBE7"/>' for i in range(7)) +
   '<circle cx="290" cy="260" r="26" fill="none" stroke="#2F9E6A" stroke-width="5"/><path d="M276,260 l10,10 l18,-20" stroke="#2F9E6A" stroke-width="6" fill="none"/>'
   '<rect x="420" y="150" width="70" height="40" rx="6" fill="#8B5E3C"/><rect x="440" y="110" width="30" height="44" rx="6" fill="#5A3A22"/><rect x="410" y="190" width="90" height="16" rx="4" fill="#E2574C"/>'
   '<rect x="540" y="70" width="150" height="110" rx="8" fill="#1F2B44"/><text x="615" y="110" font-family="Arial" font-size="14" fill="#F2B233" text-anchor="middle">Anerkennung</text><text x="615" y="134" font-family="Arial" font-size="13" fill="#fff" text-anchor="middle">gleichwertig ✓</text>'
   + person(600, 200, shirt="#2F5BD3", skin="#B57A50", s=.8))),
 "a1-markt": ("Markt: Stände mit Obst und Gemüse, Mutter und Sohn mit Tasche", svg("Auf dem Markt",
   ground("#D9CBB2", 240) + sun(640, 56, 28) + cloud(160, 60, .8) +
   "".join(f'<rect x="{x}" y="150" width="190" height="90" fill="#C99A6B"/><path d="M{x-10},150 l20,-50 h170 l20,50z" fill="{c1}"/>' + "".join(f'<path d="M{x-10+i*42},150 l10,-50 h21 l-10,50z" fill="{c2}"/>' for i in range(5)) for x, c1, c2 in [(40, "#E2574C", "#fff"), (470, "#2F9E6A", "#fff")]) +
   "".join(f'<circle cx="{60+i*22}" cy="{145-(i%2)*8}" r="11" fill="{c}"/>' for i, c in enumerate(["#E2574C", "#D33", "#E2574C", "#F2B233", "#F2B233", "#F59E0B", "#E2574C", "#D33"])) +
   "".join(f'<ellipse cx="{490+i*26}" cy="{144-(i%2)*6}" rx="12" ry="9" fill="{c}"/>' for i, c in enumerate(["#3E9B5A", "#C98E63", "#B5523B", "#3E9B5A", "#C98E63", "#7B4FA3", "#3E9B5A"])) +
   person(300, 150, shirt="#2F5BD3", hijab="#E2574C") + person(370, 175, shirt="#F2B233", skin="#C98E63", s=.75) +
   '<rect x="388" y="215" width="34" height="30" rx="5" fill="#8B5E3C"/><path d="M392,215 q13,-18 26,0" stroke="#5A3A22" stroke-width="3" fill="none"/>',
   sky=("#BFE3FF", "#F5FAFF"))),
 "a2-anmeldung": ("Bürgeramt: Schalter, Wartenummer, Pass und Formular", svg("Bürgeramt",
   '<rect width="720" height="320" fill="#EEF1F7"/><rect y="250" width="720" height="70" fill="#B8C1D1"/>'
   '<rect x="40" y="40" width="250" height="60" rx="8" fill="#1F2B44"/><text x="165" y="80" font-family="Arial" font-size="24" font-weight="700" fill="#F2B233" text-anchor="middle">B 042</text>'
   '<rect x="380" y="150" width="300" height="100" fill="#8D96A6"/><rect x="370" y="140" width="320" height="16" rx="4" fill="#59647A"/>'
   '<rect x="560" y="80" width="80" height="60" rx="6" fill="#2B3445"/><rect x="566" y="86" width="68" height="44" fill="#7FB4FF"/>'
   + person(600, 120, shirt="#59647A", skin="#F1C8A5", hair="#8B5E3C", s=.8) +
   '<rect x="430" y="120" width="60" height="22" rx="3" fill="#fff" stroke="#AEB8CC"/><rect x="436" y="126" width="40" height="4" fill="#D5DBE7"/><rect x="436" y="133" width="30" height="4" fill="#D5DBE7"/>'
   '<rect x="455" y="96" width="34" height="26" rx="3" fill="#7A1F2B"/><text x="472" y="113" font-family="Arial" font-size="9" fill="#F2B233" text-anchor="middle">PASS</text>'
   + person(300, 150, shirt="#4FB3A6", hijab="#1F4E79", skin="#B57A50") +
   "".join(f'<rect x="{x}" y="200" width="44" height="12" rx="3" fill="#5B7BD5"/><rect x="{x+4}" y="212" width="6" height="38" fill="#59647A"/><rect x="{x+34}" y="212" width="6" height="38" fill="#59647A"/>' for x in (60, 130)))),
 "b1-pruefung": ("Prüfungsraum: Tische, Uhr an der Wand, Prüfungsbogen", svg("Prüfung",
   '<rect width="720" height="320" fill="#F4F1EA"/><rect y="250" width="720" height="70" fill="#C9B79A"/>'
   '<circle cx="620" cy="70" r="38" fill="#fff" stroke="#1F2B44" stroke-width="5"/><line x1="620" y1="70" x2="620" y2="44" stroke="#1F2B44" stroke-width="4"/><line x1="620" y1="70" x2="640" y2="78" stroke="#E2574C" stroke-width="3"/>'
   '<rect x="60" y="40" width="300" height="110" rx="6" fill="#2E4A3A"/><text x="210" y="90" font-family="Arial" font-size="22" fill="#fff" text-anchor="middle">Prüfung B1</text><text x="210" y="120" font-family="Arial" font-size="15" fill="#CFE6D6" text-anchor="middle">Lesen · Hören · Schreiben</text>'
   + "".join(f'<rect x="{x}" y="200" width="150" height="12" rx="3" fill="#8B5E3C"/><rect x="{x+10}" y="212" width="8" height="38" fill="#8B5E3C"/><rect x="{x+132}" y="212" width="8" height="38" fill="#8B5E3C"/><rect x="{x+40}" y="190" width="60" height="12" fill="#fff" stroke="#AEB8CC"/>' for x in (120, 420)) +
   person(195, 145, shirt="#2F5BD3", skin="#B57A50") + person(495, 145, shirt="#7B4FA3", hijab="#E2574C", skin="#C98E63") +
   '<path d="M250,178 l26,-10" stroke="#F2B233" stroke-width="4"/>')),
 "b2-wohnungsmarkt": ("Großstadt: viele Wohnhäuser, Schlange vor einer Haustür", svg("Wohnungssuche",
   ground("#B8C1D1", 255) + cloud(560, 50, .9) +
   "".join(f'<rect x="{x}" y="{y}" width="{w}" height="{255-y}" fill="{c}"/>' + "".join(f'<rect x="{x+10+i*22}" y="{y+12+j*26}" width="12" height="16" fill="#FFF1B8"/>' for i in range(int((w-14)/22)) for j in range(int((255-y-20)/26))) for x, y, w, c in [(20, 90, 120, "#C9A27E"), (150, 60, 100, "#B5835A"), (260, 110, 130, "#D8B48A"), (560, 80, 140, "#A9876A")]) +
   '<rect x="400" y="120" width="150" height="135" fill="#E8D2B0"/><rect x="455" y="200" width="40" height="55" fill="#5A3A22"/><text x="475" y="150" font-family="Arial" font-size="13" font-weight="700" fill="#1F2B44" text-anchor="middle">Besichtigung</text>'
   + "".join(person(x, 195, shirt=c, skin=k, s=.55) for x, c, k in [(520, "#E2574C", "#F1C8A5"), (560, "#2F5BD3", "#B57A50"), (600, "#2F9E6A", "#E0B38F"), (640, "#7B4FA3", "#C98E63"), (680, "#F2B233", "#F1C8A5")]),
   sky=("#C9D6EA", "#EEF3FA"))),
 "a1-geburtstag": ("Geburtstagsfeier: Tisch mit Kuchen und Kerzen, Gäste mit Blumen und Geschenk", svg("Geburtstag",
   '<rect width="720" height="320" fill="#FFF4E6"/><rect y="250" width="720" height="70" fill="#E6C9A8"/>'
   + "".join(f'<path d="M{40+i*70},30 l35,0 l-17,30z" fill="{c}"/>' for i, c in enumerate(["#E2574C", "#F2B233", "#2F5BD3", "#2F9E6A", "#7B4FA3", "#E2574C", "#F2B233", "#2F5BD3", "#2F9E6A", "#7B4FA3"])) +
   '<path d="M40,30 Q360,50 700,30" stroke="#8B5E3C" stroke-width="2" fill="none"/>'
   '<rect x="230" y="200" width="260" height="14" rx="4" fill="#8B5E3C"/><rect x="250" y="214" width="10" height="40" fill="#8B5E3C"/><rect x="460" y="214" width="10" height="40" fill="#8B5E3C"/>'
   '<rect x="320" y="160" width="80" height="40" rx="6" fill="#F7D9E3"/><rect x="320" y="160" width="80" height="12" rx="6" fill="#fff"/>'
   + "".join(f'<rect x="{330+i*12}" y="140" width="4" height="20" fill="#5B7BD5"/><ellipse cx="{332+i*12}" cy="136" rx="3" ry="6" fill="#F2B233"/>' for i in range(6)) +
   person(150, 150, shirt="#E2574C", hijab="#2F5BD3", skin="#C98E63") + person(570, 150, shirt="#2F9E6A", skin="#F1C8A5", hair="#E0B060") + person(650, 160, shirt="#59647A", skin="#B57A50", s=.9) +
   '<g transform="translate(520,175)"><path d="M0,0 l8,-30 M6,0 l12,-26 M12,0 l4,-32" stroke="#2F9E6A" stroke-width="3"/><circle cx="8" cy="-32" r="7" fill="#E2574C"/><circle cx="18" cy="-28" r="7" fill="#F2B233"/><circle cx="16" cy="-38" r="6" fill="#7B4FA3"/></g>'
   '<rect x="600" y="210" width="34" height="30" fill="#2F5BD3"/><rect x="614" y="210" width="6" height="30" fill="#F2B233"/><rect x="600" y="222" width="34" height="6" fill="#F2B233"/>')),
 "a2-zug": ("ICE am Bahnsteig, Anzeige mit Verspätung, Reisender mit Koffer", svg("Bahnhof",
   '<rect width="720" height="320" fill="#E9EEF6"/><rect y="235" width="720" height="85" fill="#9AA5B8"/><rect y="230" width="720" height="8" fill="#F2F2F2"/>'
   '<rect x="20" y="130" width="560" height="95" rx="40" fill="#F5F6F8" stroke="#C4CBD7" stroke-width="3"/><rect x="20" y="190" width="560" height="10" fill="#E2001A"/>'
   + "".join(f'<rect x="{80+i*90}" y="148" width="60" height="30" rx="6" fill="#33415C"/>' for i in range(5)) +
   '<rect x="440" y="30" width="250" height="80" rx="8" fill="#1F2B44"/><text x="460" y="60" font-family="Arial" font-size="16" fill="#fff">ICE 7:20 München</text><text x="460" y="90" font-family="Arial" font-size="15" fill="#F2B233">+10 Min. Verspätung</text>'
   '<text x="60" y="60" font-family="Arial" font-size="40" font-weight="700" fill="#2F5BD3">Gleis 4</text>'
   + person(640, 160, shirt="#2F9E6A", skin="#B57A50") +
   '<rect x="670" y="205" width="30" height="40" rx="5" fill="#7B4FA3"/><rect x="682" y="196" width="6" height="10" fill="#59647A"/>')),
 "b1-erstewoche": ("Büro: Schreibtische mit Laptops, Kollegin am Telefon, Kollege erklärt", svg("Im Büro",
   '<rect width="720" height="320" fill="#F3F5F9"/><rect y="250" width="720" height="70" fill="#C7CED9"/>'
   '<rect x="40" y="40" width="200" height="120" rx="6" fill="#BFE3FF" stroke="#fff" stroke-width="6"/><path d="M40,100 h200 M140,40 v120" stroke="#fff" stroke-width="4"/>'
   '<rect x="430" y="50" width="250" height="90" rx="8" fill="#fff" stroke="#D5DBE7"/>' + "".join(f'<rect x="{450+i*55}" y="{120-h}" width="30" height="{h}" fill="{c}"/>' for i, (h, c) in enumerate([(30, "#5B7BD5"), (50, "#2F9E6A"), (40, "#F2B233"), (60, "#E2574C")])) +
   "".join(f'<rect x="{x}" y="200" width="200" height="12" rx="3" fill="#8B5E3C"/><rect x="{x+10}" y="212" width="8" height="40" fill="#8B5E3C"/><rect x="{x+182}" y="212" width="8" height="40" fill="#8B5E3C"/><rect x="{x+60}" y="172" width="64" height="28" rx="3" fill="#2B3445"/><rect x="{x+56}" y="198" width="72" height="4" fill="#59647A"/>' for x in (80, 420)) +
   person(170, 140, shirt="#7B4FA3", hijab="#1F4E79", skin="#C98E63") + person(300, 140, shirt="#2F5BD3", skin="#F1C8A5", hair="#8B5E3C") + person(520, 140, shirt="#E2574C", skin="#E0B38F", hair="#2B1B12") +
   '<path d="M150,128 q-12,10 -4,26" stroke="#1F2B44" stroke-width="6" fill="none" stroke-linecap="round"/>'
   '<g transform="translate(330,70)"><rect width="120" height="44" rx="12" fill="#fff" stroke="#AEB8CC"/><path d="M20,44 l-8,14 l20,-14" fill="#fff" stroke="#AEB8CC"/><text x="60" y="28" font-family="Arial" font-size="16" fill="#1F2B44" text-anchor="middle">Willkommen!</text></g>')),
 "b2-puenktlich": ("Große Bahnhofsuhr, Kalender und Menschen mit Blick auf die Uhr", svg("Pünktlichkeit",
   '<rect width="720" height="320" fill="#EEF0F4"/><rect y="250" width="720" height="70" fill="#B8C1D1"/>'
   '<rect x="355" y="150" width="10" height="100" fill="#59647A"/><circle cx="360" cy="110" r="78" fill="#fff" stroke="#1F2B44" stroke-width="10"/>'
   + "".join(f'<rect x="357" y="40" width="6" height="16" fill="#1F2B44" transform="rotate({i*30} 360 110)"/>' for i in range(12)) +
   '<rect x="357" y="62" width="6" height="50" fill="#1F2B44" transform="rotate(10 360 110)"/><rect x="358" y="78" width="4" height="34" fill="#1F2B44" transform="rotate(120 360 110)"/><circle cx="360" cy="110" r="7" fill="#E2001A"/><line x1="360" y1="110" x2="360" y2="50" stroke="#E2001A" stroke-width="3" transform="rotate(200 360 110)"/>'
   '<rect x="40" y="50" width="150" height="130" rx="8" fill="#fff" stroke="#D5DBE7"/><rect x="40" y="50" width="150" height="30" rx="8" fill="#E2574C"/><text x="115" y="72" font-family="Arial" font-size="15" fill="#fff" text-anchor="middle">Termin</text><text x="115" y="140" font-family="Arial" font-size="40" font-weight="700" fill="#1F2B44" text-anchor="middle">9:00</text>'
   + person(520, 160, shirt="#2F5BD3", skin="#B57A50") + person(610, 165, shirt="#F2B233", hijab="#2F9E6A", skin="#C98E63", s=.9) + person(230, 165, shirt="#59647A", skin="#F1C8A5", hair="#E0B060", s=.9) +
   '<path d="M545,150 l18,-14" stroke="#1F2B44" stroke-width="5" stroke-linecap="round"/><rect x="560" y="128" width="10" height="10" rx="2" fill="#1F2B44"/>'))
}

os.makedirs(OUT, exist_ok=True)
for k, (alt, s) in SCENES.items():
    open(os.path.join(OUT, k + ".svg"), "w").write(s)
print(len(SCENES), "illustrations")
