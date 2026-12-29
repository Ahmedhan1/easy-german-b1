import { createFileRoute } from "@tanstack/react-router";
import { Check, ShoppingCart } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import type { Catalog, MyOrders as Orders } from "../../../shop/types";
import { BookList, BundleList, LEVELS } from "../../features/shop/book-list";
import { type CartItem, cartTotal, loadCart, orderLines, saveCart, toggle } from "../../features/shop/cart";
import { CartDrawer } from "../../features/shop/cart-drawer";
import { MyOrders } from "../../features/shop/my-orders";
import { cancelOrder, getOrders, orderPath, paysAbroad, signInPath } from "../../features/shop/shop-api";
import { CATALOG_TEXTS } from "../../features/shop/texts-catalog";
import { useCatalog } from "../../features/shop/use-catalog";
import { useLanguage, useTexts } from "../../lib/language";
import { usePageReady } from "../../lib/page-ready";

const ABROAD_ANSWER = {
  ar: "تحويل بنكي أو تطبيق تحويل أموال مثل Taptap Send. تظهر البيانات في صفحة الطلب، ثم ترفع الإيصال أو ترسله على واتساب. نفعّل الكتب بعد وصول المبلغ.",
  en: "Bank transfer or a money transfer app such as Taptap Send. The details are on your order page; then upload the receipt or send it on WhatsApp. We unlock the books once the funds arrive.",
  de: "Banküberweisung oder eine Geldtransfer-App wie Taptap Send. Die Daten stehen auf der Bestellseite; danach lädst du den Beleg hoch oder sendest ihn per WhatsApp. Nach Zahlungseingang schalten wir die Bücher frei.",
};
const SECTION = "py-[30px]";
const HEADING = "mt-0 mb-1.5 text-[clamp(28px,3.4vw,42px)]/tight font-bold tracking-[-0.01em]";
const LEAD = "mt-0 mb-[18px] min-h-[29px] text-muted";

