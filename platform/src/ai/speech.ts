import { reserveNeurons } from "./allowance";
import { type Assistant, groqAddress } from "./assistant";
import { listOf } from "./config";
import { MOCK_TRANSCRIPT } from "./mock";
import { askGemini, type GeminiAnswer, geminiText, withKeys } from "./providers";

interface Recording {
  audio: Blob;
  /** Its media type, such as audio/webm. */
  type: string;
  /** Names and words that are likely to be heard. */
  hint?: string;
}
type Hear = (assistant: Assistant, recording: Recording, errors: string[]) => Promise<string | null>;

const askGroq: Hear = async ({ env, config, keys }, { audio, type, hint }, errors) => {
  if (!keys.groq.length) return null;
  for (const model of listOf(config.whisper_model || "whisper-large-v3-turbo")) {
    const response = await withKeys({ keys: keys.groq, label: `whisper ${model}`, errors }, (key) => {
      const form = new FormData();
      form.append("file", new File([audio], `audio.${type.split("/")[1] || "webm"}`, { type }));
      form.append("model", model);
      form.append("language", "de");
      form.append("response_format", "json");
      if (hint) form.append("prompt", hint);
      const headers = { Authorization: `Bearer ${key}` };
      return fetch(`${groqAddress(env)}/openai/v1/audio/transcriptions`, { method: "POST", headers, body: form });
    });
    if (response) return ((await response.json()) as { text?: string }).text ?? "";
  }
  return null;
};

/** Text in the alphabet of Base64, in pieces: a function takes only so many arguments. */
const PIECE = 32_768;
async function base64(audio: Blob): Promise<string> {
  const bytes = new Uint8Array(await audio.arrayBuffer());
  let text = "";
  for (let start = 0; start < bytes.length; start += PIECE) {
    text += String.fromCharCode(...bytes.subarray(start, start + PIECE));
  }
  return btoa(text);
}

const WORKERS_AI_MODEL = "@cf/openai/whisper-large-v3-turbo";
const NEURONS_PER_MINUTE = 46.63;
const LONGEST_SECONDS = 120;
/** WAV with 16 kHz needs 32,000 bytes a second behind its header; the other formats about 4,000. */
const secondsOf = ({ audio, type }: Recording) =>
  type.includes("wav") ? Math.max(1, (audio.size - 44) / 32_000) : Math.max(5, audio.size / 4_000);

const askWorkersAi: Hear = async ({ env, db, config }, recording, errors) => {
  if (!env.AI) return null;
  const neurons = (Math.min(secondsOf(recording), LONGEST_SECONDS) / 60) * NEURONS_PER_MINUTE + 1;
  if (!(await reserveNeurons(db, config.cf_neurons, neurons))) {
    errors.push("cf: free neurons used up today");
    return null;
  }
  try {
    const input = {
      audio: await base64(recording.audio),
      language: "de",
      task: "transcribe",
      ...(recording.hint && { initial_prompt: recording.hint }),
    };
    const answer: { text?: unknown } = await env.AI.run(WORKERS_AI_MODEL, input);
    if (typeof answer?.text === "string") return answer.text.trim();
    errors.push("cf stt empty");
  } catch (error) {
    errors.push(`cf stt ${error instanceof Error ? error.message : String(error)}`);
  }
  return null;
};

const askGeminiModel: Hear = async ({ config, keys }, { audio, type }, errors) => {
  const [model] = listOf(config.gemini_model);
  if (!model || !keys.gemini.length) return null;
  const data = await base64(audio);
  const text = "Transcribe this German speech exactly. Output only the transcript.";
  const contents = [{ role: "user", parts: [{ inline_data: { mime_type: type, data } }, { text }] }];
  const response = await withKeys({ keys: keys.gemini, label: "gemini stt", errors }, (key) =>
    askGemini(model, key, { contents }),
  );
  return response && geminiText((await response.json()) as GeminiAnswer).trim();
};

/** What was said in a German recording; throws when nobody can tell. */
export async function transcribe(assistant: Assistant, recording: Recording): Promise<string> {
  if (assistant.env.AI_MOCK) return MOCK_TRANSCRIPT;
  const errors: string[] = [];
  for (const hear of [askGroq, askWorkersAi, askGeminiModel]) {
    const text = await hear(assistant, recording, errors);
    if (text !== null) return text;
  }
  throw new Error(`no speech-to-text provider: ${errors.join("; ")}`);
}

/** What was said in a stored recording. */
export const transcribeFile = async (assistant: Assistant, file: R2ObjectBody) =>
  transcribe(assistant, { audio: await file.blob(), type: file.httpMetadata?.contentType || "audio/webm" });
