import { countTokens, giveBackNeurons, reserveNeurons } from "./allowance";
import { type Assistant, groqAddress, LETTERS_PER_TOKEN, lettersIn, workersModel } from "./assistant";
import { messagesOf, type Question, withKeys } from "./providers";

/** An answer word by word, for a conversation that is spoken. */
interface Usage {
  prompt_tokens?: number;
  completion_tokens?: number;
  total_tokens?: number;
  prompt_tokens_details?: { cached_tokens?: number };
  completion_tokens_details?: { reasoning_tokens?: number };
}
interface Chunk {
  choices?: { delta?: { content?: string } }[];
  /** Some models of Workers AI. */
  response?: unknown;
  usage?: Usage;
  x_groq?: { usage?: Usage };
}
export interface Streamed {
  isAnswered: boolean;
  model: string;
  usage: Usage | null;
  errors: string[];
}
type Say = (piece: string) => Promise<void>;

const TEMPERATURE = 0.6;
const GROQ_TOKENS = 700;
const WORKERS_AI_TOKENS = 400;

/** The events of a stream in the form "data: {…}"; a line can be spread over several pieces. */
async function* chunksOf(body: ReadableStream<Uint8Array>): AsyncGenerator<Chunk> {
  let rest = "";
  const text = body.pipeThrough(new TextDecoderStream() as ReadableWritablePair<string, Uint8Array>);
  for await (const piece of text) {
    const lines = (rest + piece).split("\n");
    rest = lines.pop() ?? "";
    for (const line of lines) {
      const data = line.startsWith("data:") ? line.slice("data:".length).trim() : "";
      if (!data || data === "[DONE]") continue;
      try {
        yield JSON.parse(data) as Chunk;
      } catch {
        // not a whole event: the next one follows
      }
    }
  }
}

/** Passes on every piece; gives back what was said and what it cost. */
async function pass(body: ReadableStream<Uint8Array>, say: Say) {
  let said = "";
  let usage: Usage | null = null;
  for await (const chunk of chunksOf(body)) {
    const piece = typeof chunk.response === "string" ? chunk.response : chunk.choices?.[0]?.delta?.content;
    if (piece) {
      said += piece;
      await say(piece);
    }
    usage = chunk.x_groq?.usage ?? chunk.usage ?? usage;
  }
  return { said, usage };
}

const groqRequest = (model: string, question: Question, key: string) => ({
  method: "POST",
  headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
  body: JSON.stringify({
    ...{ model, stream: true, temperature: TEMPERATURE, max_tokens: GROQ_TOKENS, messages: messagesOf(question) },
    ...(model.includes("gpt-oss") && { reasoning_effort: "low", include_reasoning: false }),
  }),
});

async function streamWorkersAi({ env, db, config }: Assistant, question: Question, say: Say): Promise<Streamed | null> {
  const { model, costOf } = workersModel(config);
  const input = lettersIn(question) / LETTERS_PER_TOKEN;
  const reserved = Math.ceil(costOf(input, WORKERS_AI_TOKENS));
  if (!env.AI || !(await reserveNeurons(db, config.cf_neurons, reserved))) return null;
  let said = "";
  let usage: Usage | null = null;
  const errors: string[] = [];
  try {
    const messages = messagesOf(question);
    const options = { stream: true, max_tokens: WORKERS_AI_TOKENS, temperature: TEMPERATURE, messages };
    const body = (await env.AI.run(model as keyof AiModels, options)) as unknown as ReadableStream<Uint8Array>;
    const keep = async (piece: string) => {
      said += piece;
      await say(piece);
    };
    ({ usage } = await pass(body, keep));
  } catch (error) {
    errors.push(`cf ${error instanceof Error ? error.message : String(error)}`.slice(0, 80));
  }
  const output = usage?.completion_tokens || said.length / LETTERS_PER_TOKEN + 1;
  await giveBackNeurons(db, Math.floor(reserved - costOf(usage?.prompt_tokens || input, output)));
  return { isAnswered: said !== "", model: said && model, usage, errors };
}

interface Wanted {
  models: readonly string[];
  /** Without it only the models of Groq are asked. */
  orWorkersAi: boolean;
}

/** Asks the models of Groq one after the other; Workers AI when all of them are busy or over their limit. */
export async function streamAnswer(
  assistant: Assistant,
  question: Question,
  { models, orWorkersAi }: Wanted,
  say: Say,
): Promise<Streamed> {
  const { env, db, keys, later } = assistant;
  const errors: string[] = [];
  const address = `${groqAddress(env)}/openai/v1/chat/completions`;
  for (const model of models) {
    const attempt = { keys: keys.groq, label: `groq ${model}`, errors };
    const response = await withKeys(attempt, (key) => fetch(address, groqRequest(model, question, key)));
    if (!response?.body) continue;
    const { usage } = await pass(response.body, say);
    if (usage?.total_tokens) later(countTokens(db, usage.total_tokens).then());
    return { isAnswered: true, model, usage, errors };
  }
  const answer = orWorkersAi ? await streamWorkersAi(assistant, question, say) : null;
  return answer
    ? { ...answer, errors: [...errors, ...answer.errors] }
    : { isAnswered: false, model: "", usage: null, errors };
}
