import { Check, Minus } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import type { CoursePackage, SiteConfig } from "../../lib/site-config";
import { inCategory } from "./packages";
import { useAmount } from "./price-notes";
import { PACKAGE_TEXTS } from "./texts-packages";

/** The packages with a trainer beside the cheapest single level, from what they really open. */
export function CompareTable({ config }: { config: SiteConfig }) {
  const { compare: texts } = useTexts(PACKAGE_TEXTS);
  const { localize } = useLanguage();
  const amount = useAmount();
  const offers = (config.packages ?? []).filter(({ coming_soon, ent }) => !coming_soon && ent && !ent.manual);
  const bundles = inCategory(offers, "bundle").slice(0, 3);
  const [single] = inCategory(offers, "level").sort((one, other) => one.price_new - other.price_new);
  if (bundles.length < 2) return null;
  const columns = single ? [...bundles, single] : bundles;
  const currency = localize(config.currency);
  /** The levels run for two or three months. */
  const months = (offer: CoursePackage) => {
    const all = (offer === single ? inCategory(offers, "level") : [offer]).map(({ ent }) => ent?.months ?? 0);
    const [shortest, longest] = [Math.min(...all), Math.max(...all)];
    return `${shortest < longest ? `${shortest}–` : ""}${texts.months(longest)}`;
  };

  const answer = (isSo: boolean) => (
    <>
      {isSo ? (
        <Check aria-hidden className="inline size-5 text-success" />
      ) : (
        <Minus aria-hidden className="inline size-5 text-[#8b93a7]" />
      )}
      <span className="sr-only">{isSo ? texts.yes : texts.no}</span>
    </>
  );
  const price = (offer: CoursePackage, value: number) => (
    <span className="font-semibold">
      {offer === single && `${texts.from} `}
      <span className="font-latin">{amount(value)}</span> {currency}
    </span>
  );
  const levelsIn = ({ ent }: CoursePackage) => (ent?.pick?.length ? 1 : ent?.levels?.length || 1);
  const rows: [string, (offer: CoursePackage) => ReactNode][] = [
    [
      texts.levels,
      (offer) =>
        offer === single || offer.ent?.pick?.length ? (
          texts.oneOf
        ) : (
          <bdi dir="ltr" className="font-latin">
            {offer.ent?.levels?.join(" · ")}
          </bdi>
        ),
    ],
    [texts.time, months],
    [texts.content, () => answer(true)],
    [texts.instant, () => answer(true)],
    [texts.trainer, ({ ent }) => answer(Boolean(ent?.trainer))],
    [texts.sessions, ({ ent }) => (ent?.sessions ? <b className="font-latin">{ent.sessions}</b> : answer(false))],
    [texts.price, (offer) => price(offer, offer.price_new)],
    [texts.forLevel, (offer) => price(offer, Math.round(offer.price_new / levelsIn(offer)))],
  ];
  const cell = "border-t border-line px-3 py-3 text-center text-[15px] max-[561px]:px-1.5 max-[561px]:text-sm";
  return (
    <section
      aria-label={texts.title}
      // the keyboard has to reach what lies outside on a small screen
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a region that scrolls
      tabIndex={0}
      className="relative mt-8 overflow-x-auto rounded-[20px] border border-line bg-white p-0! shadow-card"
    >
      <table className="w-full min-w-[600px] border-collapse max-[561px]:min-w-[500px]">
        <caption className="sticky start-0 w-fit px-5 pt-5 pb-3 text-start text-[19px] font-bold">
          {texts.title}
        </caption>
        <thead>
          <tr>
            <td className="sticky start-0 z-1 bg-white" />
            {columns.map((offer) => (
              <th
                key={offer.id}
                scope="col"
                className={`px-3 py-3 text-center text-[15px] font-bold max-[561px]:px-1.5 max-[561px]:text-sm ${offer.highlight ? "rounded-t-xl bg-gold-soft" : ""}`}
              >
                {offer === single ? texts.oneLevel : <bdi dir="ltr">{localize(offer.name)}</bdi>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, content]) => (
            <tr key={label}>
              <th
                scope="row"
                className="sticky start-0 z-1 w-[24%] min-w-[104px] border-t border-line bg-white px-4 py-3 max-[561px]:px-3 text-start text-[14.5px]/[1.45] font-medium"
              >
                {label}
              </th>
              {columns.map((offer) => (
                <td key={offer.id} className={`${cell} ${offer.highlight ? "bg-gold-soft" : ""}`}>
                  {content(offer)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
