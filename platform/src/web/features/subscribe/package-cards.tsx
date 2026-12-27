import { Check } from "lucide-react";
import { useState } from "react";
import type { AppHost, CoursePackage } from "../../app/host";
import { AppButton, appInput, CardTitle } from "../../app/ui";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { type Language, type Localized, useLanguage, useTexts } from "../../lib/language";
import { whatsappLink } from "../../lib/whatsapp";
import { codeOf, orderPath, requestPackage } from "../shop/shop-api";
import { keepFromApp } from "./keep-from-app";
import { SUBSCRIBE_TEXTS } from "./texts";

/** What the link of a parent or of an offer already chose: /app/?plan=…&level=…&child=…#shop */
export interface Choice {
  plan: string | null;
  level: string | null;
  child: string | null;
}

const textOf = (value: Localized | undefined, language: Language): string =>
  typeof value === "object" ? value[language] || value.en || value.ar || value.de || "" : (value ?? "");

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

function RequestForm({ host, offer, choice }: { host: AppHost; offer: CoursePackage; choice: Choice | null }) {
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
      quote: { currency, total: offer.price_new },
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

function PackageCard({ host, offer, choice }: { host: AppHost; offer: CoursePackage; choice: Choice | null }) {
  const { language } = useLanguage();
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const [open, setOpen] = useState(choice !== null);
  const contents = useContents(offer);
  const text = (value: Localized | undefined) => textOf(value, language);
  const name = text(offer.name);
  const badge = text(offer.badge);
  const duration = text(offer.duration);
  const features = offer.features?.[language] ?? offer.features?.en ?? offer.features?.ar ?? [];
  const running = host.currentPackage === offer.id;
  const list = "mt-2 mb-3.5 flex-1 list-none p-0 text-sm";
  const line = "relative py-1 ps-5";
  const tick = <Check aria-hidden className="absolute start-0 top-2 size-3.5 stroke-[3] text-success" />;

  return (
    <article
      data-pk={offer.id}
      // brings the chosen package (or its form) into view
      ref={(element) => {
        if (choice) element?.scrollIntoView({ block: choice.child ? "center" : "start" });
      }}
      className={`pk relative flex flex-col rounded-[14px] bg-white p-[18px] max-[700px]:flex-[0_0_78%] max-[700px]:snap-center ${
        offer.highlight ? "border-2 border-gold shadow-[0_10px_26px_rgb(245_183_0/.16)]" : "border border-line"
      }`}
    >
      {badge && (
        <span className="absolute start-3.5 -top-[11px] rounded-full bg-gold px-2.5 py-[3px] text-xs font-bold text-deep">
          {badge}
        </span>
      )}
      <h4 className="mt-0 mb-1 font-latin text-[15px] font-bold">{name}</h4>
      <p className="mt-0 mb-2.5 text-[14px] text-muted">{text(offer.tagline)}</p>
      <div className="pkp my-1 flex flex-wrap items-baseline gap-2">
        <b className="font-latin text-[24px] leading-[normal] font-extrabold text-navy">
          {amount(offer.price_new)} {text(host.config.currency) || "EGP"}
        </b>
        {(offer.price_old ?? 0) > offer.price_new && <s className="text-muted">{amount(offer.price_old ?? 0)}</s>}
      </div>
      {duration && <p className="mt-0 mb-2.5 text-[13.6px] text-muted">{duration}</p>}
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
      <ul className={list}>
        {features.map((feature) => (
          <li key={feature} className={line}>
            {tick}
            {feature}
          </li>
        ))}
      </ul>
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
      {open && <RequestForm host={host} offer={offer} choice={choice} />}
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

export function PackageCards({ host, choice }: { host: AppHost; choice?: Choice }) {
  const texts = useTexts(SUBSCRIBE_TEXTS);
  const offers = (host.config.packages ?? []).filter((offer) => offer.active !== 0 && !offer.coming_soon);
  if (!offers.length) return null;
  return (
    <>
      <CardTitle>{texts.packages}</CardTitle>
      <div className="pkg grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3.5 max-[700px]:-mx-1 max-[700px]:flex max-[700px]:snap-x max-[700px]:snap-mandatory max-[700px]:overflow-x-auto max-[700px]:px-0.5 max-[700px]:pt-3 max-[700px]:pb-3">
        {offers.map((offer) => (
          <PackageCard key={offer.id} host={host} offer={offer} choice={choice?.plan === offer.id ? choice : null} />
        ))}
      </div>
    </>
  );
}
