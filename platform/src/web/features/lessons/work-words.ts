import type { Question, Word } from "./lessons";

/** What does the word mean? The wrong answers are the meanings of other words of the same field. */
export function wordQuestions(words: Word[], meaning: (word: Word) => string): Question[] {
  const meanings = words.map(meaning);
  return words.flatMap(([german], index) => {
    const options = [index, index + 3, index + 7].map((place) => meanings[place % meanings.length] ?? "");
    return new Set(options).size === 3 ? [{ t: "mc" as const, q: german, o: options, a: 0 }] : [];
  });
}

export const usedWords = (wanted: string[], text: string): string[] =>
  wanted.filter((word) => text.toLowerCase().includes(word.toLowerCase()));
