import { hashOf, randomNumbers } from "../shared/random";

/** Always the same order for the same seed; nobody can work it out in the browser when the seed holds the secret. */
export function shuffled<T>(items: readonly T[], seed: string): T[] {
  const result = [...items];
  let state = hashOf(seed) || 1;
  for (let last = result.length - 1; last > 0; last--) {
    state = (Math.imul(state, 1_103_515_245) + 12_345) >>> 0;
    const other = state % (last + 1);
    [result[last], result[other]] = [result[other] as T, result[last] as T];
  }
  return result;
}

/**
 * The order in which the options are shown. The right answers are spread evenly over the places; the bank keeps most of
 * them in the first one. «Richtig / Falsch» stays as it is.
 */
export function optionOrders(
  questions: readonly { o?: readonly unknown[]; a?: number | undefined }[],
  seed: string,
): number[][] {
  const random = randomNumbers(hashOf(seed));
  const mixed = (length: number) => {
    const places = Array.from({ length }, (_, index) => index);
    for (let last = length - 1; last > 0; last--) {
      const other = Math.floor(random() * (last + 1));
      [places[last], places[other]] = [places[other] as number, places[last] as number];
    }
    return places;
  };
  /** The places the right answers still get, for each number of options. */
  const free = new Map<number, number[]>();
  return questions.map(({ o = [], a }) => {
    const { length } = o;
    if (length < 3) return Array.from({ length }, (_, index) => index);
    const order = mixed(length);
    if (a === undefined) return order;
    const places = free.get(length)?.length ? (free.get(length) as number[]) : mixed(length);
    const place = places.pop() as number;
    free.set(length, places);
    order[order.indexOf(a)] = order[place] as number;
    order[place] = a;
    return order;
  });
}
