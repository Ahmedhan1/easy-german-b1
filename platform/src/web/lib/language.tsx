import { createContext, type ReactNode, use, useEffect, useLayoutEffect, useState } from "react";
import { LANGUAGES, type Language, type Localized } from "../../shared/languages";
import { chosenLanguage, STORAGE_KEY, startLanguage } from "./first-language";

export type { Language, Localized };

function store(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // private mode: the choice lasts for this page only
  }
}

function initialLanguage(): Language {
  const chosen = chosenLanguage();
  if (chosen) store(chosen);
  return startLanguage();
}

interface LanguageValue {
  /** The language of the page. */
  language: Language;
  /** What the visitor chose; another one only where a page is written in one language. Links lead to pages in it. */
  preferred: Language;
  setLanguage: (language: Language) => void;
  /** The text of an editable setting ({ar, en, de}) in the current language, or in another one when it is missing. */
  localize: (value: Localized | undefined) => string;
}

const LanguageContext = createContext<LanguageValue | null>(null);

interface LanguageProviderProps {
  /** For pages written in one language, whatever the visitor chose for the others. */
  only?: Language;
  /** Another language is another page there. */
  leaveFor?: (language: Language) => void;
  children: ReactNode;
}
export function LanguageProvider({ only, leaveFor, children }: LanguageProviderProps) {
  const [chosen, select] = useState(initialLanguage);
  const language = only ?? chosen;
  // not at once: the first view has to be the one in the HTML
  const [preferred, setPreferred] = useState(language);
  useLayoutEffect(() => setPreferred(chosen), [chosen]);
  // a page that comes back from the memory of the browser may be older than the last choice
  useEffect(() => {
    const onShow = ({ persisted }: PageTransitionEvent) => {
      if (persisted && (chosenLanguage() ?? chosen) !== chosen) location.reload();
    };
    addEventListener("pageshow", onShow);
    return () => removeEventListener("pageshow", onShow);
  }, [chosen]);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);
  const value: LanguageValue = {
    language,
    preferred,
    setLanguage: (next) => {
      store(next);
      if (leaveFor && next !== only) return leaveFor(next);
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

export const HAS_ENGLISH_VERSION =
  /^\/(ausbildung-germany|courses\/(a1|a2|b1|b2|c1)|german-for-kids|grammar(\/[a-z0-9-]+)?|exam(\/[a-z0-9-]+)?|about|german-online-gulf|german-placement-test|german-family-reunion|german-for-nursing|german-for-work|german-online-egypt|goethe-telc|train-to-hire|guide\/[a-z-]+|learn-german-from-zero|aussprache)\/?$/;

/** Pages written in one language: English and German readers get the English version. */
export const localizedPath = (path: string, language: Language): string =>
  language !== "ar" && HAS_ENGLISH_VERSION.test(path) ? `/en${path}` : path;
