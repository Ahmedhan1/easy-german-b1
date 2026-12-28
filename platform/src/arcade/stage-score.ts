import type { Localized } from "../shared/languages";

const TRIES = 3;
const FULL_SCORE = 90;
/** Points for playing without hints and mistakes. */
const CLEAN_BONUS = 10;
const STARS = [40, 70, 90];

/** One step of key.json. */
interface StepKey {
  type: string;
  pts: number;
  why: Localized | null;
  answer?: string;
  /** interview: how many questions have to be asked */
  need?: number;
  /** rhythm: WAHR, IRRTUM or LUEGE for every statement */
  answers?: Record<string, string>;
  whys?: Record<string, Localized>;
}
export interface StageKey {
  total: number;
  steps: Record<string, StepKey>;
}

interface StepScore {
  tries: number;
  pts: number;
  done: boolean;
  hints?: number;
  /** rhythm: the statements judged in this attempt */
  st?: Record<string, { ok: boolean }>;
  att?: number;
}
interface FinalScore {
  score: number;
  earned: number;
  total: number;
  clean: number;
  hints: number;
  wrong: number;
  secs: number;
  stars: number;
}
/** What the server knows of a run (column arcade_runs.srv). */
export interface StageScore {
  steps?: Record<string, StepScore>;
  hints?: number;
  wrong?: number;
  /** when the first answer came, in milliseconds */
  t0?: number;
  final?: FinalScore;
}

interface GivenAnswer {
  step: number;
  hints: number;
  /** rhythm: begin the round again */
  reset: boolean;
  stmt: string;
  answer: string;
}
type Answer = Record<string, unknown>;
type Judged = { refused: string } | { answer: Answer; changed: boolean };

/** Upper and lower case, spaces and the order of pairs do not matter. */
function comparable(type: string, value: string): string {
  const plain = value.trim().toLowerCase().slice(0, 300);
  if (type === "order")
    return plain
      .split(",")
      .map((part) => part.trim())
      .join(",");
  if (type === "match")
    return plain
      .split(",")
      .map((part) => part.replace(/\s/g, ""))
      .sort()
      .join(",");
  return plain;
}

/** One statement of a rhythm round: one try each. After a restart the round counts half. */
function judgeRhythm(key: StepKey, score: StageScore, step: StepScore, given: GivenAnswer): Judged {
  const answers = key.answers ?? {};
  step.st ??= {};
  step.att ??= 1;
  if (given.reset) {
    if (!step.done) {
      step.att++;
      step.st = {};
    }
    return { answer: { attempt: step.att }, changed: true };
  }
  const right = answers[given.stmt];
  if (!right) return { refused: "stmt" };
  const why = key.whys?.[given.stmt] ?? null;
  const judged = step.st[given.stmt];
  if (step.done) return { answer: { done: true, correct: Boolean(judged?.ok), answer: right, why }, changed: false };
  const ok = judged ? judged.ok : given.answer.toUpperCase() === right;
  if (!judged) {
    step.st[given.stmt] = { ok };
    if (!ok) score.wrong = (score.wrong ?? 0) + 1;
  }
  const answer: Answer = { correct: ok, answer: right, why };
  const statements = Object.keys(answers);
  if (statements.every((id) => step.st?.[id])) {
    const correct = Object.values(step.st).filter((statement) => statement.ok).length;
    step.pts = Math.round(correct * (key.pts / statements.length) * (step.att > 1 ? 0.5 : 1));
    step.done = true;
    Object.assign(answer, { done: true, pts: step.pts, right: correct });
  }
  return { answer, changed: true };
}

const pointsFor = (tries: number, full: number) => (tries === 1 ? full : tries === 2 ? Math.round(full / 2) : 0);

/** Right at the first try: all points, at the second: half, later: none. After the third the answer is shown. */
function judgeTask(key: StepKey, score: StageScore, step: StepScore, given: GivenAnswer): Judged {
  const solution = { answer: key.answer ?? null, why: key.why };
  if (step.done) return { answer: { done: true, correct: step.pts > 0, pts: step.pts, ...solution }, changed: true };
  const asked = new Set(given.answer.split(",").filter(Boolean));
  const right =
    key.type === "interview"
      ? asked.size >= (key.need || 1)
      : comparable(key.type, given.answer) === comparable(key.type, key.answer ?? "");
  step.tries++;
  if (right) {
    step.pts = pointsFor(step.tries, key.pts);
    step.done = true;
    return { answer: { correct: true, done: true, pts: step.pts, why: key.why }, changed: true };
  }
  score.wrong = (score.wrong ?? 0) + 1;
  const answer: Answer = { correct: false, tries: step.tries };
  if (step.tries >= TRIES) {
    step.done = true;
    step.pts = 0;
    Object.assign(answer, { done: true, pts: 0, answer: key.answer, why: key.why });
  }
  return { answer, changed: true };
}

function finalScore(key: StageKey, score: StageScore, earned: number): FinalScore {
  const { hints = 0, wrong = 0, t0 = Date.now() } = score;
  const clean = Math.max(0, CLEAN_BONUS - 2 * hints - wrong);
  const total = Math.min(100, Math.round((FULL_SCORE * earned) / Math.max(1, key.total)) + clean);
  return {
    score: total,
    earned,
    total: key.total,
    clean,
    hints,
    wrong,
    secs: Math.max(1, Math.round((Date.now() - t0) / 1000)),
    stars: STARS.filter((from) => total >= from).length,
  };
}

/** Judges an answer and writes the result into `score`. With the last step, the stage gets its final result. */
export function judge(key: StageKey, score: StageScore, given: GivenAnswer): Judged {
  const name = String(given.step);
  const stepKey = key.steps[name];
  if (!stepKey) return { refused: "step" };
  score.steps ??= {};
  score.hints ??= 0;
  score.wrong ??= 0;
  score.t0 ??= Date.now();
  score.steps[name] ??= { tries: 0, pts: 0, done: false };
  const step = score.steps[name];
  const hints = Math.max(0, Math.min(5, given.hints));
  const before = step.hints ?? 0;
  if (hints > before) {
    score.hints += hints - before;
    step.hints = hints;
  }
  const judged = (stepKey.type === "rhythm" ? judgeRhythm : judgeTask)(stepKey, score, step, given);
  if ("refused" in judged || !judged.changed) return "refused" in judged ? judged : withStep(judged, given.step);
  const { steps } = score;
  const earned = Object.values(steps).reduce((sum, { pts }) => sum + pts, 0);
  if (Object.keys(key.steps).every((id) => steps[id]?.done)) {
    score.final = finalScore(key, score, earned);
    judged.answer.final = score.final;
  } else judged.answer.score = earned;
  return withStep(judged, given.step);
}

const withStep = (judged: { answer: Answer; changed: boolean }, step: number) => ({
  ...judged,
  answer: { step, ...judged.answer },
});
