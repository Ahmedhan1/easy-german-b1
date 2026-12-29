import { Flame } from "lucide-react";
import { useEffect, useState } from "react";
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
  const seconds = Math.max(0, Math.floor((until - now) / 1000));
  const parts = [
    Math.floor(seconds / 86_400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  return (
    <span className="inline-flex gap-1.5 max-[561px]:flex-[1_1_100%] max-[561px]:justify-center">
      {parts.map((value, index) => (
        <span
          key={units[index]}
          className={`min-w-[46px] rounded-lg px-2 py-1 text-center font-latin text-[15px]/[1.1] font-bold text-white ${className}`}
        >
          {String(value).padStart(2, "0")}
          <small className="mt-0.5 block text-xs font-medium opacity-70">{units[index]}</small>
        </span>
      ))}
    </span>
  );
}

export function OfferBar() {
  const { localize } = useLanguage();
  const { config, knownOffer } = useSiteConfig();
  const offer = config ? config.flash : knownOffer;
  // a first visit keeps this height free, so the page does not move when the offer arrives
  const frame =
    "flex min-h-[41px] flex-wrap items-center justify-center gap-3 bg-deep px-3.5 py-1.5 text-[13px] font-semibold text-[#fff4cf] max-[561px]:gap-x-2.5 max-[561px]:gap-y-1.5";
  if (offer === undefined && !config) return <div className={frame} />;
  const until = offer?.ends_at ? Date.parse(offer.ends_at) : null;
  if (!offer?.active || (until && until < Date.now())) return <div id="flash" hidden />;
  return (
    <div id="flash" className={frame}>
      <Flame aria-hidden className="size-[22px] flex-none" />
      <span className="min-w-0 max-w-[60ch] flex-[1_1_0] max-[561px]:flex-[1_1_220px]">
        {localize(offer.label)} – {localize(offer.note)}
      </span>
      {until && <Countdown until={until} />}
    </div>
  );
}
