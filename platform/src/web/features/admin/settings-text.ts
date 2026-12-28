/** Lists of the site that are edited as text, one entry in each line. An entry keeps its texts in the other languages. */
import type { Language } from "../../../shared/languages";
import { linesOf, type Texts, textIn, withText } from "./content";

export interface Stat {
  n: string;
  t: Texts<string>;
}
export interface Faq {
  q: Texts<string>;
  a: Texts<string>;
}
export interface Testimonial {
  name: string;
  meta: Texts<string>;
  text: Texts<string>;
}
/** How a list is written as text, and read again; `old` has the texts in the other languages. */
export interface Format<T> {
  write: (list: T[], language: Language) => string;
  read: (text: string, old: T[], language: Language) => T[];
}
const partsOf = (line: string) => line.split("|").map((part) => part.trim());

export const STATS: Format<Stat> = {
  write: (list, language) => list.map(({ n, t }) => `${n} | ${textIn(t, language) ?? ""}`).join("\n"),
  read: (text, old, language) =>
    linesOf(text)
      .map(partsOf)
      .filter(([number]) => number)
      .map(([n = "", t = ""], place) => ({ n, t: withText(old[place]?.t, language, t) })),
};

export const TESTIMONIALS: Format<Testimonial> = {
  write: (list, language) =>
    list
      .map(({ name, meta, text }) => `${name} | ${textIn(meta, language) ?? ""} | ${textIn(text, language) ?? ""}`)
      .join("\n"),
  read: (text, old, language) =>
    linesOf(text)
      .map(partsOf)
      .filter(([, , words]) => words)
      .map(([name = "", meta = "", words = ""], place) => ({
        name,
        meta: withText(old[place]?.meta, language, meta),
        text: withText(old[place]?.text, language, words),
      })),
};

const QUESTION = /^(?:س|Q)[:：]\s*/;
const ANSWER = /^(?:ج|A)[:：]\s*/;
export const FAQS: Format<Faq> = {
  write: (list, language) =>
    list.map(({ q, a }) => `س: ${textIn(q, language) ?? ""}\nج: ${textIn(a, language) ?? ""}`).join("\n"),
  read: (text, old, language) => {
    const found: { q: string; a: string }[] = [];
    for (const line of linesOf(text)) {
      const last = found.at(-1);
      if (QUESTION.test(line)) found.push({ q: line.replace(QUESTION, ""), a: "" });
      else if (ANSWER.test(line) && last) last.a = line.replace(ANSWER, "");
    }
    return found.map(({ q, a }, place) => ({
      q: withText(old[place]?.q, language, q),
      a: withText(old[place]?.a, language, a),
    }));
  },
};

export const SOCIAL_MEDIA = {
  facebook: {
    name: "فيسبوك",
    example: "https://www.facebook.com/dabeideutsch",
    address: /^https:\/\/(www\.|m\.)?(facebook\.com|fb\.com)\/[\w.\-/?=&%]+$/,
  },
  instagram: {
    name: "إنستجرام",
    example: "https://www.instagram.com/dabeideutsch",
    address: /^https:\/\/(www\.)?instagram\.com\/[\w.\-/]+$/,
  },
  tiktok: {
    name: "تيك توك",
    example: "https://www.tiktok.com/@dabeideutsch",
    address: /^https:\/\/(www\.)?tiktok\.com\/@[\w.-]+\/?$/,
  },
  youtube: {
    name: "يوتيوب",
    example: "https://www.youtube.com/@dabeideutsch",
    address: /^https:\/\/(www\.)?youtube\.com\/[\w@.\-/]+$/,
  },
};
export type SocialMedium = keyof typeof SOCIAL_MEDIA;
const BOOKS_ADDRESS = "https://books.dabeideutsch.com/";
type Links = Partial<Record<SocialMedium | "books", string>>;

/** What is no address of the medium is not shown on the site, and the saved address of the books stays; `wrong` names them. */
export function checkedLinks(links: Links, savedBooks = BOOKS_ADDRESS): { links: Links; wrong: string[] } {
  const wrong: string[] = [];
  const checked: Links = {};
  for (const [medium, { name, address }] of Object.entries(SOCIAL_MEDIA) as [
    SocialMedium,
    (typeof SOCIAL_MEDIA)[SocialMedium],
  ][]) {
    const link = links[medium]?.trim() ?? "";
    if (link && !address.test(link)) wrong.push(name);
    checked[medium] = address.test(link) ? link : "";
  }
  const books = links.books?.trim() ?? "";
  const isBooks = /^https:\/\/[\w.-]+(\/.*)?$/.test(books);
  if (books && books !== savedBooks && !isBooks) wrong.push("رابط الكتب");
  // always in the same order: the page compares it with what was saved
  return { links: { ...checked, ...links, ...checked, books: isBooks ? books : savedBooks }, wrong };
}

export const isAddress = (text: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text);
