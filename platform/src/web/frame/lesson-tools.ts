import { hashOf, randomNumbers } from "../../shared/random";
import type { Dialogue, LessonKeeper, ReadingText } from "../features/lessons/lessons";

/** Mixes the list itself (Fisher–Yates). */
function mix<T>(list: T[], random: () => number): T[] {
  for (let last = list.length - 1; last > 0; last--) {
    const other = Math.floor(random() * (last + 1));
    [list[last], list[other]] = [list[other] as T, list[last] as T];
  }
  return list;
}
const numbersUpTo = (count: number) => Array.from({ length: count }, (_, number) => number);

/**
 * The places of the answers of a whole exercise: the banks keep the right one at the same place, so every page mixes them,
 * with the right answers spread evenly. The same name gives the same order. Two options stay as they are.
 */
export const orderOf: LessonKeeper["orderOf"] = (questions, name) => {
  const random = randomNumbers(hashOf(name));
  const free = new Map<number, number[]>();
  return questions.map(({ o, a: right }) => {
    const order = numbersUpTo(o?.length ?? 0);
    const { length } = order;
    if (length < 3) return order;
    mix(order, random);
    // unknown while the server marks the exercise
    if (right === undefined || !(right >= 0 && right < length)) return order;
    let places = free.get(length);
    if (!places?.length) {
      places = mix(numbersUpTo(length), random);
      free.set(length, places);
    }
    const to = places.pop() ?? 0;
    order[order.indexOf(right)] = order[to] ?? 0;
    order[to] = right;
    return order;
  });
};

/** The parts of a sentence in another order, the same for the same name. */
export function shuffled(parts: string[], name: string): [text: string, number: number][] {
  const seed = [...name].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 100_000, 7);
  return mix(
    parts.map((text, number): [string, number] => [text, number]),
    randomNumbers(hashOf(String(seed))),
  );
}

const MOST = 8;
/** Sentences short enough to be written or repeated, taken evenly from the whole text. */
export function practiceSentences(text: Pick<ReadingText, "paras">, sentencesOf: (text: string) => string[]): string[] {
  const fitting = sentencesOf((text.paras ?? []).join(" ")).filter((sentence) => {
    const words = sentence.split(/\s+/).length;
    return words >= 4 && words <= 14;
  });
  const step = Math.max(1, Math.floor(fitting.length / MOST));
  return fitting.filter((_, index) => index % step === 0).slice(0, MOST);
}

/** C1 has two voices of its own. */
const C1_VOICES: Record<string, string> = { A: "W", B: "M" };
export const voicesOf = ({ lv, lines }: Pick<Dialogue, "lv" | "lines">): [string, string][] =>
  lv === "C1" ? lines.map(([speaker, text]) => [C1_VOICES[speaker] ?? speaker, text]) : lines;
