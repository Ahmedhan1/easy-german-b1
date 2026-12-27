import { BookOpen, Check, LibraryBig, Minus, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { AppCard, appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { type BookWeeks, inBooks, type PlannedChapter } from "./books";
import { BOOK_TEXTS } from "./texts";

function Chapter({ chapter, isToday }: { chapter: PlannedChapter; isToday: boolean }) {
  const texts = useTexts(BOOK_TEXTS).week;
  const { language } = useLanguage();
  const { day, s: about, t: title, go: place, u: address, k: kind, isDone } = chapter;
  const Icon = isDone ? Check : kind === "kb" ? BookOpen : LibraryBig;
  const book = address ? new URL(address) : undefined;
  return (
    <li className="flex items-center gap-2.5 border-0 border-t border-solid border-line py-2.5 first:border-t-0">
      <span
        className={`grid size-[34px] flex-none place-items-center rounded-full ${isDone ? "bg-[#146340] text-white" : "bg-[#e3f2ea] text-[#146340]"}`}
      >
        <Icon aria-hidden className="size-[18px]" />
      </span>
      <div className="min-w-0 flex-1 leading-[1.6] wrap-anywhere">
        <small className="block text-[14px] text-muted">
          {texts.day} {day}
          {isToday && (
            <>
              {" · "}
              <b>{texts.today}</b>
            </>
          )}
          {" · "}
          {about}
        </small>
        <b>
          <German>{title}</German>
        </b>
      </div>
      <a
        href={place ? `#${place.join("/")}` : book && `${inBooks(book.pathname + book.hash)}&lang=${language}`}
        data-lgo={place && JSON.stringify(place)}
        className={appButton(isToday && !isDone ? "gold" : "soft")}
      >
        {texts.open}
      </a>
    </li>
  );
}

const Fold = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <details className="group/fold">
    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-bold">
      <Plus aria-hidden className="size-4 group-open/fold:hidden" />
      <Minus aria-hidden className="hidden size-4 group-open/fold:block" />
      {title}
    </summary>
    {children}
  </details>
);

/** Which book, which chapter, when: this week first, every other week folded. */
export function WeekOfBooks({ plan: { week, today, weeks } }: { plan: BookWeeks }) {
  const texts = useTexts(BOOK_TEXTS).week;
  const list = (chapters: PlannedChapter[]) => (
    <ol className="m-0 list-none p-0">
      {chapters.map((chapter) => (
        <Chapter key={`${chapter.day} ${chapter.t}`} chapter={chapter} isToday={chapter.day === today} />
      ))}
    </ol>
  );
  const thisWeek = weeks.find(([number]) => number === week)?.[1];
  return (
    <AppCard id="bkWeek" className="my-2.5">
      <h3 className="mt-0 mb-2 flex flex-wrap items-center gap-2 text-[17px] font-bold">
        {texts.title}
        <Pill>
          {texts.week} {week}
        </Pill>
      </h3>
      <p className="mt-0 text-muted">{texts.text}</p>
      {thisWeek ? list(thisWeek) : <p>{texts.none}</p>}
      <Fold title={texts.all}>
        <div className="ms-3">
          {weeks.map(([number, chapters]) => (
            <Fold
              key={number}
              title={
                <>
                  {texts.week} {number}
                  {chapters.every(({ isDone }) => isDone) && <Check aria-hidden className="size-4 text-success" />}
                </>
              }
            >
              {list(chapters)}
            </Fold>
          ))}
        </div>
      </Fold>
    </AppCard>
  );
}
