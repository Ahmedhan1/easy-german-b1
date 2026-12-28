import { createContext, type ReactNode, use, useEffect, useLayoutEffect, useState } from "react";
import { get, post } from "./api";
import { CONFIG_PATH, freshConfig, keepConfig, newVisit, visitCounted } from "./config-request";
import { isCrawler } from "./first-language";
import type { Localized } from "./language";
import { read, write } from "./storage";

export interface Phone {
  number: string;
  whatsapp?: boolean;
}

interface Offer {
  active?: boolean;
  ends_at?: string;
  label?: Localized;
  note?: Localized;
}

export interface SiteConfig {
  phones?: Partial<Record<"sales" | "support" | "trainer", Phone[]>>;
  wa_ask?: Localized;
  flash?: Offer | null;
  links?: Record<string, string>;
  google?: string;
  turnstile?: string;
}

/** The last known offer, for the first paint of the next page. */
const OFFER_KEY = "dd_cfg";

const knownConfig = () => read<SiteConfig>(() => localStorage, OFFER_KEY);

async function loadConfig(isWithoutPrices: boolean): Promise<SiteConfig> {
  const visit = newVisit();
  if (visit) visitCounted();
  const fresh = freshConfig(isWithoutPrices);
  if (fresh) {
    if (visit) void post("/api/activity", { stage: "visit" }, "ar");
    return fresh;
  }
  const config = await get<SiteConfig>(CONFIG_PATH(visit));
  if (!config) return knownConfig() ?? {};
  keepConfig(config);
  write(() => localStorage, OFFER_KEY, { flash: config.flash ?? null });
  return config;
}

interface ConfigValue {
  /** null until the settings have arrived. */
  config: SiteConfig | null;
  /** The offer of the last visit, shown until the settings have arrived; undefined on a first visit. */
  knownOffer: Offer | null | undefined;
}

const ConfigContext = createContext<ConfigValue>({ config: null, knownOffer: undefined });

/** The header and the footer of an article are two trees; the settings are asked for once. */
let loading: Promise<SiteConfig> | undefined;

interface SiteConfigProviderProps {
  /** The page shows only phone numbers and the offer: settings of the last hours will do, and a search engine needs none. */
  isWithoutPrices?: boolean;
  children: ReactNode;
}
export function SiteConfigProvider({ isWithoutPrices = false, children }: SiteConfigProviderProps) {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [knownOffer, setKnownOffer] = useState<Offer | null>();
  // not as the initial state: the first view has to be the one in the HTML (scripts/prerender.ts)
  useLayoutEffect(() => setKnownOffer(knownConfig()?.flash), []);
  useEffect(() => {
    if (isWithoutPrices && isCrawler()) return;
    loading ??= loadConfig(isWithoutPrices);
    void loading.then(setConfig);
  }, [isWithoutPrices]);
  return <ConfigContext value={{ config, knownOffer }}>{children}</ConfigContext>;
}

export const useSiteConfig = () => use(ConfigContext);
