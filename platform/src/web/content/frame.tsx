import { Globe } from "lucide-react";
import { type ReactNode, StrictMode, useEffect } from "react";
import type { Language } from "../../shared/languages";
import { OfferBar } from "../components/offer-bar";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { HAS_ENGLISH_VERSION, LanguageProvider, useLanguage } from "../lib/language";
import { SiteConfigProvider } from "../lib/site-config";
import { PUBLISHED, twinOf } from "./pages";

const OTHER_LANGUAGE = {
  en: {
    note: "This page is in Arabic.",
    home: "Open the English site →",
    summary: "Read the English summary ↓",
  },
  de: {
    note: "Diese Seite ist auf Arabisch.",
    home: "Zur deutschen Website →",
    summary: "Englische Zusammenfassung lesen ↓",
  },
};
/** Only for a page that does not exist in the language of the visitor. */
function LanguageNote() {
  const { language, preferred } = useLanguage();
  if (language !== "ar" || preferred === "ar" || twinOf(language, preferred)) return null;
  const texts = OTHER_LANGUAGE[preferred];
  const hasSummary = document.getElementById("english") !== null;
  return (
    <div
      dir="ltr"
      lang={preferred}
      className="flex flex-wrap items-center justify-center gap-2 border-b border-[#dce3fb] bg-[#eef2ff] px-4 py-2.25 text-[14.5px] font-medium text-[#27306b]"
    >
      <Globe aria-hidden className="size-4.5" />
      <span>{texts.note}</span>
      <a href={hasSummary ? "#english" : "/"} className="inline-flex items-center font-bold underline max-sm:min-h-11">
        {hasSummary ? texts.summary : texts.home}
      </a>
    </div>
  );
}

/** The links in the text itself lead to the English pages where there are some. */
function useLinksInOwnLanguage() {
  const { language, preferred } = useLanguage();
  useEffect(() => {
    if (language !== "ar" || preferred === "ar") return;
    for (const link of document.querySelectorAll<HTMLAnchorElement>('#main a[href^="/"]')) {
      const { pathname, hash } = new URL(link.href);
      if (!HAS_ENGLISH_VERSION.test(pathname)) continue;
      link.href = `/en${pathname.replace(/\/?$/, "/")}${hash}`;
      link.hreflang = "en";
    }
  }, [language, preferred]);
}

interface FrameProps {
  page: Language;
  /** Settings of the last hours will do. */
  isWithoutPrices?: boolean;
  children: ReactNode;
}
export function Frame({ page, isWithoutPrices = true, children }: FrameProps) {
  const leaveFor = (language: Language) => location.assign(twinOf(page, language) ?? "/");
  return (
    <StrictMode>
      <LanguageProvider only={page} leaveFor={leaveFor}>
        <SiteConfigProvider isWithoutPrices={isWithoutPrices}>{children}</SiteConfigProvider>
      </LanguageProvider>
    </StrictMode>
  );
}
function Top() {
  useLinksInOwnLanguage();
  return (
    <>
      <OfferBar />
      <SiteHeader />
      <LanguageNote />
    </>
  );
}

/** What stands above and below an article. The article itself is HTML and never drawn by a script. */
export const PageTop = ({ page }: { page: Language }) => (
  <Frame page={page}>
    <Top />
  </Frame>
);
export const PageBottom = ({ page }: { page: Language }) => (
  <Frame page={page}>
    <SiteFooter start={PUBLISHED} />
  </Frame>
);
