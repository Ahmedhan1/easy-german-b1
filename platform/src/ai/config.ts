import { PROVIDERS, type Provider } from "./providers";

/** The rows of the settings the assistant needs: how it works, and the keys added in the admin area. */
export const AI_SETTING = "ai";
export const AI_KEYS_SETTING = "ai_keys";
export const AI_SETTINGS = [AI_SETTING, AI_KEYS_SETTING];

/** Editable in the admin area; lists of models are separated by commas. */
export interface AiConfig {
  enabled?: boolean;
  /** The providers in the order they are asked. */
  order?: string[];
  groq_model?: string;
  openrouter_model?: string;
  gemini_model?: string;
  whisper_model?: string;
  /** The models of the live interview, the fastest first. */
  live_model?: string;
  cf_model?: string;
  /** How much of the free daily allowance of Workers AI may be used. */
  cf_neurons?: number;
  /** The most uses a day, all students together. */
  daily_cap?: number;
  /** Whether the Coach answers questions. */
  chat?: boolean;
}

const DEFAULTS = {
  enabled: true,
  order: ["groq", "cf", "openrouter", "gemini"],
  openrouter_model: "",
  groq_model: "openai/gpt-oss-120b,openai/gpt-oss-20b,qwen/qwen3.8-27b",
  gemini_model: "gemini-3.8-flash,gemini-flash-latest,gemini-3.5-flash",
  whisper_model: "whisper-large-v3-turbo,whisper-large-v3",
  daily_cap: 3000,
  chat: true,
} satisfies AiConfig;

/** Saved settings may still name a model that is switched off, or a single one from before there were lists. */
export function aiConfig(saved: AiConfig | null): AiConfig {
  const config: AiConfig = { ...(saved ?? DEFAULTS) };
  const { groq_model, gemini_model, whisper_model } = DEFAULTS;
  if (config.groq_model === "openai/gpt-oss-120b") config.groq_model = groq_model;
  if (config.whisper_model === "whisper-large-v3-turbo") config.whisper_model = whisper_model;
  const isOld = /llama-3\.3/.test(String(config.groq_model)) || config.gemini_model === "gemini-2.5-flash";
  return isOld ? { ...config, groq_model, gemini_model } : config;
}

export const listOf = (names: string | undefined) =>
  (names ?? "")
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);

/** Secrets of the Worker: every one may hold several keys, and there may be _2 to _9. */
type KeySecret = "GROQ_API_KEY" | "GEMINI_API_KEY" | "OPENROUTER_API_KEY";
type KeySecrets = { [K in KeySecret | `${KeySecret}_${2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}`]?: string };
const SECRETS: Record<Provider, KeySecret> = {
  groq: "GROQ_API_KEY",
  openrouter: "OPENROUTER_API_KEY",
  gemini: "GEMINI_API_KEY",
};
const NUMBERED = [2, 3, 4, 5, 6, 7, 8, 9] as const;

export interface AiEnv extends KeySecrets {
  AI?: Ai;
  /** Local tests: ready answers instead of a language model. */
  AI_MOCK?: string;
  /** Local tests: sends the calls to Groq through a program on the same machine. */
  GROQ_DEV_RELAY?: string;
}

export type SavedKeys = Partial<Record<Provider, { key: string; on?: boolean }[]>>;
export type ApiKeys = Record<Provider, string[]>;

/** The keys that were set as secrets of the Worker. */
export function secretKeys(env: AiEnv, provider: Provider): string[] {
  const secret = SECRETS[provider];
  return [env[secret], ...NUMBERED.map((number) => env[`${secret}_${number}`])].flatMap(listOf);
}

export function apiKeys(env: AiEnv, saved: SavedKeys | null): ApiKeys {
  const keysOf = (provider: Provider) => {
    const own = secretKeys(env, provider);
    const rows = saved?.[provider];
    const added = (Array.isArray(rows) ? rows : []).filter(({ on }) => on !== false).map(({ key }) => key);
    return [...new Set([...own, ...added])];
  };
  return Object.fromEntries(PROVIDERS.map((provider) => [provider, keysOf(provider)])) as ApiKeys;
}
