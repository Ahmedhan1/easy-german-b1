import type { Note } from "../notes/notes";

/** A comment as the team sees it. */
export interface StaffNote extends Note {
  seen: string | null;
}
/** What a comment is about: a part of the text, a second of the recording, a question, or the whole work. */
export type Place = Pick<Note, "part" | "a" | "b" | "quote">;

/** One answered question: the question, the answer, whether it was right, and what is right. */
export type AnsweredQuestion = [question: string, answer: string, isRight: unknown, right?: string];

const LETTER = /[\p{L}\p{M}\d'’-]/u;

/** The marked part without the spaces around it; without a part, the word at this point. */
export function placeInText(text: string, from: number, to = from): Place | undefined {
  let [a, b] = [from, to];
  if (a === b) {
    while (a > 0 && LETTER.test(text.charAt(a - 1))) a--;
    while (LETTER.test(text.charAt(b))) b++;
  }
  while (a < b && /\s/.test(text.charAt(a))) a++;
  while (b > a && /\s/.test(text.charAt(b - 1))) b--;
  return b > a ? { part: "t", a, b, quote: text.slice(a, b) } : undefined;
}
