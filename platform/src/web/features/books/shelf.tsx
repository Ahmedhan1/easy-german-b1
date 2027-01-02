import { BookOpen, Play } from "lucide-react";
import { type ReactNode, useState } from "react";
import { AppButton, appButton } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { type Library, publisherCover } from "./books";
import { Bar } from "./current-book";
import { BOOK_TEXTS } from "./texts";

/** How the books are opened: by the student with their own account, by the team with a preview. */
export interface ShelfLinks {
  book: (band: number, name: ReactNode) => ReactNode;
  c1: (name: ReactNode) => ReactNode;
  kids: (name: ReactNode) => ReactNode;
  pdf: (band: number) => string;
  /** Without it the publishers' books are left out. */
  publisher?: (address: string) => string;
}

/** The printed C1 books, which are plain files. */
const C1_BOOKS = [
  { title: "Arbeit, Stadt & Gesellschaft", file: "c1-1", chapters: 6 },
  { title: "Umwelt, Gesundheit & Bildung", file: "c1-2", chapters: 6 },
  { title: "Zusammenleben, Mobilität & Lernen", file: "c1-3", chapters: 4 },
];
const C1_CHAPTERS = 16;
const KIDS_EDITIONS = ["", "-en", "-de"];
const KIDS = "kids";

function BookCard({
  cover,
  code,
  title,
  details,
  progress,
  children,
}: {
  cover: string;
  code: string;
  title: ReactNode;
  details?: string;
  progress?: { done: number; all: number };
  children: ReactNode;
}) {
  return (
    <li className="mb flex gap-3.5 rounded-[14px] bg-white p-3">
      <img
        src={cover}
        alt=""
        loading="lazy"
        width={84}
        height={119}
        className="h-[119px] w-[84px] flex-none rounded-md bg-[#eef1f7] object-cover shadow-[0_4px_12px_rgb(20_30_60/.18)]"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span>
          <Pill>
            <German>{code}</German>
          </Pill>
        </span>
        <b className="leading-[1.35]">{title}</b>
        {details && <small className="text-muted">{details}</small>}
        {progress && <Bar value={progress.done} max={progress.all} label={details ?? code} />}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1.5">{children}</div>
      </div>
    </li>
  );
}

const Shelf = ({ children }: { children: ReactNode }) => (
  <ul className="mt-2.5 mb-6 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3.5 p-0">
    {children}
  </ul>
);

const File = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener" className={appButton("soft")}>
    <BookOpen aria-hidden className="size-4" /> {children}
  </a>
);
const Interactive = () => (
  <>
    <Play aria-hidden className="size-4" /> {useTexts(BOOK_TEXTS).interactive}
  </>
);

function BooksOfLevel({ library, level, links }: { library: Library; level: string; links: ShelfLinks }) {
  const texts = useTexts(BOOK_TEXTS);
  return library.books
    .filter((book) => book.level === level)
    .map(({ band, code, title, ch: chapters, done, pdf, pages, mb }) => (
      <BookCard
        key={band}
        cover={`/shop/img/c${band}.webp`}
        code={code}
        title={<German>{title}</German>}
        details={[done ? texts.chaptersDone(done, chapters) : texts.chapters(chapters), pages && texts.pages(pages)]
          .filter(Boolean)
          .join(" · ")}
        progress={{ done, all: chapters }}
      >
        {links.book(band, <Interactive />)}
        {pdf ? (
          <File href={links.pdf(band)}>
            {texts.pdf}
            {mb ? ` · ${mb} MB` : ""}
          </File>
        ) : (
          !library.trial && <small>{texts.soon}</small>
        )}
      </BookCard>
    ));
}

function C1Books({ done, links }: { done: number; links: ShelfLinks }) {
  const texts = useTexts(BOOK_TEXTS);
  return (
    <>
      <BookCard
        cover="/learn/img/books/c1-1.webp"
        code="C1"
        title={texts.c1Book}
        details={done ? texts.chaptersDone(done, C1_CHAPTERS) : texts.chapters(C1_CHAPTERS)}
        progress={{ done, all: C1_CHAPTERS }}
      >
        {links.c1(<Interactive />)}
      </BookCard>
      {C1_BOOKS.map(({ title, file, chapters }, index) => (
        <BookCard
          key={file}
          cover={`/learn/img/books/${file}.webp`}
          code={`C1.${index + 1}`}
          title={<German>{title}</German>}
          details={texts.chapters(chapters)}
        >
          <File href={`/learn/lv/C1/book-${file}.pdf`}>{texts.pdf}</File>
        </BookCard>
      ))}
    </>
  );
}

