import { Check, Clock, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { buttonClass } from "../../components/button";
import { salesPhone } from "../../lib/config";
import { useLanguage, useTexts } from "../../lib/language";
import type { CoursePackage, SiteConfig } from "../../lib/site-config";
import { whatsappLink } from "../../lib/whatsapp";
import { featuresOf, levelsOf, savingOf } from "./packages";
import { PriceNotes, useAmount } from "./price-notes";
import { PACKAGE_TEXTS } from "./texts-packages";

interface PackageCardProps {
  config: SiteConfig;
  offer: CoursePackage;
  /** The level somebody looked for: the card then also says what the package opens. */
  foundFor?: string | undefined;
  /** What every course package holds. */
  basics?: string[];
  /** The basics stand beside the cards once; otherwise they open on the card. */
  hasBasicsBeside?: boolean;
  /** The highlighted package over the whole width, with everything it holds beside the price. */
  isWide?: boolean;
}
export function PackageCard({
  config,
  offer,
  foundFor,
  basics = [],
  hasBasicsBeside = false,
  isWide = false,
}: PackageCardProps) {
  const texts = useTexts(PACKAGE_TEXTS);
  const { language, localize } = useLanguage();
  const amount = useAmount();
  const name = localize(offer.name);
  const badge = localize(offer.badge);
  const saving = savingOf(offer);
  const duration = localize(offer.duration);
  const { levels = [] } = offer.ent ?? {};
  // what the heading and the line under the price say already
  const isSaid = (line: string) =>
    (duration !== "" && line.includes(duration)) || (levels.length === 1 && line.endsWith(`: ${levels[0]}`));
  const features = featuresOf(offer, language).filter((line) => isWide || !isSaid(line));
  const [own, common] = [
    features.filter((line) => isWide || !basics.includes(line)),
    features.filter((line) => !isWide && basics.includes(line)),
  ];
  const isSoon = Boolean(offer.coming_soon);
  const isMain = Boolean(offer.highlight) && !isSoon;
  const mark = isSoon ? texts.soon : badge;
  const look = isSoon
    ? "border border-line bg-[repeating-linear-gradient(135deg,#fff_0_14px,#fafbfd_14px_28px)] shadow-card"
    : isMain
      ? "border-2 border-gold bg-white shadow-[0_24px_60px_rgb(242_183_5/0.22)]"
      : "border border-line bg-white shadow-card";
  const wide = isWide
    ? "col-span-full grid grid-cols-[0.85fr_1.15fr] gap-x-10 max-[901px]:grid-cols-1"
    : "flex flex-col";
  const item = (content: ReactNode, key: string) => (
    <li key={key} className="flex break-inside-avoid gap-2.5 py-[7px] text-[15px]/[1.5]">
      <Check aria-hidden className="mt-0.5 size-[18px] flex-none text-success" />
      <span className="min-w-0">{content}</span>
    </li>
  );
  const hasCertificate = !isSoon && !hasBasicsBeside && offer.category !== "special";
  const list = (
    <div className={isWide ? "self-center" : "mb-[22px] flex-1"}>
      <ul className={isWide ? "min-[1021px]:columns-2 min-[1021px]:gap-x-7" : ""}>
        {own.map((feature) => item(feature, feature))}
        {hasCertificate &&
          item(
            <a href="/verify/" className="text-ink underline decoration-line underline-offset-4">
              {texts.certificate}
            </a>,
            "certificate",
          )}
      </ul>
      {common.length > 0 && !hasBasicsBeside && (
        <details className="mt-1.5">
          <summary className="flex min-h-11 w-fit cursor-pointer items-center text-[15px] font-semibold text-navy underline decoration-line underline-offset-4">
            {texts.andAll}
          </summary>
          <ul>{common.map((feature) => item(feature, feature))}</ul>
        </details>
      )}
    </div>
  );
  return (
    <article
      data-package={offer.id}
      className={`pk relative min-w-0 rounded-[20px] p-7 max-[401px]:p-5 ${offer.category === "level" ? "min-[1102px]:p-5" : ""} ${wide} ${look}`}
    >
      {mark && (
        <span
          className={`absolute start-6 -top-[13px] inline-flex items-center gap-1 rounded-full px-3 py-1 text-[12.5px] font-bold ${isMain ? "bg-gold text-deep" : "bg-navy text-white"}`}
        >
          {isSoon && <Lock aria-hidden className="size-4" />} {mark}
        </span>
      )}
      <div className={isWide ? "flex flex-col" : "contents"}>
        <h4
          dir="ltr"
          className={`mt-0.5 mb-1 font-latin leading-[1.25] font-extrabold rtl:text-right ${isWide ? "text-[clamp(26px,3vw,34px)]" : "text-[23px]"}`}
        >
          {name}
        </h4>
        <p className="text-[15px] text-muted">{localize(offer.tagline)}</p>
        {!isSoon && (
          <div className="mt-4 mb-4">
            <p className="mb-0.5 flex flex-wrap items-baseline gap-2">
              <span
                className={`font-latin leading-none font-extrabold tracking-[-0.02em] ${isWide ? "text-[52px]" : "text-[40px]"}`}
              >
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
            <p className="flex items-center gap-1.5 text-sm text-muted">
              <Clock aria-hidden className="size-4" /> {texts.duration}: {duration}
            </p>
            <PriceNotes config={config} offer={offer} />
          </div>
        )}
        {foundFor && (
          <p className="mb-3 rounded-[10px] bg-soft px-3 py-2 text-sm">
            {offer.ent?.pick?.length ? texts.pickOne : texts.included} ·{" "}
            <bdi dir="ltr">{levelsOf(offer).join(" · ")}</bdi>
            <br />
            {texts.sessions} · {amount(offer.ent?.sessions ?? 0)}
          </p>
        )}
        {!isWide && list}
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
            aria-label={`${texts.subscribe}: ${name}`}
            className={buttonClass({
              variant: isMain ? "gold" : "navy",
              className: "w-full px-3! text-center whitespace-normal! max-[901px]:mb-2",
            })}
          >
            {texts.subscribe}
          </a>
        )}
      </div>
      {isWide && list}
    </article>
  );
}
