type BookLanguage = "ar" | "en";
type Pages = Partial<Record<BookLanguage, Record<number, number>>>;
interface BookSession {
  n: number;
  /** The goal; the grammar; the days of the study plan it covers. */
  t: Record<BookLanguage, string>;
  g: string | null;
  d: [first: number, last: number];
}
/** The trainer's book: every session of every volume, and its page in the two files (staff/book/web.json). */
export interface TrainerBook {
  ok: boolean;
  v: Record<string, BookSession[] | undefined>;
  /** The manual, by "package/volume". */
  g: Record<string, Pages | undefined>;
  /** What the student sees on the shared screen. */
  s: Record<string, Pages | undefined>;
}

export const PACKAGES: [name: string, title: string][] = [
  ["pro", "Pro + ترينر"],
  ["ziel", "Ziel Deutschland"],
  ["komplett", "Komplett A1 → C1"],
  ["private", "خاص 1:1"],
  ["exam", "تدريب امتحان"],
  ["club", "Speaking Club"],
  ["kids_pro", "أطفال + ترينر"],
];
const LANGUAGE_KEY = "tbL";
export const savedLanguage = (): BookLanguage => {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
};
export function saveLanguage(language: BookLanguage) {
  try {
    localStorage.setItem(LANGUAGE_KEY, language);
  } catch {
    // blocked storage: the choice holds until the page is left
  }
}
export type { BookLanguage };

export function volumeName(volume: string): string {
  if (volume === "career") return "الشهر الأخير: الشغل والمقابلات";
  if (volume === "kids-pro") return "الأطفال";
  return (/[abc][12]/.exec(volume)?.[0] ?? "").toUpperCase();
}
export const volumesOf = (book: TrainerBook, name: string) =>
  Object.keys(book.g)
    .filter((key) => key.startsWith(`${name}/`))
    .map((key) => key.slice(name.length + 1));

/** The manual that fits the subscription; the first one of the volume when none has its name. */
export function packageFor(book: TrainerBook, subscription: string | null, volume: string): string {
  const names = Object.keys(book.g)
    .filter((key) => key.split("/")[1] === volume)
    .map((key) => key.split("/")[0] ?? "");
  const wanted = (subscription ?? "").toLowerCase().replace("kids_pro", "");
  return names.find((name) => wanted.startsWith(name)) ?? names[0] ?? "";
}

const file = (name: string, language: BookLanguage, page: number | undefined) =>
  `/api/admin/staff-file?f=${encodeURIComponent(`book/${name}.${language}.pdf`)}${page ? `#page=${page}` : ""}`;
/** The two files, at one session or from the start. */
export const bookFiles = (book: TrainerBook, name: string, volume: string, language: BookLanguage, session = 0) => ({
  manual: file(`guide-${name}-${volume}`, language, book.g[`${name}/${volume}`]?.[language]?.[session]),
  screen: file(`screen-${volume}`, language, book.s[volume]?.[language]?.[session]),
});
export const planFile = (volume: string) => `/api/admin/plan-pdf?v=${encodeURIComponent(volume)}&l=ar`;

export interface NextSession {
  volume: string;
  session: BookSession;
  /** Sessions of the volume, and volumes of the student. */
  all: number;
  volumes: number;
}
/** The next session: one that was chosen, the one of the student's day, or by the number of sessions already held. */
export function nextSession(
  book: TrainerBook,
  volumes: string[],
  {
    held = 0,
    chosen,
    day = 0,
  }: { held?: number; chosen?: { volume: string; number: number } | undefined; day?: number },
): NextSession | undefined {
  const known = volumes.filter((volume) => book.v[volume]?.length);
  let volume = known[0];
  if (!volume) return;
  let number = held + 1;
  for (const [place, one] of known.entries()) {
    volume = one;
    const length = book.v[one]?.length ?? 0;
    if (number <= length || place === known.length - 1) break;
    number -= length;
  }
  if (chosen && book.v[chosen.volume]) {
    volume = chosen.volume;
    number = chosen.number || (book.v[volume]?.findIndex(({ d: [, last] }) => day <= last) ?? 0) + 1 || 1;
  }
  const sessions = book.v[volume] ?? [];
  const session = sessions[Math.min(number, sessions.length) - 1];
  return session && { volume, session, all: sessions.length, volumes: known.length };
}
