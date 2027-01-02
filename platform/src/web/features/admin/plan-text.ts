import type { Language } from "../../../shared/languages";
import { type Texts, textIn } from "./content";

/** What a package contains. `pick`: one of these levels, to be chosen. */
interface Entitlement {
  pick?: string[];
  levels?: string[];
  months?: number;
  sessions?: number;
  trainer?: unknown;
}
export interface Package {
  id: string;
  category?: string;
  name?: Texts<string>;
  intro?: Texts<string>;
  badge?: Texts<string>;
  extras?: Texts<string[]>;
  price_old: number;
  price_new: number;
  /** Fixed prices abroad; without them they are worked out from the pounds. */
  prices?: { USD?: number; SAR?: number };
  highlight: unknown;
  coming_soon: unknown;
  active: unknown;
  ent?: Entitlement;
  /** Worked out by the server: the prices abroad, and what the package opens. */
  usd?: number;
  sar?: number;
  preview?: Partial<Record<Language, string[]>>;
}

export const planName = ({ id, name }: Pick<Package, "id" | "name">) =>
  textIn(name, "ar") || textIn(name, "en") || (typeof name === "string" && name) || id;

export const planText = ({ pick, levels = [], months, sessions, trainer }: Entitlement) =>
  [
    pick ? `مستوى واحد من ${pick.join(" / ")}` : levels.join(" + ") || "المستويات باختيار الإدارة",
    `${months} شهر`,
    `${sessions} جلسة`,
    trainer ? "يشمل متابعة مدرّب" : "بدون متابعة مدرّب تلقائية",
  ].join(" · ");
