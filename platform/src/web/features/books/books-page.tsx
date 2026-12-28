import { AppButton, AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { inBooks } from "./books";
import { CurrentBookCard } from "./current-book";
import type { LoadedBooks } from "./load-books";
import { AllBooks, type ShelfLinks } from "./shelf";
import { BOOK_TEXTS } from "./texts";
import { WeekOfBooks } from "./week-of-books";

const Packages = () => (
  <AppButton variant="gold" data-go="shop">
    {useTexts(BOOK_TEXTS).packages}
  </AppButton>
);

const ownLinks = (language: string): ShelfLinks => ({
  book: (band, name) => (
    <a href={inBooks(`/band${band}/`)} className={appButton("soft")}>
      {name}
    </a>
  ),
  c1: (name) => (
    <AppButton variant="soft" data-lgo='["book"]'>
      {name}
    </AppButton>
  ),
  kids: (name) => (
    <AppButton variant="soft" data-go="kids">
      {name}
    </AppButton>
  ),
  pdf: (band) => `/api/me/book-pdf?band=${band}&lang=${language}`,
  publisher: inBooks,
});

/** Every book of the account's levels: this week's chapters first, then the interactive books and the same ones as PDF. */
export function BooksPage({ loaded: { library, level, weeks, current, inApp } }: { loaded: LoadedBooks }) {
  const texts = useTexts(BOOK_TEXTS);
  const { language } = useLanguage();
  const hasBooks = library.books.length > 0 || library.kids || library.levels.includes("C1");
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      {weeks ? (
        <>
          <WeekOfBooks plan={weeks} />
          <h3 className="mt-[22px] mb-0">{texts.week.shelf}</h3>
          <p className="mt-0.5 mb-2 text-muted">{texts.week.shelfText}</p>
        </>
      ) : (
        <p className="text-muted">{texts.intro}</p>
      )}
      {current && <CurrentBookCard current={current} />}
      {library.trial && (
        <AppCard className="mb-2.5">
          <p className="mt-0 mb-2.5">{texts.trial}</p>
          <Packages />
        </AppCard>
      )}
      {hasBooks ? (
        <>
          <AllBooks
            library={library}
            c1Done={inApp?.done ?? 0}
            start={weeks ? (level ?? "") : ""}
            links={ownLinks(language)}
          />
          <AppCard>
            <CardTitle>{texts.how}</CardTitle>
            <ol className="m-0 ps-5 leading-[1.9]">
              {texts.howSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </AppCard>
        </>
      ) : (
        <AppCard>
          <p className="mt-0">{texts.none}</p>
          <Packages />
        </AppCard>
      )}
    </>
  );
}
