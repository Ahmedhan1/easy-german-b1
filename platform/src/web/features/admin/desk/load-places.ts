import type { BookMap } from "../../books/books";
import { loadVolume } from "../../plan/volume";
import { bookPlaces, type CourseBooks, lessonPlaces, type PlaceGroup } from "./places";

const kept = new Map<string, Promise<unknown>>();
/** A file of the platform, read once; a failure is not kept. */
function file<T>(address: string): Promise<T> {
  const known = kept.get(address);
  if (known) return known as Promise<T>;
  const loading = fetch(address).then((response) => {
    if (!response.ok) throw new Error(`${address} ${response.status}`);
    return response.json() as Promise<T>;
  });
  kept.set(address, loading);
  loading.catch(() => kept.delete(address));
  return loading;
}

export interface Places {
  books: PlaceGroup[];
  lessons: PlaceGroup[];
}
export async function loadPlaces(level: string, volume: string | undefined): Promise<Places> {
  const [courseBooks, own, plan] = await Promise.all([
    file<CourseBooks>("/app/coursebooks.json").catch(() => ({})),
    file<BookMap>("/app/bookmap.json").catch(() => undefined),
    volume ? loadVolume(volume, "ar").catch(() => undefined) : undefined,
  ]);
  return {
    books: own ? bookPlaces(level, courseBooks, own) : [],
    lessons: plan ? lessonPlaces(plan) : [],
  };
}
