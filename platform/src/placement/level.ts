/**
 * The level decision of the placement test. Conservative by design, after the pass rules of Goethe and telc (a module counts
 * from 60 %) but stricter, because a placement that is too high costs the student more than one that is too low:
 *
 * - Guessing is taken out: a level is judged on the share above chance, not on the raw share of right answers.
 * - A level is secure only with enough evidence, at least 60 % above chance, and every skill at 60 % or more: one weak skill
 *   keeps the level open, as a failed module does in the exam.
 * - Levels are cumulative: a level counts only when every level below it counts.
 * - Nearly there is not there: a level that is partly reached makes the result "A2+", never "B1".
 * - From A2 up the writing has to carry the level, otherwise the result goes one step down.
 * - The online test gives at most B2; C1, C2 and every certificate come only from the review by a trainer.
 */
export const LEVELS = ["A1", "A2", "B1", "B2"] as const;
export type Level = (typeof LEVELS)[number];
type Skill = "grammar" | "reading" | "listening";
/** The names the stored results have used from the start. */
const SKILL_KEYS = { grammar: "g", reading: "r", listening: "h" } as const;

const SECURE = 0.6;
const PARTIAL = 0.3;
const SKILL_PASS = 60;
const MIN_QUESTIONS = 6;
const MIN_GRAMMAR = 3;

/** An answered question; a skipped one is a wrong one. */
export interface Answer {
  lv: Level;
  ok: boolean;
  /** number of options */
  n: number;
  topic?: string;
}

export interface WritingTask {
  text: string;
  /** Words the task asks for. */
  min: number;
  /** Index of the level the task was written for. */
  taskLevel: number;
  /** Words asked for at each level. */
  mins?: number[];
}

/** The share above chance: (right − expected by guessing) / (all − expected by guessing), 0 to 1. */
export function aboveChance(answers: Answer[]): number {
  const right = answers.filter((answer) => answer.ok).length;
  const chance = answers.reduce((sum, answer) => sum + 1 / Math.max(2, answer.n), 0);
  return Math.max(0, Math.min(1, (right - chance) / Math.max(1e-9, answers.length - chance)));
}

export const percentRight = (answers: Answer[]): number | null =>
  answers.length ? Math.round((answers.filter((answer) => answer.ok).length / answers.length) * 100) : null;

const LINKING_WORDS =
  /\b(weil|dass|obwohl|wenn|als|damit|deshalb|trotzdem|außerdem|aber|denn|sondern|jedoch|während|nachdem|bevor|ob|zum Beispiel|meiner Meinung nach|einerseits|andererseits)\b/gi;

export const countWords = (text: string): number => text.match(/\p{L}+/gu)?.length ?? 0;

/** An indicator from 0 to 100: length against the task, linking words, length of the sentences. */
export function rateWriting(text: string, min: number) {
  const words = countWords(text);
  const conns = text.match(LINKING_WORDS)?.length ?? 0;
  const sentences = Math.max(1, text.match(/[.!?]+/g)?.length ?? 0);
  const length = Math.min(1, words / (min || 50)) * 60;
  const ind = Math.min(100, Math.round(length + Math.min(25, conns * 5) + (words / sentences >= 7 ? 15 : 7)));
  return { words, conns, sentences, ind };
}

function writingConfirms(level: number, task: WritingTask | undefined): boolean {
  if (level < 1) return true; // A1 rests on the receptive skills
  if (!task || task.taskLevel < level) return false;
  // a task above the level (the questions climbed on lucky guesses) is measured against the length asked for at this level
  const own = task.mins?.[level];
  const min = own && task.taskLevel > level && own < task.min ? own : task.min;
  const { words, conns, ind } = rateWriting(task.text, min);
  return level === 1 ? words >= 0.75 * min && ind >= 50 : words >= min && conns >= 2 && ind >= 60;
}

interface LevelResult {
  /** number of questions */
  n: number;
  /** percent right */
  p: number;
  /** percent above chance */
  c: number;
  skills: Record<string, number>;
  state: "secure" | "partial" | "open";
  enough: boolean;
  weak: string[];
}

