import { asc, eq, getTableColumns } from "drizzle-orm";
import type { Database } from "../db/client";
import { assignments } from "../db/schema";
import { contentFile } from "../shared/content";
import type { Level } from "../shared/levels";

type Row = typeof assignments.$inferSelect;
/** A homework of a level: from the weekly plan (`src` "plan"), from the team or for a book. */
export interface Assignment extends Row {
  week: number;
  required: 0 | 1;
}

const KEPT_MS = 60_000;
const kept = new Map<Level, { until: number; rows: readonly Assignment[] }>();
/** After a change in the admin area. Other Workers see the change within a minute. */
export const forgetAssignments = () => kept.clear();

const queryOf = (db: Database, level: Level) =>
  db.select().from(assignments).where(eq(assignments.level, level)).orderBy(asc(assignments.sort), asc(assignments.id));

/** /learn/hwplan.json: the homework of the weekly plan. */
interface PlannedHomework {
  week: number;
  title: string;
  task: string;
  skill: string;
  ref: string[];
  kind?: string;
  model?: string;
  required?: number;
}
const FIRST_PLACE_OF_PLAN = 100;
const D1_PARAMETERS = 100;

/** Adds the homework of the plan that is not in the database yet; what the team changed there stays. */
async function addPlanned(db: Database, assets: Fetcher, level: Level, rows: readonly Row[]): Promise<boolean> {
  const plan = await contentFile<Partial<Record<Level, PlannedHomework[]>>>(assets, "/learn/hwplan.json");
  const known = new Set(rows.filter(({ src }) => src === "plan").map(({ ref }) => ref));
  const missing = (plan?.[level] ?? []).flatMap((homework, index) => {
    const ref = JSON.stringify(homework.ref);
    if (known.has(ref)) return [];
    const { title, task, week, skill, kind = "both", model = null } = homework;
    const sort = FIRST_PLACE_OF_PLAN + index;
    const required = homework.required ? 1 : 0;
    return { level, sort, title, task, kind, dueDays: 7 * week, week, skill, model, ref, required, src: "plan" };
  });
  if (!missing.length) return false;
  // Drizzle also sends a value for the columns that are not mentioned here
  const rowsAtOnce = Math.floor(D1_PARAMETERS / Object.keys(getTableColumns(assignments)).length);
  const inserts = Array.from({ length: Math.ceil(missing.length / rowsAtOnce) }, (_, part) =>
    db
      .insert(assignments)
      .values(missing.slice(part * rowsAtOnce, (part + 1) * rowsAtOnce))
      .onConflictDoNothing(),
  );
  // one batch: a request may only send 50 queries
  await db.batch(inserts as [(typeof inserts)[number]]);
  return true;
}

/** Starter tasks from before the weekly plan: the plan asks for the same things. */
const BEFORE_THE_PLAN = new Set([
  ...["Ich stelle mich vor", "Mein Tag", "Einkaufen"],
  ...["Mein letztes Wochenende", "Beim Arzt", "Meine Stadt"],
  ...["Meine Meinung", "Eine Beschwerde", "Erfahrung im Ausland"],
  ...["Leserbrief", "Grafik beschreiben", "Vortrag"],
  ...["Forumsbeitrag", "Zusammenfassung", "Stellungnahme"],
]);

/** The homework of a level. The team rarely changes it, so a Worker keeps it for a minute. */
export async function assignmentsOf(db: Database, assets: Fetcher, level: Level): Promise<readonly Assignment[]> {
  const known = kept.get(level);
  if (known && known.until > Date.now()) return known.rows;
  let rows = await queryOf(db, level);
  if (await addPlanned(db, assets, level, rows)) rows = await queryOf(db, level);
  const active = rows.filter((row) => row.active === 1);
  const hasPlan = active.some(({ src }) => src === "plan");
  const shown = active
    .filter(({ src, title }) => !hasPlan || src || !BEFORE_THE_PLAN.has(title))
    .map((row): Assignment => {
      // the team's own homework without a week: the week follows from the deadline
      const week = row.week || Math.max(1, Math.ceil((row.dueDays || 7) / 7));
      return { ...row, week, required: row.required === 0 ? 0 : 1 };
    });
  kept.set(level, { until: Date.now() + KEPT_MS, rows: shown });
  return shown;
}
