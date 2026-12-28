import { plainGerman } from "./german";

interface Word {
  word: string;
  start: number;
  end: number;
}
const wordsOf = (text: string): Word[] =>
  [...text.matchAll(/[a-zäöüßéèàç0-9]+/gi)].map(({ 0: word, index }) => ({
    word: word.toLowerCase(),
    start: index,
    end: index + word.length,
  }));

/** The same word with another ending. */
const isAlike = (quoted: string, written: string) => {
  if (quoted === written) return true;
  const stem = Math.ceil(quoted.length * 0.7);
  return quoted.length > 4 && written.length > 4 && quoted.slice(0, stem) === written.slice(0, stem);
};

const SAME_ORDER_SHARE = 0.8;
/** How many words of the quote may be missing between two that are found. */
const SKIPPED = 3;
const LONGER = 2;

/** The place of the last word when enough of the quote stands from `first` on, in its order. */
function endOfLooseQuote(quote: readonly string[], words: readonly Word[], first: number): number | null {
  let next = 0;
  let found = 0;
  let last = first;
  const end = Math.min(words.length, first + quote.length + LONGER);
  for (let index = first; index < end && next < quote.length; index++) {
    const { word } = words[index] as Word;
    const skipped = quote.slice(next, next + SKIPPED).findIndex((quoted) => isAlike(quoted, word));
    if (skipped < 0) continue;
    next += skipped + 1;
    found++;
    last = index;
  }
  return found >= Math.ceil(quote.length * SAME_ORDER_SHARE) ? last : null;
}

/**
 * The learner's own words that a quote of the marker stands for; empty when they are not in the text. They must stand
 * together and in this order; one word in five may differ, such as a corrected ending. So nothing invented passes.
 */
export function wordsBehind(quote: string, text: string): string {
  const quoted = plainGerman(quote).split(" ").filter(Boolean);
  const words = wordsOf(text);
  if (!quoted.length) return "";
  const between = (first: number, last: number) =>
    text.slice(words[first]?.start, words[last]?.end).replace(/\s+/g, " ").trim();

  const isExact = (first: number) => quoted.every((word, index) => words[first + index]?.word === word);
  const exact = words.findIndex((_, first) => isExact(first));
  if (exact >= 0) return between(exact, exact + quoted.length - 1);
  if (quoted.length < 3) return "";
  for (const [first, { word }] of words.entries()) {
    if (!quoted.slice(0, 2).some((start) => isAlike(start, word))) continue;
    const last = endOfLooseQuote(quoted, words, first);
    if (last !== null) return between(first, last);
  }
  return "";
}
