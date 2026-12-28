import { useEffect } from "react";
import { useTexts } from "../lib/language";
import { usePageReady } from "../lib/page-ready";
import { buttonClass } from "./button";

const TEXTS = {
  ar: {
    title: "هذه الصفحة غير موجودة",
    text: "يمكن الرابط اتكتب خطأ أو الصفحة اتنقلت. ابدأ من الصفحة الرئيسية أو خذ اختبار المستوى المجاني.",
    home: "الصفحة الرئيسية",
    test: "اختبار المستوى",
  },
  en: {
    title: "This page doesn't exist",
    text: "The link may be mistyped or the page has moved. Start from the home page or take the free placement test.",
    home: "Home page",
    test: "Placement test",
  },
  de: {
    title: "Diese Seite gibt es nicht",
    text: "Der Link ist vielleicht falsch oder die Seite wurde verschoben. Starte auf der Startseite oder mach den kostenlosen Einstufungstest.",
    home: "Startseite",
    test: "Einstufungstest",
  },
};

export function NotFound() {
  const texts = useTexts(TEXTS);
  usePageReady();
  useEffect(() => {
    document.title = `${texts.title} – dabei Deutsch`;
  }, [texts]);
  return (
    <div className="mx-auto max-w-[640px] px-[18px] pt-20 pb-[100px] text-center">
      <p className="font-latin text-[120px]/none font-extrabold tracking-[-4px] text-[#a87800]">404</p>
      <h1 className="mt-[18px] mb-2 text-[34px]/[1.25] font-bold text-balance">{texts.title}</h1>
      <p className="text-lg text-muted">{texts.text}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a href="/" className={buttonClass({ variant: "gold" })}>
          {texts.home}
        </a>
        <a href="/test/" className={buttonClass({ variant: "soft" })}>
          {texts.test}
        </a>
      </div>
    </div>
  );
}
