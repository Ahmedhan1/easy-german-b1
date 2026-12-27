import { createContext, type ReactNode, use, useLayoutEffect, useState } from "react";

export const LANGUAGES = ["ar", "en", "de"] as const;
export type Language = (typeof LANGUAGES)[number];
export type Localized = Partial<Record<Language, string>> | string;

const STORAGE_KEY = "dd_lang";
const CRAWLER =
  /bot|crawl|spider|slurp|inspectiontool|google-extended|externalhit|chatgpt-user|claude-user|perplexity-user/i;

export const isCrawler = CRAWLER.test(navigator.userAgent);

const isLanguage = (value: unknown): value is Language => LANGUAGES.includes(value as Language);

function stored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function store(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // private mode: the choice lasts for this page only
  }
}

/** `?lang=`, then the visitor's earlier choice, then the market the server recognised, then the browser. */
function initialLanguage(): Language {
  const chosen = [new URLSearchParams(location.search).get("lang"), stored()].find(isLanguage);
  if (chosen) {
    store(chosen);
    return chosen;
  }
  const market = document.documentElement.dataset.marketLang;
  if (isCrawler) return "ar";
  if (isLanguage(market)) return market;
  return navigator.language.startsWith("de") ? "de" : "ar";
}

interface LanguageValue {
  language: Language;
  setLanguage: (language: Language) => void;
  /** The text of an editable setting ({ar, en, de}) in the current language, or in another one when it is missing. */
  localize: (value: Localized | undefined) => string;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, select] = useState(initialLanguage);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);
  const value: LanguageValue = {
    language,
    setLanguage: (next) => {
      store(next);
      select(next);
      const url = new URL(location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        history.replaceState(history.state, "", url);
      }
    },
    localize: (text) => {
      if (typeof text !== "object") return text ?? "";
      return [language, ...LANGUAGES].map((key) => text[key]).find(Boolean) ?? "";
    },
  };
  return <LanguageContext value={value}>{children}</LanguageContext>;
}

export function useLanguage(): LanguageValue {
  const value = use(LanguageContext);
  if (!value) throw new Error("useLanguage needs a LanguageProvider");
  return value;
}

/** Picks the texts of a component for the current language. */
export const useTexts = <T,>(texts: Record<Language, T>): T => texts[useLanguage().language];

const HAS_ENGLISH_VERSION =
  /^\/(ausbildung-germany|courses\/(a1|a2|b1|b2|c1)|german-for-kids|grammar(\/[a-z0-9-]+)?|exam(\/[a-z0-9-]+)?|about|german-online-gulf|german-placement-test|german-family-reunion|german-for-nursing|german-for-work|german-online-egypt|goethe-telc|train-to-hire|guide\/[a-z-]+|learn-german-from-zero|aussprache)\/?$/;

/** Pages written in one language: English and German readers get the English version. */
export const localizedPath = (path: string, language: Language): string =>
  language !== "ar" && HAS_ENGLISH_VERSION.test(path) ? `/en${path}` : path;
