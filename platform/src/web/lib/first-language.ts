import { LANGUAGES, type Language } from "../../shared/languages";

export const STORAGE_KEY = "dd_lang";
const CRAWLER =
  /bot|crawl|spider|slurp|inspectiontool|google-extended|externalhit|chatgpt-user|claude-user|perplexity-user/i;
const PLACE = /^(Africa|America|Antarctica|Asia|Atlantic|Australia|Europe|Indian|Pacific)\//;
const ARABIC_PLACES =
  /\/(Riyadh|Dubai|Qatar|Bahrain|Muscat|Amman|Baghdad|Kuwait|Damascus|Beirut|Gaza|Hebron|Aden|Tripoli|Tunis|Algiers|Casablanca|El_Aaiun|Khartoum|Nouakchott|Mogadishu|Djibouti|Comoro)$/;
const GERMAN_PLACES = /\/(Berlin|Busingen|Vienna|Vaduz)$/;

export const isCrawler = () => CRAWLER.test(navigator.userAgent);

const isLanguage = (value: unknown): value is Language => LANGUAGES.includes(value as Language);

function stored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** `?lang=`, then the visitor's earlier choice. */
export const chosenLanguage = (): Language | undefined =>
  [new URLSearchParams(location.search).get("lang"), stored()].find(isLanguage);

/**
 * The language of a first visit, as in 10_platform/public/assets/i18n.js. The clock of the device tells the place:
 * Egypt or unknown = the browser's language, Arab countries = Arabic, Germany and Austria = German, elsewhere German
 * for German browsers and otherwise English.
 */
export function firstLanguage(): Language {
  if (isCrawler()) return "ar";
  const german = /^de/i.test(navigator.language);
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (!PLACE.test(zone) || zone === "Africa/Cairo") return german ? "de" : "ar";
  if (ARABIC_PLACES.test(zone)) return "ar";
  return german || GERMAN_PLACES.test(zone) ? "de" : "en";
}

let start: Language | undefined;

/** The language a page begins with; a page written in one language is read in it until the visitor chooses another one. It is kept, because the first render comes a moment later and another tab may have changed the choice. */
export const decideLanguage = (ofPage?: Language): Language => {
  start = chosenLanguage() ?? ofPage ?? firstLanguage();
  return start;
};
export const startLanguage = (): Language => start ?? chosenLanguage() ?? firstLanguage();