function rateLevel(answers: Record<Skill, Answer[]>, level: Level): LevelResult | null {
  const at = (skill: Skill) => answers[skill].filter((answer) => answer.lv === level);
  const all = [...at("grammar"), ...at("reading"), ...at("listening")];
  if (!all.length) return null;
  const skills: Record<string, number> = {};
  for (const skill of ["grammar", "reading", "listening"] as const) {
    const asked = at(skill);
    if (asked.length >= 2) skills[SKILL_KEYS[skill]] = percentRight(asked) ?? 0;
  }
  const share = aboveChance(all);
  const enough = all.length >= MIN_QUESTIONS && at("grammar").length >= MIN_GRAMMAR;
  const weak = (["grammar", "reading", "listening"] as const)
    .filter((skill) => at(skill).length >= 2 && (percentRight(at(skill)) ?? 0) < SKILL_PASS)
    .map((skill) => SKILL_KEYS[skill]);
  const secure = enough && share >= SECURE && !weak.length;
  return {
    n: all.length,
    p: percentRight(all) ?? 0,
    c: Math.round(share * 100),
    skills,
    state: secure ? "secure" : share >= PARTIAL && all.length >= 3 ? "partial" : "open",
    enough,
    weak,
  };
}

function reasonOpen(level: Level, answers: Answer[], { state, enough, weak, c }: LevelResult): string | null {
  if (state === "secure") return null;
  if (!enough) return `${level}: too few questions`;
  if (aboveChance(answers) < SECURE) return `${level}: ${c} % above chance (needs ${SECURE * 100})`;
  return `${level}: weak skill ${weak.join(",")}`;
}

/** The highest level that counts with every level below it counting as well; -1 for none. */
function reached(results: (LevelResult | null)[]): number {
  const counts: boolean[] = [];
  for (let level = LEVELS.length - 1; level >= 0; level--) {
    const result = results[level];
    const above = results[level + 1];
    // checked only briefly because a harder level came first: two thirds right, and real evidence one level up
    const briefly = !!result && result.n >= 3 && result.p >= 66 && !result.weak.length;
    counts[level] =
      result?.state === "secure" || (briefly && !!above && (above.state !== "open" || !!counts[level + 1]));
  }
  const open = LEVELS.findIndex((_, level) => !counts[level]);
  return open === -1 ? LEVELS.length - 1 : open - 1;
}

export interface Decision {
  /** Index in LEVELS; -1 below A1. */
  level: number;
  overall: Level;
  label: string;
  /** The next level is partly reached. */
  plus: boolean;
  /** The book to start with, e.g. "B1.2". */
  start: string;
  byLv: Record<Level, LevelResult | null>;
  why: string[];
  /** The version of these rules, stored with the result. */
  rule: "v2";
}

export function decideLevel(
  answers: Record<Skill, Answer[]>,
  writing: WritingTask | undefined,
  books: Record<Level, number>,
): Decision {
  const results = LEVELS.map((level) => rateLevel(answers, level));
  const all = [...answers.grammar, ...answers.reading, ...answers.listening];
  const why = LEVELS.flatMap((level, index) => {
    const result = results[index];
    const reason =
      result &&
      reasonOpen(
        level,
        all.filter((answer) => answer.lv === level),
        result,
      );
    return reason ? [reason] : [];
  });

  let level = reached(results);
  if (results.slice(level + 1).some((result) => result?.state === "secure"))
    why.push("a higher level was answered well, but a lower level was not: the lower result counts");
  const next = results[level + 1];
  let plus = level < 0 ? next?.state === "partial" : !!next && next.state !== "open";
  let thinWriting = false;
  if (!writingConfirms(level, writing)) {
    level--; // one step: writing is one skill of four
    plus = true;
    thinWriting = true;
    why.push("writing does not yet carry the level");
  }

  const overall = LEVELS[Math.max(0, level)] ?? "A1";
  return {
    level,
    overall,
    label: level < 0 ? (plus ? "A1 (Einstieg)" : "unter A1") : overall + (plus ? "+" : ""),
    plus,
    start: startBook(level, plus, thinWriting, results, books),
    byLv: Object.fromEntries(LEVELS.map((name, index) => [name, results[index] ?? null])) as Decision["byLv"],
    why,
    rule: "v2",
  };
}

/** The next level from its first book; with "+" from its second. */
function startBook(
  level: number,
  plus: boolean,
  thinWriting: boolean,
  results: (LevelResult | null)[],
  books: Record<Level, number>,
): string {
  if (level < 0) return `A1.${plus && (results[0]?.c ?? 0) >= 50 ? 2 : 1}`;
  const next = LEVELS[level + 1];
  if (!next) return `B2.${(results[3]?.c ?? 0) >= 85 && !thinWriting ? 4 : 3}`;
  return `${next}.${plus ? Math.min(2, books[next] || 1) : 1}`;
}
