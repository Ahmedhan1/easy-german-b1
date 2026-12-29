import { normaliseEmail, normalisePhone } from "../auth/phone";
import { anything } from "../shared/fields";
import { cleanText } from "../shared/http";
import type { Texts } from "../shared/texts";

/** What the forms of an account have in common, whether it is made or changed. */
export const TAKEN: Texts = {
  ar: "الرقم أو هذا البريد الإلكتروني عليه حساب من قبل. سجّل دخول.",
  en: "This number or email already has an account – please log in.",
  de: "Für diese Nummer oder E-Mail gibt es schon ein Konto – bitte einloggen.",
};
export const INCOMPLETE: Texts = {
  ar: "اكتب الاسم، ورقم هاتف صحيح، وكلمة مرور 8 حروف على الأقل.",
  en: "Enter your name, a valid mobile number and a password of at least 8 characters.",
  de: "Bitte Name, gültige Handynummer und ein Passwort mit mindestens 8 Zeichen eingeben.",
};
export const SHORTEST_PASSWORD = 8;
export const SHORTEST_PHONE = 8;

export const isEmail = (value: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
export const isDay = (value: unknown) => /^\d{4}-\d{2}-\d{2}$/.test(String(value));

export const phoneField = anything.transform((value) => normalisePhone(cleanText(value, 60)));
export const emailField = anything.transform((value) => normaliseEmail(cleanText(value, 200)));
export const passwordField = anything.transform((value) => String(value || ""));
