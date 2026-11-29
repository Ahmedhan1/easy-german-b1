"""Pack the B1 interactive books into the production 'pack:' KV format (like A2): band21..band27.
Output: kv_pack/<key-as-filename> files + plan.json (key -> file). book-data.js gets the new band number (no)."""
import json, hashlib, re
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; IA = ROOT / "06_exports/interactive"; OUT = Path(__file__).parent / "kv_pack"
OUT.mkdir(exist_ok=True); [f.unlink() for f in OUT.iterdir()]
CH = 10 * 2**20; plan = {}; meta = []
cfg = json.load(open(ROOT / "00_project/books.json"))
for b in cfg["books"]:
    src = IA / f"EasyGerman_B1_Band{b['no']}"; n = b["no"] + 15          # 6..12 -> 21..27 (A1 1-5, A2 6-11, B2 12-16)
    files = []
    for f in sorted(src.rglob("*")):
        if not f.is_file(): continue
        data = f.read_bytes()
        if f.name == "book-data.js":
            data = re.sub(rb'"book": \{"no": \d+', b'"book": {"no": %d' % n, data, count=1)
        files.append((f"/band{n}/" + f.relative_to(src).as_posix(), data))
    ver = hashlib.sha1(b"".join(d for _, d in files)).hexdigest()[:12]
    idx = {"__v": ver}; chunks = [bytearray()]
    for path, d in files:
        if len(chunks[-1]) and len(chunks[-1]) + len(d) > CH: chunks.append(bytearray())
        idx[path] = [len(chunks) - 1, len(chunks[-1]), len(d)]; chunks[-1] += d
    for i, c in enumerate(chunks):
        fn = OUT / f"band{n}_{ver}_{i}.bin"; fn.write_bytes(bytes(c)); plan[f"pack:/band{n}/{ver}/{i}"] = fn.name
    (OUT / f"band{n}_index.json").write_text(json.dumps(idx)); plan[f"pack:/band{n}/index"] = f"band{n}_index.json"
    meta.append({"no": n, "code": b["code"], "label": f"Band {b['code'].split('.')[1]}", "subtitle": b["subtitle"], "level": "B1"})
    print(f"band{n} ({b['code']}): {len(files)} files, {len(chunks)} chunks, {sum(map(len,chunks))/1e6:.1f} MB")
json.dump(meta, open(OUT / "b1_meta.json", "w"), ensure_ascii=False, indent=1)
json.dump(plan, open(OUT / "plan.json", "w"), indent=1); print(len(plan), "KV writes (+1 for _meta/books.json)")
