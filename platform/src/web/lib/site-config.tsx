import { createContext, type ReactNode, use, useEffect, useLayoutEffect, useState } from "react";
import { get } from "./api";
import type { Localized } from "./language";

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

/** The same browser caches the other pages use: ten minutes for the settings, and the last known offer for first paint. */
const SESSION_KEY = "dd_cfg_s";
const OFFER_KEY = "dd_cfg";
const MAX_AGE = 600_000;

function read<T>(storage: Storage, key: string): T | null {
  try {
    return JSON.parse(storage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

function write(storage: Storage, key: string, value: object) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // storage is full or blocked: the next page asks the server again
  }
}

async function loadConfig(): Promise<SiteConfig> {
  const cached = read<{ at: number; cfg: SiteConfig }>(sessionStorage, SESSION_KEY);
  if (cached && Date.now() - cached.at < MAX_AGE) return cached.cfg;
  const config = await get<SiteConfig>("/api/config");
  if (!config) return read<SiteConfig>(localStorage, OFFER_KEY) ?? {};
  write(sessionStorage, SESSION_KEY, { at: Date.now(), cfg: config });
  write(localStorage, OFFER_KEY, { flash: config.flash ?? null });
  return config;
}

interface ConfigValue {
  /** null until the settings have arrived. */
  config: SiteConfig | null;
  /** The offer of the last visit, shown until the settings have arrived; undefined on a first visit. */
  knownOffer: Offer | null | undefined;
}

const ConfigContext = createContext<ConfigValue>({ config: null, knownOffer: undefined });

export function SiteConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [knownOffer, setKnownOffer] = useState<Offer | null>();
  // not as the initial state: the first view has to be the one in the HTML (scripts/prerender.ts)
  useLayoutEffect(() => setKnownOffer(read<SiteConfig>(localStorage, OFFER_KEY)?.flash), []);
  useEffect(() => {
    void loadConfig().then(setConfig);
  }, []);
  return <ConfigContext value={{ config, knownOffer }}>{children}</ConfigContext>;
}

export const useSiteConfig = () => use(ConfigContext);
