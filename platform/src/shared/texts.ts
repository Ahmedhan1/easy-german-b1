import type { Language } from "./languages";

/** Messages that several parts of the API give, in every language. */
export type Texts = Record<Language, string>;

export const TOO_MANY: Texts = {
  ar: "محاولات كثيرة، جرّب بعد قليل.",
  en: "Too many attempts, please try again later.",
  de: "Zu viele Versuche – bitte später erneut.",
};

export const NOTHING_TO_SEND: Texts = {
  ar: "اكتب أو سجّل شيء الأول.",
  en: "Write or record something first.",
  de: "Bitte zuerst etwas schreiben oder aufnehmen.",
};
