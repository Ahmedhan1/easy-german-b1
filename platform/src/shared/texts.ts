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

/** The language models do not answer. */
export const NOT_AVAILABLE: Texts = {
  ar: "التصحيح الفوري غير متاح الآن، جرّب بعد قليل، والترينر سيراجع معك.",
  en: "Instant feedback isn't available right now – try again shortly; your trainer will review it.",
  de: "Die Sofortkorrektur ist gerade nicht verfügbar – bitte gleich nochmal; dein Trainer prüft nach.",
};

/** Only for students and visitors in their free days. */
export const NO_TRIAL: Texts = {
  ar: "يجب أن تأخذ اختبار المستوى الأول حتى تفتح الفصل المجاني.",
  en: "Take the placement test first to unlock the free chapter.",
  de: "Mach zuerst den Einstufungstest, um das Gratis-Kapitel freizuschalten.",
};

export const WRONG_SIGN_IN: Texts = {
  ar: "البيانات خطأ. جرّب مرة أخرى.",
  en: "Wrong login details – try again.",
  de: "Falsche Zugangsdaten – bitte erneut.",
};
