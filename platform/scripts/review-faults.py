#!/usr/bin/env python3
"""Applies the corrections of the academic review to the sources, once each.

python3 platform/scripts/review-faults.py FILE.txt     one block per fault, blocks separated by an empty line:
    @ source file | place | kind
    - the text before (must occur exactly once in the source; a line break is written as \\n)
    + the text after
    # why
Every applied block becomes a line in docs/content/review-2/faults.tsv. A text that is missing or not unique stops everything.
"""
import os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, "10_platform", "content", "learn")
LOG = os.path.join(ROOT, "docs", "content", "review-2", "faults.tsv")
KINDS = {"german", "key", "distractor", "task", "explanation", "translation", "form", "spelling", "level", "audio", "film", "fact"}

texts, lines, bad = {}, [], []
for block in open(sys.argv[1], encoding="utf8").read().strip().split("\n\n"):
    part = {line[0]: line[2:] for line in block.split("\n") if line}
    source, place, kind = [x.strip() for x in part["@"].split(" | ")]
    path = source if source.startswith("10_platform/") else os.path.join("10_platform/content/learn", source)
    path = os.path.join(ROOT, path)
    text = texts.get(path) or open(path, encoding="utf8").read()
    before, after = part["-"].replace("\\n", "\n"), part.get("+", "").replace("\\n", "\n")
    if kind not in KINDS: bad.append(f"{place}: kind {kind}")
    if text.count(before) != 1: bad.append(f"{place}: {text.count(before)} times: {before[:90]}"); continue
    texts[path] = text.replace(before, after)
    lines.append("\t".join([source, place, kind, part["-"], part.get("+", ""), part.get("#", "")]))
if bad: sys.exit("\n".join(bad))
for path, text in texts.items(): open(path, "w", encoding="utf8").write(text)
new = not os.path.exists(LOG)
with open(LOG, "a", encoding="utf8") as log:
    if new: log.write("source\tplace\tkind\tbefore\tafter\twhy\n")
    log.write("\n".join(lines) + "\n")
print(f"{len(lines)} corrections applied")
