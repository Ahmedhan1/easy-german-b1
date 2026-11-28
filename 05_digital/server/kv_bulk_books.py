"""Write the interactive B1 books (band6..band12) as KV bulk files for the BOOKS namespace.
Each file is uploaded with:  npx wrangler kv bulk put --namespace-id 300c649da8424f6e86522549cb0b89f4 kv_band<N>.json --remote
Keys: asset:/band<N>/<path>  (text as UTF-8, binaries base64). A1 keys (band1..band5) are never written."""
import base64, json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; IA = ROOT / "06_exports" / "interactive"; OUT = Path(__file__).parent / "kv"
OUT.mkdir(exist_ok=True)
TEXT = {".html", ".js", ".css", ".json", ".svg"}
for d in sorted(IA.glob("EasyGerman_B1_Band*")):
    n = int(d.name.split("Band")[1]); assert 6 <= n <= 12
    items = []
    for f in sorted(d.rglob("*")):
        if not f.is_file(): continue
        k = f"asset:/band{n}/" + f.relative_to(d).as_posix()
        if f.suffix in TEXT: items.append({"key": k, "value": f.read_text(encoding="utf-8")})
        else: items.append({"key": k, "value": base64.b64encode(f.read_bytes()).decode(), "base64": True})
    (OUT / f"kv_band{n}.json").write_text(json.dumps(items))
    print(f"band{n}: {len(items)} keys, {sum(len(i['value']) for i in items)/1e6:.1f} MB")
