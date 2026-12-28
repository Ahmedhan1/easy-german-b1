import type { Language } from "../../shared/languages";
import { helpLanguage, type Line, shuffled, type Translated } from "./story";

/**
 * Small tasks made from the lines a story has anyway: the missing word of a spoken line, and "what did you hear?".
 * Both are a choice of three.
 */
const WORD = /[A-Za-zÄÖÜäöüß]+/g;
const MIN_LETTERS = 4;
const MIN_LINE = 15;
const isCapital = (word: string) => /^[A-ZÄÖÜ]/.test(word);
const wordsOf = (text: string): string[] => text.match(WORD) ?? [];

/** The word to leave out: once in the line and not its first one; best a word of the glossary, otherwise the longest. */
export function wordToHide(german: string, glossary?: ReadonlyMap<string, unknown>): string | undefined {
  const all = wordsOf(german);
  const candidates = all.filter(
    (word, i) => i > 0 && word.length >= MIN_LETTERS && all.filter((other) => other === word).length === 1,
  );
  return (
    candidates.find((word) => glossary?.has(word.toLowerCase())) ?? candidates.sort((a, b) => b.length - a.length)[0]
  );
}

/** Two other words of the story that could stand there: written alike, about as long, and not in this line. */
export function wrongWords(word: string, german: string, lines: readonly string[]): string[] {
  const used = new Set(wordsOf(german).map((own) => own.toLowerCase()));
  const others = shuffled(lines.filter((line) => line !== german).flatMap((line) => wordsOf(line).slice(1))).filter(
    (other) => other.length >= MIN_LETTERS && isCapital(other) === isCapital(word),
  );
  const result: string[] = [];
  for (const difference of [2, 4, Number.POSITIVE_INFINITY])
    for (const other of others) {
      if (result.length === 2) return result;
      if (used.has(other.toLowerCase()) || Math.abs(other.length - word.length) > difference) continue;
      used.add(other.toLowerCase());
      result.push(other);
    }
  return result;
}

export interface Gap {
  before: string;
  word: string;
  after: string;
  options: string[];
}
/** Undefined for a line that is not spoken or has no word to ask for. */
export function gapIn(
  { de, audio }: Pick<Line, "de" | "audio">,
  lines: readonly string[],
  glossary?: ReadonlyMap<string, unknown>,
): Gap | undefined {
  const word = audio && wordToHide(de, glossary);
  if (!word) return undefined;
  const wrong = wrongWords(word, de, lines);
  if (wrong.length < 2) return undefined;
  const start = de.search(new RegExp(`(?<![A-Za-zÄÖÜäöüß])${word}(?![A-Za-zÄÖÜäöüß])`));
  return {
    before: de.slice(0, start),
    word,
    after: de.slice(start + word.length),
    options: shuffled([word, ...wrong]),
  };
}

/** The meaning of a spoken line between the meanings of two others that are about as long. */
export function meaningsFor(line: Line, lines: readonly Line[], language: Language): string[] | undefined {
  const help = helpLanguage(language);
  const right = line[help];
  // for readers of the German site the task would only repeat the line
  if (language === "de" || !line.audio || !right || line.de.length < MIN_LINE) return undefined;
  const others = new Set(lines.filter((other: Translated) => other.de !== line.de).map((other) => other[help]));
  others.delete(right);
  others.delete("");
  const near = [...others].sort((a, b) => Math.abs(a.length - right.length) - Math.abs(b.length - right.length));
  return near.length < 2 ? undefined : shuffled([right, ...shuffled(near.slice(0, 6)).slice(0, 2)]);
}
