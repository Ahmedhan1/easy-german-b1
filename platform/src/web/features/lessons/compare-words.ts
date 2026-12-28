/** Letters after each other, with a hyphen inside: "E-Mail" is one word. */
const words = (text: string) => text.match(/[A-Za-zÄÖÜäöüßé0-9]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*/g) ?? [];

export interface ComparedWord {
  word: string;
  /** "case": the word is there, but with a wrong capital letter. */
  is: "right" | "case" | "missing";
}

/** Which of the expected words were written or said, in this order; capitals do not count for speech. */
export function compareWords(wanted: string, given: string, spoken = false): { words: ComparedWord[]; score: number } {
  const want = words(wanted);
  const have = words(given);
  const same = (a = "", b = "") => (spoken ? a.toLowerCase() === b.toLowerCase() : a === b);
  // the longest common row of words, from every place on
  const longest = want.map(() => have.map(() => 0));
  const from = (a: number, b: number) => longest[a]?.[b] ?? 0;
  for (let a = want.length - 1; a >= 0; a--) {
    for (let b = have.length - 1; b >= 0; b--) {
      const row = longest[a];
      if (row) row[b] = same(want[a], have[b]) ? 1 + from(a + 1, b + 1) : Math.max(from(a + 1, b), from(a, b + 1));
    }
  }
  const right = new Set<number>();
  for (let a = 0, b = 0; a < want.length && b < have.length; ) {
    if (same(want[a], have[b])) {
      right.add(a++);
      b++;
    } else if (from(a + 1, b) >= from(a, b + 1)) a++;
    else b++;
  }
  const otherCase = (word: string) => !spoken && have.some((other) => other.toLowerCase() === word.toLowerCase());
  return {
    words: want.map((word, place) => ({ word, is: right.has(place) ? "right" : otherCase(word) ? "case" : "missing" })),
    score: want.length ? Math.round((right.size / want.length) * 100) : 0,
  };
}
