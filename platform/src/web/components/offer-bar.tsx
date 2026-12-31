import { Flame } from "lucide-react";
import { useEffect, useState } from "react";
import { countdownParts, endOf, isRunning } from "../lib/countdown";
import { useLanguage, useTexts } from "../lib/language";
import { useSiteConfig } from "../lib/site-config";

const UNITS = {
  ar: ["يوم", "ساعة", "دقيقة", "ثانية"],
  en: ["days", "hrs", "min", "sec"],
  de: ["Tage", "Std", "Min", "Sek"],
};

export function Countdown({ until, className = "bg-black/28" }: { until: number; className?: string }) {
  const units = useTexts(UNITS);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="inline-flex gap-1.5 max-[561px]:flex-[1_1_100%] max-[561px]:justify-center">
      {countdownParts(until, now).map((value, index) => (
        <span
          key={units[index]}
          className={`min-w-[46px] rounded-lg px-2 py-1 text-center font-latin text-[15px]/[1.1] font-bold text-white ${className}`}
        >
          <span data-offer-part>{value}</span>
          <small className="mt-0.5 block text-xs font-medium opacity-70">{units[index]}</small>
        </span>
      ))}
    </span>
  );
}

// a first visit keeps the height of the offer free (two lines on a phone), so the page does not move when it arrives
const FRAME =
  "flex min-h-[41px] flex-wrap items-center justify-center gap-3 bg-deep px-3.5 py-1.5 text-[13px] font-semibold text-[#fff4cf] max-[561px]:gap-x-2.5 max-[561px]:gap-y-1.5";

const KEPT = "min-h-[54.5px]! max-[561px]:min-h-[82.6px]!";

/** An article fills in its text and its numbers without React (src/web/content/offer.ts). */
export const Offer = ({ text, until, place = "" }: { text: string; until: number | null; place?: string }) => (
  <div id="flash" className={`${FRAME} ${place}`}>
    <Flame aria-hidden className="size-[22px] flex-none" />
    <span data-offer-text className="min-w-0 max-w-[60ch] flex-[1_1_0] max-[561px]:flex-[1_1_220px]">
      {text}
    </span>
    {until && <Countdown until={until} />}
  </div>
);

export function OfferBar() {
  const { localize } = useLanguage();
  const { config, knownOffer } = useSiteConfig();
  // an offer without a countdown is lower than the place kept for it; on this first visit it fills that place
  const [place] = useState(knownOffer === undefined ? KEPT : "");
  const offer = config ? config.flash : knownOffer;
  if (offer === undefined && !config) return <div className={`${FRAME} ${KEPT}`} />;
  const until = endOf(offer);
  if (!isRunning(offer)) return <div id="flash" hidden />;
  return <Offer text={`${localize(offer.label)} – ${localize(offer.note)}`} until={until} place={place} />;
}
