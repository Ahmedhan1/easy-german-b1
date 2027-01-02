import type { Localized } from "../../shared/languages";

/** The settings of the school that every visitor may see (/api/config). */

export interface Phone {
  number: string;
  whatsapp?: boolean;
}

export interface Offer {
  active?: boolean;
  ends_at?: string;
  label?: Localized;
  note?: Localized;
}

/** A course package as the settings (/api/config) list it. */
export interface CoursePackage {
  id: string;
  /** The tab it stands in; without one it is a bundle. */
  category?: string;
  name: Localized;
  tagline?: Localized;
  badge?: Localized;
  duration?: Localized;
  features?: Partial<Record<"ar" | "en" | "de", string[]>>;
  price_new: number;
  price_old?: number;
  highlight?: unknown;
  active?: unknown;
  coming_soon?: unknown;
  ent?: {
    levels?: string[];
    pick?: string[] | null;
    months?: number;
    sessions?: number;
    trainer?: boolean;
    manual?: boolean;
  };
}

/** Prices of the package a visitor puts together. */
export interface BuilderPrices {
  levels?: Record<string, number>;
  addons?: { id: string; name: Localized; price: number; per_level?: boolean }[];
  /** Percent, by the number of levels. */
  discounts?: Record<string, number>;
}

interface Section {
  title?: Localized;
  text?: Localized;
}

export interface SiteConfig {
  currency?: Localized;
  packages?: CoursePackage[];
  /** What a renewal costs less, in percent. */
  renewal?: number;
  builder?: BuilderPrices;
  wa_buy?: Localized;
  hero?: { title?: Localized; sub?: Localized };
  stats?: { n: Localized; t: Localized }[];
  faqs?: { q: Localized; a: Localized }[];
  testimonials?: { name: string; text: Localized; meta?: Localized }[];
  jobs?: Section;
  travel?: Section;
  phones?: Partial<Record<"sales" | "support" | "trainer", Phone[]>>;
  wa_ask?: Localized;
  flash?: Offer | null;
  links?: Record<string, string>;
  google?: string;
  turnstile?: string;
  /** The AI assistant is switched on; the site can send e-mails. */
  ai?: unknown;
  mail?: unknown;
  trial?: { hours?: number };
}
