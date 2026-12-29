/**
 * German speech made in the browser: the Piper voice de_DE-kerstin (8-bit weights). A worker does the work, so the page keeps
 * listening while a sentence is spoken. Every file comes from this site (/lab/piper/, put there by tools/piper_web.sh).
 */
export type Request = { id: number; op: "load" } | { id: number; op: "speak"; text: string; speed: number };
export interface Speech {
  samples: Float32Array<ArrayBuffer>;
  rate: number;
  /** How long it took to make. */
  milliseconds: number;
}
export type Reply =
  | { progress: [part: string, received: number, total: number] }
  | { id: number; error: string }
  | { id: number; loaded: number }
  | { id: number; speech: Speech };

type Progress = (received: number, total: number) => void;
type Waiting = { resolve: (reply: Reply) => void; reject: (error: Error) => void };

const waiting = new Map<number, Waiting>();
let worker: Worker | undefined;
let lastId = 0;
let onProgress: Progress | undefined;
let loading: Promise<number> | undefined;

function theWorker(): Worker {
  if (worker) return worker;
  worker = new Worker("/lab/piper-worker.js");
  const parts = new Map<string, [number, number]>();
  worker.onmessage = ({ data }: MessageEvent<Reply>) => {
    if ("progress" in data) {
      const [part, received, total] = data.progress;
      parts.set(part, [received, total]);
      const sum = (place: 0 | 1) => [...parts.values()].reduce((all, one) => all + one[place], 0);
      onProgress?.(sum(0), sum(1));
      return;
    }
    const caller = waiting.get(data.id);
    waiting.delete(data.id);
    if ("error" in data) caller?.reject(new Error(data.error));
    else caller?.resolve(data);
  };
  worker.onerror = ({ message }) => {
    for (const { reject } of waiting.values()) reject(new Error(message || "worker"));
    waiting.clear();
  };
  return worker;
}
const call = (request: { op: "load" } | { op: "speak"; text: string; speed: number }) =>
  new Promise<Reply>((resolve, reject) => {
    const id = ++lastId;
    waiting.set(id, { resolve, reject });
    theWorker().postMessage({ id, ...request });
  });

/** Answers how many milliseconds it took. */
export function loadVoice(progress?: Progress): Promise<number> {
  onProgress = progress ?? onProgress;
  loading ??= call({ op: "load" }).then((reply) => ("loaded" in reply ? reply.loaded : 0));
  loading.catch(() => {
    loading = undefined;
  });
  return loading;
}
export async function makeSpeech(text: string, speed: number): Promise<Speech> {
  await loadVoice();
  const reply = await call({ op: "speak", text, speed });
  if (!("speech" in reply)) throw new Error("no speech");
  return reply.speech;
}
