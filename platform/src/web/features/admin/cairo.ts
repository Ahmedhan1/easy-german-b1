/** How far the clock in Cairo is ahead at a moment: two hours in winter, three in summer. */
const ahead = (moment: number) =>
  Date.parse(`${new Date(moment).toLocaleString("sv-SE", { timeZone: "Africa/Cairo" }).replace(" ", "T")}Z`) - moment;

/** The moment a clock in Cairo shows this time ("9", "9:30", "18:00"); undefined when that is no time. */
export function cairoMoment(day: string, time: string): Date | undefined {
  const [, hour = "?", minute = "00"] = /^(\d{1,2})(?::(\d{1,2}))?$/.exec(time) ?? [];
  const clock = Date.parse(`${day}T${hour.padStart(2, "0")}:${minute.padStart(2, "0")}:00Z`);
  if (Number.isNaN(clock)) return;
  // the clock may have been changed between the first guess and the moment itself
  return new Date(clock - ahead(clock - ahead(clock)));
}

/** What a date and time field shows for a moment: the clock in Cairo. */
export const cairoClock = (iso: string | undefined): string =>
  iso ? new Date(Date.parse(iso) + ahead(Date.parse(iso))).toISOString().slice(0, 16) : "";

/** The day in Cairo, as 2027-01-31. */
export const cairoDay = (iso: string | null | undefined): string => cairoClock(iso ?? undefined).slice(0, 10);
