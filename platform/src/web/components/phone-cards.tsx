import { GraduationCap, Headset, Phone as PhoneIcon } from "lucide-react";
import { useLanguage, useTexts } from "../lib/language";
import { useSiteConfig } from "../lib/site-config";
import { whatsappLink } from "../lib/whatsapp";
import { buttonClass } from "./button";
import { PHONE_TEXTS } from "./phone-texts";
import { WhatsAppMark } from "./whatsapp-mark";

const GROUPS = [
  ["sales", PhoneIcon],
  ["support", Headset],
  ["trainer", GraduationCap],
] as const;

/** Every phone number of the school, on the home page (dark) and on the contact page. */
export function PhoneCards({ dark = false }: { dark?: boolean }) {
  const texts = useTexts(PHONE_TEXTS);
  const { localize } = useLanguage();
  const { config } = useSiteConfig();
  const small = "size-[19px]";
  return (
    <div id="phones" className="grid grid-cols-3 gap-5 max-[1020px]:grid-cols-2 max-[640px]:grid-cols-1">
      {GROUPS.map(([group, Icon]) => (
        <section
          key={group}
          className={`min-w-0 rounded-[20px] border p-[26px] ${dark ? "border-white/10 bg-white/5 text-white" : "border-line bg-white shadow-card"}`}
        >
          <h3 className="mb-2.5 flex items-center gap-2 text-[19px]/[1.25] font-bold">
            <Icon aria-hidden className="size-[22px] flex-none" /> {texts[group]}
          </h3>
          {config?.phones?.[group]?.map(({ number, whatsapp }) => (
            <div
              key={number}
              className={`flex items-center justify-between gap-2.5 py-2.5 ${dark ? "border-b border-white/8 last:border-0" : ""}`}
            >
              <b dir="ltr" className="font-latin text-[17px]">
                {number}
              </b>
              {whatsapp ? (
                <a
                  href={whatsappLink(number, localize(config.wa_ask))}
                  target="_blank"
                  rel="noopener"
                  className={buttonClass({ variant: "whatsapp", size: "small" })}
                >
                  <WhatsAppMark className={small} /> {texts.whatsapp}
                </a>
              ) : (
                <a
                  href={`tel:${number}`}
                  className={buttonClass({ variant: dark ? "outline" : "soft", size: "small" })}
                >
                  <PhoneIcon aria-hidden className={small} /> {texts.call}
                </a>
              )}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
