import {
  type Answer,
  type Decision,
  decideLevel,
  LEVELS,
  type Level,
  percentRight,
  rateWriting,
} from "../../../placement/level";
import { get, post } from "../../lib/api";
import type { Language } from "../../lib/language";
import { BOOKS, SPEAKING, WRITING } from "./bank";
import { PLACEMENT_TEXTS } from "./texts";

/** What the parts of the test collect. */
export interface Run {
  startedAt: number;
  goal: { index: number; text: string };
  /** The level of the tasks after the grammar. */
  task: number;
  grammar: Answer[];
  reading: Answer[];
  listening: Answer[];
  text: string;
  recording: Blob | null;
}

type Result = Pick<Decision, "overall" | "plus" | "start" | "byLv" | "why" | "rule"> & {
  label: string;
  skills: Record<"Grammatik" | "Lesen" | "Hören" | "Schreiben", number | null>;
  writing: { words: number; conns: number; level: Level };
  weak: string[];
  strong: string[];
  /** The package to recommend. */
  pkg: string;
  minutes: number;
};

/**
 * A finished test. It stays in this browser until the server has confirmed it: a closed page, a sign-in on another page or
 * a lost connection never costs the student the result.
 */
export interface FinishedTest {
  at: number;
  /** A random id without personal data; the server stores a result once however often it is sent. */
  sid: string;
  res: Result;
  goal: string;
  w: string;
  wTask: string;
  spTask: string;
  /** The recording on the server, once it is there … */
  key: string | null;
  /** … and as a data: address until then. */
  snd?: string;
}

const KEY = "dd_test_out";
const KEEP_DAYS = 30;
/** What fits into the storage of a browser. */
const MAX_RECORDING = 2_000_000;
/** The first goals lead to Germany. */
const GOALS_GERMANY = 4;

export function keptTest(): FinishedTest | null {
  try {
    const test = JSON.parse(localStorage.getItem(KEY) ?? "null") as FinishedTest | null;
    return test?.sid && test.res && Date.now() - test.at < KEEP_DAYS * 864e5 ? test : null;
  } catch {
    return null;
  }
}

function keep(test: FinishedTest) {
  try {
    localStorage.setItem(KEY, JSON.stringify(test));
  } catch {
    // blocked or full storage: the result is only on this page
  }
}

export function forgetTest() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // blocked storage: nothing was kept
  }
}

const dataAddress = (blob: Blob) =>
  new Promise<string | null>((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(blob);
  });

function rate(run: Run, language: Language): Result {
  const level = LEVELS[run.task] ?? "A1";
  const min = WRITING[level].min;
  const writing = { text: run.text, min, taskLevel: run.task, mins: LEVELS.map((lv) => WRITING[lv].min) };
  const decision = decideLevel(run, writing, BOOKS);
  const { words, conns, ind } = rateWriting(run.text, min);
  const texts = PLACEMENT_TEXTS[language];

  const mistakes = new Map<string, number>();
  for (const { ok, topic } of run.grammar) if (!ok && topic) mistakes.set(topic, (mistakes.get(topic) ?? 0) + 1);
  const known = run.grammar.flatMap(({ ok, topic }) => (ok && topic && !mistakes.has(topic) ? [topic] : []));
  return {
    overall: decision.overall,
    label: decision.level >= 0 ? decision.label : decision.plus ? texts.startingA1 : texts.belowA1,
    plus: decision.plus,
    start: decision.start,
    byLv: decision.byLv,
    why: decision.why,
    rule: decision.rule,
    skills: {
      Grammatik: percentRight(run.grammar),
      Lesen: percentRight(run.reading),
      Hören: percentRight(run.listening),
      Schreiben: run.text ? ind : 0,
    },
    writing: { words, conns, level },
    weak: [...mistakes].sort((a, b) => b[1] - a[1]).map(([topic]) => topic),
    strong: [...new Set(known)],
    pkg: run.goal.index < GOALS_GERMANY && decision.level < 2 ? "ziel" : "pro",
    minutes: Math.round((Date.now() - run.startedAt) / 60000),
  };
}

/** Rates the run, keeps it in this browser and reports it without personal data. */
export function finishTest(run: Run, language: Language): FinishedTest {
  const res = rate(run, language);
  const test: FinishedTest = {
    at: Date.now(),
    sid: crypto.randomUUID(),
    res,
    goal: run.goal.text,
    w: run.text,
    wTask: WRITING[res.writing.level].task,
    spTask: SPEAKING[res.writing.level],
    key: null,
  };
  keep(test);
  const { recording } = run;
  if (recording && isRecording(recording) && recording.size < MAX_RECORDING)
    void dataAddress(recording).then((snd) => {
      if (snd && keptTest()?.sid === test.sid && !keptTest()?.key) keep({ ...test, snd });
    });
  void post("/api/activity", { stage: "finish" }, language);
  return test;
}

export function reportRun({ sid, res, goal }: FinishedTest, language: Language) {
  const { overall, label, skills, minutes, start } = res;
  void post("/api/placement/run", { sid, level: overall, label, scores: skills, goal, minutes }, language);
  try {
    // for the first message to the sales team, and so that the site does not ask for the test again
    localStorage.setItem("dd_level", PLACEMENT_TEXTS[language].levelLine(label, start));
    localStorage.setItem("dd_test_done", "1");
  } catch {
    // blocked storage: both are only for convenience
  }
}

/** Not with fetch(): the content security policy does not allow data: addresses there. */
function fromDataAddress(address: string): Blob {
  const comma = address.indexOf(",");
  const type = address.slice("data:".length, comma).replace(/;base64$/, "");
  return new Blob([Uint8Array.from(atob(address.slice(comma + 1)), (char) => char.charCodeAt(0))], { type });
}

const isRecording = (blob: Blob) => blob.size > 1000;

async function uploadRecording(test: FinishedTest, fresh: Blob | null): Promise<string | null> {
  if (test.key) return test.key;
  const recording = fresh ?? (test.snd ? fromDataAddress(test.snd) : null);
  if (!recording || !isRecording(recording)) return null;
  try {
    const response = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": recording.type || "audio/webm" },
      body: recording,
    });
    return ((await response.json()) as { key?: string }).key ?? null;
  } catch {
    return null;
  }
}

/** Sends the result of the signed-in student to the trainers. */
export async function sendTest(test: FinishedTest, recording: Blob | null, language: Language) {
  const key = await uploadRecording(test, recording);
  const { snd: _, ...sent } = { ...test, key };
  if (key && !test.key && keptTest()?.sid === test.sid) keep(sent);
  const { res } = test;
  const result = await post<{ trial?: "active" | "used" }>(
    "/api/placement",
    {
      sid: test.sid,
      goal: test.goal,
      level: res.overall,
      scores: { label: res.label, start: res.start, ...res.skills },
      detail: {
        byLv: res.byLv,
        weak: res.weak,
        strong: res.strong,
        writing: res.writing,
        minutes: res.minutes,
        plus: res.plus,
        why: res.why,
        rule: res.rule,
      },
      writing: test.w,
      speaking_key: key,
      package: res.pkg,
      task: test.wTask,
      speak_task: test.spTask,
    },
    language,
  );
  if (result.ok) forgetTest();
  return result;
}

export interface Me {
  ok: boolean;
  user?: { name: string; first_name?: string | null };
  placement?: { review?: string } | null;
}
export const getMe = () => get<Me>("/api/me");
