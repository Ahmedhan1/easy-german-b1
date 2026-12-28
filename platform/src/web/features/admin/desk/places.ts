import type { BookMap } from "../../books/books";
import type { PlanVolume } from "../../plan/volume";
import { addressOf } from "./student";

/** A place a task can lead to. */
interface TaskPlace {
  name: string;
  address: string;
  /** What the task is called as long as the trainer writes nothing else. */
  title: string;
}
export interface PlaceGroup {
  name: string;
  places: TaskPlace[];
}

type Unit = [id: string, number: number, title: string, firstPage: number, lastPage: number];
/** The course books of a level with their units (public/app/coursebooks.json). */
export type CourseBooks = Record<string, { b?: [volume: number, name: string, units: Unit[]][] } | undefined>;

/** Every chapter of every book of a level: the course books first, then our own. */
export function bookPlaces(level: string, courseBooks: CourseBooks, own: BookMap): PlaceGroup[] {
  const course = (courseBooks[level]?.b ?? []).map(([volume, name, units]) => ({
    name,
    places: units.map(([id, number, title, from, to]) => ({
      name: `Kapitel ${number}: ${title} (${from}–${to})`,
      address: `/band${volume}/#u=${id}&p=${from}`,
      title: `${name}: Kapitel ${number}`,
    })),
  }));
  const ours = (own.lv[level] ?? [])
    .filter((id) => typeof id === "number")
    .map((id) => {
      const [code = "", title = ""] = own.b[id] ?? [];
      return {
        name: `${code} ${title}`,
        places: (own.ch[id] ?? []).map(([chapter], index) => ({
          name: `Kapitel ${index + 1}: ${chapter}`,
          address: `/band${id}/#k${index + 1}`,
          title: `${code} · Kapitel ${index + 1}: ${chapter}`,
        })),
      };
    });
  return [...course, ...ours];
}

export const weekName = (week: number) => `الأسبوع ${week}`;
/** The lessons of a study plan, week by week; the plan names a lesson of the platform with `p`. */
export function lessonPlaces({ d: days }: PlanVolume): PlaceGroup[] {
  const weeks = new Map<number, TaskPlace[]>();
  for (const { w, tasks } of days)
    for (const step of tasks as ((typeof tasks)[number] & { p?: unknown })[]) {
      if (!step.p) continue;
      weeks.set(w, [...(weeks.get(w) ?? []), { name: step.t, address: addressOf(step), title: step.t }]);
    }
  return [...weeks].map(([week, places]) => ({ name: weekName(week), places }));
}
