import type { Texts } from "./content";
import type { Rule } from "./plan-access";
import type { Faq, SocialMedium, Stat, Testimonial } from "./settings-text";

export interface Phone {
  label: string;
  number: string;
  whatsapp: boolean;
}
export type PhoneList = "sales" | "support" | "trainer";
export type Tier = "entry" | "middle" | "top";
interface TitleAndText {
  title?: Texts<string>;
  text?: Texts<string>;
}

/** What the page of settings changes; the server keeps more. */
export interface Settings {
  phones: Partial<Record<PhoneList, Phone[]>>;
  flash?: { active?: boolean; label?: Texts<string>; note?: Texts<string>; ends_at?: string };
  currency?: Texts<string>;
  wa_buy?: Texts<string>;
  wa_ask?: Texts<string>;
  hero: { title?: Texts<string>; sub?: Texts<string> };
  stats?: Stat[];
  jobs: TitleAndText;
  travel: TitleAndText;
  faqs?: Faq[];
  testimonials?: Testimonial[];
  trial?: { hours?: number };
  links?: Partial<Record<SocialMedium | "books", string>>;
  alerts?: { email?: string };
  rules?: { exam_review?: boolean };
  access?: { enforce_end?: boolean; grace_days?: number };
  arcade?: {
    enabled?: boolean;
    staff_only?: boolean;
    mission_goal?: number;
    demo?: { hours?: number };
    default_tier?: Tier;
    plan_tier?: Record<string, Tier>;
    tiers?: Partial<Record<Tier, { daily?: number; games?: string[] }>>;
  };
  plan_access?: { sections?: Record<string, Partial<Rule>> };
  reading?: { enabled?: boolean };
}

/**
 * Only what was changed is sent. Prices of a package, numbers and translations may have been edited by somebody else in
 * the meantime, and stay as they are.
 */
export const changedSettings = (saved: Settings, now: Settings): Partial<Settings> =>
  Object.fromEntries(
    Object.entries(now).filter(
      ([name, value]) => JSON.stringify(value) !== JSON.stringify(saved[name as keyof Settings]),
    ),
  );
