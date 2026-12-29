import type { Language } from "../../shared/languages";

/** What the page has asked for before the script of the app was there (early.ts). */
interface EarlyRequest {
  language: Language;
  answer: Promise<Response>;
}
declare global {
  interface Window {
    __me?: EarlyRequest | undefined;
  }
}

/** The account together with what its first page needs, on the first visit of a day also the settings and the count of the visit. */
export const accountPath = (language: Language, wantsConfig: boolean, visit: boolean) =>
  `/api/me?pre=1&l=${language}${wantsConfig ? "&c=1" : ""}${visit ? "&v=1" : ""}`;
