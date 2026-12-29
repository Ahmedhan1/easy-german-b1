import { germanVoices } from "../../lib/speech";
import { type Ears, type Heard, openEars } from "./ears";
import { makeSpeech, type Speech } from "./voice";

/**
 * A spoken conversation with Frau Schulz that can be interrupted at any moment. What the student says goes to our server for
 * the transcript; her streamed answer is spoken sentence by sentence while it is still being written. Nothing is stored.
 */
export type CallState = "idle" | "speaking" | "listening" | "thinking" | "done";
/** What was said. The names are those of the server: "iv" is the interviewer. */
interface Line {
  r: "iv" | "me";
  t: string;
  /** She was interrupted here. */
  cut?: true;
}
/** The measurements of a turn, in milliseconds. */
export interface Turn {
  n: number;
  /** From the last word until the silence was long enough. */
  vad?: number;
  stt?: number;
  /** Until the first text, until the first sound, and from the student's last word to it. */
  llm?: number;
  tts?: number;
  m2e?: number;
  /** From the interruption to silence. */
  barge?: number;
  lastVoice?: number;
  sttServer?: number | undefined;
  model?: string | undefined;
  server?: { first?: number; total?: number; usage?: { in: number; out: number } | null };
}
interface Report {
  cefr?: string;
  score?: number;
  scores?: Record<string, number>;
  summary?: string;
  strengths?: string[];
  improve?: string[];
  corrections?: { original: string; corrected: string; explanation: string }[];
  questions_asked?: string[];
  next_step?: string;
}
export const MEASURED = ["vad", "stt", "llm", "tts", "m2e", "barge"] as const;
type Medians = Record<(typeof MEASURED)[number], number | undefined>;

export interface CallOptions {
  track: string;
  level: string;
  model: string;
  /** Made in the browser, or the voice of the device. */
  voice: "piper" | "browser";
}
interface Piece {
  text: string;
  wasPlayed: boolean;
}
/** Her turn while it is written and spoken. */
interface Answering {
  pieces: Piece[];
  turn: Turn;
}
type Streamed = {
  t?: string;
  error?: string;
  done?: boolean;
  model?: string;
  first_ms?: number;
  total_ms?: number;
  usage?: { in: number; out: number } | null;
};

const PROBLEMS = {
  transcript: "مش قادر أفهم الصوت دلوقتي (STT).",
  answer: "Frau Schulz مش قادرة ترد دلوقتي (Groq).",
};
const SPEED: Record<string, number> = { A1: 0.85, A2: 0.92 };
/** What the transcription writes when nobody spoke. */
const FILLED_IN = /^(untertitel|vielen dank\.?)$/i;
const END = /\[ENDE\]/g;

const now = () => performance.now();
const inJson = (body: object): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});
const median = (values: (number | undefined)[]) => {
  const sorted = values.filter((value) => value !== undefined).sort((a, b) => a - b);
  const middle = sorted[Math.floor(sorted.length / 2)];
  return middle === undefined ? undefined : Math.round(middle);
};

/** Cuts what can be spoken off the text that has arrived: a sentence, or a long clause at a comma. */
export function nextPiece(text: string, isFirst: boolean): [piece: string, rest: string] | null {
  const end = text.search(/[.!?…](\s|$)/);
  if (end >= 0 && (end < text.length - 1 || /\s$/.test(text)))
    return [text.slice(0, end + 1), text.slice(end + 1).trimStart()];
  const comma = text.indexOf(", ");
  // the first piece may end at an early comma: she starts sooner
  return comma > (isFirst ? 18 : 70) ? [text.slice(0, comma + 1), text.slice(comma + 2)] : null;
}

async function* streamed(body: ReadableStream<Uint8Array>): AsyncGenerator<Streamed> {
  const reader = body.pipeThrough(new TextDecoderStream() as ReadableWritablePair<string, Uint8Array>).getReader();
  let text = "";
  for (let next = await reader.read(); !next.done; next = await reader.read()) {
    text += next.value;
    const events = text.split("\n\n");
    text = events.pop() ?? "";
    for (const event of events) if (event.startsWith("data:")) yield JSON.parse(event.slice(5)) as Streamed;
  }
}

