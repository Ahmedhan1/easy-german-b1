import { isCrawler } from "./first-language";
import type { SiteConfig } from "./site-config";
import { read, write } from "./storage";

/** The same browser caches the other pages use: ten minutes for the settings, one visit per tab and UTC day. */
const SESSION_KEY = "dd_cfg_s";
const VISIT_KEY = "dd_visit_day";
const MAX_AGE = 600_000;
const FRAME_KEY = "dd_cfg_l";
const FRAME_MAX_AGE = 6 * 3_600_000;

/** The settings, and with `visit` one more anonymous visit in the same request. */
export const CONFIG_PATH = (visit: boolean) => (visit ? "/api/config?visit=1" : "/api/config");

interface Kept {
  at: number;
  cfg: SiteConfig;
}
const isYounger = (kept: Kept | null, age: number): kept is Kept => kept !== null && Date.now() - kept.at < age;

/** Pages that show no prices, only the phone numbers and the offer, may use settings of the last hours. */
export function freshConfig(isWithoutPrices = false): SiteConfig | null {
  const kept = read<Kept>(() => sessionStorage, SESSION_KEY);
  if (isYounger(kept, MAX_AGE)) return kept.cfg;
  const older = isWithoutPrices ? read<Kept>(() => localStorage, FRAME_KEY) : null;
  return isYounger(older, FRAME_MAX_AGE) ? older.cfg : null;
}

export function keepConfig(config: SiteConfig) {
  write(() => sessionStorage, SESSION_KEY, { at: Date.now(), cfg: config });
  const { phones, wa_ask, flash, links } = config;
  if (phones) write(() => localStorage, FRAME_KEY, { at: Date.now(), cfg: { phones, wa_ask, flash, links } });
}

const today = () => new Date().toISOString().slice(0, 10);

/** The team in the admin area is no visitor. */
export function newVisit(): boolean {
  try {
    return !location.pathname.startsWith("/admin/") && !isCrawler() && sessionStorage.getItem(VISIT_KEY) !== today();
  } catch {
    return false;
  }
}

export function visitCounted() {
  try {
    sessionStorage.setItem(VISIT_KEY, today());
  } catch {
    // storage is blocked: newVisit() is false then
  }
}
