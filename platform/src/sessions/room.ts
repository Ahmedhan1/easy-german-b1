const HOUR_MS = 3_600_000;
const MINUTE_MS = 60_000;
/** A room opens an hour before its session and stays open for half an hour after it. */
const OPENS_BEFORE_MS = HOUR_MS;
const CLOSES_AFTER_MS = 30 * MINUTE_MS;
const USUAL_MINUTES = 45;

export const isRoomOpen = ({ startsAt, minutes }: { startsAt: string; minutes: number | null }) => {
  const start = Date.parse(startsAt);
  const end = start + (minutes || USUAL_MINUTES) * MINUTE_MS;
  return Date.now() >= start - OPENS_BEFORE_MS && Date.now() <= end + CLOSES_AFTER_MS;
};

const SERVICES = /^(meet\.google\.com|teams\.microsoft\.com|teams\.live\.com|([\w-]+\.)?zoom\.us)$/;

function safeAddress(value: string): URL | null {
  const url = URL.canParse(value) ? new URL(value) : null;
  return url?.protocol === "https:" && !url.username && !url.password ? url : null;
}

/** The address of a session: its own link, or else the room its trainer always uses. Empty when there is none. */
export function roomAddress(ownLink: string | null, roomOfTrainer: string | null | undefined): string {
  const own = ownLink?.trim();
  if (own) return safeAddress(own)?.href ?? "";
  const room = safeAddress(roomOfTrainer?.trim() ?? "");
  return room && SERVICES.test(room.hostname) && room.pathname.length > 3 && room.href.length < 600 ? room.href : "";
}
