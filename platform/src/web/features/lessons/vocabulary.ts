/** A word of the student's list with what the repetition knows about it. */
export interface DeckWord {
  de: string;
  /** The entry of the dictionary: article, plural, forms. */
  g: string;
  ar: string;
  en: string;
  /** b: how often it was known in a row (at most 6); d: when it is due. */
  s: { b: number; d: number };
}

export type NewWord = [german: string, grammar: string, arabic: string, english: string];

export const isDue = (word: DeckWord, now = Date.now()) => (word.s.d || 0) <= now;

/** The first words that are not in the list yet. */
export function newWords(pool: NewWord[], isSaved: (word: string) => boolean, most: number): NewWord[] {
  const found = new Map<string, NewWord>();
  for (const word of pool) if (!isSaved(word[0]) && !found.has(word[0])) found.set(word[0], word);
  return [...found.values()].slice(0, most);
}

export function shuffle<T>(list: T[]): T[] {
  const mixed = [...list];
  for (let last = mixed.length - 1; last > 0; last--) {
    const other = Math.floor(Math.random() * (last + 1));
    [mixed[last], mixed[other]] = [mixed[other] as T, mixed[last] as T];
  }
  return mixed;
}

const tidy = (text: string) =>
  text
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s*[.!?,;:]+$/, "");

/** Many keyboards have no umlauts: ae, oe, ue and ss count. */
const plain = (text: string) =>
  text.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");

export interface Typed {
  right: boolean;
  solution: string;
  /** Right, but: with other capitals, or without the article. */
  hint?: "capitals" | "article";
}

/** A typed word is right with or without its article. */
export function checkTyped({ de, g }: Pick<DeckWord, "de" | "g">, typed: string): Typed {
  const article = /^(der|die|das)\s/.exec(g)?.[1];
  const solution = article ? `${article} ${de}` : de;
  const given = tidy(typed);
  const accepted = [de, solution].map(tidy);
  if (!accepted.some((one) => plain(one) === plain(given))) return { right: false, solution };
  if (!accepted.includes(given)) return { right: true, solution, hint: "capitals" };
  return { right: true, solution, ...(article && given === tidy(de) ? { hint: "article" as const } : {}) };
}

/** The entry of the dictionary without the word that is asked for. */
export const withGap = ({ de, g }: Pick<DeckWord, "de" | "g">) => g.replaceAll(de, "…");

/** A file Anki imports: a line per word, with tabs between German, meaning and grammar. */
export function ankiFile(words: DeckWord[]): string {
  const clean = (text: string) => text.replace(/[\t\r\n]+/g, " ").trim();
  const lines = words.map(({ de, ar, en, g }) =>
    [clean(de), clean([ar, en].filter(Boolean).join(" – ")), clean(g)].join("\t"),
  );
  return [
    "#separator:tab",
    "#html:false",
    "#notetype:Basic (and reversed card)",
    "#deck:dabei Deutsch",
    "#columns:Deutsch\tBedeutung\tGrammatik",
    ...lines,
    "",
  ].join("\n");
}
