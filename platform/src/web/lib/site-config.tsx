import { createContext, type ReactNode, use, useEffect, useLayoutEffect, useState } from "react";
import { configOf, knownConfig } from "./config";
import type { Offer, SiteConfig } from "./config-types";
import { isCrawler } from "./first-language";

export type * from "./config-types";

interface ConfigValue {
  /** null until the settings have arrived. */
  config: SiteConfig | null;
  /** The offer of the last visit, shown until the settings have arrived; undefined on a first visit. */
  knownOffer: Offer | null | undefined;
}

const ConfigContext = createContext<ConfigValue>({ config: null, knownOffer: undefined });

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
    void configOf(isWithoutPrices).then(setConfig);
  }, [isWithoutPrices]);
  return <ConfigContext value={{ config, knownOffer }}>{children}</ConfigContext>;
}

export const useSiteConfig = () => use(ConfigContext);
