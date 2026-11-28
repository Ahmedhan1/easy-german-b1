"""Validate chapter JSON files against the content schema. Usage: python3 validate.py file.json [...]
Exit code 1 on any error. Prints warnings for soft issues."""
import json, sys, re
REQ = ["episode","video_id","video_title","duration_s","title_de","title_en","hook","outcomes","toc","meet_episode",
       "viewing_tasks","transcript","editorial_log","vocabulary","vocab_map","grammar","pronunciation","real_life",
       "exercises","speaking_mission","review","sprachmemo"]
def norm(s): return re.sub(r"[^\wäöüß]+"," ",s.lower()).strip()
bad = 0
for fn in sys.argv[1:]:
    errs, warns = [], []
    try: d = json.load(open(fn))
    except Exception as e: print(f"{fn}: INVALID JSON {e}"); bad += 1; continue
    for k in REQ:
        if k not in d: errs.append(f"missing {k}")
    emo = re.findall("[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B50]", json.dumps(d, ensure_ascii=False))
    if emo: errs.append(f"emoji in content (not allowed in the books): {''.join(sorted(set(emo)))}")
    tr = d.get("transcript", [])
    if len(tr) < 10: errs.append("transcript too short")
    ts = [s.get("t", -1) for s in tr]
    if any(not isinstance(t, (int, float)) for t in ts): errs.append("non-numeric t")
    elif any(b < a for a, b in zip(ts, ts[1:])): warns.append("transcript timestamps not monotonic")
    if tr and isinstance(ts[-1], (int, float)) and d.get("duration_s") and ts[-1] < 0.8 * d["duration_s"] - 60:
        errs.append(f"transcript ends at {ts[-1]}s of {d['duration_s']}s – incomplete?")
    ids = [s.get("id") for s in tr]
    if len(set(ids)) != len(ids): errs.append("duplicate segment ids")
    full = norm(" ".join(s.get("text", "") for s in tr))
    for v in d.get("vocabulary", []):
        for f in ["id","de","en","level"]:
            if f not in v: errs.append(f"vocab {v.get('id')} missing {f}")
        if v.get("level") not in ("core","expression","extra","recognition"): errs.append(f"vocab {v.get('id')} bad level")
        ex = v.get("example_video")
        if ex and norm(ex.get("text","")) not in full: warns.append(f"vocab {v.get('id')} example_video not verbatim in transcript: {ex.get('text')}")
    for g in d.get("grammar", []):
        for ex in g.get("examples_video", []):
            if norm(ex.get("text","")) not in full: warns.append(f"grammar {g.get('id')} example not verbatim: {ex.get('text')}")
    for ex in d.get("exercises", []):
        t = ex.get("type")
        if t not in ("match","mc","tf","gap","order","open"): errs.append(f"exercise {ex.get('id')} bad type {t}"); continue
        if t == "match":
            if not ex.get("pairs") or any(len(p) != 2 for p in ex["pairs"]): errs.append(f"ex {ex['id']} pairs")
        else:
            items = ex.get("items") or []
            if not items: errs.append(f"ex {ex.get('id')} no items")
            for it in items:
                if t == "mc" and not (isinstance(it.get("answer"), int) and 0 <= it["answer"] < len(it.get("options", []))): errs.append(f"ex {ex['id']} mc answer")
                if t == "tf" and not isinstance(it.get("answer"), bool): errs.append(f"ex {ex['id']} tf answer")
                if t == "gap":
                    n = it.get("q","").count("___"); a = it.get("answers", [])
                    if n == 0: errs.append(f"ex {ex['id']} gap without ___: {it.get('q')}")
                    elif n > 1 and len(a) != n: errs.append(f"ex {ex['id']} gap count {n} vs answers {len(a)}: {it.get('q')}")
                if t == "order" and (not it.get("words") or not it.get("answer")): errs.append(f"ex {ex['id']} order")
    for part in ("first_watch", "second_watch"):
        for it in d.get("viewing_tasks", {}).get(part, {}).get("items", []):
            if "options" in it and not (isinstance(it.get("answer"), int) and 0 <= it["answer"] < len(it["options"])): errs.append(f"viewing {part} answer index")
    for e in errs: print(f"{fn}: ERROR {e}")
    for w in warns: print(f"{fn}: warn {w}")
    if errs: bad += 1
    else: print(f"{fn}: OK ({len(tr)} segments, {len(d.get('vocabulary',[]))} vocab, {len(d.get('exercises',[]))} exercises, {len(warns)} warnings)")
sys.exit(1 if bad else 0)
