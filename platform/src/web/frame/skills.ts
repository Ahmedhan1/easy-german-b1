import type { LearningPath } from "../features/path/path";
import type { ScoredKind } from "./progress-data";

type Skill = LearningPath["skills"][number];
type Item = Skill["items"][number];

interface Titled {
  id: string;
  lv: string;
}
/** What the list of a level needs of the files of contents. */
export interface SkillFiles {
  reading: { texts: (Titled & { title: string; voc?: number[]; cnt?: Record<string, number> })[] };
  writing: { tasks: (Titled & { exam: string })[] };
  fun: { items: (Titled & { t: string })[] };
  exams: { tests: Record<string, { id: string; t: string; xt?: number }[] | undefined> };
  listening: { items: (Titled & { t: string })[] };
  speaking: { units: (Titled & { title: string })[] };
  grammar: { topics: (Titled & { de: string; xt?: string })[] };
}

interface SkillTexts {
  [name: string]: unknown;
  recLow: (skill: string, percent: number) => string;
  recGap: (skill: string) => string;
  recDue: (words: number) => string;
  review: string;
}
export interface SkillOptions {
  texts: SkillTexts;
  isDone: (kind: string, id: string) => boolean;
  /** Writing and speaking can be homework: done when the server has it. */
  isHandedIn: (kind: "write" | "speak", id: string) => boolean;
  /** The best result in percent; 1 stands for "done" without a result. */
  result: (kind: ScoredKind, id: string) => number;
  dueWords: number;
  /** The place in the interactive books the student goes on at, and the grammar book of the level. */
  bookLink: string;
  grammarLink: string;
}

/** All lessons of a level by skill. */
export function skillsOf(level: string, files: SkillFiles, options: SkillOptions): Skill[] {
  const { texts, isDone, isHandedIn } = options;
  const say = (name: string) => String(texts[name] ?? "");
  /** Extra lessons stand in the library but do not count: new ones must not make anybody's progress smaller. */
  const ofLevel = <T extends Titled & { xt?: unknown }>(list: T[]) => list.filter(({ lv, xt }) => lv === level && !xt);
  const readings = ofLevel(files.reading.texts);
  const item = (kind: string, id: string, t: string, view = kind, place = id): Item => ({
    id,
    t,
    done: isDone(kind, id),
    go: [view, level, place],
  });
  return [
    { k: "books", t: say("books"), x: say("booksX"), items: [], link: options.bookLink },
    { k: "kompass", t: say("kompass"), x: say("kompassX"), items: [], link: options.grammarLink },
    {
      k: "gram",
      t: say("gram"),
      x: say("gramX"),
      items: ofLevel(files.grammar.topics).map(({ id, de }) => item("gram", id, de)),
    },
    {
      k: "voc",
      t: say("vocSet"),
      x: say("vocSetX"),
      items: readings
        .filter(({ voc }) => voc?.length)
        .map(({ id, title }) => item("voc", id, title, "words", `t:${id}`)),
    },
    { k: "read", t: say("read"), x: say("readX"), items: readings.map(({ id, title }) => item("read", id, title)) },
    {
      k: "hear",
      t: say("hear"),
      x: say("hearX"),
      items: ofLevel(files.listening.items).map(({ id, t }) => item("hear", id, t)),
    },
    {
      k: "write",
      t: say("write"),
      x: say("writeX"),
      items: ofLevel(files.writing.tasks).map(({ id, exam }) => ({
        ...item("write", id, exam),
        done: isHandedIn("write", id),
      })),
    },
    {
      k: "speak",
      t: say("speakL"),
      x: say("speakX"),
      items: ofLevel(files.speaking.units).map(({ id, title }) => ({
        ...item("speak", id, title),
        done: isHandedIn("speak", id),
      })),
    },
    { k: "dict", t: say("dict"), x: say("dictX"), items: readings.map(({ id, title }) => item("dict", id, title)) },
    { k: "fun", t: say("fun"), x: say("funX"), items: ofLevel(files.fun.items).map(({ id, t }) => item("fun", id, t)) },
    { k: "words", t: say("revT"), x: say("revX"), items: [], go: ["words", level], n: options.dueWords },
    {
      k: "test",
      t: say("tests"),
      x: say("testX"),
      items: (files.exams.tests[level] ?? []).filter(({ xt }) => !xt).map(({ id, t }) => item("test", id, t, "prep")),
    },
    { k: "prep", t: say("prep"), x: say("prepX"), items: [], go: ["prep", level] },
  ];
}

const isDone = ({ done }: Item) => done;
export function percentDone(skills: Skill[]): number {
  const all = skills.flatMap(({ items }) => items);
  return all.length ? Math.round((all.filter(isDone).length / all.length) * 100) : 0;
}

const ORDER = ["gram", "voc", "read", "hear", "write", "speak", "dict", "fun", "test"];
/** The next lesson: the first of every skill, then the second of every skill … */
export function nextLesson(skills: Skill[]): LearningPath["next"] {
  const inOrder = ORDER.flatMap((kind) => skills.find(({ k }) => k === kind) ?? []);
  for (let round = 0; round < 20; round++)
    for (const { k, t: st, items } of inOrder) {
      const lesson = items[round];
      if (lesson && !lesson.done) return { k, st, t: lesson.t, go: lesson.go };
    }
  return null;
}

const COMPARED = ["gram", "voc", "read", "hear", "write", "speak", "dict", "test"];
/** Below this average a skill is a weak point; below the other a lesson should be repeated. */
const WEAK = 75;
const REPEAT = 70;

/** What to do about weak points: the skill with the lowest results, the one practised least, and the words that are due. */
export function adviceFor(skills: Skill[], level: string, options: SkillOptions): LearningPath["advice"] {
  const { texts, result, dueWords } = options;
  const compared = skills.filter(({ k, items }) => items.length && COMPARED.includes(k));
  const weakest = compared
    .flatMap((skill) => {
      const results = skill.items.map(({ id }) => result(skill.k as ScoredKind, id)).filter((score) => score > 1);
      const average = Math.round(results.reduce((sum, score) => sum + score, 0) / results.length);
      const lesson = skill.items.find(({ id }) => {
        const score = result(skill.k as ScoredKind, id);
        return score > 1 && score < REPEAT;
      });
      return results.length && average < WEAK && lesson ? [{ skill, average, lesson }] : [];
    })
    .sort((one, other) => one.average - other.average)[0];
  const [least] = compared
    .map((skill) => ({ skill, share: skill.items.filter(isDone).length / skill.items.length }))
    .sort((one, other) => one.share - other.share);
  const open = least?.skill.items.find((lesson) => !lesson.done);
  return [
    ...(weakest ? [{ t: texts.recLow(weakest.skill.t, weakest.average), it: weakest.lesson }] : []),
    ...(least && open && least.skill !== weakest?.skill ? [{ t: texts.recGap(least.skill.t), it: open }] : []),
    ...(dueWords ? [{ t: texts.recDue(dueWords), it: { t: texts.review, go: ["words", level] } }] : []),
  ];
}
