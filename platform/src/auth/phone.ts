const arabicDigit = /[\u0660-\u0669\u06F0-\u06F9]/g;
const withLatinDigits = (value: string) => value.replace(arabicDigit, (digit) => String(digit.charCodeAt(0) & 15));

export const normalisePhone = (value: string): string =>
  withLatinDigits(value.trim().slice(0, 30))
    .replace(/[^\d+]/g, "")
    // +20 010…: the zero of the number at home does not belong behind the code of the country
    .replace(/^(\+|00)?200(1[0125]\d{8})$/, (_, prefix = "", number) => `${prefix}20${number}`);

const EGYPTIAN = /^(?:20|0)?(1[0125]\d{8})$/;

/** The ways one number is stored: 010…, +2010…, 002010…, 2010… for Egypt; +…, 00…, … for other countries. */
export function phoneForms(value: string): string[] {
  const number = normalisePhone(value);
  if (!number) return [];
  const digits = number.replace(/^(\+|00)/, "");
  const egyptian = EGYPTIAN.exec(digits)?.[1];
  if (egyptian) {
    return [...new Set([number, `0${egyptian}`, `+20${egyptian}`, `0020${egyptian}`, `20${egyptian}`])];
  }
  const international = /^(\+|00)/.test(number) || digits.length > 11;
  return international ? [...new Set([number, `+${digits}`, `00${digits}`, digits])] : [number];
}

/** Where most students outside Egypt live, with the zero a number has at home and loses behind the code of the country. */
const ABROAD = ["966", "971", "965", "974", "973", "968", "962", "961", "964", "967", "963", "970", "218", "216", "213"]
  .concat(["212", "249", "49", "43", "41", "90"])
  .sort((one, other) => other.length - one.length);

/**
 * The same number with and without the code of its country: registered as 05…, typed as +9665…, or the other way round.
 * Only to sign in, where the password decides whose number it is: 05… exists in several countries.
 */
export function signInPhones(value: string): string[] {
  const forms = phoneForms(value);
  const [number = ""] = forms;
  const digits = number.replace(/^(\+|00)/, "");
  if (digits.length < 7 || EGYPTIAN.test(digits)) return forms;
  const code = ABROAD.find((one) => digits.startsWith(one) && digits.length - one.length >= 7);
  const isAbroad = number !== digits || digits.length > 11;
  if (code && isAbroad) {
    const atHome = digits.slice(code.length).replace(/^0/, "");
    const whole = code + atHome;
    return [...new Set([...forms, `+${whole}`, `00${whole}`, whole, `0${atHome}`, atHome])];
  }
  const atHome = digits.replace(/^0/, "");
  return [...new Set([...forms, `0${atHome}`, atHome, ...ABROAD.map((one) => `+${one}${atHome}`)])];
}

/** Marks for the direction of writing come along when an address is copied from a chat; nobody sees them. */
const INVISIBLE = /[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g;
export const normaliseEmail = (value: string): string =>
  value.replace(INVISIBLE, "").trim().slice(0, 120).toLowerCase();

/** What somebody typed to say who they are, without what a keyboard or a chat added. */
export function cleanLogin(value: string): string {
  const login = withLatinDigits(value.replace(INVISIBLE, "")).trim();
  // no address and no name of a child has a space; keyboards add one after a suggestion
  return login.includes("@")
    ? login
        .replace(/\s/g, "")
        .replace(/^mailto:/i, "")
        .replace(/[.,;،]+$/, "")
    : login;
}

/** One spelling for every way to write a login name, to count the tries for it. */
export function oneSpelling(login: string): string {
  if (!/^\+?[\d\s()/.-]+$/.test(login)) return normaliseEmail(login);
  const digits = normalisePhone(login).replace(/^(\+|00)/, "");
  return EGYPTIAN.exec(digits)?.[1] ?? digits;
}
