import { turnQuery } from "../upkeep/state";
import { capacityAlarms, capacityOf, sendAlarms, type Task } from "./capacity";
import { sendQualityAlarm } from "./quality";

const HOUR = 3_600_000;

/** Looks now and then, without anybody asking, whether a limit is near or something waits too long. */
export async function checkAlarms(task: Task): Promise<void> {
  const limits = await turnQuery(task.var.db, "alarm_limits", HOUR);
  if (limits.length) await sendAlarms(task, capacityAlarms(await capacityOf(task, false)));
  await sendQualityAlarm(task);
}
