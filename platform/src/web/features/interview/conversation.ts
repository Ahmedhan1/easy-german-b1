import { writeSpeech } from "../../app/speech-recognition";
import {
  type Bank,
  type FeedbackResult,
  followUpTo,
  fullness,
  type GivenAnswer,
  type Interview,
  type LogEntry,
  measure,
  paceAfter,
  type Question,
  type Spoken,
  type Track,
  type Translated,
} from "./interview";
import { type AnswerRecorder, hearTurn, type Meter, recordAnswer } from "./microphone";
import type { INTERVIEW_TEXTS } from "./texts";

export const GREETING = "Ja, ich höre Sie gut.";

/** What the room shows. */
export interface Scene {
  /** Whose turn it is; "wait" between two turns. */
  phase: "iv" | "you" | "wait";
  /** The number of the question, from 1. */
  question: number;
  german: string;
  translation: string;
  /** The student's words, while they speak. */
  mine: string;
  status: string;
  buttons: "none" | "interrupt" | "greeting" | "answer";
  /** Counts the turns of the student. */
  turn: number;
}
export const EMPTY_ROOM: Scene = {
  phase: "wait",
  question: 0,
  german: "",
  translation: "",
  mine: "",
  status: "",
  buttons: "none",
  turn: 0,
};

type Pressed = "interrupt" | "greeting" | "done" | "repeat";
/** The buttons of the room, for a conversation that waits for them. */
export function createButtons() {
  let waiting: { names: readonly Pressed[]; resolve: (name: Pressed) => void }[] = [];
  return {
    press: (name: Pressed) => {
      const found = waiting.filter(({ names }) => names.includes(name));
      waiting = waiting.filter((one) => !found.includes(one));
      for (const { resolve } of found) resolve(name);
    },
    next: <T extends Pressed>(...names: T[]) =>
      new Promise<T>((resolve) => {
        waiting.push({ names, resolve: (name) => resolve(name as T) });
      }),
  };
}

/** How the conversation is held. */
export interface Manner {
  /** Slower, with longer pauses. */
  relaxed: boolean;
  /** The browser writes down what the student says. */
  liveWords: boolean;
  /** The recordings are sent for feedback. */
  feedback: boolean;
}

interface Part extends Spoken {
  end: "pause" | "silence" | "time" | "done" | "repeat";
  text: string;
}

const pause = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

/**
 * A conversation, not a fixed list. The interviewer listens and shows the words, notices the end of an answer by itself,
 * asks again when the student asks for it (slower the second time), says when nothing is heard, asks one more question
 * when an answer is short or lacks a reason or an example, and leaves out the hardest questions for a student who struggles.
 * It ends early when `signal` is aborted, with the answers until then.
 */
