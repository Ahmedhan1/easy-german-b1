import { Check, Clock, GraduationCap, Lock } from "lucide-react";
import { buttonClass } from "../../components/button";
import { salesPhone } from "../../lib/config";
import { useLanguage, useTexts } from "../../lib/language";
import type { CoursePackage, SiteConfig } from "../../lib/site-config";
import { whatsappLink } from "../../lib/whatsapp";
import { levelsOf, savingOf } from "./packages";
import { PACKAGE_TEXTS } from "./texts-packages";

/** Latin digits in every language; German groups them with a point. */
export function useAmount() {
  const { language } = useLanguage();
  return (value: number) => Number(value).toLocaleString(language === "de" ? "de-DE" : "en-US");
}

interface PackageCardProps {
  config: SiteConfig;
  offer: CoursePackage;
  /** The level somebody looked for: the card then also says what the package opens. */
  foundFor: string | undefined;
}
export function PackageCard({ config, offer, foundFor }: PackageCardProps) {
  const texts = useTexts(PACKAGE_TEXTS);
  const { language, localize } = useLanguage();
  const amount = useAmount();
  const name = localize(offer.name);
  const badge = localize(offer.badge);
  const saving = savingOf(offer);
  const features = offer.features?.[language] ?? offer.features?.ar ?? offer.features?.en ?? [];
  const isSoon = Boolean(offer.coming_soon);
  const isMain = Boolean(offer.highlight) && !isSoon;
  const mark = isSoon ? texts.soon : isMain ? `⭐ ${badge || texts.popular}` : badge;
  const look = isSoon
    ? "border border-line bg-[repeating-linear-gradient(135deg,#fff_0_14px,#fafbfd_14px_28px)] shadow-card"
    : isMain
      ? "border-2 border-gold bg-white shadow-[0_24px_60px_rgb(242_183_5/0.22)]"
      : "border border-line bg-white shadow-card";
  const line = "flex gap-2.5 py-[7px] text-[15px]/[1.5]";
  return (
    <article className={`pk relative flex min-w-0 flex-col rounded-[20px] p-7 ${look}`}>
      {mark && (
        <span
          className={`absolute start-6 -top-[13px] inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12.5px] font-bold ${isMain ? "bg-gold text-deep" : "bg-navy text-white"}`}
        >
          {isSoon && <Lock aria-hidden className="size-4" />} {mark}
        </span>
      )}
      <h3 dir="ltr" className="mt-0.5 mb-1 font-latin text-[23px]/[1.25] font-extrabold rtl:text-right">
        {name}
      </h3>
      <p className="min-h-[46px] text-[15px] text-muted">{localize(offer.tagline)}</p>
      {!isSoon && (
        <>
          <p className="mt-4 mb-0.5 flex flex-wrap items-baseline gap-2">
            <span className="font-latin text-[40px]/none font-extrabold tracking-[-0.02em]">
              {amount(offer.price_new)}
            </span>
            <span className="font-bold text-muted">{localize(config.currency)}</span>
            {saving > 0 && (
              <>
                <s className="text-[17px] text-[#6b7385]">{amount(offer.price_old ?? 0)}</s>
                <span className="rounded-lg bg-[#fde7ea] px-2 py-0.5 text-[13px] font-bold text-[#a3132a]">
                  {texts.save} {saving}%
                </span>
              </>
            )}
          </p>
          <p className="mb-4 flex items-center gap-1.5 text-sm text-muted">
            <Clock aria-hidden className="size-4" /> {texts.duration}: {localize(offer.duration)}
          </p>
        </>
      )}
      {foundFor && (
        <p className="mb-3 rounded-[10px] bg-soft px-3 py-2 text-sm">
          {offer.ent?.pick?.length ? texts.pickOne : texts.included} ·{" "}
          <bdi dir="ltr">{levelsOf(offer).join(" · ")}</bdi>
          <br />
          {texts.sessions} · {amount(offer.ent?.sessions ?? 0)}
        </p>
      )}
      <ul className="mb-[22px] flex-1">
        {features.map((feature) => (
          <li key={feature} className={line}>
            <Check aria-hidden className="mt-0.5 size-[18px] flex-none text-success" />
            <span className="min-w-0">{feature}</span>
          </li>
        ))}
        {!isSoon && offer.category !== "special" && (
          <li className={line}>
            <span>
              <b>{texts.certificate}</b>{" "}
              <a href="/verify/" aria-label={texts.certificate} className="text-[13px] underline">
                ↗
              </a>
            </span>
          </li>
        )}
      </ul>
      {isSoon ? (
        <a
          href={whatsappLink(salesPhone(config)?.number ?? "", `${localize(config.wa_ask)} (${name})`)}
          target="_blank"
          rel="noopener"
          className={buttonClass({ variant: "soft", className: "w-full" })}
        >
          {texts.notify}
        </a>
      ) : (
        <a
          href={`/account/?${new URLSearchParams({ plan: offer.id, level: foundFor ?? "" })}`}
          className={buttonClass({ variant: isMain ? "gold" : "navy", className: "w-full" })}
        >
          <GraduationCap aria-hidden className="size-[19px]" /> {texts.subscribe}
        </a>
      )}
    </article>
  );
}
