import type { LessonKind } from "./lessons";
import { type QuizKind, questionsOf, quizVersion, type StoredQuestion, withoutAnswer } from "./questions";
import { optionOrders } from "./shuffle";
import { type CourseItem, type CourseState, findLesson } from "./state";

/**
 * The lesson files of a level the way one student gets them: a lesson that is still locked is only a card for the lists,
 * an open one comes without its answers, and with the pass everything is there again for revision.
 */
type Lesson = Record<string, unknown> & { id: string; lv?: string; q?: StoredQuestion[]; items?: StoredQuestion[] };
export type LessonFile = Record<string, unknown>;

/** What the lists show of a lesson. */
const ON_CARD = "id lv title t de ar en img min words s exam kind len".split(" ");
const LONGEST_LEAD = 160;

/** Instead of its lists a card tells how long they are: «12 questions · 2 videos». */
function card(lesson: Lesson, more: object = {}) {
  const shown = ON_CARD.filter((name) => name in lesson).map((name) => {
    const value = lesson[name];
    return [name, name === "t" && typeof value === "string" ? value.slice(0, LONGEST_LEAD) : value];
  });
  const cnt = Object.fromEntries(
    Object.entries(lesson).flatMap(([name, value]) =>
      Array.isArray(value) && !ON_CARD.includes(name) ? [[name, value.length]] : [],
    ),
  );
  return { lock: 1, ...Object.fromEntries(shown), cnt, ...more };
}

interface Reader {
  state: CourseState;
  /** Holds the secret and the account, so that nobody can work out the order of the options. */
  seed: string;
}

/** The questions without their answers, and the version with which the answers have to be sent. */
async function openQuestions(stored: StoredQuestion[], seed: string) {
  const questions = questionsOf(stored);
  const choices = questions.map((question) => (question.t === undefined || question.t === "mc" ? question : {}));
  const orders = optionOrders(choices, seed);
  const shown = questions.map((question, index) => {
    const bare = withoutAnswer(question, `${seed}|${index}`);
    if (question.t === "rf" || question.t === "gap") return bare;
    const order = orders[index] ?? [];
    const o = order.length ? order.map((place) => question.o[place]) : "o" in bare ? bare.o : [];
    return Array.isArray(stored[index]) ? [bare.q, o] : { ...bare, o };
  });
  return { shown, version: await quizVersion(seed, questions) };
}

const isLocked = (item: CourseItem | undefined) => Boolean(item?.lock);

async function withoutAnswers({ seed }: Reader, kind: QuizKind, lesson: Lesson, list: "q" | "items" = "q") {
  const { shown, version } = await openQuestions(lesson[list] ?? [], [seed, kind, lesson.id].join("|"));
  return { ...lesson, [list]: shown, kx: 1, quiz_version: version };
}

function quizLesson(reader: Reader, kind: QuizKind, lesson: Lesson, list: "q" | "items" = "q") {
  const item = findLesson(reader.state, kind, lesson.id);
  if (isLocked(item)) return card(lesson);
  return !item || item.st === "pass" ? lesson : withoutAnswers(reader, kind, lesson, list);
}

/** A text is read, gives its words to a quiz and can be a dictation: each of them has its own day. */
function textLesson(reader: Reader, lesson: Lesson) {
  const find = (kind: LessonKind) => findLesson(reader.state, kind, lesson.id);
  const [read, words, dictation] = [find("read"), find("voc"), find("dict")];
  const known = [read, words, dictation].filter((item) => item !== undefined);
  if (!known.length) return lesson;
  if (known.every(isLocked)) return card(lesson);
  // the dictation can come before the reading: then the text comes with it
  if (isLocked(read) && (!dictation || isLocked(dictation))) {
    return card(lesson, words && !isLocked(words) ? { voc: lesson.voc } : {});
  }
  return read?.st === "pass" ? lesson : withoutAnswers(reader, "read", lesson);
}

const lockedOr = ({ state }: Reader, kind: LessonKind, lesson: Lesson) =>
  isLocked(findLesson(state, kind, lesson.id)) ? card(lesson) : lesson;

type Show = (reader: Reader, lesson: Lesson) => unknown;
const LISTS: Record<string, { list: string; show: Show }> = {
  grammar: { list: "topics", show: (reader, lesson) => quizLesson(reader, "gram", lesson) },
  listening: { list: "items", show: (reader, lesson) => quizLesson(reader, "hear", lesson) },
  fun: { list: "items", show: (reader, lesson) => quizLesson(reader, "fun", lesson) },
  reading: { list: "texts", show: textLesson },
  speaking: { list: "units", show: (reader, lesson) => lockedOr(reader, "speak", lesson) },
  writing: { list: "tasks", show: (reader, lesson) => lockedOr(reader, "write", lesson) },
};
const TESTS = "exams";
export const isCourseFile = (name: string) => name === TESTS || name in LISTS;

export async function lessonsFor(reader: Reader, name: string, file: LessonFile): Promise<LessonFile> {
  const level = reader.state.lv;
  if (!reader.state.gate) return file;
  if (name === TESTS) {
    const tests = file.tests as Record<string, Lesson[]> | undefined;
    if (!Array.isArray(tests?.[level])) return file;
    const shown = tests[level].map((test) => quizLesson(reader, "test", test, "items"));
    return { ...file, tests: { ...tests, [level]: await Promise.all(shown) } };
  }
  const entry = LISTS[name];
  const lessons = entry && file[entry.list];
  if (!Array.isArray(lessons)) return file;
  const { list, show } = entry as (typeof LISTS)[string];
  const shown = (lessons as Lesson[]).map((lesson) => (lesson?.lv === level ? show(reader, lesson) : lesson));
  return { ...file, [list]: await Promise.all(shown) };
}
