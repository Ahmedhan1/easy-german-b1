import type { Language } from "./languages";

/** Messages that several parts of the API give, in every language. */
export type Texts = Record<Language, string>;

export const TOO_MANY: Texts = {
  ar: "محاولات كثيرة، جرّب بعد قليل.",
  en: "Too many attempts, please try again later.",
  de: "Zu viele Versuche – bitte später erneut.",
};
