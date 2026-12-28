import { cairoDay } from "../../../shared/cairo";

/** A session somebody booked, or can book. */
export interface Slot {
  id: number;
  starts_at: string;
  minutes: number;
  capacity: number;
  booked: number;
  level: string | null;
  title: string | null;
  only_user: number | null;
  who: { user: number; name: string }[];
}
export interface Times {
  /** The trainer they belong to; 0 before an administrator chose one. */
  host: number;
  /** All trainers, for an administrator. */
  hosts: { id: number; name: string }[];
  /** Whether the address of the video room is known. */
  room?: boolean;
  /** Every week at the same hour. */
  rules: { id: number; dow: number; hm: string; minutes: number; capacity: number; level: string | null }[];
  off: { id: number; from_day: string; to_day: string; note: string | null }[];
  slots: Slot[];
}

/** By the number of the day; the week begins on Saturday. */
export const WEEKDAYS = ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"];
export const WEEK = [6, 0, 1, 2, 3, 4, 5];

const LENGTHS = [20, 30, 45, 60, 90];
export const USUAL_LENGTH = 45;
export const LENGTH_CHOICES = LENGTHS.map((minutes): [string, string] => [String(minutes), `${minutes} دقيقة`]);

/** The sessions of every day in Cairo, in their order. */
export function byDay(slots: Slot[]): [day: string, slots: Slot[]][] {
  const days = new Map<string, Slot[]>();
  for (const slot of slots) {
    const day = cairoDay(slot.starts_at);
    days.set(day, [...(days.get(day) ?? []), slot]);
  }
  return [...days];
}
