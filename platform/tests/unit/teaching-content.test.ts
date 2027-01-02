import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, expect, it } from "vitest";
import { type CourseIndex, courseWeeks } from "../../src/course/lessons";
import { countWords } from "../../src/web/features/lessons/check-writing";
import { GRAMMAR as PLACEMENT } from "../../src/web/features/placement/bank";

const LEARN = join(import.meta.dirname, "../../../10_platform/public/learn");
const read = (file: string) => JSON.parse(readFileSync(join(LEARN, file), "utf8"));

type Exercise = { t: "mc" | "order" | "gap"; q?: string; o: string[]; a?: number; m?: Record<string, string> };
type Topic = { id: string; q: Exercise[] };
const topics = read("grammar.json").topics as Topic[];
const exercises = topics.flatMap((topic) => topic.q.map((exercise) => ({ ...exercise, topic: topic.id })));

/** Sentences that were wrong, or a task with two right answers (docs/QUALITY.md). They must not come back. */
const CORRECTED = [
  "hat das niemand erwartet",
  "Laut Polizei habe",
  "Interesse für Sprachen von ihm",
  "Ich hätte gern kein",
  "jedoch er war krank",
  "Sie hat sich ___ das Geschenk gefreut.",
  "Ich trinke keinen Kaffee, ___ ich trinke gern Tee.",
  "seit Montag früh",
  "ماذا يبحث",
  "Das erste Fest im Jahr ist Silvester",
  "1.000 Freiwilligen Feuerwehren",
  "Seit 2024 wird die Krankschreibung",
  "eine Stunde Zeitverschiebung",
  "einen Helm anziehen",
  "jemandem etwas lehren",
  "Ist da Nüsse drin",
  "falsch berechnet haben",
  "Was sieht die Lampe",
  "wäre wahrscheinlich nicht zweimal zurückgerufen",
  "dran geblieben",
  "zehn Jahre aufzubewahren",
  "zehn Jahre aufbewahren",
  "Bewegung mit wäre, alles andere mit hätte",
  "الحركة مع wäre، والباقي مع hätte",
  "الوظيفة التي أسعدت الجميع",
];

