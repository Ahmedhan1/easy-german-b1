const words = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-zäöüß0-9 ]/g, " ")
    .split(" ")
    .filter(Boolean);

/** How many of the wanted words were heard, in percent. */
export function heardPercent(wanted: string, heard: string): number {
  const expected = words(wanted);
  const said = new Set(words(heard));
  return Math.round((expected.filter((word) => said.has(word)).length / Math.max(1, expected.length)) * 100);
}

/** A lesson counts as done with at most one wrong answer. */
export const isPassed = (right: number, questions: number) => right >= questions - 1;

export function shuffled<T>(items: readonly T[], random = Math.random): T[] {
  const list = [...items];
  for (let last = list.length - 1; last > 0; last--) {
    const other = Math.floor(random() * (last + 1));
    [list[last], list[other]] = [list[other] as T, list[last] as T];
  }
  return list;
}
