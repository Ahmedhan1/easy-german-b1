import { BookOpen, Check, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import type { Catalog } from "../../../shop/types";
import type { AppHost } from "../../app/host";
import { AppButton, appButton, CardTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { type CartItem, inCart, loadCart, saveCart, toggle } from "../shop/cart";
import { keepFromApp } from "./keep-from-app";
import { SUBSCRIBE_TEXTS } from "./texts";

interface OfferProps {
  item: CartItem;
  owned: boolean;
  available: boolean;
  cart: CartItem[];
  onToggle: (item: CartItem) => void;
}

function CartButton({ item, owned, available, cart, onToggle }: OfferProps) {
  const texts = useTexts(SUBSCRIBE_TEXTS);
  if (owned)
    return (
      <span className="inline-flex items-center gap-1 text-[13.6px] text-success">
        {texts.owned} <Check aria-hidden className="size-4" />
      </span>
    );
  if (!available) return <span className="text-[13.6px] text-muted">{texts.soon}</span>;
  const chosen = inCart(cart, item);
  return (
    <AppButton
      variant={chosen ? "soft" : item.t === "k" ? "gold" : "navy"}
      aria-pressed={chosen}
      data-cart={`${item.t}:${item.id}`}
      onClick={(event) => {
        keepFromApp(event);
        onToggle(item);
      }}
    >
      {chosen ? texts.inCart : texts.add}
      {chosen && <Check aria-hidden className="size-4" />}
    </AppButton>
  );
}

function Books({ catalog, single }: { catalog: Catalog; single: boolean }) {
  const { localize } = useLanguage();
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const [cart, setCart] = useState(() => loadCart(catalog));
  const currency = localize(catalog.currency) || "EGP";
  const owns = (band: number) => catalog.owned.includes(band);
  const onToggle = (item: CartItem) => {
    const next = toggle(catalog, cart, item);
    saveCart(catalog, next);
    setCart(next);
  };

  return (
    <div className="shopc">
      <div className="shh flex flex-wrap items-start justify-between gap-3">
        <div>
          <CardTitle>
            <BookOpen aria-hidden className="size-5" /> {texts.pdfBooks}
          </CardTitle>
          <p className="mt-0 mb-4 text-muted">
            {texts.pdfHint} {texts.oneBook}:{" "}
            <b>
              {Math.min(...catalog.books.map((book) => book.price))} {currency}
            </b>
          </p>
        </div>
        <a href={cart.length ? "/shop/#cart" : "/shop/"} className={appButton(cart.length ? "gold" : "soft")}>
          <ShoppingCart aria-hidden className="size-5" />
          {texts.cart}
          {cart.length > 0 && ` (${cart.length})`} · {texts.toShop}
        </a>
      </div>
      <h4 className="mt-4 mb-2.5 font-bold">{texts.bundles}</h4>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-3 max-[701px]:-mx-1 max-[701px]:flex max-[701px]:snap-x max-[701px]:snap-mandatory max-[701px]:overflow-x-auto max-[701px]:px-0.5 max-[701px]:pt-1 max-[701px]:pb-3">
        {catalog.bundles.map((bundle) => (
          <article
            key={bundle.id}
            className="sb flex flex-col gap-1.5 rounded-[14px] border border-line p-3.5 max-[701px]:flex-[0_0_62%] max-[701px]:snap-center"
          >
            <h4 className="m-0 text-[15px] font-bold">{localize(bundle.name)}</h4>
            <p className="mt-0 mb-[13.6px] text-[13.6px] text-muted">{texts.books(bundle.bands.length)}</p>
            <div className="mb-2 flex flex-1 flex-wrap items-baseline gap-2">
              <b className="font-latin text-[24px] leading-[normal] font-extrabold text-navy">
                {bundle.price} {currency}
              </b>
              {bundle.old > bundle.price && (
                <>
                  <s className="text-muted">{bundle.old}</s>
                  <span className="text-[13px] font-bold text-success">
                    {texts.save} {bundle.old - bundle.price}
                  </span>
                </>
              )}
            </div>
            <CartButton
              item={{ t: "k", id: bundle.id }}
              owned={bundle.bands.every(owns)}
              available={bundle.available}
              cart={cart}
              onToggle={onToggle}
            />
          </article>
        ))}
      </div>
      {single && (
        <details className="sbl mt-3">
          <summary className="flex min-h-11 cursor-pointer items-center font-bold">
            {texts.books(catalog.books.length)}
          </summary>
          <ul className="m-0 list-none p-0">
            {catalog.books.map((book) => (
              <li
                key={book.band}
                className="flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line py-2 last:border-b-0"
              >
                <bdi lang="de" className="min-w-0 flex-[1_1_200px] font-latin">
                  {book.code} · {book.title}
                </bdi>
                <b>
                  {book.price} {currency}
                </b>
                <CartButton
                  item={{ t: "b", id: book.band }}
                  owned={owns(book.band)}
                  available={book.available}
                  cart={cart}
                  onToggle={onToggle}
                />
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

/** The PDF shop inside the app, with the same cart as /shop/; the list of single books can be left out. */
export function PdfBooks({ host, single = true }: { host: AppHost; single?: boolean }) {
  const [catalog, setCatalog] = useState<Catalog | null>();
  useEffect(() => {
    void host.catalog().then((loaded) => setCatalog(loaded?.ok ? loaded : null));
  }, [host]);
  return catalog ? (
    <Books catalog={catalog} single={single} />
  ) : (
    <p className="m-0">{catalog === null ? "…" : <Loading />}</p>
  );
}

const Loading = () => (
  <span aria-busy className="block h-24 animate-pulse rounded-xl bg-soft motion-reduce:animate-none" />
);
