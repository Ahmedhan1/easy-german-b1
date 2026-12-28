import { Check, ChevronLeft, ChevronRight, Package } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { GoTo } from "../lessons/parts";
import {
  type BookProgress,
  type Chapter,
  type ChapterProgress,
  chapterToGoOn,
  isPage,
  loadChapters,
  PAGES,
  type PageName,
  pageDone,
  withResult,
} from "./book";
import { ExercisesPage, GrammarPage } from "./grammar-pages";
import { GERMAN, Part } from "./parts";
import { StartPage, TextPage } from "./reading-pages";
import { SpeakPage } from "./speak-page";
import { BOOK_TEXTS } from "./texts";
import { WordsPage } from "./words-page";

interface LoadedBook {
  chapters: Chapter[];
  progress: BookProgress;
}
/** Null when the subscription has no C1. */
export async function loadBook({ access, lessons }: AppHost): Promise<LoadedBook | null> {
  if (!access.all && !access.levels?.includes("C1")) return null;
  const chapters = await loadChapters();
  await lessons.ready();
  return { chapters, progress: lessons.bookProgress() };
}

const titleIn = ({ ar, en }: Chapter, language: string) => ({ ar, en })[language] ?? "";

function LockedBook() {
  const texts = useTexts(BOOK_TEXTS);
  return (
    <>
      <ViewTitle>{texts.book}</ViewTitle>
      <AppCard>
        <p className="mt-0">{texts.locked}</p>
        <AppButton variant="gold" data-go="shop">
          <Package aria-hidden className="size-4.5" /> {texts.packages}
        </AppButton>
      </AppCard>
    </>
  );
}

