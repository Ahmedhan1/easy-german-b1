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

type Texts = Record<"de" | "ar" | "en", string>;

/** Something to look for in a film whose spoken text nobody could prove, and how the learner checks it alone. */
export type WatchTask = Texts & { ck: Texts };

/** One task for each film of a lesson: always the same one, and a different one for the next film. */
export function watchTaskFor(tasks: WatchTask[], lesson: string, film: number): WatchTask | undefined {
  const start = [...lesson].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7);
  return tasks[(start + film) % tasks.length];
}

/** Is it about no scene of the film? */
export const afterFilm = (questions: Asked[]) => questions.some(({ kind }) => kind === "meaning" || kind === "say");

export interface Asked {
  second: number;
  kind: "sentence" | "gap" | "word" | "meaning" | "say";
  /** The sentence with the gap, the word, or the beginning of an own sentence. */
  german?: string;
  options?: FilmOption[];
}

const KINDS = { s: "sentence", g: "gap", w: "word" } as const;
const STARTS = ["Ich sehe …", "Die Person sagt, dass …", "Am Anfang …, dann …"];
const AFTER_FILM = 3;

/**
 * The questions of a film. Best are those about what was just said in it. A film without them never stops: nobody knows
 * what is said in it, so three questions about the words of the lesson, or something to say aloud, come after it.
 */
export function questionsFor(
  seconds: number,
  heard: Heard[],
  words: Word[],
  phrases: string[][],
  language: string,
): Asked[] {
  if (heard.length)
    return heard.map(([second, kind, options, sentence]) => ({
      second,
      kind: KINDS[kind],
      ...(kind === "g" ? { german: sentence } : {}),
      options: shuffle(options.map((text, place) => ({ text, german: true, right: !place }))),
    }));
  const known = shuffle(words.filter((word) => word[1] && word[2]));
  const meaning = (word: Word) => (language === "ar" ? word[1] : word[2]);
  return Array.from({ length: AFTER_FILM }, (_, number) => {
    const second = seconds - 1;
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
