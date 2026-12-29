import { get, post } from "./api";
import { CONFIG_PATH, freshConfig, keepConfig, newVisit, visitCounted } from "./config-request";
import type { Phone, SiteConfig } from "./config-types";
import { read, write } from "./storage";

/** Where questions about a course go. */
export const salesPhone = ({ phones }: SiteConfig): Phone | undefined =>
  phones?.sales?.find((phone) => phone.whatsapp) ?? phones?.sales?.[0];

/** The last known offer, for the first paint of the next page. */
const OFFER_KEY = "dd_cfg";

export const knownConfig = () => read<SiteConfig>(() => localStorage, OFFER_KEY);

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

/** The header and the footer of an article are two trees; the settings are asked for once. */
const loading = new Map<boolean, Promise<SiteConfig>>();
export function configOf(isWithoutPrices: boolean): Promise<SiteConfig> {
  // a form in an article needs all settings: what its header has just asked for is not asked for twice
  const before = isWithoutPrices ? undefined : loading.get(true);
  const config =
    loading.get(isWithoutPrices) ?? (before ? before.then(() => loadConfig(false)) : loadConfig(isWithoutPrices));
  loading.set(isWithoutPrices, config);
  return config;
}
