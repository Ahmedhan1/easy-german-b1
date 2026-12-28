import { inArray } from "drizzle-orm";
import type { Context } from "hono";
import { settingReader } from "../access/student-access";
import { ask, assistantOf } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import { settings } from "../db/schema";
import { json } from "../shared/http";
import type { AdminApi } from "./staff";

const MODELS_SHOWN = 40;
interface OpenRouterModel {
  id: string;
  name?: string;
  context_length?: number;
  pricing?: { prompt?: string; completion?: string };
}

/** The models that cost nothing at OpenRouter right now; the list changes often. */
export async function freeModels() {
  const response = await fetch("https://openrouter.ai/api/v1/models").catch(() => null);
  if (!response?.ok) return json({ ok: false, error: "OpenRouter لا يرد الآن" });
  const { data = [] } = (await response.json()) as { data?: OpenRouterModel[] };
  const isFree = ({ id, pricing }: OpenRouterModel) =>
    pricing && Number(pricing.prompt) === 0 && Number(pricing.completion) === 0 && id.endsWith(":free");
  const models = data
    .filter(isFree)
    .map(({ id, name, context_length: ctx }) => ({ id, name, ctx }))
    .sort((a, b) => (b.ctx ?? 0) - (a.ctx ?? 0));
  return json({ ok: true, models: models.slice(0, MODELS_SHOWN) });
}

/** One short question, to see whether the saved providers answer. */
export async function tryAssistant(c: Context<AdminApi>) {
  const rows = await c.var.db.select().from(settings).where(inArray(settings.key, AI_SETTINGS));
  const question = {
    system: "Reply with one short German sentence.",
    turns: [{ role: "user", content: "Say hello to a new student." }],
    json: false,
  } as const;
  try {
    return json({ ok: true, ...(await ask(assistantOf(c, settingReader(rows)), question)) });
  } catch (error) {
    return json({ ok: false, error: error instanceof Error ? error.message : String(error) });
  }
}
