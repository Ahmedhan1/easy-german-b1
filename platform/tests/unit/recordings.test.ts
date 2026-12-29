import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// The voices read German by rule. Two things they get wrong are put right before recording (10_platform/tools/pronounce.py):
// numbers ("am 31. Dezember" was read "am einunddreißig – Dezember") and words of a table ("Hotline", "Bleistift", "Blume").

const old = join(import.meta.dirname, "../../../10_platform");
const python = (code: string, input: unknown) =>
  JSON.parse(
    execFileSync("python3", ["-c", `import sys, json\nsys.path.insert(0, "${old}/tools")\n${code}`], {
      encoding: "utf8",
      input: JSON.stringify(input),
      maxBuffer: 1 << 24,
    }),
  ) as unknown;

describe("what the voices read", () => {
  it("says dates, prices, years and numbers of telephones as people say them", () => {
    const say: [string, string][] = [
      ["Am 31. Dezember ist Silvester.", "Am einunddreißigsten Dezember ist Silvester."],
      ["Montag, 1. September", "Montag, erster September"],
      ["Der 14. März 1987.", "Der vierzehnte März neunzehnhundertsiebenundachtzig."],
      ["Die Besprechung ist am 12. Danke euch!", "Die Besprechung ist am zwölften. Danke euch!"],
      ["nach dem 15., weil", "nach dem fünfzehnten, weil"],
      ["Datum 28.02.", "Datum achtundzwanzigster Februar"],
      ["Ein Ticket kostet 3,90 Euro.", "Ein Ticket kostet drei Euro neunzig."],
      ["Um 1 Uhr", "Um ein Uhr"],
      ["unter 116 117.", "unter eins eins sechs, eins eins sieben."],
      ["beginnt mit 0176.", "beginnt mit null eins sieben sechs."],
      ["Im Jahr 2027 sind es 1500 Euro oder 1.500 Euro.", "Im Jahr 2027 sind es 1500 Euro oder 1.500 Euro."],
    ];
    const got = python(
      "import pronounce\nprint(json.dumps([pronounce.numbers(t) for t in json.load(sys.stdin)]))",
      say.map(([t]) => t),
    );
    expect(got).toEqual(say.map(([, s]) => s));
  });

  it("has a table of sounds with one main stress and no letter the voices do not know", () => {
    const words = JSON.parse(readFileSync(join(old, "content/voice_words.json"), "utf8")) as Record<string, string>;
    expect(Object.keys(words).length).toBeGreaterThan(600);
    const bad = Object.entries(words).filter(
      ([w, p]) =>
        !/^[A-Za-zÄÖÜäöüß-]+$/.test(w) ||
        !/^(?:[aɑɒbcdefɡhijklmnoprstuvwxyzøœɐɔəɛɜɪɾʃʊʏʒŋʔʲçːˈˌ ]|\u0327|\u0303)+$/u.test(p) ||
        !p.includes("ˈ"),
    );
    expect(bad).toEqual([]);
    expect(words).toMatchObject({ Blume: "blˈuːmə", Hotline: "hˈɔtlaɪn", Bleistift: "blˈaɪʃtˌɪft" });
  });

  it("was recorded again wherever the reading has changed since", () => {
    // voice_read.txt remembers how each recording was read; tools/voice_build.py records what differs
    const stale = python(
      `import voice_build as v
m = v.marks()
print(json.dumps([t for k, (w, t) in v.items().items() if (v.mark(w, t) or "-") != m.get(k, "-")][:20]))`,
      null,
    );
    expect(stale).toEqual([]);
  });

  it("gives every line of the games the recording of its present reading", () => {
    const stale = python(
      `import glob, os, hashlib
import life_build as L, lod_build as V, pronounce as P
bad = []
def name(who, text):
    s = V.speak(text); w = [P.WORDS[x] for x in P.words(s)]
    return "v_" + hashlib.sha1(json.dumps([V.CAST[who], s] + ([w] if w else []), ensure_ascii=False).encode()).hexdigest()[:12] + ".mp3"
root = "${old}/"
for g in ("germanlife", "last60"):
    L.use_game(g)
    for f in sorted(glob.glob(f"{root}content/arcade/{g}/audio_*.json")):
        for a in json.load(open(f, encoding="utf-8")):
            if name(a["speaker"], a["text"]) != a["file"]: bad.append(a["text"])
print(json.dumps(bad[:20]))`,
      null,
    );
    expect(stale).toEqual([]);
  });
});
