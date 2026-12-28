/** How far the clock in Cairo is ahead at a moment: two hours in winter, three in summer. */
const ahead = (moment: number) =>
  Date.parse(`${new Date(moment).toLocaleString("sv-SE", { timeZone: "Africa/Cairo" }).replace(" ", "T")}Z`) - moment;

/** The same in minutes, at noon of a day. */
export const minutesAhead = (day: string) => ahead(Date.parse(`${day}T12:00:00Z`)) / 60_000;
/** So many days after a day. */
export const dayAfter = (day: string, days: number) =>
  new Date(Date.parse(`${day}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** The moment a clock in Cairo shows this time ("9", "9:30", "18:00"); undefined when that is no time. */
export function cairoMoment(day: string, time: string): Date | undefined {
  const [, hour = "?", minute = "00"] = /^(\d{1,2})(?::(\d{1,2}))?$/.exec(time) ?? [];
  const clock = Date.parse(`${day}T${hour.padStart(2, "0")}:${minute.padStart(2, "0")}:00Z`);
  if (Number.isNaN(clock)) return;
  // the clock may have been changed between the first guess and the moment itself
  return new Date(clock - ahead(clock - ahead(clock)));
}

/** The moments on a day for times such as "10:00, 18:30", and the first one that is no time. */
export function cairoMoments(day: string, times: string): { moments: Date[]; wrong?: string } {
  const wanted = times.split(/[,،\s]+/).filter(Boolean);
  const moments = wanted.map((time) => cairoMoment(day, time));
  const wrong = wanted.find((_, place) => !moments[place]);
  return { moments: moments.filter((moment) => moment !== undefined), ...(wrong && { wrong }) };
}

/** What a date and time field shows for a moment: the clock in Cairo. */
export const cairoClock = (iso: string | undefined): string =>
  iso ? new Date(Date.parse(iso) + ahead(Date.parse(iso))).toISOString().slice(0, 16) : "";

/** The day in Cairo, as 2027-01-31. */
export const cairoDay = (iso: string | null | undefined): string => cairoClock(iso ?? undefined).slice(0, 10);

const inCairo = (parts: Intl.DateTimeFormatOptions) => (time: string | number) =>
  new Date(time).toLocaleString("ar-EG-u-nu-latn", { timeZone: "Africa/Cairo", ...parts });
const DAY = { weekday: "long", day: "numeric", month: "long" } as const;
const HOUR = { hour: "numeric", minute: "2-digit" } as const;
/** "الخميس، 31 ديسمبر في 7:00 م" */
export const dayAndHour = inCairo({ ...DAY, ...HOUR });
export const hourOf = inCairo(HOUR);
/** "31 ديسمبر" */
export const dayAndMonth = inCairo({ day: "numeric", month: "long" });
/** "الخميس، 31 ديسمبر في 7:00 م", in a tighter form. */
export const shortMoment = inCairo({ weekday: "short", day: "numeric", month: "short", ...HOUR });

/** A day such as "2027-01-31", or an hour such as "19:00", in words: no time zone is involved. */
const inWords = (iso: string, parts: Intl.DateTimeFormatOptions) =>
  new Date(iso).toLocaleString("ar-EG-u-nu-latn", { timeZone: "UTC", ...parts });
export const dayName = (day: string) => inWords(`${day}T12:00:00Z`, DAY);
export const hourName = (hour: string) => inWords(`2026-01-01T${hour}:00Z`, HOUR);
