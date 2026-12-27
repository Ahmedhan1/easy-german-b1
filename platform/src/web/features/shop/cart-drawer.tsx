import { ShoppingCart, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Catalog } from "../../../shop/types";
import { Button, buttonClass } from "../../components/button";
import { useLanguage, useTexts } from "../../lib/language";
import { arabicCount } from "../../lib/plural";
import { betterBundle, type CartItem, cartTotal, findBook, findBundle, orderLines, priceOf } from "./cart";
import { Cover } from "./cover";
import { CATALOG_TEXTS } from "./texts-catalog";

const REMOVE = { ar: "احذف", en: "Remove", de: "Entfernen" };
const HINT = {
  ar: (count: number, saving: string) =>
    `في السلة ${arabicCount(count, "كتاب واحد", "كتابان", "كتب", "كتابًا")} من المستوى نفسه. باقة المستوى كله توفّر لك ${saving}.`,
  en: (count: number, saving: string) =>
    `${count} books of the same level in your cart – the level bundle saves you ${saving}.`,
  de: (count: number, saving: string) => `${count} Bücher desselben Niveaus – mit dem Paket sparst du ${saving}.`,
};

interface CartDrawerProps {
  catalog: Catalog;
  cart: CartItem[];
  currency: string;
  onToggle: (item: CartItem) => void;
  onClose: () => void;
}

export function CartDrawer({ catalog, cart, currency, onToggle, onClose }: CartDrawerProps) {
  const texts = useTexts(CATALOG_TEXTS);
  const remove = useTexts(REMOVE);
  const hint = useTexts(HINT);
  const { localize } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => dialog.current?.showModal(), []);
  const lines = orderLines(catalog, cart);
  const offer = betterBundle(catalog, cart);
  const nameOf = (item: CartItem) => {
    if (item.t === "k") return localize(findBundle(catalog, item.id)?.name);
    const book = findBook(catalog, item.id);
    return `${book?.code} – ${book?.title}`;
  };
  return (
    // a click outside the drawer lands on the dialog itself; the keyboard closes it with Escape
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is built into <dialog>
    <dialog
      ref={dialog}
      id="drawer"
      aria-label={texts.cart}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(460px,100%)] max-w-none overflow-auto bg-white p-0 text-ink backdrop:bg-deep/50"
    >
      <div id="dBody" className="flex min-h-full flex-col gap-3 p-[18px]">
        <div className="flex items-center justify-between">
          <h2 className="m-0 flex items-center gap-2 text-[19px] font-bold">
            <ShoppingCart aria-hidden className="size-[22px]" /> {texts.cart}
          </h2>
          <Button variant="soft" size="small" data-close onClick={onClose}>
            {texts.close}
          </Button>
        </div>
        {!lines.length && <p className="text-muted">{texts.empty}</p>}
        {lines.map((item) => (
          <div key={`${item.t}${item.id}`} className="ci flex items-center gap-2.5 border-b border-line pb-2.5">
            <Cover
              band={item.t === "k" ? (findBundle(catalog, item.id)?.bands[0] ?? 1) : item.id}
              className="h-[58px] w-[42px] rounded"
            />
            <div>
              <b>{nameOf(item)}</b>
              <div className="text-[14px] text-muted">
                {priceOf(catalog, item)} {currency}
              </div>
            </div>
            <button
              type="button"
              aria-label={`${remove} ${nameOf(item)}`}
              onClick={() => onToggle(item)}
              className="ms-auto grid min-h-11 min-w-11 cursor-pointer place-items-center text-[#5d6678]"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
        ))}
        {offer && (
          <div className="rounded-xl border border-[#f2d98a] bg-[#fff9e6] p-2.5 text-[14px]">
            {hint(offer.count, `${offer.saving} ${currency}`)}{" "}
            <Button
              variant="gold"
              size="small"
              data-addk={offer.bundle.id}
              onClick={() => onToggle({ t: "k", id: offer.bundle.id })}
            >
              {localize(offer.bundle.name)}
            </Button>
          </div>
        )}
        {lines.length > 0 && (
          <>
            <div className="flex justify-between text-[20px] font-extrabold">
              <span>{texts.total}</span>
              <span>
                {cartTotal(catalog, cart)} {currency}
              </span>
            </div>
            <a href="/shop/checkout/" data-go className={buttonClass({ variant: "gold" })}>
              {texts.checkout}
            </a>
          </>
        )}
      </div>
    </dialog>
  );
}
