import type { Context } from "hono";
import type * as z from "zod";
import { anything } from "../shared/fields";
import { isLimited } from "../shared/rate-limit";
import { type Texts, TOO_MANY } from "../shared/texts";
import { isPerson } from "../shared/turnstile";
import { type Api, bodyOf, languageOf, visitorOf } from "./context";
import { refuse } from "./refuse";

const NO_PERSON: Texts = {
  ar: "تحقق الأمان فشل، حدّث الصفحة وجرّب مرة أخرى.",
  en: "Security check failed – reload and try again.",
  de: "Sicherheitsprüfung fehlgeschlagen – Seite neu laden.",
};

/** The answer of Turnstile in the browser. */
export const turnstileField = anything.transform((value) => (typeof value === "string" ? value : ""));

interface Rules<T> {
  /** Name of the limit, and how often one address may send the form within `seconds`. */
  limit: string;
  uses: number;
  seconds: number;
  maxLength: number;
  schema: T;
}

/** The fields of a form that needs no person behind it. */
export async function limitedForm<T extends z.ZodType>(
  c: Context<Api>,
  { limit, uses, seconds, maxLength, schema }: Rules<T>,
): Promise<z.output<T>> {
  if (await isLimited(c.var.db, `${limit}:${visitorOf(c)}`, uses, seconds)) refuse(TOO_MANY[languageOf(c)], 429);
  return bodyOf(c, maxLength, schema);
}

/** The fields of a form everybody may send; ends the request when there are too many or no person sends it. */
export async function publicForm<T extends z.ZodType<{ ts: string }>>(
  c: Context<Api>,
  rules: Rules<T>,
): Promise<z.output<T>> {
  const form = await limitedForm(c, rules);
  return (await isPerson(c.env, visitorOf(c), form.ts)) ? form : refuse(NO_PERSON[languageOf(c)], 403);
}
