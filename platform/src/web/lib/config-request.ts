import { isCrawler } from "./first-language";
import type { SiteConfig } from "./site-config";

/** The same browser caches the other pages use: ten minutes for the settings, one visit per tab and UTC day. */
const SESSION_KEY = "dd_cfg_s";
const VISIT_KEY = "dd_visit_day";
const MAX_AGE = 600_000;

export function read<T>(storage: () => Storage, key: string): T | null {
  try {
    return JSON.parse(storage().getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export function write(storage: () => Storage, key: string, value: object) {
  try {
    storage().setItem(key, JSON.stringify(value));
  } catch {
    // storage is full or blocked: the next page asks the server again
  }
}

/** The settings, and with `visit` one more anonymous visit in the same request. */
export const CONFIG_PATH = (visit: boolean) => (visit ? "/api/config?visit=1" : "/api/config");

export function freshConfig(): SiteConfig | null {
  const cached = read<{ at: number; cfg: SiteConfig }>(() => sessionStorage, SESSION_KEY);
  return cached && Date.now() - cached.at < MAX_AGE ? cached.cfg : null;
}

export const keepConfig = (config: SiteConfig) =>
  write(() => sessionStorage, SESSION_KEY, { at: Date.now(), cfg: config });

const today = () => new Date().toISOString().slice(0, 10);

export function newVisit(): boolean {
  try {
    return !isCrawler() && sessionStorage.getItem(VISIT_KEY) !== today();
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