function PublishersBooks({ library, level, links }: { library: Library; level: string; links: ShelfLinks }) {
  const texts = useTexts(BOOK_TEXTS);
  const books = library.pubs.filter((book) => book.level === level);
  if (!books.length || !links.publisher) return null;
  return (
    <>
      <h4 className="m-0">
        {texts.publishers} · {level}
      </h4>
      <p className="mt-0.5 mb-0 text-[13.6px] text-muted">{texts.publishersText}</p>
      <Shelf>
        {books.map(({ code, title, pub, to }) => (
          <BookCard key={code} cover={publisherCover(code)} code={pub} title={<German>{title}</German>}>
            <a href={links.publisher?.(to)} className={appButton("soft")}>
              <BookOpen aria-hidden className="size-4" /> {texts.open}
            </a>
          </BookCard>
        ))}
      </Shelf>
    </>
  );
}

function KidsBooks({ links }: { links: ShelfLinks }) {
  const texts = useTexts(BOOK_TEXTS);
  return (
    <Shelf>
      <BookCard cover="/learn/img/kids/k1-hallo.webp" code="Kinder" title={texts.kidsBook}>
        {links.kids(<Interactive />)}
      </BookCard>
      {["A1", "A2"].map((level, index) => (
        <BookCard
          key={level}
          cover={`/learn/img/books/kids-${level.toLowerCase()}.webp`}
          code={`Kinder ${level}`}
          title={<German>Deutsch mit Lina und Omar {index + 1}</German>}
        >
          {KIDS_EDITIONS.map((edition, number) => (
            <File key={edition} href={`/learn/lv/paid/kids-${level.toLowerCase()}${edition}.pdf`}>
              {texts.editions[number]}
            </File>
          ))}
        </BookCard>
      ))}
    </Shelf>
  );
}

const Heading = ({ children }: { children: ReactNode }) => <h3 className="mt-3.5 mb-0">{children}</h3>;

/** Every book by level: the interactive ones, the same as PDF, the publishers' and the children's. */
export function AllBooks({
  library,
  c1Done,
  start,
  links,
}: {
  library: Library;
  c1Done: number;
  /** The level shown first; empty for all. */
  start: string;
  links: ShelfLinks;
}) {
  const texts = useTexts(BOOK_TEXTS);
  const levels = [...new Set(library.books.map(({ level }) => level))];
  if (library.levels.includes("C1") && !library.trial) levels.push("C1");
  const sections = [...levels.map((level) => [level, level]), ...(library.kids ? [[KIDS, texts.kids]] : [])];
  const [shown, show] = useState(sections.some(([name]) => name === start) ? start : "");
  return (
    <>
      {sections.length > 1 && (
        // biome-ignore lint/a11y/useSemanticElements: a fieldset would bring a frame of its own; these buttons only filter
        <div role="group" className="flex gap-2 overflow-x-auto px-0 pt-0.5 pb-2">
          {[["", texts.allLevels], ...sections].map(([name = "", label]) => (
            <AppButton
              key={name}
              variant={name === shown ? "navy" : "soft"}
              data-mbf={name}
              aria-pressed={name === shown}
              onClick={() => show(name)}
            >
              {label}
            </AppButton>
          ))}
        </div>
      )}
      {levels.map((level) => (
        <section key={level} data-mbs={level} hidden={shown !== "" && shown !== level}>
          <Heading>{level}</Heading>
          <Shelf>
            {level === "C1" ? (
              <C1Books done={c1Done} links={links} />
            ) : (
              <BooksOfLevel library={library} level={level} links={links} />
            )}
          </Shelf>
          <PublishersBooks library={library} level={level} links={links} />
        </section>
      ))}
      {library.kids && (
        <section data-mbs={KIDS} hidden={shown !== "" && shown !== KIDS}>
          <Heading>{texts.kids}</Heading>
          <p className="mt-0.5 mb-0 text-muted">{texts.kidsText}</p>
          <KidsBooks links={links} />
        </section>
      )}
    </>
  );
}
