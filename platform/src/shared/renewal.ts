/** Who renews gets a little off today's price; the server decides, the page shows the same. */

export const RENEWAL_PERCENT = 10;
/** More than this and a package with a trainer no longer covers its costs (docs/business/PRICING.md). */
export const MOST_RENEWAL_PERCENT = 15;
/** So long after its end a subscription still counts as renewed. */
export const RENEWAL_DAYS = 30;

const DAY = 86_400_000;
/** One level without a trainer: the next level continues the subscription. */
const SINGLE_LEVELS = ["a1", "a2", "b1", "b2", "c1"];

interface Plan {
  package: string | null;
  end?: string | null | undefined;
}

/** The same package again, or the next single level, while the last subscription runs or up to 30 days later. */
export function isRenewal(last: Plan | null | undefined, wanted: string, now = Date.now()): boolean {
  if (!last?.package) return false;
  const continues = last.package === wanted || (SINGLE_LEVELS.includes(last.package) && SINGLE_LEVELS.includes(wanted));
  const end = Date.parse(last.end ?? "");
  return continues && (Number.isNaN(end) || end + RENEWAL_DAYS * DAY >= now);
}

/** Whole units of the currency, rounded up. */
export const renewalPrice = (price: number, percent: number): number =>
  Math.ceil((price * (100 - percent)) / 100 - 1e-9);
