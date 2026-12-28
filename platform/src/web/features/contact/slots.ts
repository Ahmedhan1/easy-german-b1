import type { Language } from "../../../shared/languages";

export interface Slot {
  id: number;
  starts_at: string;
}

const LOCALES = { ar: "ar-EG-u-nu-latn", en: "en-GB", de: "de-DE" };
const inCairo = { timeZone: "Africa/Cairo" };

export const timeOf = ({ starts_at }: Slot, language: Language): string =>
  new Date(starts_at).toLocaleTimeString(LOCALES[language], { hour: "numeric", minute: "2-digit", ...inCairo });

/** The free times by the day in Cairo, in the order they came. */
export function byDay(slots: Slot[], language: Language): [string, Slot[]][] {
  const days = new Map<string, Slot[]>();
  for (const slot of slots) {
    const options = { weekday: "long", day: "numeric", month: "long", ...inCairo } as const;
    const day = new Date(slot.starts_at).toLocaleDateString(LOCALES[language], options);
    days.set(day, [...(days.get(day) ?? []), slot]);
  }
  return [...days];
}