function Hero({ lowest, currency }: { lowest: number | null; currency: string }) {
  const texts = useTexts(CATALOG_TEXTS);
  return (
    <section className="relative overflow-hidden bg-navy pt-11 pb-[34px] text-white min-[941px]:bg-deep">
      <img
        src="/assets/photo/shop.webp"
        alt=""
        className="absolute end-0 top-0 h-full w-[48%] object-cover object-[50%_45%] max-[941px]:hidden"
      />
      <div className="absolute inset-0 bg-linear-105 from-deep from-36% via-navy/91 via-65% to-navy/25 max-[941px]:hidden rtl:bg-linear-255" />
      <div className="relative mx-auto max-w-[1200px] px-[22px]">
        <h1 id="hT" className="mt-0 mb-2.5 text-[clamp(26px,4.4vw,42px)]/tight font-bold tracking-[-0.01em]">
          {texts.title}
        </h1>
        <p className="mt-0 mb-4 max-w-[720px] text-[17px] text-[#d6e8e9]">{texts.intro}</p>
        <div className="flex flex-wrap gap-2">
          {texts.pills.map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-white/10 px-3 py-1.5 text-[14px]"
            >
              <Check aria-hidden className="size-[22px]" /> {pill}
            </span>
          ))}
        </div>
        <div
          id="hPr"
          className="mt-4 inline-flex min-h-[67px] min-w-[180px] items-baseline gap-2 rounded-[14px] bg-[#f5b700] px-4 py-2 font-extrabold text-deep"
        >
          {lowest !== null && (
            <span>
              {texts.from} <b className="text-[30px]">{lowest}</b> {currency}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

function Shop({ catalog }: { catalog: Catalog }) {
  const texts = useTexts(CATALOG_TEXTS);
  const { language, localize } = useLanguage();
  const currency = localize(catalog.currency) || "EGP";
  const [cart, setCart] = useState(() => loadCart(catalog));
  const [level, setLevel] = useState(() => LEVELS.find((name) => location.hash === `#${name}`) ?? "");
  const [open, setOpen] = useState(() => location.hash === "#cart" && cart.length > 0);
  const [mine, setMine] = useState<Orders | null>(null);

  const onToggle = (item: CartItem) => {
    const next = toggle(catalog, cart, item);
    setCart(next);
    saveCart(catalog, next);
    if (item.t === "k") setOpen(true);
  };
  const loadMine = useCallback(async () => {
    if (!catalog.user) return;
    const result = await getOrders(language);
    if (result.ok) setMine(result);
  }, [catalog, language]);
  useEffect(() => void loadMine(), [loadMine]);
  const shown = mine !== null;
  useLayoutEffect(() => {
    if (shown && location.hash === "#mine") document.getElementById("mine")?.scrollIntoView();
  }, [shown]);
  const onCancel = async (id: string) => {
    await cancelOrder(language, id);
    await loadMine();
  };

  const list = { catalog, cart, currency, onToggle };
  const note = localize(catalog.note);
  const count = orderLines(catalog, cart).length;
  return (
    <>
      {note && (
        <div id="note" className="mt-4 rounded-xl border border-[#f2d98a] bg-[#fff9e6] p-2.5 text-[14px]">
          {note}
        </div>
      )}
      {mine && <MyOrders mine={mine} onCancel={(id) => void onCancel(id)} />}
      <section className={SECTION}>
        <h2 className={HEADING}>{texts.bundlesTitle}</h2>
        <p className={LEAD}>{texts.bundlesIntro}</p>
        <div id="bun" className="grid grid-cols-[repeat(auto-fill,minmax(min(230px,100%),1fr))] gap-3.5">
          <BundleList {...list} />
        </div>
      </section>
      <section className={SECTION}>
        <h2 className={HEADING}>{texts.booksTitle}</h2>
        <p className={LEAD}>
          {texts.booksIntro} {texts.pdfOnly}
        </p>
        <div id="tabs" className="mb-3.5 flex flex-wrap gap-1.5">
          {["", ...LEVELS].map((name) => (
            <button
              key={name}
              type="button"
              data-lv={name}
              aria-pressed={level === name}
              onClick={() => setLevel(name)}
              className="min-h-11 cursor-pointer rounded-full border border-line bg-white px-4 py-2 text-[15px] font-semibold aria-pressed:border-deep aria-pressed:bg-deep aria-pressed:text-white"
            >
              {name || texts.all}
            </button>
          ))}
        </div>
        <div
          id="books"
          className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-3.5 max-[641px]:grid-cols-2 max-[641px]:gap-2.5"
        >
          <BookList {...list} level={level} />
        </div>
      </section>
      {count > 0 && (
        <button
          type="button"
          id="cartBtn"
          onClick={() => setOpen(true)}
          className="fixed end-[18px] bottom-[18px] z-60 flex cursor-pointer items-center gap-2 rounded-full bg-deep px-[18px] py-3 text-base font-bold text-white shadow-[0_12px_30px_rgb(11_18_34/.35)] max-[641px]:end-3.5 max-[641px]:bottom-3.5 max-[641px]:px-3.5 max-[641px]:py-2.5"
        >
          <ShoppingCart aria-hidden className="size-[22px]" /> {texts.cart}{" "}
          <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#f5b700] text-[14px] text-deep">
            {count}
          </span>{" "}
          · {cartTotal(catalog, cart)} {currency}
        </button>
      )}
      {open && <CartDrawer {...list} onClose={() => setOpen(false)} />}
    </>
  );
}

/** Keeps the height of the bundles and books free, so the questions below do not jump. */
function ShopLoading({ failed }: { failed: boolean }) {
  const texts = useTexts(CATALOG_TEXTS);
  return (
    <>
      <section className={SECTION}>
        <h2 className={HEADING}>{texts.bundlesTitle}</h2>
        <p className={LEAD}>{texts.bundlesIntro}</p>
        <div className={failed ? "" : "min-h-[700px]"}>{failed && "—"}</div>
      </section>
      <section className={`${SECTION} ${failed ? "" : "min-h-screen"}`}>
        <h2 className={HEADING}>{texts.booksTitle}</h2>
      </section>
    </>
  );
}

/** Old links: /shop/?pay=<order> and /shop/#mine for a visitor who is not signed in. */
function redirectOldLinks(catalog: Catalog) {
  const order = new URLSearchParams(location.search).get("pay");
  if (order) location.replace(orderPath(order));
  else if (location.hash === "#mine" && !catalog.user) location.href = signInPath("/shop/");
}

function ShopPage() {
  usePageReady();
  const texts = useTexts(CATALOG_TEXTS);
  const abroadAnswer = useTexts(ABROAD_ANSWER);
  const { localize } = useLanguage();
  const catalog = useCatalog();
  useEffect(() => {
    if (catalog) redirectOldLinks(catalog);
  }, [catalog]);
  const lowest = catalog?.books.length ? Math.min(...catalog.books.map((book) => book.price)) : null;
  const abroad = catalog ? paysAbroad(catalog) : false;
  return (
    <>
      <Hero lowest={lowest} currency={localize(catalog?.currency) || "EGP"} />
      <div className="mx-auto max-w-[1200px] px-[22px]">
        {catalog ? <Shop catalog={catalog} /> : <ShopLoading failed={catalog === null} />}
        <section className={SECTION}>
          <h2 className={HEADING}>{texts.faqTitle}</h2>
          <div id="faq">
            {texts.faq.map(([question = "", answer = ""]) => (
              <details key={question} className="mb-2 rounded-xl border border-line bg-white px-3.5 py-3">
                <summary className="cursor-pointer font-bold max-[901px]:min-h-11 max-[901px]:content-center">
                  {question}
                </summary>
                <p className="my-4">{abroad && /InstaPay/i.test(answer) ? abroadAnswer : answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export const Route = createFileRoute("/shop/")({ component: ShopPage });