function ChapterList({ chapters, progress }: LoadedBook) {
  const texts = useTexts(BOOK_TEXTS);
  const { language } = useLanguage();
  const current = chapterToGoOn(progress, chapters.length);
  const finished = chapters.filter((_, index) => progress[index + 1]?.done).length;
  return (
    <>
      <ViewTitle>{texts.book}</ViewTitle>
      <p className="text-muted">{texts.about}</p>
      <p>
        <b>{texts.finished(finished)}</b>
      </p>
      <div className="cb-l grid grid-cols-[repeat(auto-fill,minmax(min(100%,250px),1fr))] gap-3">
        {chapters.map((chapter, index) => {
          const number = index + 1;
          const meaning = titleIn(chapter, language);
          return (
            <button
              key={chapter.id + number}
              type="button"
              data-lgo={JSON.stringify(["book", number])}
              className={`flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-solid bg-white p-0 text-start text-[16px]/[1.6] text-ink hover:border-[#c6cfdd] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2f6feb] ${number === current ? "cur border-gold shadow-[0_0_0_2px_var(--color-gold)]" : "border-line"}`}
            >
              <img
                src={chapter.img}
                alt=""
                width={500}
                height={250}
                loading="lazy"
                className="h-[250px] w-full bg-[#eef2f8] object-cover"
              />
              <span className="block px-3 py-2.5">
                <small className="text-[13.6px] text-muted">
                  {progress[number]?.done && "✓ "}
                  {texts.chapter} {number}
                </small>
                <b lang="de" className={`block leading-[1.4] ${GERMAN}`}>
                  {chapter.t}
                </b>
                {meaning && <small className="text-[13.6px] text-muted">{meaning}</small>}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Tabs({ number, page, progress }: { number: number; page: PageName; progress: ChapterProgress | undefined }) {
  const texts = useTexts(BOOK_TEXTS);
  const bar = useRef<HTMLElement>(null);
  // six names are wider than a phone: the open one stands in the middle
  useEffect(() => {
    const open = bar.current?.querySelector<HTMLElement>("[aria-current]");
    if (!bar.current || !open) return;
    const distance = open.getBoundingClientRect().left - bar.current.getBoundingClientRect().left;
    bar.current.scrollLeft += distance - (bar.current.clientWidth - open.offsetWidth) / 2;
  }, []);
  return (
    <nav
      ref={bar}
      aria-label={`${texts.chapter} ${number}`}
      className="cb-t sticky top-0 z-20 flex gap-1.5 overflow-x-auto bg-[#f4f6fa] px-0.5 pt-1 pb-2.5 [scrollbar-width:thin]"
    >
      {PAGES.map((name) => {
        const done = pageDone(progress, name);
        const look =
          name === page
            ? "border-navy bg-navy text-white"
            : done
              ? "border-[#2f9e6a] bg-white text-[#1b6b45]"
              : "border-line bg-white text-ink";
        return (
          <button
            key={name}
            type="button"
            data-cbp={name}
            data-lgo={JSON.stringify(["book", number, name])}
            aria-current={name === page ? "page" : undefined}
            className={`inline-flex min-h-11 flex-none cursor-pointer items-center gap-1 rounded-full border border-solid px-3.5 py-2 text-[14px] font-semibold ${done ? "ok" : ""} ${look}`}
          >
            {done && <Check aria-hidden className="size-4" />} {texts.pages[name]}
          </button>
        );
      })}
    </nav>
  );
}

/** What is still open in the chapter, or the way to the next one. */
function ChapterEnd({
  number,
  count,
  progress,
}: {
  number: number;
  count: number;
  progress: ChapterProgress | undefined;
}) {
  const texts = useTexts(BOOK_TEXTS);
  const open = PAGES.filter((name) => !pageDone(progress, name));
  if (open.length) {
    return (
      <Part>
        <b>{texts.stillOpen}</b>
        <div className="mt-2 flex flex-wrap gap-2">
          {open.map((name) => (
            <GoTo key={name} to={["book", String(number), name]} variant="soft" arrow={false}>
              {texts.pages[name]}
            </GoTo>
          ))}
        </div>
      </Part>
    );
  }
  return (
    <Part className="border-[#2f9e6a] bg-[#f1fbf5]">
      <h3 className="mt-0 text-[17px] font-bold">🎉 {texts.done}</h3>
      <p>{texts.doneAbout}</p>
      <div className="flex flex-wrap gap-2">
        {number < count && <GoTo to={["book", String(number + 1)]}>{texts.nextChapter}</GoTo>}
        <GoTo to={["book"]} variant="soft" arrow={false}>
          {texts.allChapters}
        </GoTo>
      </div>
    </Part>
  );
}

function ChapterPage({
  host,
  book,
  number,
  chapter,
  page,
}: {
  host: AppHost;
  book: LoadedBook;
  number: number;
  chapter: Chapter;
  page: PageName;
}) {
  const texts = useTexts(BOOK_TEXTS);
  const { language } = useLanguage();
  const keeper = host.lessons;
  const [progress, setProgress] = useState(book.progress[number]);
  const latest = useRef(progress);
  const onScore = (score: number) => {
    latest.current = withResult(latest.current, page, score);
    setProgress(latest.current);
    keeper.keepChapter(number, latest.current);
  };
  // the first page has nothing to solve: it counts when it is opened
  const opened = useRef(false);
  useEffect(() => {
    if (page !== "start" || opened.current) return;
    opened.current = true;
    onScore(100);
  });

  const at = PAGES.indexOf(page);
  const before = PAGES[at - 1];
  const after = PAGES[at + 1];
  const meaning = titleIn(chapter, language);
  const props = { chapter, number, keeper, onScore };
  const [Back, Next] = language === "ar" ? [ChevronRight, ChevronLeft] : [ChevronLeft, ChevronRight];
  return (
    <>
      <header className="cb-h mb-3 flex items-center gap-3.5 overflow-hidden rounded-2xl bg-navy text-white max-[560px]:flex-col max-[560px]:items-stretch">
        <img
          src={chapter.img}
          alt=""
          width={560}
          height={280}
          className="min-h-[120px] w-[34%] max-w-[280px] self-stretch object-cover max-[560px]:h-[150px] max-[560px]:w-full max-[560px]:max-w-none"
        />
        <div className="min-w-0 flex-1 px-4 py-3.5">
          <small className="text-[13.6px] text-[#d9e1f5]">
            {texts.book} · {texts.chapter} {number}
          </small>
          <h2
            lang="de"
            className={`my-1 text-[clamp(19px,4.6vw,26px)] leading-[1.35] text-white hyphens-auto wrap-break-word ${GERMAN}`}
          >
            {chapter.t}
          </h2>
          {meaning && <small className="text-[13.6px] text-[#d9e1f5]">{meaning}</small>}
        </div>
      </header>
      <Tabs number={number} page={page} progress={progress} />
      <div id="cbB">
        {page === "start" && <StartPage {...props} />}
        {page === "text" && <TextPage {...props} />}
        {page === "words" && <WordsPage {...props} />}
        {page === "gram" && <GrammarPage {...props} />}
        {page === "ex" && <ExercisesPage {...props} />}
        {page === "speak" && (
          <>
            <SpeakPage {...props} account={host.user.id} />
            <div id="cbEnd">
              <ChapterEnd number={number} count={book.chapters.length} progress={progress} />
            </div>
          </>
        )}
      </div>
      <div className="mt-4.5 mb-6.5 flex flex-wrap justify-between gap-2 max-[560px]:*:flex-auto">
        {before ? (
          <GoTo to={["book", String(number), before]} variant="soft" arrow={false}>
            <Back aria-hidden className="size-4 flex-none" /> {texts.pages[before]}
          </GoTo>
        ) : (
          <GoTo to={["book"]} variant="soft" arrow={false}>
            {texts.allChapters}
          </GoTo>
        )}
        {after && (
          <GoTo id="cbNext" to={["book", String(number), after]} arrow={false}>
            {texts.next}: {texts.pages[after]} <Next aria-hidden className="size-4 flex-none" />
          </GoTo>
        )}
      </div>
    </>
  );
}

/** The interactive C1 book: the list of its chapters, or one page of a chapter. */
export function BookPage({
  host,
  loaded,
  place: [wanted, page],
}: {
  host: AppHost;
  loaded: LoadedBook | null;
  place: (string | undefined)[];
}) {
  if (!loaded) return <LockedBook />;
  const number = Number.parseInt(String(wanted), 10) || 0;
  const chapter = loaded.chapters[number - 1];
  if (!chapter) return <ChapterList {...loaded} />;
  return (
    <ChapterPage host={host} book={loaded} number={number} chapter={chapter} page={isPage(page) ? page : "start"} />
  );
}
