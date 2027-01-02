import { Check } from "lucide-react";
import { useState } from "react";
import { type Localized, localized } from "../../../shared/languages";
import { isRenewal, RENEWAL_DAYS, renewalPrice } from "../../../shared/renewal";
import type { AppHost } from "../../app/host";
import { AppButton, appInput, CardTitle } from "../../app/ui";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { useLanguage, useTexts } from "../../lib/language";
import type { CoursePackage } from "../../lib/site-config";
import { whatsappLink } from "../../lib/whatsapp";
import { CompareTable } from "../home/compare-table";
import { categoriesOf, featuresOf, inCategory, sharedFeatures } from "../home/packages";
import { PriceNotes } from "../home/price-notes";
import { PACKAGE_TEXTS } from "../home/texts-packages";
import { codeOf, orderPath, requestPackage } from "../shop/shop-api";
import { keepFromApp } from "./keep-from-app";
import { SUBSCRIBE_TEXTS } from "./texts";

/** What the link of a parent or of an offer already chose: /app/?plan=…&level=…&child=…#shop */
export interface Choice {
  plan: string | null;
  level: string | null;
  child: string | null;
}

const amount = (value: number) => value.toLocaleString("en-US");

/** What the package opens, from its settings and not from the sales text. */
function useContents({ ent = {} }: CoursePackage): string[] {
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const levels = ent.manual
    ? texts.levelWithYou
    : ent.pick
      ? `${texts.levels}: ${ent.pick.join(" / ")} (${texts.youPick})`
      : ent.levels?.length && `${texts.levels}: ${ent.levels.join(" + ")}`;
  return [
    levels,
    ent.months && texts.access(ent.months),
    ent.sessions && texts.sessions(ent.sessions),
    ent.trainer && texts.trainer,
  ].filter((line) => typeof line === "string" && line !== "") as string[];
}

