import { eq } from "drizzle-orm";
import { PLAN_SETTING } from "../access/sections";
import type { Database, RowsOf } from "../db/client";
import { settings } from "../db/schema";
import { evidenceOf, evidenceQueries, evidenceRowsOf } from "../plan/evidence";
import { bookAnswersQuery, finishedWork } from "../plan/finished";
import { type Owner, planPosition } from "../plan/position";

/** What the pages of the team need for the plan of one student, or of several. */
export const planQueries = (db: Database, ...ids: readonly number[]) =>
  [
    db.select().from(settings).where(eq(settings.key, PLAN_SETTING)),
    bookAnswersQuery(db, ...ids),
    ...evidenceQueries(db, ...ids),
  ] as const;
type PlanRows = RowsOf<ReturnType<typeof planQueries>>;

/** Where a student is in the plan, and what they have finished. Without a subscription there is no plan. */
export async function planOfStudent(
  assets: Fetcher,
  { id, subscription }: { id: number; subscription: Owner | undefined },
  [[setting], books, ...rows]: PlanRows,
  wanted?: Parameters<typeof planPosition>[4],
) {
  const placement = {
    packageName: subscription?.package ?? null,
    planSetting: setting?.value,
    isPreview: false,
  };
  const evidence = await evidenceOf(assets, evidenceRowsOf(rows, id), placement);
  const position = subscription ? await planPosition(assets, subscription, evidence, "ar", wanted) : null;
  const ownBooks = books.filter(({ userId }) => userId === id);
  return { evidence, position, books: ownBooks, sum: finishedWork(evidence, ownBooks, position) };
}
