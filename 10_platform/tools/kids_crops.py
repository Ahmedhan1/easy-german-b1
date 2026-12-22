#!/usr/bin/env python3
"""Word pictures of the kids' course cut out of our own scene pictures (public/learn/img/kids/<unit>[-c1|-s1].webp), so that no
two words of a unit look alike (three yellow emoji heads for boy, girl and child). word picture | source | centre x, y | side / height
Run: python3 tools/kids_crops.py   (then tools/kids_build.py)"""
import os
from PIL import Image
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "learn", "img", "kids")
T = """k1-hallo-hallo|k1-hallo|.5,.5,1
k1-hallo-tschuess|k1-hallo-c3|.2,.42,.8
k1-hallo-junge|k1-hallo-s2|.5,.45,.9
k1-hallo-maedchen|k1-hallo-s1|.5,.45,.9
k1-hallo-lehrerin|k1-schule-c1|.17,.35,.62
k1-hallo-freund|k2-gefuehle-s3|.5,.5,1
k1-hallo-kind|k1-familie-s2|.66,.55,.62
k1-hallo-morgen|k2-tag-s1|.45,.5,1
k1-hallo-danke|k1-geburtstag|.3,.45,.8
k1-familie-mutter|k1-kleidung|.33,.35,.7
k1-familie-vater|k1-familie-s4|.22,.27,.54
k1-familie-bruder|k1-familie-s2|.66,.55,.62
k1-familie-schwester|k1-familie-s2|.33,.3,.6
k1-familie-oma|k1-familie-s3|.58,.38,.76
k1-familie-opa|k2-feste-s2|.17,.3,.6
k1-familie-familie|k1-familie-s4|.5,.5,1
k1-schule-tasche|k1-schule-s2|.5,.5,1
k1-schule-pause|k1-schule-s4|.5,.5,1
k1-schule-mathe|k1-schule-s3|.55,.5,1
k1-spielen-malen|k1-spielen-s4|.5,.5,1
k1-spielen-fussball|k1-spielen-s3|.45,.5,1
k1-geburtstag-party|k1-geburtstag-s4|.5,.5,1
k2-tag-zaehne|k2-tag-s2|.4,.45,.8
k2-tag-schlafen|k2-tag-s4|.45,.5,1
k2-tag-hausaufgaben|k2-tag-s3|.5,.5,1
k2-tag-duschen|k1-koerper-s4|.6,.5,1
k2-tag-mittag|k1-wetter-s1|.5,.5,1
k2-stadt-bahnhof|k2-stadt-s1|.55,.5,1
k2-einkaufen-obst|k2-einkaufen-c2|.35,.62,.7
k2-einkaufen-liste|k2-einkaufen-c1|.52,.5,.6
k2-arzt-fieber|k2-arzt-s2|.45,.45,.9
k2-arzt-tee|k2-arzt-s3|.55,.5,.9
k2-arzt-husten|k2-arzt-c1|.45,.38,.66
k2-sport-mannschaft|k2-sport-s1|.5,.5,1
k2-sport-schwimmbad|k2-sport-s4|.5,.5,1
k2-sport-laufen|k2-sport-s2|.6,.5,1
k2-sport-gewinnen|k2-sport|.5,.4,.8
k2-sport-training|k2-sport-s3|.55,.5,1
k2-ferien-zelt|k2-ferien-c2|.47,.55,.6
k2-ferien-flugzeug|k2-ferien-s3|.5,.4,.8
k2-umwelt-fluss|k2-umwelt-s2|.5,.5,1
k2-umwelt-biene|k2-umwelt-s3|.5,.5,1
k2-umwelt-recycling|k2-umwelt|.5,.5,1
k2-gefuehle-froh|k2-gefuehle-s2|.5,.4,.8
k2-gefuehle-traurig|k2-gefuehle-s1|.3,.4,.7
k2-gefuehle-umarmen|k2-gefuehle|.45,.4,.8
k2-gefuehle-teilen|k1-zahlen-c3|.5,.5,1
k2-berufe-aerztin|k2-arzt|.72,.4,.8
k2-berufe-koch|k2-berufe-s3|.5,.45,.9
k2-berufe-pilot|k2-berufe-s4|.42,.45,.9
k2-berufe-astronaut|k2-berufe|.76,.4,.62
k2-feste-laterne|k2-feste-c1|.52,.5,.5
k2-feste-fest|k2-feste-c3|.55,.6,.8
k2-feste-familie-fest|k2-feste-s2|.5,.5,1
k2-feste-einladung|k2-feste-s4|.42,.5,.9
k2-medien-tablet|k2-medien-s1|.45,.55,.9
k2-medien-computer|k2-medien-s2|.6,.55,.9
k2-medien-film|k2-medien-s3|.5,.5,1
k2-klassenfahrt-burg|k2-klassenfahrt-s3|.45,.42,.8
k2-klassenfahrt-gruppe|k2-klassenfahrt-c1|.6,.62,.75
k2-klassenfahrt-ausflug|k2-klassenfahrt-s1|.5,.5,1"""
for l in T.splitlines():
    out, src, c = l.split("|"); x, y, s = map(float, c.split(",")); im = Image.open(f"{D}/{src}.webp").convert("RGB"); a = s * im.height
    l0 = min(max(0, x * im.width - a / 2), im.width - a); t0 = min(max(0, y * im.height - a / 2), im.height - a)
    im.crop((round(l0), round(t0), round(l0 + a), round(t0 + a))).resize((320, 320), Image.LANCZOS).save(f"{D}/{out}.webp", quality=82, method=6)
print(len(T.splitlines()), "word pictures")
