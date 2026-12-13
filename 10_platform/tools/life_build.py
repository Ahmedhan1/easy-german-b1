#!/usr/bin/env python3
"""BUILD YOUR GERMAN LIFE – build one episode from its script.

  content/arcade/germanlife/sXXeYY.py   episode script (beats, dialogue, choices, state changes) – see s01e01.py
  content/arcade/germanlife/cast.json   voices (same format as LIE OR DIE)
  <src>/BYGL_SXX_EYY_*.webp             the owner's original pictures (Drive folder "BUILD YOUR GERMAN LIFE")
    -> arcade_media/germanlife/sXXeYY/episode.json        what the player and the server read
    -> arcade_media/germanlife/sXXeYY/<asset>.webp       1600 px (desktop) and <asset>_s.webp 800 px (phones, slow lines)
    -> arcade_media/germanlife/sXXeYY/v_<hash>.mp3       one file per voiced line (Piper, offline)
    -> content/arcade/germanlife/assets_sXXeYY.json      provenance of every picture (Drive id, sha256, size, use, review)
  plus arcade_media/germanlife/index.json

Run:  /opt/tts/bin/python -I tools/life_build.py s01e01 --src <folder with the originals> [--no-qa]
Needs: /opt/tts (piper-tts, faster-whisper), Pillow, ffmpeg, sox (the voice code is shared with tools/lod_build.py).
"""
import hashlib, json, os, re, runpy, sys, csv

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import lod_build as V   # noqa: E402  (voice_file, qa_check, speak)

# THE LAST 60 SECONDS chapters 2–35 (c02 … c35) use the same engine: content/arcade/last60/cNN.py -> arcade_media/last60/cNN/,
# pictures S<season>-<episode>-SCnn-X_*.webp|png from the Drive folder "THE LAST 60 SECONDS"
GAME = "germanlife"
SRC, OUT = os.path.join(ROOT, "content", "arcade", "germanlife"), os.path.join(ROOT, "arcade_media", "germanlife")


def use_game(g):
    global GAME, SRC, OUT
    GAME = g
    SRC, OUT = os.path.join(ROOT, "content", "arcade", g), os.path.join(ROOT, "arcade_media", g)
    V.CAST = json.load(open(os.path.join(SRC, "cast.json"), encoding="utf-8"))


use_game("germanlife")
ASK = ("quiz", "order", "type")
V.SAY = V.SAY + [(r"\bWG\b", "Weh-Geh"), (r"\bCafé\b", "Kaffee"), (r"\bokay\b", "okeh"), (r"\bErdgeschoss", "Ehrdgeschoss"), (r"\bBrezel", "Brehzel"), (r"\bM-0\b", "Emm Null")]
FX_KEYS = {"money", "energy", "stress", "confidence", "time", "rel", "flags", "clues", "inv", "deadline", "housing", "employment", "journal", "learn", "check", "price"}
# where the eye goes when a 16:9 picture is cropped for a phone (x %, y %)
FOCAL = {"ACT_01": (48, 40), "ACT_02": (40, 35), "ACT_03": (42, 40), "CHAR_01": (32, 35), "CHAR_02": (28, 35), "CHAR_03": (38, 35), "CHAR_04": (32, 40),
         "CINE_01": (66, 55), "CINE_02": (72, 55), "ENV_01": (50, 60), "ENV_02": (52, 50), "ENV_03": (45, 50), "ENV_04": (60, 60), "ENV_05": (55, 60),
         "PROP_01": (52, 55), "PROP_02": (80, 60), "PROP_03": (55, 55), "PROP_04": (72, 45), "UI_01": (50, 50), "UI_02": (50, 50)}


def die(m): sys.exit("life_build: " + m)


def walk_lines(ep):
    """every voiced line: (holder dict, key to write the audio file name into, speaker, text)"""
    for b in ep["beats"]:
        for ln in b.get("lines", []): yield ln, "audio", ln["who"], ln["de"]
        if b.get("hot"):
            for ln in b["hot"]["lines"]: yield ln, "audio", ln["who"], ln["de"]
        for s in b.get("spots", []):
            for ln in s["lines"]: yield ln, "audio", ln["who"], ln["de"]
        for o in b.get("opts", []):
            for ln in o.get("reply", []): yield ln, "audio", ln["who"], ln["de"]
            if b["kind"] == "talk" and o.get("model", True):   # the player's sentence, spoken as a model to repeat
                yield o, "audio", "DU", o["de"]
                if o.get("de_b") and o["de_b"] != o["de"]: yield o, "audio_b", "DU", o["de_b"]