export async function converse({
  track,
  bank,
  stream,
  manner,
  texts,
  inLanguage,
  interviewer,
  buttons,
  meter,
  show,
  send,
  signal,
}: {
  track: Track;
  bank: Bank;
  stream: MediaStream;
  manner: Manner;
  texts: (typeof INTERVIEW_TEXTS)["en"]["room"];
  inLanguage: (text: Translated) => string;
  /** Resolves when the line has been said. */
  interviewer: { say: (german: string, rate: number) => Promise<void>; stop: () => void };
  buttons: ReturnType<typeof createButtons>;
  meter: Meter;
  show: (change: Partial<Scene>) => void;
  /** Sends a recording for feedback. */
  send: (question: Question, recording: Blob, followUp: string | undefined) => Promise<FeedbackResult>;
  signal: AbortSignal;
}): Promise<Interview> {
  const { relaxed, liveWords, feedback } = manner;
  const { voice } = track.iv;
  const reactions = bank.live.follow[voice];
  const fillers = bank.fillers[voice];
  const startedAt = Date.now();
  const seconds = () => Math.round((Date.now() - startedAt) / 1000);
  const answers: GivenAnswer[] = [];
  const log: LogEntry[] = [];
  const quality: number[] = [];
  const mostFollowUps = Math.min(3, Math.ceil(track.q.length / 2));
  let followUps = 0;
  let skipped = 0;
  let turns = 0;
  let recorder: AnswerRecorder | undefined;

  const ended = new Promise<never>((_, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  });
  ended.catch(() => undefined);
  const orEnd = <T>(...promises: Promise<T>[]) => Promise.race([...promises, ended]);

  /** The student may interrupt every line. */
  async function say(german: string, translation?: Translated, rate = 1): Promise<"said" | "interrupted"> {
    signal.throwIfAborted();
    log.push({ who: "interviewer", german, at: seconds() });
    show({
      phase: "iv",
      buttons: "interrupt",
      german,
      translation: translation ? inLanguage(translation) : "",
      mine: "",
      status: "",
    });
    const pressed = await orEnd<unknown>(interviewer.say(german, rate), buttons.next("interrupt"));
    show({ phase: "wait", buttons: "none" });
    return pressed ? "interrupted" : "said";
  }
  const react = async (reaction: keyof typeof reactions, rate?: number) => {
    await say(reactions[reaction], bank.live.t[reaction], rate);
  };

  /** One turn of the student. It ends by a pause, a button, the time limit, or 9 seconds without a voice. */
  async function listen(recording: AnswerRecorder, noticeSilence: boolean): Promise<Part> {
    let text = "";
    const writing = liveWords
      ? writeSpeech((certain, last) => {
          text = certain;
          show({ mine: `${certain} ${last}`.trim() });
        })
      : undefined;
    let finish: (end: Part["end"]) => void = () => undefined;
    const finished = new Promise<Part["end"]>((resolve) => {
      finish = resolve;
    });
    const ear = hearTurn(stream, meter, relaxed ? 3600 : 1700, () => finish("pause"));
    const status = () => `${meter.speaking ? texts.speaking : texts.listening} · ${recording.time()}`;
    show({ phase: "you", buttons: "answer", turn: ++turns, mine: "", status: status() });
    const clock = setInterval(() => show({ status: status() }), 500);
    const silence = noticeSilence
      ? setTimeout(() => !meter.speaking && finish("silence"), relaxed ? 16_000 : 9000)
      : undefined;
    try {
      const end = await orEnd<Part["end"]>(
        finished,
        buttons.next("done", "repeat"),
        recording.result.then(() => "time"),
      );
      const spoken = { end, speechMs: ear.speechMs(), latencyMs: ear.latencyMs() };
      if (writing)
        text =
          (await orEnd(
            writing.stop(),
            pause(1500).then(() => ""),
          )) || text;
      return { ...spoken, text };
    } finally {
      clearTimeout(silence);
      clearInterval(clock);
      ear.stop();
      void writing?.stop();
      show({ phase: "wait", buttons: "none" });
    }
  }

  async function ask(question: Question, number: number) {
    const pace = paceAfter(quality);
    if (pace.skipHard && question.hard) {
      skipped++;
      return;
    }
    show({ question: number + 1 });
    const rate = relaxed ? 0.82 : pace.rate;
    if ((await say(question.de, question.t, rate)) === "said") {
      show({ status: texts.ready });
      await orEnd(pause(700));
    }
    let recording = recordAnswer(stream, question.sec);
    recorder = recording;
    const parts: Part[] = [];
    let repeated = false;
    let silent = false;
    let followUp: ReturnType<typeof followUpTo>;
    const heard = (part: Part) => {
      parts.push(part);
      log.push({ who: "student", german: part.text, at: seconds(), answer: { number, part: parts.length } });
    };
    for (;;) {
      const part = await listen(recording, !silent);
      const found = measure(part.text, question, part);
      if (part.end === "time") {
        heard(part);
        break;
      }
      if (part.end === "repeat" || found.asksToRepeat) {
        if (part.text) log.push({ who: "student", german: part.text, at: seconds() });
        // before an answer has begun, its recording starts again
        if (parts.length) recording.pause();
        else recording.done();
        await react(repeated ? "slow" : "repeat");
        const again = repeated ? Math.min(rate, 0.85) : rate;
        repeated = true;
        if (followUp) await react(followUp, again);
        else await say(question.de, question.t, again);
        if (parts.length) recording.resume();
        else {
          recording = recordAnswer(stream, question.sec);
          recorder = recording;
        }
        continue;
      }
      if ((part.end === "silence" || !found.heard) && !silent) {
        silent = true;
        recording.pause();
        await react("noinput");
        recording.resume(15);
        continue;
      }
      heard(part);
      if (!found.heard || followUp || followUps >= mostFollowUps) break;
      followUp = followUpTo(found, question);
      if (!followUp) break;
      followUps++;
      recording.pause();
      await react(followUp, rate);
      recording.resume(45);
    }
    recording.done();
    const blob = await recording.result;
    const text = parts
      .map((part) => part.text)
      .filter(Boolean)
      .join(" ");
    const spoken: Spoken = {
      speechMs: parts.reduce((sum, { speechMs }) => sum + speechMs, 0),
      latencyMs: parts[0]?.latencyMs,
    };
    quality.push(fullness(measure(text, question, spoken)));
    answers.push({
      question,
      number,
      text,
      ...spoken,
      followedUp: !!followUp,
      recording: URL.createObjectURL(blob),
      feedback: feedback ? send(question, blob, followUp) : Promise.resolve("not wanted"),
    });
  }

  try {
    await say(track.open);
    show({ phase: "you", buttons: "greeting" });
    await orEnd(buttons.next("greeting"));
    log.push({ who: "student", german: GREETING, at: seconds() });
    for (const [number, question] of track.q.entries()) {
      const before = answers.length;
      await ask(question, number);
      if (answers.length > before && number < track.q.length - 1) await say(fillers[number % fillers.length] ?? "");
    }
    await say(track.close);
  } catch (reason) {
    if (!signal.aborted) throw reason;
  } finally {
    interviewer.stop();
    recorder?.done();
  }
  return { answers, log, skipped, followUps, startedAt, seconds: seconds() };
}
