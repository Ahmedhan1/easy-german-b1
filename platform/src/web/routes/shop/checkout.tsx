import { createFileRoute } from "@tanstack/react-router";
import { CircleCheck, CreditCard, Landmark, Lock, ShoppingCart, Smartphone } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { Catalog } from "../../../shop/types";
import { Button, buttonClass } from "../../components/button";
import { inputClass } from "../../components/field";
import { useToast } from "../../components/toast";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import {
  type CartItem,
  cartTotal,
  findBook,
  findBundle,
  loadCart,
  orderLines,
  priceOf,
  priceOneByOne,
  saveCart,
  sum,
  without,
} from "../../features/shop/cart";
import { Cover } from "../../features/shop/cover";
import {
  EmptyCard,
  ITEM_COVER,
  ItemRow,
  NumberBadge,
  PageLoading,
  Section,
  Stepper,
  SummaryRow,
  TwoColumns,
} from "../../features/shop/parts";
import { currencyCode, orderPath, paysAbroad, placeOrder, signInPath, signOutFor } from "../../features/shop/shop-api";
import { ABROAD_TEXTS, ORDER_TEXTS } from "../../features/shop/texts-orders";
import { useCatalog } from "../../features/shop/use-catalog";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { usePageReady } from "../../lib/page-ready";

const HERE = "/shop/checkout/";
const COUNT = {
  ar: (count: number) => `عدد المنتجات: ${count}`,
  en: (count: number) => `${count} item${count === 1 ? "" : "s"}`,
  de: (count: number) => `${count} Artikel`,
};
const LABEL = "mt-3.5 block text-[14.5px] font-semibold";
const INPUT = `${inputClass} mt-1.5 font-normal`;
const TRUST_ICONS = [Lock, CircleCheck, WhatsAppMark];

