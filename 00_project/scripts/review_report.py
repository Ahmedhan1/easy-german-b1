"""Build the human review report: every 'unclear' passage and every medium/low-confidence editorial change,
with a clickable link to the exact second in the video. Output: 07_qa/REVIEW_LIST.md + REVIEW_LIST.csv + QA_SUMMARY.md"""
import csv, json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
cfg = json.load(open(ROOT / "00_project/books.json"))
out = ROOT / "07_qa"; out.mkdir(exist_ok=True)
rows, summary = [], []
def mmss(t): t = int(t or 0); return f"{t//60:02d}:{t%60:02d}"
for b in cfg["books"]:
    for kap, ep in enumerate(b["episodes"], 1):
        f = ROOT / f"02_content/B1/ep{ep:03d}.json"
        if not f.exists(): summary.append((b["code"], kap, ep, "MISSING", 0, 0, 0, 0, 0)); continue
        d = json.load(open(f)); vid = d["video_id"]
        unclear = [s for s in d["transcript"] if s.get("flag")]
        risky = [e for e in d["editorial_log"] if e.get("confidence") in ("medium", "low")]
        for s in unclear:
            rows.append([b["code"], kap, ep, "unklar", mmss(s["t"]), s["text"], s.get("note", ""), "", f"https://www.youtube.com/watch?v={vid}&t={int(s['t'])}s"])
        for e in risky:
            t = e.get("t") or 0
            rows.append([b["code"], kap, ep, f"Korrektur ({e.get('confidence')})", mmss(t), e.get("edited", ""), e.get("reason", ""), e.get("asr", ""), f"https://www.youtube.com/watch?v={vid}&t={int(t)}s"])
        summary.append((b["code"], kap, ep, d["title_de"], len(d["transcript"]), len(unclear), len(d["editorial_log"]), len(d["vocabulary"]), len(d["exercises"])))
with open(out / "REVIEW_LIST.csv", "w", newline="", encoding="utf-8-sig") as fh:
    w = csv.writer(fh); w.writerow(["Band", "Kapitel", "Video-Nr", "Typ", "Zeit", "Text im Buch", "Notiz/Grund", "ASR-Original", "Link"]); w.writerows(rows)
md = ["# Review list – passages a German editor must check against the audio", "",
      f"{sum(1 for r in rows if r[3]=='unklar')} unclear passages · {sum(1 for r in rows if r[3]!='unklar')} medium/low-confidence corrections. "
      "Open the link, listen, fix the JSON in 02_content/B1/epNN.json, rebuild.", ""]
cur = None
for r in rows:
    if (r[0], r[1]) != cur:
        cur = (r[0], r[1]); md += ["", f"## {r[0]} · Kapitel {r[1]} (Video {r[2]})", "", "| Typ | Zeit | Text im Buch | Notiz | ASR |", "|---|---|---|---|---|"]
    md.append(f"| {r[3]} | [{r[4]}]({r[8]}) | {r[5].replace('|','/')} | {r[6].replace('|','/')} | {r[7].replace('|','/')} |")
(out / "REVIEW_LIST.md").write_text("\n".join(md))
sm = ["# QA summary – content", "", "| Band | Kap. | Video | Titel | Segmente | unklar | Log | Wortschatz | Übungen |", "|---|---|---|---|---|---|---|---|---|"]
sm += [f"| {' | '.join(map(str, s))} |" for s in summary]
tot = [s for s in summary if s[3] != "MISSING"]
sm += ["", f"**Total:** {len(tot)} chapters · {sum(s[4] for s in tot)} transcript segments · {sum(s[5] for s in tot)} unclear · "
       f"{sum(s[7] for s in tot)} vocabulary entries · {sum(s[8] for s in tot)} exercises"]
(out / "QA_SUMMARY.md").write_text("\n".join(sm))
print(len(rows), "review rows;", len(tot), "chapters")
