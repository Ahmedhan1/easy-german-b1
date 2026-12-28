import type { Language } from "../../shared/languages";
import type { SiteConfig } from "../lib/site-config";

/** The numbers in the page data for search engines, shown until the settings have arrived. */
export const PUBLISHED: SiteConfig = {
  phones: {
    sales: [{ number: "01011876425", whatsapp: true }],
    support: [{ number: "01228275295", whatsapp: true }],
  },
};

export const pageLanguage = () => document.documentElement.dataset.forceLang as Language;

const addressIn = (language: Language) => {
  const link = document.querySelector<HTMLLinkElement>(`link[rel=alternate][hreflang="${language}"]`);
  return link && new URL(link.href).pathname;
};
/** The same page in another language. German readers get the English one where there is no German one. */
export const twinOf = (page: Language, language: Language): string | null =>
  addressIn(language) ?? (language === "de" && page === "ar" ? addressIn("en") : null);
