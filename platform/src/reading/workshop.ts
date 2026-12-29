import { inArray } from "drizzle-orm";
import { settingReader } from "../access/student-access";
import { type Assistant, assistantOf } from "../ai/assistant";
import { AI_SETTINGS } from "../ai/config";
import type { Env } from "../api/context";
import type { Database } from "../db/client";
import { settings } from "../db/schema";
import { READING_SETTING, type ReadingRules, readingRules } from "./rules";

/** What writing the texts of a day needs. */
export interface Workshop {
  assistant: Assistant;
  assets: Fetcher;
  rules: ReadingRules;
}

export async function workshopOf(c: {
  env: Env;
  executionCtx: Pick<ExecutionContext, "waitUntil">;
  var: { db: Database };
}): Promise<Workshop> {
  const rows = await c.var.db
    .select()
    .from(settings)
    .where(inArray(settings.key, [...AI_SETTINGS, READING_SETTING]));
  const setting = settingReader(rows);
  return { assistant: assistantOf(c, setting), assets: c.env.ASSETS, rules: readingRules(setting(READING_SETTING)) };
}
