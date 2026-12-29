import { turnQuery } from "../upkeep/state";
import { capacityAlarms, capacityOf, sendAlarms, type Task } from "./capacity";
import { sendQualityAlarm } from "./quality";

const HOUR = 3_600_000;
/** Counting what waits too long reads thousands of rows; it changes slowly. */
const QUALITY_EVERY = 12 * HOUR;

/** Looks now and then, without anybody asking, whether a limit is near or something waits too long. */
export async function checkAlarms(task: Task): Promise<void> {
  const { db } = task.var;
  const [limits, quality] = await db.batch([
    turnQuery(db, "alarm_limits", HOUR),
    turnQuery(db, "alarm_quality", QUALITY_EVERY),
  ]);
  if (limits.length) await sendAlarms(task, capacityAlarms(await capacityOf(task, false)));
  if (quality.length) await sendQualityAlarm(task);
}
