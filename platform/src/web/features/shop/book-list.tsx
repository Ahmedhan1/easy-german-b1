import { Check, ShoppingCart } from "lucide-react";
import type { Book, Bundle, Catalog } from "../../../shop/types";
import { Button } from "../../components/button";
import { useLanguage, useTexts } from "../../lib/language";
import { arabicCount } from "../../lib/plural";
import { type CartItem, inCart, inCartBundle } from "./cart";
import { Cover } from "./cover";
import { CATALOG_TEXTS } from "./texts-catalog";

export const LEVELS = ["A1", "A2", "B1", "B2"];
const BEST = { ar: "الأوفر", en: "Best value", de: "Bestes Angebot" };
const TAG = "rounded-full px-2.5 py-1 text-[13px]";
const OWN = `own ${TAG} bg-[#e9f8f0] font-bold text-[#0a7a45]`;
const SOON = `${TAG} bg-[#f3f5fb] text-[#5d6678]`;

const COUNTS = {
  ar: {
    books: (count: number) => arabicCount(count, "كتاب واحد", "كتابان", "كتب", "كتابًا"),
    chapters: (count: number) => arabicCount(count, "فصل واحد", "فصلان", "فصول", "فصلًا"),
    pages: (count: number) => arabicCount(count, "صفحة واحدة", "صفحتان", "صفحات", "صفحة"),
  },
  en: {
    books: (count: number) => `${count} book${count === 1 ? "" : "s"}`,
    chapters: (count: number) => `${count} chapter${count === 1 ? "" : "s"}`,
    pages: (count: number) => `${count} page${count === 1 ? "" : "s"}`,
  },
  de: {
    books: (count: number) => `${count} ${count === 1 ? "Buch" : "Bücher"}`,
    chapters: (count: number) => `${count} Kapitel`,
    pages: (count: number) => `${count} ${count === 1 ? "Seite" : "Seiten"}`,
  },
};

interface ListProps {
  catalog: Catalog;
  cart: CartItem[];
  currency: string;
  onToggle: (item: CartItem) => void;
}

function BundleCard({ bundle, catalog, cart, currency, onToggle }: ListProps & { bundle: Bundle }) {
  const texts = useTexts(CATALOG_TEXTS);
  const best = useTexts(BEST);
  const { localize } = useLanguage();
  const counts = useTexts(COUNTS);
  const item: CartItem = { t: "k", id: bundle.id };
  const chosen = inCart(cart, item);
  const codes = bundle.bands.map((band) => catalog.books.find((book) => book.band === band)?.code);
  return (
    <div
      className={`bun relative flex flex-col gap-2 rounded-[18px] bg-white p-4 ${bundle.best ? "border-2 border-[#f5b700] shadow-[0_10px_30px_rgb(245_183_0/.18)]" : "border border-line"}`}
    >
      {bundle.best && (
        <span className="absolute -top-[11px] start-3.5 rounded-full bg-[#f5b700] px-2.5 py-[3px] text-[12.5px] font-extrabold text-deep">
          {best}
        </span>
      )}
      <div className="flex h-16 gap-1 overflow-hidden">
        {bundle.bands.slice(0, 7).map((band) => (
          <Cover
            key={band}
            band={band}
            className="h-16 max-w-[46px] min-w-0 flex-[1_1_0] rounded object-top shadow-[0_2px_6px_rgb(0_0_0/.15)]"
          />
        ))}
      </div>
      <h3 className="m-0 text-[17px]/tight font-bold">{localize(bundle.name)}</h3>
      <div className="text-[14px] text-muted">
        {counts.books(bundle.bands.length)}: <bdi dir="ltr">{codes.join(" · ")}</bdi>
      </div>
      <div className="flex flex-wrap items-baseline gap-2">
        <b className="text-[24px]">
          {bundle.price} {currency}
        </b>
        {bundle.old > bundle.price && (
          <>
            <s className="text-muted">{bundle.old}</s>
            <span className="text-[13.5px] font-bold text-[#0a7a45]">
              {texts.save} {Math.round((bundle.old - bundle.price) * 100) / 100}
            </span>
          </>
        )}
      </div>
      {bundle.bands.every((band) => catalog.owned.includes(band)) ? (
        <span className={OWN}>{texts.own}</span>
      ) : bundle.available ? (
        <Button
          variant={chosen ? "soft" : "gold"}
          size="small"
          aria-pressed={chosen}
          data-addk={bundle.id}
          onClick={() => onToggle(item)}
        >
          {chosen ? texts.added : texts.add}
        </Button>
      ) : (
        <span className={SOON}>{texts.soon}</span>
      )}
    </div>
  );
}

function BookCard({ book, catalog, cart, currency, onToggle }: ListProps & { book: Book }) {
  const texts = useTexts(CATALOG_TEXTS);
  const counts = useTexts(COUNTS);
  const item: CartItem = { t: "b", id: book.band };
  const chosen = inCart(cart, item);
  const publisher = book.publisher && !/dabei/i.test(book.publisher) ? book.publisher : null;
  return (
    <article className="bk flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <div className="aspect-210/297 overflow-hidden bg-[#eef1f7]">
        <Cover band={book.band} alt={`${book.code} – ${book.title}`} className="block size-full" />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-3 pt-2.5 pb-3">
        <bdi dir="ltr" className="font-latin text-[13px] font-extrabold text-[#3b2a6b]">
          {book.code}
        </bdi>
        <span
          lang="de"
          className="min-h-[2.7em] font-latin text-[14.5px]/[1.35] font-semibold max-[640px]:text-[13.5px]"
        >
          {book.title}
        </span>
        <span className="text-[12.5px] text-[#5d6678]">
          {publisher && (
            <>
              <bdi>{publisher}</bdi> ·{" "}
            </>
          )}
          <bdi>{counts.chapters(book.ch)}</bdi>
          {book.pages && (
            <>
              {" "}
              · <bdi>{counts.pages(book.pages)}</bdi>
            </>
          )}
          {book.mb && (
            <>
              {" "}
              · <bdi dir="ltr">{book.mb} MB</bdi>
            </>
          )}
        </span>
        <div className="mt-auto flex items-center justify-between gap-1.5 pt-1.5">
          <b className="text-lg">
            {book.price} {currency}
          </b>
          {catalog.owned.includes(book.band) ? (
            <span className={OWN}>{texts.own}</span>
          ) : !book.available ? (
            <span className={SOON}>{texts.soon}</span>
          ) : inCartBundle(catalog, cart, book.band) ? (
            <span className={`${TAG} bg-[#f3f5fb] font-bold text-[#3b2a6b]`}>{texts.added}</span>
          ) : (
            <Button
              variant={chosen ? "soft" : "gold"}
              size="small"
              aria-label={`${texts.add} ${book.code}`}
              aria-pressed={chosen}
              data-addb={book.band}
              onClick={() => onToggle(item)}
            >
              {chosen ? (
                <Check aria-hidden className="size-[19px]" />
              ) : (
                <ShoppingCart aria-hidden className="size-[19px]" />
              )}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export const BundleList = (props: ListProps) =>
  props.catalog.bundles.map((bundle) => <BundleCard key={bundle.id} {...props} bundle={bundle} />);

export const BookList = ({ level, ...props }: ListProps & { level: string }) =>
  props.catalog.books
    .filter((book) => !level || book.level === level)
    .map((book) => <BookCard key={book.band} {...props} book={book} />);