def check(ep, have):
    ids = [b["id"] for b in ep["beats"]]
    if len(ids) != len(set(ids)): die("beat ids are not unique")
    used = set()
    for b in ep["beats"]:
        for k in ("img",): used.add(b.get(k))
        for s in b.get("spots", []):
            if "img" in s: die(f"{b['id']}/{s['id']}: a spot's picture goes in \"insert\", not \"img\"")   # the player ignores img on a spot
            used.add(s.get("insert"))
        for o in b.get("opts", []): used.add(o.get("img"))
        if b.get("hot"): used.add(b["hot"].get("insert"))   # a shot's single hotspot close-up
        fx = [b.get("fx", {})] + [x["fx"] for x in b.get("fx_if", [])] + [o.get("fx", {}) for o in b.get("opts", [])] + [s.get("fx", {}) for s in b.get("spots", [])] + ([b["hot"].get("fx", {})] if b.get("hot") else [])
        for f in fx:
            bad = set(f) - FX_KEYS
            if bad: die(f"{b['id']}: unknown state change {bad}")
        if b["kind"] in ("talk", "decide", "timed", "quiz") and not 2 <= len(b["opts"]) <= 4: die(f"{b['id']}: needs 2–4 choices ({len(b['opts'])})")
        if b["kind"] in ASK:
            if not (b.get("q", {}).get("de") and b["q"].get("ar") and b["q"].get("en")): die(f"{b['id']}: a task needs its question in de/ar/en")
            if b.get("hint") and not all(b["hint"].get(k) for k in ("de", "ar", "en")): die(f"{b['id']}: hint without de/ar/en")
            if not b.get("review") or not all(b["review"].get(k) for k in ("de", "ar", "en")): die(f"{b['id']}: a task needs a review item (de/ar/en) for the recap")
        if b["kind"] == "quiz":
            if sum(1 for o in b["opts"] if o.get("ok")) != 1: die(f"{b['id']}: exactly one right answer")
            for o in b["opts"]:
                if not (o.get("why") and all(o["why"].get(k) for k in ("de", "ar", "en"))): die(f"{b['id']}/{o['id']}: every answer explains why (de/ar/en)")
        if b["kind"] == "order":
            ids = [x["id"] for x in b["items"]]
            if len(ids) < 3 or sorted(ids) != sorted(b["answer"]) or len(set(ids)) != len(ids): die(f"{b['id']}: order needs 3+ items and an answer that uses each once")
            if ids == b["answer"]: die(f"{b['id']}: items are shown in the right order already – shuffle them in the script")
            if any("," in k for k in ids): die(f"{b['id']}: item ids may not contain commas")
        if b["kind"] in ("order", "type") and not (b.get("why") and b.get("wrong_why")): die(f"{b['id']}: needs why and wrong_why")
        if b["kind"] == "type" and not b.get("accept"): die(f"{b['id']}: type needs accepted answers")
        if b["kind"] == "timed" and b.get("timeout") not in [o["id"] for o in b["opts"]]: die(f"{b['id']}: timeout must be one of the options")
        if b["kind"] == "talk" and not any(not o.get("keep") for o in b["opts"]): die(f"{b['id']}: a talk needs at least one choice that moves on")
        if b["kind"] == "explore" and not 3 <= len(b["spots"]) <= 6: die(f"{b['id']}: 3–6 hotspots")
        for ln in b.get("lines", []) + [r for o in b.get("opts", []) for r in o.get("reply", [])]:
            if ln["who"] not in V.CAST: die(f"{b['id']}: unknown speaker {ln['who']}")
            if not (ln["de"] and ln["ar"] and ln["en"]): die(f"{b['id']}: line without de/ar/en")
        for o in b.get("opts", []):
            if not (o.get("de") and o.get("ar") and o.get("en")): die(f"{b['id']}/{o['id']}: choice without de/ar/en")
    for p in ep["people"]: used.add(p["img"])
    used |= {ep["map"]["img"], ep["checkimg"]}
    used.discard(None)
    missing = used - have
    if missing: die("pictures not found: " + " ".join(sorted(missing)))
    for s in range(len(ep["scenes"])):
        if not any(b["scene"] == s for b in ep["beats"]): die(f"scene {s} has no beat")
    # the recap quotes the episode's closing line: a beat called "hook", or a beat that sets a hook_ flag (life.js)
    if not any(b.get("lines") and (b["id"] == "hook" or any(k.startswith("hook_") for k in b.get("fx", {}).get("flags", {}))) for b in ep["beats"]):
        die("no closing line: name a beat \"hook\" or set a hook_ flag on a beat with lines")
    return used