interface RequestFormProps {
  host: AppHost;
  offer: CoursePackage;
  choice: Choice | null;
  /** What the student pays for an own subscription; a child's is worked out by the server. */
  price: number;
}
function RequestForm({ host, offer, choice, price }: RequestFormProps) {
  const { language } = useLanguage();
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const levels = offer.ent?.pick;
  const currency = codeOf(host.config.currency);

  async function send(form: FormData) {
    setBusy(true);
    setMessage(texts.busy);
    const result = await requestPackage(language, {
      id: offer.id,
      level: form.get("level") ?? "",
      phone: form.get("phone"),
      child: form.get("child") || undefined,
      quote: { currency, total: form.get("child") ? offer.price_new : price },
    });
    if (result.ok) {
      location.href = `${orderPath(result.order.id)}&new=1`;
      return;
    }
    setBusy(false);
    setMessage(`✗ ${result.error ?? "…"}`);
  }

  const label = "flex flex-col gap-1 text-[13.6px]";
  return (
    <form
      className="pkform mt-2.5 grid gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        void send(new FormData(event.currentTarget));
      }}
    >
      {levels && (
        <label className={label}>
          {texts.whichLevel}
          <select
            name="level"
            data-pklv
            className={appInput}
            defaultValue={[choice?.level, host.level].find((level) => level && levels.includes(level)) ?? levels[0]}
          >
            {levels.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </label>
      )}
      <label className={label}>
        {texts.phone}
        <input
          name="phone"
          data-pkph
          defaultValue={host.user.phone ?? ""}
          inputMode="tel"
          dir="ltr"
          className={`${appInput} font-latin`}
        />
      </label>
      {host.family.length > 0 && (
        <label className={label}>
          {texts.forWhom}
          <select name="child" data-pkch className={appInput} defaultValue={choice?.child ?? undefined}>
            {!offer.id.startsWith("kids") && <option value="">{texts.forMe}</option>}
            {host.family.map((child) => (
              <option key={child.id} value={child.id}>
                {child.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <AppButton type="submit" variant="gold" data-pkgo onClick={keepFromApp} disabled={busy}>
        {currency === "EGP" ? texts.request : texts.howToPay}
      </AppButton>
      <span data-pkmsg role="status" className="text-[13.6px]">
        {message}
      </span>
    </form>
  );
}

interface PackageCardProps {
  host: AppHost;
  offer: CoursePackage;
  choice: Choice | null;
  /** What every course package holds: opens on the card, or stands under the group. */
  basics: string[];
  hasBasicsBeside: boolean;
  isWide: boolean;
}
function PackageCard({ host, offer, choice, basics, hasBasicsBeside, isWide }: PackageCardProps) {
  const { language } = useLanguage();
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const { andAll } = useTexts(PACKAGE_TEXTS);
  const [open, setOpen] = useState(choice !== null);
  const contents = useContents(offer);
  const text = (value: Localized | undefined) => localized(value, language);
  const name = text(offer.name);
  const badge = text(offer.badge);
  const duration = text(offer.duration);
  const features = featuresOf(offer, language);
  const own = features.filter((feature) => isWide || !basics.includes(feature));
  const common = hasBasicsBeside ? [] : features.filter((feature) => !own.includes(feature));
  const running = host.currentPackage === offer.id;
  const { last, percent } = host.renewal;
  const renews = percent > 0 && isRenewal(last, offer.id);
  const price = renews ? renewalPrice(offer.price_new, percent) : offer.price_new;
  const currencyName = text(host.config.currency) || "EGP";
  const list = "mt-2 mb-3.5 list-none p-0 text-sm";
  const line = "relative break-inside-avoid py-1 ps-5";
  const tick = <Check aria-hidden className="absolute start-0 top-2 size-3.5 stroke-[3] text-success" />;

  return (
    <article
      data-pk={offer.id}
      // brings the chosen package (or its form) into view
      ref={(element) => {
        if (choice) element?.scrollIntoView({ block: choice.child ? "center" : "start" });
      }}
      className={`pk relative flex flex-col rounded-[14px] bg-white p-[18px] ${isWide ? "col-span-full" : ""} ${
        offer.highlight ? "border-2 border-gold shadow-[0_10px_26px_rgb(245_183_0/.16)]" : "border border-line"
      }`}
    >
      {badge && (
        <span className="absolute start-3.5 -top-[11px] rounded-full bg-gold px-2.5 py-[3px] text-xs font-bold text-deep">
          {badge}
        </span>
      )}
      <h4 className={`mt-0 mb-1 font-latin font-bold ${isWide ? "text-[20px]" : "text-[16px]"}`}>{name}</h4>
      <p className="mt-0 mb-2.5 text-[14px] text-muted">{text(offer.tagline)}</p>
      <div className="pkp my-1 flex flex-wrap items-baseline gap-2">
        <b className={`font-latin leading-[normal] font-extrabold text-navy ${isWide ? "text-[34px]" : "text-[24px]"}`}>
          {amount(price)} {currencyName}
        </b>
        {!renews && (offer.price_old ?? 0) > offer.price_new && (
          <s className="text-muted">{amount(offer.price_old ?? 0)}</s>
        )}
      </div>
      {renews && (
        <p data-renewal className="mt-0 mb-1 text-[13.6px] font-semibold text-success">
          {texts.renewalPrice(percent, `${amount(offer.price_new)} ${currencyName}`)}
        </p>
      )}
      {duration && <p className="m-0 text-[13.6px] text-muted">{duration}</p>}
      <div className="mb-2 [&_p]:my-1">
        <PriceNotes config={host.config} offer={{ ...offer, price_new: price }} />
      </div>
      {!(duration && features.length) && (
        <ul className={list}>
          {contents.map((content) => (
            <li key={content} className={line}>
              {tick}
              <b>{content}</b>
            </li>
          ))}
        </ul>
      )}
      <div className="flex-1">
        <ul className={`${list} ${isWide ? "min-[901px]:columns-2 min-[901px]:gap-x-8" : ""}`}>
          {own.map((feature) => (
            <li key={feature} className={line}>
              {tick}
              {feature}
            </li>
          ))}
        </ul>
        {common.length > 0 && (
          <details className="-mt-2 mb-3">
            <summary className="flex min-h-11 w-fit cursor-pointer items-center text-sm font-semibold underline underline-offset-4">
              {andAll}
            </summary>
            <ul className="m-0 list-none p-0 text-sm">
              {common.map((feature) => (
                <li key={feature} className={line}>
                  {tick}
                  {feature}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
      {running && (
        <span className="mb-1.5 inline-flex items-center gap-1.5 self-start rounded-full bg-[#e8f7ee] px-3 py-1 text-[13px] font-semibold">
          <Check aria-hidden className="size-3.5" />
          {texts.currentPlan}
        </span>
      )}
      <AppButton
        variant={running ? "soft" : offer.highlight ? "gold" : "navy"}
        aria-expanded={open}
        data-pkbuy
        onClick={(event) => {
          keepFromApp(event);
          setOpen(!open);
        }}
      >
        {running ? texts.renew : texts.choose}
      </AppButton>
      {open && <RequestForm host={host} offer={offer} choice={choice} price={price} />}
      <a
        href={whatsappLink(host.salesNumber, `${host.salesMessage} — ${name}`)}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 items-center gap-1 text-[13.6px]"
      >
        <WhatsAppMark className="size-5" />
        {texts.askWhatsApp}
      </a>
    </article>
  );
}

/** Every package on one page, as on the home page: the bundles first, the large one over the whole width. */
export function PackageCards({ host, choice }: { host: AppHost; choice?: Choice }) {
  const { language } = useLanguage();
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const { groups, inEvery } = useTexts(PACKAGE_TEXTS);
  const { percent } = host.renewal;
  const offers = (host.config.packages ?? []).filter((offer) => offer.active !== 0 && !offer.coming_soon);
  if (!offers.length) return null;
  const basics = sharedFeatures(inCategory(offers, "level"), language);
  return (
    <>
      <CardTitle>{texts.packages}</CardTitle>
      {percent > 0 && <p className="mt-0 mb-3 text-sm text-muted">{texts.renewalNote(percent, RENEWAL_DAYS)}</p>}
      {categoriesOf(offers).map((category) => {
        if (category === "builder") return null;
        const hasBasicsBeside = category === "level" && basics.length > 0;
        return (
          <div key={category} className="mb-7">
            <h3 className="mt-3 mb-0.5 text-[17px] font-bold">{groups[category].title}</h3>
            <p className="mt-0 mb-4 text-sm text-muted">{groups[category].lead}</p>
            <div className="pkg grid grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))] gap-x-3.5 gap-y-5">
              {inCategory(offers, category).map((offer, index) => (
                <PackageCard
                  key={offer.id}
                  host={host}
                  offer={offer}
                  choice={choice?.plan === offer.id ? choice : null}
                  basics={basics}
                  hasBasicsBeside={hasBasicsBeside}
                  isWide={category === "bundle" && index === 0 && Boolean(offer.highlight)}
                />
              ))}
            </div>
            {hasBasicsBeside && (
              <div className="mt-3.5 rounded-[14px] bg-soft p-[18px] text-sm">
                <b>{inEvery}</b>
                <ul className="mt-1.5 mb-0 ps-5">
                  {basics.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
            {category === "bundle" && <CompareTable config={host.config} />}
          </div>
        );
      })}
    </>
  );
}
