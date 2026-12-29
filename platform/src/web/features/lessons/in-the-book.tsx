import { BookOpen, Check, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { AppCard, CardTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import type { ChapterLink } from "./lessons";

const TEXTS = {
  ar: {
    title: "نفس القاعدة في كتابك",
    about: "شاهدها في مشهد حقيقي ثم حلّ تمارينها في الكتاب.",
    chapter: "الفصل",
    opens: (day: number) => `يُفتح في اليوم ${day}`,
  },
  en: {
    title: "The same grammar in your book",
    about: "See it in a real scene, then do its exercises in the book.",
    chapter: "Chapter",
    opens: (day: number) => `opens on day ${day}`,
  },
  de: {
    title: "Dieselbe Grammatik in deinem Buch",
    about: "Sieh sie in einer echten Szene und mach die Übungen im Buch.",
    chapter: "Kapitel",
    opens: (day: number) => `öffnet an Tag ${day}`,
  },
};

const ROW = "flex min-h-[60px] items-center gap-3 rounded-[14px] border border-solid border-line px-3.5 py-3";

/** The chapters of the interactive books about a grammar topic. With a plan of the day, one of a later day stays closed. */
export function InTheBook({ chapters }: { chapters: ChapterLink[] }) {
  const texts = useTexts(TEXTS);
  const Arrow = useLanguage().language === "ar" ? ChevronLeft : ChevronRight;
  return (
    <AppCard id="gBook" className="mt-3 border-s-4 border-s-gold">
      <CardTitle>
        <BookOpen aria-hidden className="size-[18px] flex-none" /> {texts.title}
      </CardTitle>
      <p className="mt-0 text-muted">{texts.about}</p>
      <div className="gbk mt-3 grid gap-2.5">
        {chapters.map(({ title, code, chapter, href, place, isDone, opensOn }) => {
          const label = (
            <span className="min-w-0 flex-1 leading-normal">
              <bdi lang="de" className="block font-bold wrap-anywhere">
                {title}
              </bdi>
              <small className="block text-[14px] text-muted">
                <bdi>{code}</bdi> · {texts.chapter}&nbsp;{chapter}
                {opensOn !== undefined && ` · ${texts.opens(opensOn)}`}
              </small>
            </span>
          );
          const key = `${code}/${chapter}`;
          return opensOn === undefined ? (
            <a
              key={key}
              href={href}
              data-lgo={place && JSON.stringify(place)}
              className={`${ROW} bg-white text-navy no-underline hover:border-gold`}
            >
              {label}
              {isDone ? <Check aria-hidden className="size-4 flex-none" /> : <Arrow aria-hidden className="size-4" />}
            </a>
          ) : (
            <div key={key} className={`${ROW} bg-[#f5f7fb] text-muted`}>
              {label}
              <Lock aria-hidden className="size-4 flex-none" />
            </div>
          );
        })}
      </div>
    </AppCard>
  );
}