function PaymentOption({
  value,
  icon,
  title,
  hint,
  chosen,
}: {
  value: string;
  icon: ReactNode;
  title: string;
  hint: string;
  chosen?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-[14px] border-2 border-line px-3.5 py-3 transition-colors has-checked:border-[#f5b700] has-checked:bg-[#fffbea]">
      <input type="radio" name="method" value={value} defaultChecked={chosen} className="mt-1 size-6 accent-deep" />
      <span className="flex flex-col gap-0.5">
        <b className="flex items-center gap-1.5">
          {icon} {title}
        </b>
        <small className="text-[#5d6678]">{hint}</small>
      </span>
    </label>
  );
}

function PaymentChoice({ abroad }: { abroad: boolean }) {
  const texts = useTexts(ORDER_TEXTS);
  const world = useTexts(ABROAD_TEXTS);
  if (!abroad) {
    return (
      <div className="pmo grid gap-2.5">
        <PaymentOption
          value="instapay"
          chosen
          icon={<CreditCard aria-hidden className="size-[22px]" />}
          title={texts.instapay}
          hint={texts.instapayHint}
        />
        <PaymentOption
          value="whatsapp"
          icon={<WhatsAppMark className="size-[22px]" />}
          title={texts.whatsapp}
          hint={texts.whatsappHint}
        />
      </div>
    );
  }
  const ways = [
    { icon: Landmark, title: world.bankTransfer, hint: world.bankTransferHint },
    { icon: Smartphone, title: world.app, hint: world.appHint },
  ];
  return (
    <>
      <input type="hidden" name="method" value="whatsapp" />
      <div className="my-3.5 grid grid-cols-2 gap-2.5 max-[420px]:grid-cols-1">
        {ways.map(({ icon: Icon, title, hint }) => (
          <div key={title} className="flex min-w-0 items-center gap-2.5 rounded-[14px] border-2 border-line p-3">
            <Icon aria-hidden className="size-[22px] flex-none" />
            <span>
              <b>{title}</b>
              <small className="block text-[#51647a]">{hint}</small>
            </span>
          </div>
        ))}
      </div>
      <p className="text-[14px]">{world.intro}</p>
    </>
  );
}

function AccountSection({ catalog }: { catalog: Catalog }) {
  const texts = useTexts(ORDER_TEXTS);
  return (
    <Section badge={<NumberBadge>1</NumberBadge>} title={texts.account}>
      {catalog.user ? (
        <p className="m-0">
          {texts.orderingAs} <b>{catalog.user.email || catalog.user.name}</b> ·{" "}
          <button
            type="button"
            id="notMe"
            onClick={() => void signOutFor(HERE)}
            className="cursor-pointer underline max-[900px]:min-h-11"
          >
            {texts.notMe}
          </button>
        </p>
      ) : (
        <>
          <p className="m-0 font-bold">{texts.signInTitle}</p>
          <p className="my-3 text-[14px] text-muted">{texts.signInWhy}</p>
          <a href={signInPath(HERE)} className={buttonClass({ variant: "gold" })}>
            {texts.signIn}
          </a>
        </>
      )}
    </Section>
  );
}

function Checkout({ catalog }: { catalog: Catalog }) {
  const texts = useTexts(ORDER_TEXTS);
  const world = useTexts(ABROAD_TEXTS);
  const countText = useTexts(COUNT);
  const { language, localize } = useLanguage();
  const currency = localize(catalog.currency) || "EGP";
  const [cart, setCart] = useState(() => loadCart(catalog));
  const [busy, setBusy] = useState(false);
  const [toast, showToast] = useToast();
  const abroad = paysAbroad(catalog);
  const { user } = catalog;

  const lines = orderLines(catalog, cart);
  if (!lines.length) {
    return (
      <>
        <h1 className="sr-only">{texts.checkout}</h1>
        <EmptyCard
          icon={<ShoppingCart aria-hidden className="size-11" />}
          title={texts.empty}
          href="/shop/"
          action={texts.back}
        />
      </>
    );
  }
  const total = cartTotal(catalog, cart);
  const oneByOne = (item: CartItem) => Math.max(priceOneByOne(catalog, item), priceOf(catalog, item));
  const subtotal = sum(lines.map(oneByOne));

  const remove = (item: CartItem) => {
    const next = without(cart, item);
    setCart(next);
    saveCart(catalog, next);
  };
  const place = onSubmit(async ({ name, phone, method, note }) => {
    setBusy(true);
    const quote = { currency: currencyCode(catalog), total };
    const result = await placeOrder(language, { quote, items: lines, name, phone, method, note });
    if (!result.ok) {
      setBusy(false);
      return showToast("error", result.error || "Error");
    }
    saveCart(catalog, []);
    location.href = `${orderPath(result.order.id)}&new=1`;
  });

  const nameOf = (item: CartItem) => {
    if (item.t === "k") return localize(findBundle(catalog, item.id)?.name);
    const book = findBook(catalog, item.id);
    return `${book?.code} – ${book?.title}`;
  };
  const amount = (value: number) => `${value} ${currency}`;
  const aside = (
    <>
      <h2 className="m-0 text-[19px] font-bold">{texts.summary}</h2>
      <SummaryRow label={`${countText(lines.length)} · ${texts.subtotal}`}>{amount(subtotal)}</SummaryRow>
      {subtotal > total && (
        <SummaryRow tone="saving" label={texts.saved}>
          − {amount(sum([subtotal, -total]))}
        </SummaryRow>
      )}
      <SummaryRow tone="total" label={texts.total}>
        {amount(total)}
      </SummaryRow>
      <Button id="place" type="submit" form="cf" variant="gold" className="w-full" disabled={!user || busy}>
        {abroad ? world.place : texts.place} · {amount(total)}
      </Button>
      <ul className="my-1 grid list-none gap-1.5 p-0 text-[13.5px] text-[#4b5468]">
        {texts.trust.map((promise, index) => {
          const Icon = TRUST_ICONS[index] ?? CircleCheck;
          return (
            <li key={promise} className="flex items-center gap-1.5">
              <Icon className="size-[22px] flex-none" /> {promise}
            </li>
          );
        })}
      </ul>
      <a href="/shop/" className="text-[14px] underline max-[900px]:min-h-11 max-[900px]:content-center">
        {texts.back}
      </a>
    </>
  );
  return (
    <>
      <h1 className="mt-1.5 mb-4 text-[clamp(24px,3.4vw,32px)]/tight font-bold">{texts.checkout}</h1>
      <TwoColumns aside={aside}>
        <AccountSection catalog={catalog} />
        <form id="cf" hidden={!user} onSubmit={place} className="grid gap-3.5">
          <Section badge={<NumberBadge>2</NumberBadge>} title={texts.contact}>
            <div className="grid grid-cols-2 gap-2.5 max-[900px]:grid-cols-1">
              <label className={LABEL}>
                {texts.name}
                <input name="name" required autoComplete="name" defaultValue={user?.name} className={INPUT} />
              </label>
              <label className={LABEL}>
                {texts.phone}
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  dir="ltr"
                  defaultValue={user?.phone}
                  className={INPUT}
                />
              </label>
            </div>
          </Section>
          <Section badge={<NumberBadge>3</NumberBadge>} title={texts.payment}>
            <PaymentChoice abroad={abroad} />
            <label className={LABEL}>
              {texts.note}
              <input name="note" maxLength={300} className={INPUT} />
            </label>
          </Section>
          <Section badge={<NumberBadge>4</NumberBadge>} title={texts.review}>
            {lines.map((item) => {
              const bands = item.t === "k" ? (findBundle(catalog, item.id)?.bands ?? []) : [item.id];
              return (
                <ItemRow
                  key={`${item.t}${item.id}`}
                  image={<Cover band={bands[0] ?? 1} className={ITEM_COVER} />}
                  title={nameOf(item)}
                  kind={
                    <>
                      <span className="text-[14px] text-muted">{item.t === "k" ? `${bands.length} PDF` : "PDF"}</span>
                      <button
                        type="button"
                        aria-label={`${texts.remove} ${nameOf(item)}`}
                        data-rm={`${item.t}:${item.id}`}
                        onClick={() => remove(item)}
                        className="min-h-6 cursor-pointer text-[13.5px] text-[#2a4bd7] max-[900px]:min-h-11"
                      >
                        {texts.remove}
                      </button>
                    </>
                  }
                  price={
                    <>
                      {oneByOne(item) > priceOf(catalog, item) && (
                        <s className="text-[13px] text-[#5d6678]">{oneByOne(item)}</s>
                      )}
                      <b>{amount(priceOf(catalog, item))}</b>
                    </>
                  }
                />
              );
            })}
            <p className="m-0 text-[14px] text-muted">{texts.pdfOnly}</p>
          </Section>
        </form>
      </TwoColumns>
      {toast}
    </>
  );
}

function CheckoutPage() {
  usePageReady();
  const texts = useTexts(ORDER_TEXTS);
  const catalog = useCatalog();
  return (
    <div className="mx-auto min-h-screen max-w-[1200px] px-[22px] pt-[22px] pb-[60px]">
      {!catalog && <h1 className="sr-only">{texts.checkout}</h1>}
      <Stepper current={1} />
      {catalog ? <Checkout catalog={catalog} /> : catalog === null ? "—" : <PageLoading />}
    </div>
  );
}

export const Route = createFileRoute("/shop/checkout")({ component: CheckoutPage });
