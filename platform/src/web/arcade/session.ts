import type { Messages } from "./messages";
import { UNLIMITED } from "./server";
import type { Allowance } from "./server-types";

/** What a game says before it takes one of today's sessions. */
export interface SessionTexts {
  missionFirst: string;
  limit: string;
  uses: (left: number, daily: number) => string;
  yes: string;
  no: string;
}

/** Whether a new session may begin: the daily learning comes first, and the player agrees to spend a session. */
export async function agreesToSession(
  { staff, mission, left, daily }: Allowance,
  texts: SessionTexts,
  { notify, ask }: Messages,
): Promise<boolean> {
  if (staff) return true;
  if (mission && !mission.done) {
    notify(texts.missionFirst, true);
    return false;
  }
  if (left <= 0) {
    notify(texts.limit, true);
    return false;
  }
  return daily >= UNLIMITED || ask(texts.uses(left, daily), texts.yes, texts.no);
}
