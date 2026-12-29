import { optionOrders } from "../course/shuffle";
import { isLevel, type Level } from "../shared/levels";
import bank from "./bank.json";

interface Question {
  q: string;
  o: readonly string[];
  /** The place of the right answer. */
  a: number;
}
interface OpenTask {
  task: string;
  points: readonly string[];
}
export interface ExamForm {
  grammar: Question[];
  reading: { text: string; items: Question[] };
  listening: { lines: string[][]; items: Question[] }[];
  writing: OpenTask;
  speaking: OpenTask;
}

/** The first exam is form 0, the next one form 1, then form 2, then from the start again. */
export const FORMS = 3;
/** The questions with their answers: they stay on the server. */
export const examForm = (level: Level, form: number) => (bank as Record<Level, ExamForm[]>)[level][form] as ExamForm;
export const hasExam = (level: string | null | undefined): level is Level => isLevel(level) && level in bank;

/**
 * The questions without the answers. `s` is the order of the options; their numbers stay those of the bank, so that a saved
 * answer keeps its meaning. The same attempt gets the same order after a reload.
 */
export function shownExam(level: Level, form: number, attempt: number | "" = "") {
  const { grammar, reading, listening, writing, speaking } = examForm(level, form);
  const all = [...grammar, ...reading.items, ...listening.flatMap(({ items }) => items)];
  const orders = optionOrders(all, `exam|${level}|${form}|${attempt}`);
  const orderOf = new Map(all.map((question, index) => [question, orders[index]]));
  const shown = (question: Question) => ({ q: question.q, o: question.o, s: orderOf.get(question) });
  return {
    level,
    grammar: grammar.map(shown),
    reading: { text: reading.text, items: reading.items.map(shown) },
    listening: listening.map(({ lines, items }) => ({ lines, items: items.map(shown) })),
    writing: writing.task,
    speaking: speaking.task,
  };
}

const chosen = (answer: unknown) => (typeof answer === "string" && /^\d+$/.test(answer) ? Number(answer) : answer);

/** The share of right answers in the parts that need no marker. */
export function choiceMarks({ grammar, reading, listening }: ExamForm, answers: Record<string, unknown>) {
  const percent = (part: string, questions: readonly Question[]) =>
    questions.filter(({ a }, index) => chosen(answers[`${part}${index}`]) === a).length / questions.length;
  const right = listening.reduce((sum, { items }, index) => sum + percent(`h${index}_`, items) * items.length, 0);
  const heard = listening.reduce((sum, { items }) => sum + items.length, 0);
  return {
    Grammatik: Math.round(percent("g", grammar) * 100),
    Lesen: Math.round(percent("r", reading.items) * 100),
    Hören: Math.round((right / heard) * 100),
  };
}
