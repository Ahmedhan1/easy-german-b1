/** The services with keys of their own. "cf" (Workers AI) is part of the Worker. */
export const PROVIDERS = ["groq", "openrouter", "gemini"] as const;
export type Provider = (typeof PROVIDERS)[number];

const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const OVER_LIMIT = 429;
const isRefusedKey = (status: number) => status === 401 || status === 403;

/** Until when a key rests in this Worker: a minute over its limit, an hour when it is refused. */
const restingUntil = new Map<string, number>();
export const isRested = (key: string) => (restingUntil.get(key) ?? 0) < Date.now();

/** Rested keys first, beginning anywhere among them, so that all keys get their share. */
function inTurn(keys: readonly string[]): string[] {
  const rested = keys.filter(isRested);
  const first = Math.floor(Math.random() * rested.length);
  return [...rested.slice(first), ...rested.slice(0, first), ...keys.filter((key) => !isRested(key))];
}

interface Attempt {
  keys: readonly string[];
  label: string;
  /** What went wrong, for the message when nobody answers. */
  errors: string[];
}

/** Asks with one key after the other until one is accepted; null when none is. */
export async function withKeys(
  { keys, label, errors }: Attempt,
  call: (key: string) => Promise<Response>,
): Promise<Response | null> {
  for (const key of inTurn(keys)) {
    const response = await call(key);
    if (response.ok) return response;
    const { status } = response;
    await response.body?.cancel();
    if (status === OVER_LIMIT) restingUntil.set(key, Date.now() + MINUTE_MS);
    else if (isRefusedKey(status)) restingUntil.set(key, Date.now() + HOUR_MS);
    errors.push(`${label} …${key.slice(-4)} ${status}`);
    // with any other error the next key would fail the same way
    if (status !== OVER_LIMIT && !isRefusedKey(status) && status < 500) break;
  }
  return null;
}

export interface Turn {
  role: "user" | "assistant";
  content: string;
}
export interface Question {
  system: string;
  turns: readonly Turn[];
  /** The answer has to be a JSON object. */
  json: boolean;
}

export const MAX_ANSWER_TOKENS = 1_800;
export const TEMPERATURE = 0.3;
const JSON_FORMAT = { response_format: { type: "json_object" } } as const;
export const messagesOf = ({ system, turns }: Question) => [{ role: "system", content: system } as const, ...turns];

/** A request in the form Groq and OpenRouter understand. */
export function chatRequest(model: string, question: Question, key: string, headers: Record<string, string> = {}) {
  return {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...headers },
    body: JSON.stringify({
      model,
      temperature: TEMPERATURE,
      max_tokens: MAX_ANSWER_TOKENS,
      messages: messagesOf(question),
      ...(question.json && JSON_FORMAT),
    }),
  };
}
export interface ChatAnswer {
  choices?: { message?: { content?: string | null } }[];
  usage?: { total_tokens?: number };
}

const GEMINI = "https://generativelanguage.googleapis.com/v1beta/models";
/** What Gemini is asked: text, or a recording with a text beside it. */
export const askGemini = (model: string, key: string, body: object) =>
  fetch(`${GEMINI}/${model}:generateContent`, {
    method: "POST",
    headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
export interface GeminiAnswer {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
}
export const geminiText = ({ candidates }: GeminiAnswer) =>
  (candidates?.[0]?.content?.parts ?? []).map(({ text }) => text ?? "").join("");

export const geminiQuestion = ({ system, turns, json }: Question) => ({
  systemInstruction: { parts: [{ text: system }] },
  contents: turns.map(({ role, content }) => ({
    role: role === "assistant" ? "model" : "user",
    parts: [{ text: content }],
  })),
  generationConfig: {
    temperature: TEMPERATURE,
    maxOutputTokens: MAX_ANSWER_TOKENS,
    ...(json && { responseMimeType: "application/json" }),
  },
});
