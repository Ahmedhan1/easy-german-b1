import type { Database } from "../db/client";
import { parseJson } from "../shared/values";
import { countTokens, giveBackNeurons, reserveNeurons } from "./allowance";
import {
  AI_KEYS_SETTING,
  AI_SETTING,
  type AiConfig,
  type AiEnv,
  type ApiKeys,
  aiConfig,
  apiKeys,
  listOf,
  type SavedKeys,
} from "./config";
import { mockAnswer } from "./mock";
import {
  askGemini,
  type ChatAnswer,
  chatRequest,
  type GeminiAnswer,
  geminiQuestion,
  geminiText,
  MAX_ANSWER_TOKENS,
  messagesOf,
  PROVIDERS,
  type Question,
  TEMPERATURE,
  withKeys,
} from "./providers";

/** What a call to a language model needs: the settings, the keys and the counters of the day. */
export interface Assistant {
  env: AiEnv;
  db: Database;
  config: AiConfig;
  keys: ApiKeys;
  /** For work that may go on after the answer. */
  later: (work: Promise<unknown>) => void;
}

interface AssistantContext {
  env: AiEnv;
  executionCtx: Pick<ExecutionContext, "waitUntil">;
  var: { db: Database };
}

/** The assistant from the rows AI_SETTINGS of the settings. */
export function assistantOf(
  { env, executionCtx, var: { db } }: AssistantContext,
  setting: (key: string) => string | undefined,
): Assistant {
  return {
    env,
    db,
    config: aiConfig(parseJson<AiConfig>(setting(AI_SETTING))),
    keys: apiKeys(env, parseJson<SavedKeys>(setting(AI_KEYS_SETTING))),
    later: (work) => executionCtx.waitUntil(work.catch(() => undefined)),
  };
}

const DAILY_USES = 3_000;
export const dailyUses = ({ config }: Assistant) => config.daily_cap || DAILY_USES;
/** Whether it is switched on and somebody can answer. */
export const isAvailable = ({ env, config, keys }: Assistant) =>
  Boolean(config.enabled && (env.AI_MOCK || env.AI || PROVIDERS.some((provider) => keys[provider].length)));

const GROQ = "https://api.groq.com";
/** Only a program on the same machine is accepted, so a deployed Worker always asks Groq itself. */
export const groqAddress = ({ GROQ_DEV_RELAY = "" }: AiEnv) =>
  /^http:\/\/127\.0\.0\.1:\d{2,5}$/.test(GROQ_DEV_RELAY) ? GROQ_DEV_RELAY : GROQ;

/** The JSON object of an answer, also when the model wrote something around it. */
export function objectIn<T extends object>(answer: string): T | null {
  const value = parseJson<T>(answer) ?? parseJson<T>(/\{[\s\S]*\}/.exec(answer)?.[0]);
  return value && typeof value === "object" ? value : null;
}

/** What Workers AI costs, in neurons for a million tokens. */
interface Rate {
  input: number;
  output: number;
}
const DEFAULT_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const RATES: Record<string, Rate> = {
  [DEFAULT_MODEL]: { input: 26_668, output: 204_805 },
  "@cf/openai/gpt-oss-20b": { input: 18_182, output: 27_273 },
  "@cf/meta/llama-3.1-8b-instruct-fp8-fast": { input: 4_119, output: 34_868 },
};
const MILLION = 1_000_000;
/** A token is at least this many letters long. */
export const LETTERS_PER_TOKEN = 3;
export const lettersIn = ({ system, turns }: Pick<Question, "system" | "turns">) =>
  turns.reduce((sum, { content }) => sum + content.length, system.length);

/** The chosen model of Workers AI and what it costs, in neurons. */
export function workersModel({ cf_model = "" }: AiConfig) {
  const model = RATES[cf_model] ? cf_model : DEFAULT_MODEL;
  const rate = RATES[model] as Rate;
  return {
    model,
    costOf: (input: number, output: number) => (input * rate.input + output * rate.output) / MILLION,
  };
}

interface WorkersAiAnswer extends Omit<ChatAnswer, "usage"> {
  response?: unknown;
  usage?: { prompt_tokens?: number; completion_tokens?: number };
}

interface Answer {
  text: string;
  /** Who answered: provider and model. */
  provider: string;
}
type Ask = (assistant: Assistant, question: Question, errors: string[]) => Promise<Answer | null>;

/** Whether an answer can be used: not empty, and an object when one was asked for. */
const isUsable = (text: string, { json }: Question) => Boolean(json ? objectIn(text) : text);

