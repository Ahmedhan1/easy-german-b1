import type { Reply, Request, Speech } from "./voice";

/**
 * The Piper voice in a worker: phonemes (espeak-ng) and the voice itself (onnxruntime), both WebAssembly. A classic worker,
 * because the two libraries are loaded with importScripts(); scripts/build-site.ts writes it to /lab/piper-worker.js.
 */
interface Tensor {
  data: Float32Array;
}
interface Session {
  run: (input: Record<string, Tensor>) => Promise<{ output: Tensor }>;
}
interface Runtime {
  env: { wasm: { numThreads: number; wasmPaths: string } };
  InferenceSession: {
    create: (
      model: ArrayBuffer,
      options: { executionProviders: string[]; graphOptimizationLevel: string },
    ) => Promise<Session>;
  };
  Tensor: new (type: "int64" | "float32", data: BigInt64Array | Float32Array, size: number[]) => Tensor;
}
interface PhonemizeOptions {
  print: (line: string) => void;
  printErr: () => void;
  wasmBinary: ArrayBuffer;
  getPreloadedPackage: () => ArrayBuffer;
  locateFile: (file: string) => string;
  noInitialRun: true;
}
interface VoiceSettings {
  espeak: { voice: string };
  audio: { sample_rate: number };
  inference: { noise_scale: number; length_scale: number; noise_w: number };
  num_speakers: number;
}
declare const ort: Runtime;
declare const createPiperPhonemize: (
  options: PhonemizeOptions,
) => Promise<{ callMain: (parameters: string[]) => void }>;
declare const importScripts: (...addresses: string[]) => void;

const FILES = "/lab/piper/";
const MODEL = `${FILES}kerstin.onnx.part`;
const MOST_PARTS = 9;
const MEGABYTE = 1 << 20;

const answer = (reply: Reply, moved: ArrayBuffer[] = []) => self.postMessage(reply, { transfer: moved });

function joined(chunks: Uint8Array[]): ArrayBuffer {
  const whole = new Uint8Array(chunks.reduce((sum, { length }) => sum + length, 0));
  let place = 0;
  for (const chunk of chunks) {
    whole.set(chunk, place);
    place += chunk.length;
  }
  return whole.buffer;
}

async function load(address: string, part?: string): Promise<ArrayBuffer> {
  const response = await fetch(address);
  if (!response.ok || !response.body) throw new Error(`${address} ${response.status}`);
  const total = Number(response.headers.get("Content-Length") ?? 0);
  const chunks: Uint8Array[] = [];
  let received = 0;
  let told = 0;
  const reader = response.body.getReader();
  for (let next = await reader.read(); !next.done; next = await reader.read()) {
    chunks.push(next.value);
    received += next.value.length;
    if (!part || received - told <= MEGABYTE) continue;
    told = received;
    answer({ progress: [part, received, total] });
  }
  return joined(chunks);
}

/** The voice comes in parts, each under the 25 MB a file may have. */
async function loadModel(): Promise<ArrayBuffer> {
  let count = 0;
  while (count < MOST_PARTS && (await fetch(MODEL + count, { method: "HEAD" })).ok) count++;
  if (!count) throw new Error("voice missing");
  const parts = await Promise.all(Array.from({ length: count }, (_, part) => load(MODEL + part, `model${part}`)));
  return joined(parts.map((part) => new Uint8Array(part)));
}

async function prepare() {
  importScripts(`${FILES}ort.wasm.min.js`, `${FILES}piper_phonemize.js`);
  // several cores when the page is cross-origin isolated (the headers of /lab/*): about twice as fast
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
  ort.env.wasm.wasmPaths = FILES;
  const [settings, model, data, binary] = await Promise.all([
    fetch(`${FILES}kerstin.onnx.json`).then((response) => response.json() as Promise<VoiceSettings>),
    loadModel(),
    load(`${FILES}piper_phonemize.data`, "data"),
    load(`${FILES}piper_phonemize.wasm`),
  ]);
  const session = await ort.InferenceSession.create(model, {
    executionProviders: ["wasm"],
    graphOptimizationLevel: "all",
  });
  return { settings, data, binary, session };
}
let prepared: ReturnType<typeof prepare> | undefined;
function theVoice() {
  prepared ??= prepare();
  prepared.catch(() => {
    prepared = undefined;
  });
  return prepared;
}

async function phonemesOf(text: string, { settings, data, binary }: Awaited<ReturnType<typeof prepare>>) {
  let phonemes: number[] = [];
  const module = await createPiperPhonemize({
    print: (line) => {
      try {
        phonemes = (JSON.parse(line) as { phoneme_ids: number[] }).phoneme_ids;
      } catch {
        // not the line with the result
      }
    },
    printErr: () => undefined,
    wasmBinary: binary,
    getPreloadedPackage: () => data,
    locateFile: (file) => FILES + file,
    noInitialRun: true,
  });
  const input = JSON.stringify([{ text }]);
  module.callMain(["-l", settings.espeak.voice, "--input", input, "--espeak_data", "/espeak-ng-data"]);
  if (!phonemes.length) throw new Error("no phonemes");
  return phonemes;
}

async function speak(text: string, speed: number): Promise<Speech> {
  const voice = await theVoice();
  const begun = performance.now();
  const phonemes = await phonemesOf(text.trim(), voice);
  const { inference, num_speakers, audio } = voice.settings;
  const scales = [inference.noise_scale, inference.length_scale / speed, inference.noise_w];
  const { output } = await voice.session.run({
    input: new ort.Tensor("int64", BigInt64Array.from(phonemes, BigInt), [1, phonemes.length]),
    input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(phonemes.length)]), [1]),
    scales: new ort.Tensor("float32", Float32Array.from(scales), [3]),
    ...(num_speakers > 1 && { sid: new ort.Tensor("int64", BigInt64Array.from([0n]), [1]) }),
  });
  const milliseconds = Math.round(performance.now() - begun);
  return { samples: new Float32Array(output.data), rate: audio.sample_rate, milliseconds };
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const { id } = data;
  try {
    if (data.op === "load") {
      const begun = performance.now();
      await theVoice();
      answer({ id, loaded: Math.round(performance.now() - begun) });
    } else {
      const speech = await speak(data.text, data.speed);
      answer({ id, speech }, [speech.samples.buffer]);
    }
  } catch (error) {
    answer({ id, error: error instanceof Error ? error.message : String(error) });
  }
};
