import { cairoMoments } from "../../../../shared/cairo";

export interface LiveSession {
  id: number;
  starts_at: string;
  minutes: number | null;
  title: string | null;
  week: number | null;
  level: string | null;
  /** The trainer; without one the room of the administrator is used. */
  host: number | null;
  host_name: string | null;
  /** Only for this session. */
  link: string | null;
  capacity: number;
  booked: number;
  note: string | null;
  rec_url: string | null;
}
export interface LiveBooking {
  id: number;
  slot_id: number;
  name: string;
  phone: string | null;
  /** When the student entered the room. */
  joined: string | null;
  attended: number | null;
}
export interface LiveSessions {
  /** The person signed in; 0 is the administrator. */
  me: number;
  room: string;
  hosts: { id: number; name: string; room: boolean }[];
  slots: LiveSession[];
  bookings: LiveBooking[];
  /** There are more to come than the list holds. */
  more?: boolean;
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const endOf = ({ starts_at, minutes }: LiveSession) => Date.parse(starts_at) + (minutes || 45) * MINUTE;

/** A session stays with the coming ones until half an hour after its end; the past ones, the last first. */
export function sortSessions(sessions: LiveSession[], now: number) {
  const isPast = (session: LiveSession) => endOf(session) + HOUR / 2 <= now;
  return { coming: sessions.filter((one) => !isPast(one)), past: sessions.filter(isPast).reverse() };
}

/** From an hour before: the room can be opened for the students. */
export const isOpen = ({ starts_at }: LiveSession, now: number) => now >= Date.parse(starts_at) - HOUR;
export const hasBegun = ({ starts_at }: LiveSession, now: number) => now > Date.parse(starts_at);

/** Whether there is a place to meet: a link of its own, the room of its trainer, or that of the administrator. */
export const hasRoom = ({ link, host }: LiveSession, { hosts, me, room }: LiveSessions) =>
  !!link || !!hosts.find(({ id }) => id === host)?.room || (!host && me === 0 && !!room);

export const serviceOf = (link: string) =>
  /meet\.google/.test(link) ? "Google Meet" : /teams/.test(link) ? "Teams" : /zoom/.test(link) ? "Zoom" : "";

/** The same times on the same day of so many weeks. The clock in Cairo shows them, also when the clocks are changed. */
export function weekly(day: string, times: string, weeks: number): { moments: Date[]; wrong?: string } {
  const start = Date.parse(`${day}T00:00:00Z`);
  if (Number.isNaN(start)) return { moments: [] };
  const all = Array.from({ length: Math.min(20, Math.max(1, weeks || 1)) }, (_, week) =>
    cairoMoments(new Date(start + week * 7 * 24 * HOUR).toISOString().slice(0, 10), times),
  );
  const wrong = all[0]?.wrong;
  return { moments: all.flatMap(({ moments }) => moments), ...(wrong && { wrong }) };
}

/** The name of a recording. */
export const recordingTitle = ({ title, starts_at }: LiveSession) =>
  `dabei Deutsch ${title || "Live"} ${starts_at.slice(0, 10)}`;
