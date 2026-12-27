import type { Localized } from "../../shared/languages";
import type { Catalog } from "../../shop/types";

/** A course package as the settings (/api/config) list it. */
export interface CoursePackage {
  id: string;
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

/** A section the student cannot open yet. */
export interface Lock {
  /** No subscription; a free trial or a plan without this section; or part of the plan from a later level. */
  reason: "account" | "trial" | "plan" | "level";
  section: string;
  name: string;
  about: string;
  level: string;
  /** The free trial has not been used. */
  mayTry: boolean;
}

/** What the existing student app hands over (scripts/app-hook.ts). */
export interface AppHost {
  view: HTMLElement;
  config: { packages?: CoursePackage[]; currency?: Localized };
  user: { phone?: string | null };
  /** The level reached in the course or in the placement test. */
  level: string;
  /** The package of the running subscription. */
  currentPackage: string;
  /** For a parent. */
  family: { id: number; name: string }[];
  salesNumber: string;
  /** The first message to the sales team, with the account's details. */
  salesMessage: string;
  /** The PDF books; kept for ten minutes. */
  catalog: () => Promise<Catalog | { ok: false } | null>;
  lockOf: (section: string) => Lock;
}