def pictures(ep, src, out):
    from PIL import Image
    l60 = GAME == "last60"
    pre = f"S{ep['season']:02d}-{ep['episode']:02d}-" if l60 else f"BYGL_S{ep['season']:02d}_E{ep['episode']:02d}_"
    ext = {f[:-5] if f.endswith(".webp") else f[:-4]: f for f in os.listdir(src) if f.startswith(pre) and f.endswith((".webp", ".png"))}
    have = set(ext)
    status = {}
    sp = os.path.join(src, f"ASSET_STATUS_S{ep['season']:02d}-{ep['episode']:02d}.csv" if l60 else f"ASSET_STATUS_S{ep['season']:02d}E{ep['episode']:02d}.csv")
    if os.path.exists(sp):
        for r in csv.DictReader(open(sp, encoding="utf-8-sig")): status[r["asset_id"]] = r
    drive = {}
    dp = os.path.join(src, "drive_ids.json")
    if os.path.exists(dp): drive = json.load(open(dp))
    info = {}
    for a in sorted(have):
        p = os.path.join(src, ext[a]); raw = open(p, "rb").read(); im = Image.open(p).convert("RGB")
        for suf, w, q in (("", 1600, 80), ("_s", 800, 72)):
            o = os.path.join(out, a + suf + ".webp")
            if not os.path.exists(o) or os.path.getmtime(o) < os.path.getmtime(p):
                im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(o, "WEBP", quality=q, method=6)
        st = status.get(a, {})
        info[a] = {"asset_id": a, "drive_file_id": drive.get(ext[a]), "original_sha256": hashlib.sha256(raw).hexdigest(), "original_bytes": len(raw),
                   "original_px": f"{im.width}x{im.height}", "web": {s: os.path.getsize(os.path.join(out, a + s + ".webp")) for s in ("", "_s")},
                   "generation_status": st.get("generation_status", ""), "review_notes": st.get("review_notes", ""),
                   "focal": tuple(ep.get("focal", {}).get(a[len(pre):]) or FOCAL.get(a[len(pre):], (50, 50)))}   # an episode may set its own focal points
    return have, info


def build(eid, src, qa=True):
    ep = runpy.run_path(os.path.join(SRC, eid + ".py"))["EP"]
    out = os.path.join(OUT, eid); os.makedirs(out, exist_ok=True)
    have, info = pictures(ep, src, out)
    used = check(ep, have)
    if have - used: die("pictures not used: " + " ".join(sorted(have - used)))
    audio, files = {}, set()
    for holder, key, who, text in walk_lines(ep):
        f = V.voice_file(out, who, text); holder[key] = f; files.add(f); audio[f] = {"who": who, "de": text}
    for f in os.listdir(out):
        if f.startswith("v_") and f not in files: os.remove(os.path.join(out, f))
    ep["assets"] = {a: {"focal": info[a]["focal"], "px": info[a]["original_px"]} for a in sorted(used)}
    ep["cast"] = {k: {"name": v["name"]} for k, v in V.CAST.items()}
    json.dump(ep, open(os.path.join(out, "episode.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    # provenance + where every picture is used
    for a in info:
        info[a]["used_in"] = [b["id"] for b in ep["beats"] if b.get("img") == a or any(s.get("insert") == a for s in b.get("spots", [])) or any(o.get("img") == a for o in b.get("opts", []))] \
            + (["contacts"] if any(p["img"] == a for p in ep["people"]) else []) + (["map"] if ep["map"]["img"] == a else []) + (["checklist"] if ep["checkimg"] == a else [])
        info[a]["licence"] = "Generated by the Dabei Deutsch team (owner statement); used only inside the game behind sign-in"
        info[a]["approval"] = "pending owner visual review"
    json.dump({"episode": eid, "assets": list(info.values())}, open(os.path.join(SRC, f"assets_{eid}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    # audio manifest: file -> scene, speaker, text (captions are rendered by the game)
    beat_of = {}
    for b in ep["beats"]:
        for holder, key, who, text in walk_lines({"beats": [b]}): beat_of[holder[key]] = (ep["scenes"][b["scene"]]["id"], b["id"])
    json.dump([{"file": f, "scene": beat_of[f][0], "beat": beat_of[f][1], "speaker": a["who"], "text": a["de"], "cefr": ep["cefr"]} for f, a in audio.items()],
              open(os.path.join(SRC, f"audio_{eid}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    bad = V.qa_check(out, audio) if qa else []
    print(f"{eid}: {len(ep['beats'])} beats, {len(used)} pictures, {len(audio)} voice lines" + (f", QA below 0.8: {len(bad)}" if qa else ""))
    for k, sc, heard in bad: print(f"   {sc:.2f} {audio[k]['who']}: {audio[k]['de']}\n        heard: {heard}")
    return ep


def index():
    eps = []
    for d in sorted(x for x in os.listdir(OUT) if re.match(r"^c\d\d$" if GAME == "last60" else r"^s\d\de\d\d$", x)):
        p = os.path.join(OUT, d, "episode.json")
        if os.path.exists(p):
            e = json.load(open(p, encoding="utf-8"))
            eps.append({k: e[k] for k in ("id", "season", "episode", "title", "season_title", "cefr", "minutes", "premise")} | {"cover": e["beats"][0]["img"]})
    json.dump({"episodes": eps}, open(os.path.join(OUT, "index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    a = sys.argv[1:]; src = a[a.index("--src") + 1] if "--src" in a else None
    ids = [x for x in a if re.match(r"^s\d\de\d\d$", x)]
    if not ids and any(re.match(r"^c\d\d$", x) for x in a): use_game("last60"); ids = [x for x in a if re.match(r"^c\d\d$", x)]
    if not src or not ids: die("usage: life_build.py s01e01 | c02 --src <folder> [--no-qa]")
    for e in ids: build(e, src, qa="--no-qa" not in a)
    index()
