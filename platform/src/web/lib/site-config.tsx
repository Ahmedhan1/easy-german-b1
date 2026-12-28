import { createContext, type ReactNode, use, useEffect, useLayoutEffect, useState } from "react";
import { get, post } from "./api";
import { CONFIG_PATH, freshConfig, keepConfig, newVisit, visitCounted } from "./config-request";
import type { Offer, Phone, SiteConfig } from "./config-types";
import { isCrawler } from "./first-language";
import { read, write } from "./storage";

export type * from "./config-types";

/** Where questions about a course go. */
export const salesPhone = ({ phones }: SiteConfig): Phone | undefined =>
  phones?.sales?.find((phone) => phone.whatsapp) ?? phones?.sales?.[0];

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
const loading = new Map<boolean, Promise<SiteConfig>>();
function configOf(isWithoutPrices: boolean): Promise<SiteConfig> {
  // a form in an article needs all settings: what its header has just asked for is not asked for twice
  const before = isWithoutPrices ? undefined : loading.get(true);
  const config =
    loading.get(isWithoutPrices) ?? (before ? before.then(() => loadConfig(false)) : loadConfig(isWithoutPrices));
  loading.set(isWithoutPrices, config);
  return config;
}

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
