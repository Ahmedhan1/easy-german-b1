import type { Offer } from "./config-types";

export const endOf = (offer: Offer | null | undefined) => (offer?.ends_at ? Date.parse(offer.ends_at) : null);
export function isRunning(offer: Offer | null | undefined): offer is Offer {
  const until = endOf(offer);
  return Boolean(offer?.active) && !(until && until < Date.now());
}

/** Days, hours, minutes and seconds, each with two digits. */
export function countdownParts(until: number, now: number): string[] {
  const seconds = Math.max(0, Math.floor((until - now) / 1000));
  return [
    Math.floor(seconds / 86_400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ].map((value) => String(value).padStart(2, "0"));
}
