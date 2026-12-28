import { ArrowRight, Gift, Sparkles } from "lucide-react";
import { buttonClass } from "../../components/button";
import { useLanguage, useTexts } from "../../lib/language";
import { useSiteConfig } from "../../lib/site-config";
import { Sample } from "./sample";
import { goldButton } from "./sections";
import { HOME_TEXTS } from "./texts";

/** What stands behind the three dots is the promise and gets a colour. */
function Title({ children }: { children: string }) {
  const [, start, promise] = /^(.*?…)\s*(.+)$/s.exec(children) ?? [];
  if (!promise) return children;
  return (
    <>
      {start} <em className="text-[#8a5e00] not-italic">{promise}</em>
    </>
  );
}

export function Hero() {
  const { hero: texts } = useTexts(HOME_TEXTS);
  const { localize } = useLanguage();
  const { config } = useSiteConfig();
  const wide = "max-[560px]:flex-[1_1_100%]";
  return (
    <section className="overflow-hidden py-[clamp(32px,4.6vw,76px)]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center gap-[5%] px-[22px] max-[940px]:max-w-[680px] max-[940px]:grid-cols-1 max-[940px]:gap-7">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#fff1c4] px-3 py-1.5 text-[13.5px] font-semibold text-[#6a4700]">
            <Sparkles aria-hidden className="size-4 flex-none" /> {texts.pill}
          </span>
          <h1
            id="heroTitle"
            className="my-5 text-[clamp(40px,4.3vw,64px)]/[1.16] font-bold tracking-[-0.035em] text-balance max-[940px]:text-[clamp(36px,6vw,48px)] max-[700px]:my-3.5 rtl:leading-[1.4] rtl:tracking-normal"
          >
            <Title>{localize(config?.hero?.title) || texts.title}</Title>
          </h1>
          <p className="max-w-[590px] text-lg/[1.7] text-[#4a556e] max-[700px]:text-base/[1.7]">
            {localize(config?.hero?.sub) || texts.sub}
          </p>
          <div className="mt-[22px] mb-3 flex flex-wrap items-center gap-2.5">
            <a href="/test/" className={goldButton(wide)}>
              {texts.test} <ArrowRight aria-hidden className="size-[19px] rtl:-scale-x-100" />
            </a>
            <a
              href="/trial/"
              className={buttonClass({ variant: "outline", className: `${wide} border-[#9aa6bd]! text-navy` })}
            >
              <Gift aria-hidden className="size-[19px]" /> {texts.chapter}
            </a>
            <a
              href="#packages"
              className="inline-flex items-center gap-1.5 px-1.5 py-2.5 font-semibold text-[#8a5e00] max-[700px]:hidden"
            >
              {texts.packages} <ArrowRight aria-hidden className="size-[18px] rtl:-scale-x-100" />
            </a>
          </div>
          <p className="flex items-center gap-2 text-sm/[1.6] text-[#56607a]">
            <Gift aria-hidden className="size-[22px] flex-none text-gold" /> {texts.note}
          </p>
        </div>
        <Sample />
      </div>
    </section>
  );
}

export function Stats() {
  const { localize } = useLanguage();
  const { config } = useSiteConfig();
  return (
    <div className="min-h-[116px] max-[700px]:min-h-[229px] ltr:min-h-[145px] max-[700px]:ltr:min-h-[258px] bg-navy text-[#eef1f8]">
      <div
        id="stats"
        className="mx-auto grid max-w-[1200px] grid-cols-4 gap-4 px-[22px] py-6 text-center max-[700px]:grid-cols-2"
      >
        {config?.stats?.map(({ n, t }) => (
          <div key={localize(t)} className="border-white/20 not-first:border-s max-[700px]:nth-3:border-0">
            <b className="block font-latin text-[32px] leading-[normal] font-extrabold tracking-[-0.02em] text-[#ffd378]">
              {localize(n)}
            </b>
            <span className="text-[15px] text-[#dce3f5]">{localize(t)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
