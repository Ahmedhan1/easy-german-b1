/** One exercise of a book, by the number printed in it. */
export interface BookExercise {
  number: number;
  /** "7/9", when it was checked. */
  score: string;
  /** The part that was right, 0 to 1. */
  share: number | undefined;
  address: string;
}

/** Where a homework was done in an interactive book: the page of the student there, and each exercise of our own books. */
export function bookPlaces(ref: unknown, text: string): { page: string; exercises: BookExercise[] } | undefined {
  let place = ref;
  if (typeof ref === "string") {
    try {
      place = JSON.parse(ref);
    } catch {
      return;
    }
  }
  if (!Array.isArray(place) || place[0] !== "book") return;
  const [, volume, unit, book] = place.map(String);
  const page = /^(\d+)-/.exec(unit ?? "")?.[1];
  if (page) return { page: `/band${volume}/#u=${book}&p=${page}`, exercises: [] };
  const start = `/band${volume}/#${unit}`;
  if (Number(volume) >= 100) return { page: start, exercises: [] };
  const found = new Map<number, string>();
  for (const [, number, score = ""] of text.matchAll(/^(?:■ )?Übung (\d+)\b(?:.*?(\d+\/\d+)$)?/gm))
    if (!found.get(Number(number))) found.set(Number(number), score);
  return {
    page: `${start}/practice`,
    exercises: [...found]
      .sort(([one], [other]) => one - other)
      .map(([number, score]) => {
        const [right = 0, all = 0] = score.split("/").map(Number);
        // the first two are the questions about the film
        const address = start + (number < 3 ? `/video/w${number}` : `/practice/e${number - 2}`);
        return { number, score, share: score ? right / all : undefined, address };
      }),
  };
}