export function createCall(options: CallOptions) {
  const listeners = new Set<() => void>();
  const speed = SPEED[options.level] ?? 1;
  /** Also what tests/ivchat_lab.js and tools/ivchat_demo.js read, as window.__lab. */
  const seen = {
    ...options,
    state: "idle" as CallState,
    hist: [] as Line[],
    turns: [] as Turn[],
    /** Her greeting has no turn of the student in front of it. */
    greeting: { n: 0 } as Turn,
    events: [] as { k: string; t: number; [more: string]: unknown }[],
    subtitle: "",
    problem: "",
    micRms: 0,
    outRms: 0,
    ended: false,
    voiceLoad: 0,
    report: undefined as { ok: boolean; rep: Report | undefined; lat: Medians } | undefined,
    rec: undefined as { chunks: Blob[]; t0: number; r: MediaRecorder } | undefined,
  };
  let version = 0;
  const show = (changes: Partial<typeof seen> = {}) => {
    Object.assign(seen, changes);
    version++;
    for (const listener of listeners) listener();
  };
  const note = (k: string, more: object = {}) => seen.events.push({ k, t: Math.round(now()), ...more });
  const setState = (state: CallState) => {
    note("state", { s: state });
    show({ state });
  };

  let ears: Ears;
  /** Raised by every new turn: what an earlier one still wants to say is void. */
  let generation = 0;
  let answering: Answering | undefined;
  let request: AbortController | undefined;
  let silence: (() => void) | undefined;
  let joinsLast = false;

  const stopSound = () => {
    silence?.();
    silence = undefined;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  };
  const make = (text: string): Promise<Speech | undefined> =>
    seen.voice === "piper" ? makeSpeech(text, speed) : Promise.resolve(undefined);
  const play = (piece: Piece, speech: Speech | undefined) =>
    new Promise<void>((resolve) => {
      if (speech) {
        const { context, output } = ears;
        const buffer = context.createBuffer(1, speech.samples.length, speech.rate);
        buffer.copyToChannel(speech.samples, 0);
        const source = new AudioBufferSourceNode(context, { buffer });
        source.connect(output);
        source.onended = () => resolve();
        silence = () => {
          source.onended = null;
          source.stop();
          resolve();
        };
        source.start();
      } else {
        const utterance = new SpeechSynthesisUtterance(piece.text);
        const voices = germanVoices();
        utterance.lang = "de-DE";
        utterance.rate = speed;
        utterance.voice = voices.find(({ name }) => /female|anna|petra|helena|katja/i.test(name)) ?? voices[0] ?? null;
        utterance.onend = utterance.onerror = () => resolve();
        silence = () => {
          utterance.onend = utterance.onerror = null;
          resolve();
        };
        speechSynthesis.speak(utterance);
      }
      piece.wasPlayed = true;
      seen.subtitle = piece.text;
      setState("speaking");
      note("play", { text: piece.text });
    });

  /** She is quiet at once, and the conversation keeps what the student really heard. */
  const interrupt = (since: number) => {
    const wasPlaying = seen.state === "speaking";
    generation++;
    request?.abort();
    stopSound();
    const stopMs = now() - since;
    if (answering) {
      const { pieces, turn } = answering;
      const heard = pieces.flatMap(({ text, wasPlayed }) => (wasPlayed ? text : [])).join(" ");
      if (heard) seen.hist.push({ r: "iv", t: heard, cut: true });
      if (wasPlaying) turn.barge = stopMs;
      answering = undefined;
    }
    note("interrupt", { stopMs: Math.round(stopMs), wasPlaying });
    show({ subtitle: "" });
  };

  const hear = async ({ recording, lastVoice, ended }: Heard) => {
    const mine = ++generation;
    const turn: Turn = { n: seen.turns.length + 1, vad: ended - lastVoice, lastVoice };
    const joins = joinsLast;
    seen.turns.push(turn);
    setState("thinking");
    const begun = now();
    const address = `/api/me/ivchat/stt?track=${encodeURIComponent(options.track)}`;
    const init = { method: "POST", headers: { "Content-Type": "audio/wav" }, body: recording };
    const response = await fetch(address, init).catch(() => null);
    const result = (await response?.json().catch(() => null)) as { text?: string; ms?: number } | null;
    turn.stt = now() - begun;
    turn.sttServer = result?.ms;
    note("stt", { text: result?.text, ms: Math.round(turn.stt) });
    show();
    if (seen.ended) return;
    const isNewest = mine === generation;
    if (!response?.ok) {
      if (!isNewest) return;
      seen.problem = PROBLEMS.transcript;
      return setState("listening");
    }
    const text = (result?.text ?? "").trim();
    if (!text || FILLED_IN.test(text)) {
      note("empty");
      if (isNewest) setState("listening");
      return;
    }
    // the words are kept even when the student already went on talking: they are part of the answer
    const last = seen.hist.at(-1);
    if (joins && last?.r === "me") last.t += ` ${text}`;
    else seen.hist.push({ r: "me", t: text });
    show();
    if (isNewest) await answer(mine, turn);
  };

  const answer = async (mine: number, turn: Turn) => {
    const isCurrent = () => mine === generation;
    const controller = new AbortController();
    request = controller;
    const pieces: Piece[] = [];
    const own: Answering = { pieces, turn };
    answering = own;
    const begun = now();
    let made: Promise<unknown> = Promise.resolve();
    let played = Promise.resolve();
    let whole = "";
    let rest = "";
    // the next sentence is made while this one is spoken
    const say = (sentence: string) => {
      const text = sentence.replace(END, "").trim();
      if (!text) return;
      const piece = { text, wasPlayed: false };
      pieces.push(piece);
      const speech = made
        .then(async () => {
          if (!isCurrent()) return null;
          const result = await make(text);
          turn.tts ??= now() - begun - (turn.llm ?? 0);
          return { result };
        })
        .catch((error) => {
          note("ttsErr", { e: String(error) });
          return null;
        });
      made = speech;
      played = played.then(async () => {
        const ready = await speech;
        if (!ready || !isCurrent()) return;
        if (turn.lastVoice !== undefined) turn.m2e ??= now() - turn.lastVoice;
        await play(piece, ready.result);
      });
    };
    try {
      const { track, level, model } = options;
      const body = { track, level, history: seen.hist, ...(model && { model }) };
      const response = await fetch("/api/me/ivchat/turn", { ...inJson(body), signal: controller.signal });
      if (!response.ok || !response.body) throw new Error(`turn ${response.status}`);
      for await (const { t, error, done, model, first_ms, total_ms, usage } of streamed(response.body)) {
        if (error) throw new Error(error);
        if (t) {
          turn.llm ??= now() - begun;
          whole += t;
          rest += t;
          for (let cut = nextPiece(rest, !pieces.length); cut; cut = nextPiece(rest, !pieces.length)) {
            say(cut[0]);
            rest = cut[1];
          }
        }
        if (done) {
          turn.model = model;
          turn.server = {
            ...(first_ms && { first: first_ms }),
            ...(total_ms && { total: total_ms }),
            usage: usage ?? null,
          };
        }
      }
      say(rest);
    } catch {
      // after an interruption the conversation already has what she said
      if (!isCurrent()) return;
      answering = undefined;
      seen.problem = PROBLEMS.answer;
      return setState("listening");
    }
    await played;
    if (!isCurrent() || answering !== own) return;
    seen.hist.push({ r: "iv", t: whole.replace(END, "").trim() });
    answering = undefined;
    silence = undefined;
    seen.subtitle = "";
    if (whole.search(END) >= 0) await finish();
    else setState("listening");
  };

  const finish = async () => {
    if (seen.ended) return;
    generation++;
    seen.ended = true;
    request?.abort();
    stopSound();
    ears.close();
    seen.subtitle = "";
    setState("done");
    const { track, level } = options;
    const response = await fetch(
      "/api/me/ivchat/report",
      inJson({ track, level, lang: "ar", history: seen.hist }),
    ).catch(() => null);
    const result = (await response?.json().catch(() => null)) as { ok?: boolean; report?: Report } | null;
    const lat = Object.fromEntries(MEASURED.map((name) => [name, median(seen.turns.map((turn) => turn[name]))]));
    show({ report: { ok: Boolean(result?.ok), rep: result?.report, lat: lat as Medians } });
  };

  /** Asks for the microphone; fails when it is not allowed or there is none. */
  const open = async () => {
    ears = await openEars({
      isPlaying: () => seen.state === "speaking",
      isOpen: () => seen.state !== "done" && seen.state !== "idle",
      onStart: (since) => {
        // whoever goes on talking before she answered is still in the same answer
        joinsLast = seen.state === "thinking";
        if (seen.state !== "listening") {
          interrupt(since);
          setState("listening");
        }
        note("capture", { t0: Math.round(since) });
      },
      onAnswer: (heard) => {
        note("vadEnd", { sil: Math.round(heard.ended - heard.lastVoice) });
        void hear(heard);
      },
      onNoise: () => note("noise"),
      onLevel: (microphone, output) => {
        seen.micRms = microphone;
        seen.outRms = output;
      },
    });
    // the recorded demo only (tools/ivchat_demo.js sets __labRecord): whoever uses the lab is never recorded
    if ("__labRecord" in window) {
      const mixed = ears.context.createMediaStreamDestination();
      ears.output.connect(mixed);
      ears.source.connect(mixed);
      const recorder = new MediaRecorder(mixed.stream);
      const chunks: Blob[] = [];
      recorder.ondataavailable = ({ data }) => data.size && chunks.push(data);
      recorder.start(1000);
      seen.rec = { chunks, t0: Date.now(), r: recorder };
    }
  };

  return {
    seen,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    version: () => version,
    open,
    /** She greets the student. */
    begin: () => {
      setState("thinking");
      void answer(generation, seen.greeting);
    },
    finish: () => void finish(),
    note,
    close: () => ears.close(),
  };
}
export type Call = ReturnType<typeof createCall>;
