import type { Word } from "./lessons";
import { shuffle } from "./vocabulary";

export interface FilmOption {
  text: string;
  german: boolean;
  /** For the browser tests: known in the page only when nothing is at stake. */
  right?: boolean;
}

/** A question about what is said in the film: when, which kind, the options with the right one first, the sentence. */
export type Heard = [second: number, kind: "s" | "g" | "w", options: string[], sentence: string];

export interface Asked {
  second: number;
  kind: "sentence" | "gap" | "word" | "meaning" | "say";
  /** The sentence with the gap, the word, or the beginning of an own sentence. */
  german?: string;
  options?: FilmOption[];
}

const KINDS = { s: "sentence", g: "gap", w: "word" } as const;
const STARTS = ["Ich sehe …", "Die Person sagt, dass …", "Am Anfang …, dann …"];
const PARTS = [0.3, 0.6, 0.92];

/**
 * Three questions about a film. Best are those about what was just said in it; else the words of the lesson; else
 * something to say aloud.
 */
export function questionsFor(
  seconds: number,
  heard: Heard[],
  words: Word[],
  phrases: string[][],
  language: string,
): Asked[] {
  if (heard.length > 1)
    return heard.map(([second, kind, options, sentence]) => ({
      second,
      kind: KINDS[kind],
      ...(kind === "g" ? { german: sentence } : {}),
      options: shuffle(options.map((text, place) => ({ text, german: true, right: !place }))),
    }));
  const known = shuffle(words.filter((word) => word[1] && word[2]));
  const meaning = (word: Word) => (language === "ar" ? word[1] : word[2]);
  return PARTS.map((part, number) => {
    const second = part * seconds;
    const word = known.length >= 3 ? known[number % known.length] : undefined;
    if (!word) return { second, kind: "say", german: phrases[number % phrases.length]?.[0] ?? STARTS[number] ?? "" };
    const others = shuffle([...new Set(known.map(meaning))].filter((text) => text !== meaning(word))).slice(0, 2);
    return {
      second,
      kind: "meaning",
      german: word[0],
      options: shuffle([meaning(word), ...others].map((text, place) => ({ text, german: false, right: !place }))),
    };
  });
}
