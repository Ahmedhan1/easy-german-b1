import type { LessonKeeper } from "../features/lessons/lessons";
import type { DeckWord } from "../features/lessons/vocabulary";
import type { ProgressStore } from "./progress";
import { part } from "./progress-data";

type Words = Pick<
  LessonKeeper,
  "isSaved" | "saveWords" | "addWords" | "toggleWord" | "deck" | "gradeWord" | "wordsReviewed"
>;

/** The student's own words. One that is taken out stays in the progress as 0, so that another device does not bring it back. */
export function createWords(progress: ProgressStore): Words {
  const words = () => part(progress.data, "words");
  const add = (entries: [word: string, entry: [string, string, string]][]) => {
    let added = 0;
    for (const [word, entry] of entries) {
      if (words()[word]) continue;
      words()[word] = entry;
      added++;
    }
    return added;
  };
  return {
    isSaved: (word) => Boolean(words()[word]),
    saveWords: (list) => {
      const added = add(list.map(([german, arabic, english]) => [german, ["", arabic, english]]));
      progress.save();
      return added;
    },
    addWords: (list) => {
      const added = add(list.map(([german, ...entry]) => [german, entry]));
      if (added) progress.save();
      return added;
    },
    toggleWord: ([german, arabic, english], grammar = "") => {
      words()[german] = words()[german] ? 0 : [grammar, arabic, english];
      progress.save();
      return Boolean(words()[german]);
    },
    deck: () =>
      Object.entries(words()).flatMap(([de, entry]): DeckWord[] => {
        if (!entry) return [];
        const [g = "", ar = "", en = ""] = entry;
        return [{ de, g, ar, en, s: progress.data.srs?.[de] ?? { b: 0, d: 0 } }];
      }),
    gradeWord: progress.grade,
    wordsReviewed: (text) => {
      progress.countForToday();
      if (text && !progress.has("voc", text)) progress.mark("voc", text);
      progress.save();
    },
  };
}
