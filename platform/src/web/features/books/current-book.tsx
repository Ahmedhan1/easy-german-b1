import { BookOpen } from "lucide-react";
import { useEffect, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { German } from "../student/parts";
import type { CurrentBook } from "./books";
import { loadCurrentBook, studyLevel } from "./load-books";
import { BOOK_TEXTS } from "./texts";

type Open = CurrentBook["book"];

/** Leads into a book: to the book site, or to a place of the app. */
const placeOf = ({ href, place }: Open) => ({ href, "data-lgo": place && JSON.stringify(place) });

function BookName({ book: { code, title, chapter } }: { book: Open }) {
  const texts = useTexts(BOOK_TEXTS).current;
  if (!chapter) return <German>{title}</German>;
  return (
    <>
      <German>{code}</German> · {texts.chapter} {chapter.number}
    </>
  );
}

export const Bar = ({ value, max, label }: { value: number; max: number; label: string }) => (
  <progress
    value={value}
    max={max}
    aria-label={label}
    className="block h-1.5 w-full appearance-none overflow-hidden rounded-full border-0 bg-[#e9ecf4] [&::-moz-progress-bar]:bg-gold [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-gold"
  />
);

/** The student's book: its cover, the chapter, the progress and one button; below it the other books of the level. */
export function CurrentBookCard({
  current,
  shelfLevel,
  linkToAll,
}: {
  current: CurrentBook;
  /** Shows the other books of this level. */
  shelfLevel?: string;
  linkToAll?: boolean;
}) {
  const { current: texts, chaptersDone } = useTexts(BOOK_TEXTS);
  const { book, isNew, done, chapters, others, shelf } = current;
  return (
    <AppCard id="contC" aria-label={texts.label} className="my-3.5">
      <div className="flex items-start gap-4 max-[521px]:gap-3">
        <a {...placeOf(book)} tabIndex={-1}>
          <img
            src={book.cover}
            alt={book.title}
            width={112}
            height={159}
            decoding="async"
            className="block h-[159px] w-28 rounded-lg bg-[#e9ecf4] object-cover shadow-[0_8px_22px_rgb(20_30_60/.25)] max-[521px]:h-[131px] max-[521px]:w-[92px]"
          />
        </a>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-[14px] font-bold text-[#8a5a00]">
            <BookOpen aria-hidden className="size-[18px]" /> {texts.label}
          </span>
          <h3 className="m-0 text-[20px]/[1.4] text-[#1d3f94] max-[521px]:text-[18px]">
            <BookName book={book} />
          </h3>
          {book.chapter && (
            <span className="font-semibold text-[#1d3f94] wrap-anywhere">
              <German>{book.chapter.title}</German>
            </span>
          )}
          {isNew ? (
            <span className="text-[13.6px] text-muted">{texts.fresh}</span>
          ) : (
            <>
              {chapters > 0 && <Bar value={done} max={chapters} label={chaptersDone(done, chapters)} />}
              <small className="text-[13.6px] text-muted">
                {chapters ? chaptersDone(done, chapters) : done ? texts.exercises(done) : texts.unit}
              </small>
            </>
          )}
          <div className="mt-1 flex flex-wrap gap-2 max-[521px]:*:flex-auto">
            <a {...placeOf(book)} className={`btn gold ${appButton("gold")}`}>
              {isNew ? texts.start : texts.goOn}
            </a>
            {linkToAll && (
              <AppButton variant="soft" data-go="mybooks">
                {texts.all}
              </AppButton>
            )}
          </div>
          {others.map((other) => (
            <a
              key={other.href}
              {...placeOf(other)}
              className="pill inline-flex min-h-8 items-center gap-1 self-start rounded-md bg-[#eceff5] px-2 py-0.5 text-[13px] font-semibold text-navy no-underline"
            >
              <BookName book={other} />
            </a>
          ))}
        </div>
      </div>
      {shelfLevel && shelf.length > 0 && (
        <>
          <p className="mt-3.5 mb-1 text-[13.6px] text-muted">
            <b>{texts.more(shelfLevel)}</b>
          </p>
          <div className="mt-1.5 flex gap-2.5 overflow-x-auto px-0.5 pt-1 pb-1.5 [scrollbar-width:thin]">
            {shelf.map((other) => (
              <a
                key={other.href}
                {...placeOf(other)}
                className="w-[84px] flex-none text-center text-[12px]/[1.35] wrap-break-word hyphens-auto text-inherit no-underline"
              >
                <img
                  src={other.cover}
                  alt=""
                  width={76}
                  height={108}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto mb-[5px] block h-[108px] w-[76px] rounded-md bg-[#e9ecf4] object-cover shadow-[0_3px_9px_rgb(20_30_60/.18)]"
                />
                {other.code && <b className="block font-latin">{other.code}</b>}
                <span lang="de" className="font-latin">
                  {other.title}
                </span>
              </a>
            ))}
          </div>
        </>
      )}
    </AppCard>
  );
}

/** The same card on the start page; its place is kept while it loads. */
export function MyCurrentBook({ host }: { host: AppHost }) {
  const [current, setCurrent] = useState<CurrentBook | null>();
  const isTrial = !host.subscribed;
  const level = isTrial ? "A1" : studyLevel(host);
  useEffect(() => {
    void loadCurrentBook(host, level, isTrial).then(setCurrent, () => setCurrent(null));
  }, [host, level, isTrial]);
  return (
    <div id="bookHero">
      {current ? (
        <CurrentBookCard current={current} shelfLevel={isTrial ? undefined : level} linkToAll />
      ) : (
        current === undefined && <span className="skel my-3.5 block min-h-[300px]" />
      )}
    </div>
  );
}