describe("teaching content", () => {
  it("does not bring back a corrected sentence", () => {
    const files = readdirSync(LEARN, { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".json"));
    expect(files.length).toBeGreaterThan(5);
    for (const file of files) {
      const text = readFileSync(join(LEARN, file), "utf8");
      for (const sentence of CORRECTED) expect(text.includes(sentence), `${file}: ${sentence}`).toBe(false);
    }
  });

  it("gives every choice different options and one key", () => {
    for (const { topic, t, q, o, a } of exercises) {
      if (t === "order") continue;
      if (t === "gap") {
        expect(o.length, `${topic}: ${q}`).toBeGreaterThan(0);
        continue;
      }
      expect(new Set(o).size, `${topic}: ${q}`).toBe(o.length);
      expect(o[a ?? -1], `${topic}: ${q}`).toBeTruthy();
    }
  });

  it("does not give the right answer away by its length", () => {
    // A right answer that is a third longer than every other one can be guessed without reading the question.
    const banks = [
      ["../../content/magazine/bank.json", 0.03],
      ["beruf.json", 0.03],
      ["reading.json", 0.12],
      ["listening.json", 0.12],
      ["exams.json", 0.12],
      ["fun.json", 0.05],
    ] as const;
    for (const [file, most] of banks) {
      const choices: [string[], number][] = [];
      const collect = (value: unknown): void => {
        if (Array.isArray(value)) {
          const [, options, right] = value;
          if (Array.isArray(options) && typeof right === "number") choices.push([options, right]);
          value.forEach(collect);
        } else if (value && typeof value === "object") {
          const { o, a } = value as { o?: unknown; a?: unknown };
          if (Array.isArray(o) && typeof a === "number") choices.push([o, a]);
          Object.values(value).forEach(collect);
        }
      };
      collect(read(file));
      const words = choices.filter(
        ([options]) => options.length > 1 && options.every((one) => typeof one === "string"),
      );
      const obvious = words.filter(([options, right]) => {
        const others = options.filter((_, index) => index !== right).map((one) => one.length);
        const length = options[right]?.length ?? 0;
        return length > 12 && length > 1.3 * Math.max(...others);
      });
      expect(words.length, file).toBeGreaterThan(100);
      expect(obvious.length / words.length, `${file}: ${obvious.length} of ${words.length}`).toBeLessThanOrEqual(most);
    }
  });

  it("offers no reading answer that another answer already contains", () => {
    // „ein Foto und seinen Pass“ next to „seinen Pass“: both are wrong for the same reason, so only one choice is left
    const small = new Set(
      "der die das den dem ein eine einen und oder zu in im am an mit auf es sie er ist sind".split(" "),
    );
    const words = (text: string) => (text.toLowerCase().match(/[\p{L}\d]+/gu) ?? []).filter((word) => !small.has(word));
    const texts = read("reading.json").texts as { id: string; q: { o?: string[] }[] }[];
    for (const text of texts)
      for (const { o = [] } of text.q)
        for (const [i, long] of o.entries())
          for (const [j, short] of o.entries()) {
            const inside = words(short);
            if (i === j || long.split(" ").length < 4 || !inside.length) continue;
            const all = words(long);
            expect(
              inside.every((word) => all.includes(word)),
              `${text.id}: ${long} / ${short}`,
            ).toBe(false);
          }
  });

  it("closes a German quotation with the German mark", () => {
    for (const text of read("reading.json").texts as { id: string; paras: string[] }[])
      for (const paragraph of text.paras) expect(paragraph, text.id).not.toMatch(/„[^“”"„]*["”]/);
  });

  it("names the indirect speech where the plain verb would fit as well", () => {
    const both = [
      ["sei", "ist"],
      ["habe", "hat"],
      ["werde", "wird"],
    ];
    for (const { topic, t, q, o } of exercises) {
      if (t === "order" || !topic.includes("indirekte-rede")) continue;
      // "sie" of several people: only "hätten" differs from the plain form, so it needs no hint
      if (/^Die Forscher berichten, sie/.test(q ?? "")) continue;
      if (both.some(([one, two]) => o.includes(one as string) && o.includes(two as string)))
        expect(q, topic).toMatch(/\((indirekte Rede|Konjunktiv I)\)/);
    }
  });

  it("asks for the order of a sentence only where one order is right", () => {
    // "Hat das Büro heute offen?" and "… den Bericht meiner Chefin …" have two
    const two = [
      /^Hat das Büro heute offen/,
      /meiner Chefin den Bericht/,
      /die Jacke im Auto/,
      /mit der Arbeit nicht zufrieden/,
    ];
    for (const { topic, t, o } of exercises)
      if (t === "order") for (const rule of two) expect(rule.test(o.join(" ")), `${topic}: ${o.join(" ")}`).toBe(false);
  });

  it("translates words that an automatic replacement had spoilt", () => {
    // "مية" is dialect for both water and hundred: numbers had become water
    const entries = read("lv/common/reading.json").lex as [string, string, string, string][];
    for (const [word, wrong] of [
      ["hundert", "ماء"],
      ["Prozent", "الماء"],
      ["ständig", "مستقيم"],
      ["messen", "يجرّب"],
    ] as const) {
      const [entry] = entries.filter(([lemma]) => lemma === word);
      expect(entry, word).toBeTruthy();
      expect(entry?.[2], word).not.toContain(wrong);
    }
  });

  it("gives the three forms of every verb and the plural of every noun", () => {
    const entries = read("lv/common/reading.json").lex as [string, string, string, string][];
    const forms = new Map<string, string>();
    for (const [word, grammar] of entries) {
      if (/^(Verb|Modalverb|Hilfsverb|trennbar)\b/.test(grammar))
        expect(grammar, word).toMatch(/^Verb: (er|es|sie) \S.*, \S.*, (hat|ist|haben) \S+/);
      if (grammar.startsWith("Verb: ")) forms.set(word, grammar.replace(/ \(.*/, ""));
    }
    // the ones that a rule gets wrong
    for (const [verb, expected] of [
      ["entscheiden", "Verb: er entscheidet, entschied, hat entschieden"],
      ["zeichnen", "Verb: er zeichnet, zeichnete, hat gezeichnet"],
      ["entstehen", "Verb: es entsteht, entstand, ist entstanden"],
      ["aufwachen", "Verb: er wacht auf, wachte auf, ist aufgewacht"],
      ["wohlfühlen", "Verb: er fühlt sich wohl, fühlte sich wohl, hat sich wohlgefühlt"],
      ["anerkennen", "Verb: er erkennt an, erkannte an, hat anerkannt"],
    ] as const)
      expect(forms.get(verb)).toBe(expected);
    // «(Sg.)»: used without a plural; names of places, months and people have neither
    const bare = entries.filter(([word, grammar]) => {
      const noun = /^(der|die|das) ([^ ,;(]+)/.exec(grammar);
      return noun?.[2] === word && !/, |Pl|Sg\./.test(grammar.split(";")[0] ?? "");
    });
    expect(bare.length, bare.map(([word]) => word).join(", ")).toBeLessThanOrEqual(45);
  });

  it("asks a speaker only for words that the model answer uses", () => {
    const units = read("speaking.json").units as { id: string; need: string[]; lines: [string, string][] }[];
    for (const { id, need, lines } of units)
      for (const word of need) expect(lines.join(" ").toLowerCase(), id).toContain(word.toLowerCase());
  });

  it("asks an applicant only for words that the model answer uses", () => {
    const { tracks } = read("lv/paid/interview.json") as {
      tracks: { q: { id: string; kw: string[]; model: string }[] }[];
    };
    for (const { id, kw, model } of tracks.flatMap(({ q }) => q))
      for (const word of kw) expect(model.toLowerCase(), id).toContain(word.toLowerCase());
  });

  it("does not write an Arabic word twice in a row", () => {
    const files = readdirSync(LEARN, { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".json"));
    for (const file of files) {
      const text = readFileSync(join(LEARN, file), "utf8");
      const twice = [...text.matchAll(/(?<![\p{L}\p{M}])([\p{Script=Arabic}]{3,}) \1(?![\p{L}\p{M}])/gu)].map(
        ([, word]) => word,
      );
      // "جملة جملة", "اثنين اثنين": sentence by sentence, two by two
      expect(
        twice.filter((word) => word !== "جملة" && word !== "اثنين"),
        file,
      ).toEqual([]);
    }
  });

  it("does not offer dass next to a question word that fits as well", () => {
    // "Weißt du, dass der Zug kommt?" is as right as "Weißt du, wann der Zug kommt?"
    const two = (question: string, options: readonly string[]) =>
      /^(Weißt du|Wissen Sie|Hast du gehört|Sie weiß|Er weiß), ___/.test(question) &&
      options.includes("dass") &&
      options.some((word) => /^(ob|wann|wo|wer|wie|was|warum|woher|wohin)$/.test(word));
    const lists: { question: string; options: string[] }[] = [];
    const collect = (value: unknown): void => {
      if (Array.isArray(value)) {
        const [question, options] = value;
        if (typeof question === "string" && Array.isArray(options)) lists.push({ question, options });
        for (const part of value) collect(part);
      } else if (value && typeof value === "object") {
        const { q, o } = value as { q?: unknown; o?: unknown };
        if (typeof q === "string" && Array.isArray(o)) lists.push({ question: q, options: o });
        for (const part of Object.values(value)) collect(part);
      }
    };
    for (const file of ["grammar.json", "exams.json", "lv/paid/hire.json"]) collect(read(file));
    collect(PLACEMENT);
    expect(lists.length).toBeGreaterThan(800);
    for (const { question, options } of lists) expect(two(question, options), question).toBe(false);
  });

  it("does not ask for a long talk and a short recording at once", () => {
    const plan = read("hwplan.json") as Record<string, { skill: string; task: string }[]>;
    for (const { skill, task } of Object.values(plan).flat())
      if (skill === "sprechen" && task.includes("(1–2 Minuten)"))
        expect(task.replace("(1–2 Minuten)", "").replace("(من دقيقة إلى دقيقتين)", "")).not.toMatch(
          /Min\.|Minute|دقيقت|دقيقة|دقائق/,
        );
  });

  it("explains the films in German where German is asked for", () => {
    const { series, playlists } = read("fun.json") as Record<string, { x: { de: string; en: string } }[]>;
    for (const { x } of [...(series ?? []), ...(playlists ?? [])]) expect(x.de).not.toBe(x.en);
  });

  it("does not show the broken Arabic of an old automatic conversion on the public pages", () => {
    const site = join(LEARN, "..");
    const pages = readdirSync(site, { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".html"));
    expect(pages.length).toBeGreaterThan(200);
    const broken = /يقول ما؟|تحتاج مستوى كم|يمشي كيف|له B2 بالذات|لأنهي مستوى|في قد ما|الخاصة بـ مهنتك/;
    for (const page of pages) expect(broken.test(readFileSync(join(site, page), "utf8")), page).toBe(false);
  });

  it("keeps the stories of the games right, with a recording for every spoken line", () => {
    const GAMES = join(import.meta.dirname, "../../../10_platform/arcade_media");
    const corrected = [
      "Das Dienstbuch sagt 0,0",
      "Dieselben Ziffern, andere Reihenfolge",
      "Lies die Ziffern rückwärts",
      "Ein Geständnis ist das nicht",
      "drei Tage nach dem Abtransport",
      "Donnerstag Nachmittag",
      "zusammen bleiben",
      "Einen Alarm quittieren, ohne",
    ];
    const recordings = (value: unknown): string[] => {
      if (typeof value === "string") return /^v_[0-9a-f]+\.mp3$/.test(value) ? [value] : [];
      return value && typeof value === "object" ? Object.values(value).flatMap(recordings) : [];
    };
    const stories = readdirSync(GAMES, { recursive: true, encoding: "utf8" }).filter((file) =>
      /(stage|key|episode|chapter)\.json$/.test(file),
    );
    expect(stories.length).toBeGreaterThan(100);
    // asked of git, because the workflow that delivers staging leaves the recordings of the games out of its checkout
    const known = new Set(
      execFileSync("git", ["ls-files", "--cached", "--others", "."], {
        cwd: GAMES,
        encoding: "utf8",
        maxBuffer: 1 << 24,
      }).split("\n"),
    );
    for (const file of stories) {
      const text = readFileSync(join(GAMES, file), "utf8");
      for (const sentence of corrected) expect(text.includes(sentence), `${file}: ${sentence}`).toBe(false);
      const folder = dirname(file);
      for (const name of recordings(JSON.parse(text)))
        expect(known.has(`${folder}/${name}`), `${folder}/${name}`).toBe(true);
    }
  });

  it("does not call it a mistake when somebody contradicts what they know about themselves", () => {
    // lieordie: the wrong sentence is put into the mouth of the person who said the opposite, so it is a lie
    const key = (stage: string, step: string) =>
      JSON.parse(
        readFileSync(
          join(import.meta.dirname, "../../../10_platform/arcade_media/lieordie", stage, "key.json"),
          "utf8",
        ),
      ).steps[step];
    for (const [stage, statement] of [
      ["s0304", "t5"],
      ["s0401", "t4"],
      ["s0403", "t6"],
    ] as const) {
      const rhythm = Array.from({ length: 12 }, (_, step) => key(stage, `${step}`)).find(
        (step) => step?.type === "rhythm",
      );
      expect(rhythm.answers[statement], stage).toBe("LUEGE");
    }
  });
});

/** From the model papers of the Goethe-Institut (adults; C1: the modular exam since 2024), read in December 2026. */
const OFFICIAL_MINUTES: Record<string, Record<string, [minutes: number, parts: number]>> = {
  A1: { Hören: [20, 3], Lesen: [25, 3], Schreiben: [20, 2], Sprechen: [15, 3] },
  A2: { Lesen: [30, 4], Hören: [30, 4], Schreiben: [30, 2], Sprechen: [15, 3] },
  B1: { Lesen: [65, 5], Hören: [40, 4], Schreiben: [60, 3], Sprechen: [15, 3] },
  B2: { Lesen: [65, 5], Hören: [40, 4], Schreiben: [75, 2], Sprechen: [15, 2] },
  C1: { Lesen: [65, 4], Hören: [40, 4], Schreiben: [75, 2], Sprechen: [20, 2] },
};

describe("the exam guides", () => {
  type Part = { m: string; min: number; teile: string[]; tip: Record<string, string> };
  const levels = read("exams.json").levels as Record<string, { parts: Part[] }>;
  const part = (level: string, name: string) => levels[level]?.parts.find((one) => one.m === name) as Part;

  it("give the times and the number of parts of the official papers", () => {
    for (const [level, modules] of Object.entries(OFFICIAL_MINUTES)) {
      const ours = levels[level]?.parts.map(({ m, min, teile }) => [m, [min, teile.length]]);
      expect(Object.fromEntries(ours ?? []), level).toEqual(modules);
    }
  });

  it("have the sentences for the gaps in part 2 at B2 and in part 3 at C1, and the hint names the same part", () => {
    expect(part("B2", "Lesen").teile[1]).toContain("in Lücken einsetzen");
    expect(part("C1", "Lesen").teile[2]).toContain("Sätze einsetzen");
    const { de, en, ar } = part("B2", "Lesen").tip;
    expect([de, en, ar].map((hint) => /\d/.exec(hint ?? "")?.[0])).toEqual(["2", "2", "2"]);
  });

  it("ask for a talk of four minutes at B2 and five at C1", () => {
    expect(part("B2", "Sprechen").teile[0]).toContain("ca. 4 Min.");
    expect(part("C1", "Sprechen").teile[0]).toContain("ca. 5 Min.");
  });
});

describe("the short tests of a level", () => {
  type Test = { id: string; xt?: number; items: [string, string[], number, { ar: string; en: string }][] };
  const tests = read("exams.json").tests as Record<string, Test[]>;

  it("are four with ten questions, each with three answers and an explanation, and no question comes twice", () => {
    for (const [level, all] of Object.entries(tests)) {
      expect(
        all.map((test) => test.items.length),
        level,
      ).toEqual([10, 10, 10, 10]);
      for (const [question, options, , why] of all.flatMap((test) => test.items)) {
        expect(new Set(options).size, question).toBe(3);
        expect(why.ar && why.en, question).toBeTruthy();
      }
    }
    const questions = Object.values(tests).flatMap((all) => all.flatMap((test) => test.items.map(([text]) => text)));
    expect(questions.filter((text, at) => questions.indexOf(text) !== at)).toEqual([]);
  });

  it("the later one is extra practice: no week waits for it", () => {
    for (const all of Object.values(tests))
      expect(all.map((test) => Boolean(test.xt))).toEqual([false, false, false, true]);
    const index = read("index.json") as CourseIndex;
    for (const level of ["A1", "A2", "B1", "B2", "C1"] as const) {
      const inWeeks = courseWeeks(index, level).flatMap((week) => week.filter(({ k }) => k === "test"));
      expect(
        inWeeks.map(({ t }) => t.slice(-1)),
        level,
      ).toEqual(["1", "2", "3"]);
    }
  });
});

describe("extra lessons", () => {
  const index = read("index.json") as CourseIndex;
  const extra = {
    read: (index.reading?.texts ?? []).filter(({ xt }) => xt),
    hear: (index.listening?.items ?? []).filter(({ xt }) => xt),
    write: (index.writing?.tasks ?? []).filter(({ xt }) => xt),
  };

  it("stand in no week, so the plan of nobody moves", () => {
    expect([extra.read.length, extra.hear.length, extra.write.length]).toEqual([10, 8, 8]);
    const without: CourseIndex = {
      ...index,
      reading: { texts: (index.reading?.texts ?? []).filter(({ xt }) => !xt) },
      listening: { items: (index.listening?.items ?? []).filter(({ xt }) => !xt) },
      writing: { tasks: (index.writing?.tasks ?? []).filter(({ xt }) => !xt) },
    };
    for (const level of ["A1", "A2", "B1", "B2", "C1"] as const)
      expect(courseWeeks(index, level), level).toEqual(courseWeeks(without, level));
  });

  it("give the message to pass on in Arabic and English, and an answer of the right length", () => {
    type Mediation = { id: string; lv: string; src?: Record<string, string>; model: string; words: [number, number] };
    const tasks = (read("writing.json").tasks as Mediation[]).filter(({ src }) => src);
    expect(tasks.map(({ lv }) => lv)).toEqual(["A2", "A2", "B1", "B1", "B2", "B2", "C1", "C1"]);
    for (const { id, src, model, words } of tasks) {
      expect(src?.ar, id).toMatch(/[\u0600-\u06FF]/);
      expect(src?.en?.length, id).toBeGreaterThan(100);
      expect(countWords(model), id).toBeGreaterThanOrEqual(words[0]);
      expect(countWords(model), id).toBeLessThanOrEqual(words[1]);
    }
  });
});

describe("films", () => {
  type Row = [id: string, title: string, seconds: number];
  const isRow = (one: unknown): one is Row => Array.isArray(one) && typeof one[0] === "string";
  const twice = (ids: string[]) => ids.filter((id, at) => ids.indexOf(id) !== at);

  it("are not shown twice in one lesson or one list", () => {
    const pages = { listening: "items", reading: "texts", writing: "tasks", speaking: "units" };
    const lessons = Object.entries(pages).flatMap(
      ([name, list]) => read(`${name}.json`)[list] as { id: string; vid?: unknown[] }[],
    );
    const lists = read("fun.json").playlists as { id: string; vids?: string[] }[];
    expect(lessons.length).toBeGreaterThan(200);
    const repeated = [
      ...lessons.map(({ id, vid = [] }) => [id, twice(vid.filter(isRow).map(([film]) => film))] as const),
      ...lists.map(({ id, vids = [] }) => [id, twice(vids)] as const),
    ].filter(([, films]) => films.length);
    expect(repeated).toEqual([]);
  });
});
