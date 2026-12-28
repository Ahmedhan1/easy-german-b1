import { capacityAlarms, capacityOf, sendAlarms, type Task } from "./capacity";
import { sendQualityAlarm } from "./quality";

/** Looks now and then, without anybody asking, whether a limit is near or something waits too long. */
export async function checkAlarms(task: Task): Promise<void> {
  await sendAlarms(task, capacityAlarms(await capacityOf(task, false)));
  await sendQualityAlarm(task);
}