const askWorkersAi: Ask = async ({ env, db, config }, question, errors) => {
  if (!env.AI) return null;
  const { model, costOf } = workersModel(config);
  const letters = lettersIn(question);
  const reserved = Math.ceil(costOf(letters / LETTERS_PER_TOKEN, MAX_ANSWER_TOKENS));
  if (!(await reserveNeurons(db, config.cf_neurons, reserved))) {
    errors.push("cf: free neurons used up today");
    return null;
  }
  const answer = (await env.AI.run(model as keyof AiModels, {
    messages: messagesOf(question),
    max_tokens: MAX_ANSWER_TOKENS,
    temperature: TEMPERATURE,
    ...(question.json && { response_format: { type: "json_object" } }),
  })) as WorkersAiAnswer;
  // some models answer with `response`, as a text or an object, some in the form of a chat
  const { response, choices, usage } = answer;
  const written = choices?.[0]?.message?.content;
  const text = typeof response === "string" ? response : response ? JSON.stringify(response) : (written ?? "");
  const input = usage?.prompt_tokens || letters / LETTERS_PER_TOKEN;
  const output = usage?.completion_tokens || text.length / LETTERS_PER_TOKEN + 1;
  await giveBackNeurons(db, Math.floor(reserved - costOf(input, output)));
  if (isUsable(text, question)) return { text, provider: `cf:${model}` };
  errors.push(text ? "cf bad json" : "cf empty");
  return null;
};

const askGroq: Ask = async ({ env, db, config, keys, later }, question, errors) => {
  for (const model of listOf(config.groq_model)) {
    const attempt = { keys: keys.groq, label: `groq ${model}`, errors };
    const address = `${groqAddress(env)}/openai/v1/chat/completions`;
    const response = await withKeys(attempt, (key) => fetch(address, chatRequest(model, question, key)));
    if (!response) continue;
    const { choices, usage } = (await response.json()) as ChatAnswer;
    if (usage?.total_tokens) later(countTokens(db, usage.total_tokens).then());
    const text = choices?.[0]?.message?.content ?? "";
    if (isUsable(text, question)) return { text, provider: `groq:${model}` };
    errors.push(`groq ${model} ${text ? "bad json" : "empty"}`);
  }
  return null;
};

const OPENROUTER = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_HEADERS = { "HTTP-Referer": "https://dabeideutsch.com", "X-Title": "dabei Deutsch" };
const askOpenRouter: Ask = async ({ config, keys }, question, errors) => {
  for (const model of listOf(config.openrouter_model)) {
    const attempt = { keys: keys.openrouter, label: `openrouter ${model}`, errors };
    const response = await withKeys(attempt, (key) =>
      fetch(OPENROUTER, chatRequest(model, question, key, OPENROUTER_HEADERS)),
    );
    if (!response) continue;
    const text = ((await response.json()) as ChatAnswer).choices?.[0]?.message?.content ?? "";
    if (isUsable(text, question)) return { text, provider: `openrouter:${model}` };
    errors.push(`openrouter ${model} ${text ? "bad json" : "empty"}`);
  }
  return null;
};

const askGeminiModels: Ask = async ({ config, keys }, question, errors) => {
  for (const model of listOf(config.gemini_model)) {
    const attempt = { keys: keys.gemini, label: `gemini ${model}`, errors };
    const response = await withKeys(attempt, (key) => askGemini(model, key, geminiQuestion(question)));
    if (!response) continue;
    const text = geminiText((await response.json()) as GeminiAnswer);
    if (isUsable(text, question)) return { text, provider: `gemini:${model}` };
    errors.push(`gemini ${model} ${text ? "bad json" : "empty"}`);
  }
  return null;
};

const ASK: Record<string, Ask> = {
  cf: askWorkersAi,
  groq: askGroq,
  openrouter: askOpenRouter,
  gemini: askGeminiModels,
};
const FIRST_CHOICE = ["groq", "cf"];

/** Asks the providers one after the other until one gives a usable answer; throws when none does. */
export async function ask(assistant: Assistant, question: Question): Promise<Answer> {
  if (assistant.env.AI_MOCK) return { text: mockAnswer(question), provider: "mock" };
  const errors: string[] = [];
  const order = new Set([...(assistant.config.order ?? FIRST_CHOICE), ...PROVIDERS, "cf"]);
  for (const provider of order) {
    try {
      const answer = await ASK[provider]?.(assistant, question, errors);
      if (answer) return answer;
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }
  throw new Error(`no AI provider: ${errors.join("; ")}`);
}
