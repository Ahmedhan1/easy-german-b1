"""Shared helpers for chapter sources (02_content/B1/src/epNNN.py). Keeps each source file short:
  from chapter_kit import *
  ch = Chapter(ep, vid, title, duration, skip=[(a,b)])  ; ch.U = [(speaker, text[, unc(note)]), ...]
  ch.log(t, asr, edited, reason, conf) ; ch.vocab(...) ; ch.grammar_lib("passiv", examples=[...], note=...) ; ch.write(**fields)"""
import json, sys, subprocess, copy
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "00_project/scripts"))
from align_transcript import align
LIB = json.loads((ROOT / "00_project/grammar_library.json").read_text())
def unc(note): return {"flag": "unclear", "note": note}
class Chapter:
    def __init__(self, ep, vid, video_title, duration, skip=(), ads=None):
        self.ep, self.vid, self.video_title, self.duration, self.skip = ep, vid, video_title, duration, list(skip)
        self.U, self._log, self._vocab, self._grammar = [], [], [], []
        self._log.append({"t": 0, "asr": "(whole video)", "edited": "(edited)", "confidence": "high",
            "reason": "Source: YouTube German auto-generated captions (ASR), read from the transcript panel. Punctuation, capitalisation and sentence breaks added; obvious recognition errors corrected (logged below); speakers named only when the name is said in the video, otherwise neutral labels. Timestamps aligned to the caption blocks (±2 s)."})
        for a, b, what in (ads or []):
            self._log.append({"t": a, "asr": what, "edited": "(omitted)", "reason": f"Sponsor/advertising segment ({a//60:02d}:{a%60:02d}–{b//60:02d}:{b%60:02d}) is not printed.", "confidence": "high"})
            self.skip.append((a, b))
        self._tr = None
        from caption_source import load_segments
        if load_segments(vid)[1] == "manual":
            self._log[0]["reason"] = "Source: human-made German YouTube subtitles (supplied by the publisher as json3). Line breaks merged into sentences; speakers named only when the name is said in the video, otherwise neutral labels. Timestamps from the subtitle events."
    def transcript(self):
        if self._tr is None:
            utt = [{"speaker": s, "text": t, **(x[0] if x else {})} for s, t, *x in self.U]
            times, self.ratio = align(self.vid, utt, skip=self.skip)
            self._tr = []
            for i, (u, t) in enumerate(zip(utt, times), 1):
                seg = {"id": f"s{i:03d}", "t": t, "speaker": u["speaker"], "text": u["text"]}
                if u.get("flag"): seg["flag"] = u["flag"]; seg["note"] = u["note"]
                self._tr.append(seg)
        return self._tr
    def t(self, text):
        for s in self.transcript():
            if text in s["text"]: return s["t"]
        for s in self.transcript():
            if text.lower() in s["text"].lower(): return s["t"]
        raise SystemExit(f"ep{self.ep:03d}: not verbatim in transcript: {text!r}")
    def log(self, t, asr, edited, reason, conf="high"): self._log.append({"t": t, "asr": asr, "edited": edited, "reason": reason, "confidence": conf})
    def vocab(self, de, pos, en, ex, new, level="core", group="", article=None, plural=None, forms=None, note=None, colloc=None):
        v = {"id": f"v{len(self._vocab)+1:02d}", "de": de, "pos": pos, "article": article, "plural": plural, "en": en, "level": level, "group": group,
             "example_video": {"text": ex, "t": self.t(ex)}, "example_new": new}
        if forms: v["forms"] = forms
        if note: v["note"] = note
        if colloc: v["collocation"] = colloc
        self._vocab.append(v)
    def grammar_lib(self, key, examples, new=None, note=None, title_en=None):
        g = copy.deepcopy(LIB[key]); g.pop("first_ep", None); g["id"] = f"g{len(self._grammar)+1}"
        g["examples_video"] = [{"text": e, "t": self.t(e)} for e in examples]
        if new: g["examples_new"] = new
        if title_en: g["title_en"] = title_en
        if note: g["explanation"] = g["explanation"] + " " + note
        if LIB[key]["first_ep"] != self.ep: g["level_note"] = f"Wiederholung und Vertiefung (zuerst in Video {LIB[key]['first_ep']})"
        self._grammar.append(g)
    def grammar_new(self, key, title_de, title_en, explanation, table, examples, new, pitfall, quick):
        if isinstance(table, list) and table and isinstance(table[0], list): table = {"head": table[0], "rows": table[1:]}
        quick = [q if isinstance(q, dict) else {"q": q[0], "a": q[1]} for q in quick]
        g = {"id": f"g{len(self._grammar)+1}", "title_de": title_de, "title_en": title_en, "level_note": None, "explanation": explanation,
             "table": table, "examples_video": [{"text": e, "t": self.t(e)} for e in examples], "examples_new": new, "pitfall": pitfall, "quick_check": quick}
        self._grammar.append(g)
        lib = json.loads((ROOT / "00_project/grammar_library.json").read_text())
        if key not in lib:
            gg = {k: v for k, v in g.items() if k not in ("examples_video", "id")}; gg["first_ep"] = self.ep; lib[key] = gg
            (ROOT / "00_project/grammar_library.json").write_text(json.dumps(lib, ensure_ascii=False, indent=1))
    def write(self, **f):
        ch = {"schema_version": "B1-1.0", "episode": self.ep, "video_id": self.vid, "video_title": self.video_title, "duration_s": self.duration,
              **{k: f[k] for k in ("title_de", "title_en", "hook")}, "study_time_min": f.get("study_time_min", 180)}
        for k in ("outcomes", "toc", "meet_episode", "viewing_tasks"): ch[k] = f[k]
        ch["transcript"] = self.transcript(); ch["editorial_log"] = self._log; ch["vocabulary"] = self._vocab
        for k in ("vocab_map",): ch[k] = f[k]
        ch["grammar"] = self._grammar
        for k in ("pronunciation", "real_life", "exercises", "speaking_mission", "review", "sprachmemo", "culture_note"): ch[k] = f[k]
        out = ROOT / f"02_content/B1/ep{self.ep:03d}.json"; out.write_text(json.dumps(ch, ensure_ascii=False, indent=1))
        r = subprocess.run([sys.executable, str(ROOT / "00_project/scripts/validate.py"), str(out)], capture_output=True, text=True)
        if r.returncode != 0:
            print(r.stdout); sys.exit(1)
        print(f"ep{self.ep:03d}: {len(ch['transcript'])} segs, ratio {self.ratio}, last t {ch['transcript'][-1]['t']}/{self.duration} | {r.stdout.strip()}")
def raw(vid, frm=0, to=99999):
    from caption_source import load_segments
    segs, kind = load_segments(vid)
    return f"({kind}) " + " ".join(f"[{s['start']}] {s['text']}" for s in segs if frm <= s["start"] < to)
