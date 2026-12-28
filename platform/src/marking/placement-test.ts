import { eq } from "drizzle-orm";
import type { Assistant } from "../ai/assistant";
import { transcribeFile } from "../ai/speech";
import type { Database } from "../db/client";
import { leads } from "../db/schema";
import type { Language } from "../shared/languages";
import { markSpeaking, markWriting } from "./mark";

const SHORTEST_TEXT = 10;
const DEFAULT_LEVEL = "A2";
const MAX_LENGTH = 30_000;

interface Test {
  language: Language;
  level: string | null;
  writing: string | null;
  /** The key of the recording. */
  speaking_key: string | null;
  /** The two tasks as they were shown. */
  task: string;
  speak_task: string;
}

/** A first opinion about the text and the recording of a placement test, for the trainer who decides. */
export async function opinionOf(assistant: Assistant, uploads: R2Bucket, test: Test) {
  const common = { language: test.language, level: test.level || DEFAULT_LEVEL, school: null };
  const text = test.writing ?? "";
  const writing = async () =>
    text.length > SHORTEST_TEXT ? markWriting(assistant, { ...common, task: test.task, text }) : undefined;
  const speaking = async () => {
    const recording = test.speaking_key ? await uploads.get(test.speaking_key) : null;
    if (!recording) return undefined;
    return markSpeaking(assistant, {
      ...common,
      task: test.speak_task,
      text: await transcribeFile(assistant, recording),
    });
  };
  const unmarked = () => undefined;
  const [ofText, ofVoice] = await Promise.all([writing().catch(unmarked), speaking().catch(unmarked)]);
  return { ...(ofText && { writing: ofText }), ...(ofVoice && { speaking: ofVoice }) };
}

export async function storeOpinion(db: Database, leadId: number, opinion: Awaited<ReturnType<typeof opinionOf>>) {
  if (!Object.keys(opinion).length) return;
  const ai = JSON.stringify(opinion).slice(0, MAX_LENGTH);
  await db.update(leads).set({ ai }).where(eq(leads.id, leadId));
}
