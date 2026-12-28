import { contentFile } from "../shared/content";
import { isLevel } from "../shared/levels";
import type { TaskText } from "./corrections";

/** What the school says about a task: its text, its points, the phrases it taught and its sample answer. */
export interface SchoolTask extends TaskText {
  task?: string;
  points?: readonly string[];
  /** The least and the usual number of words. */
  words?: readonly number[];
}

type Line = readonly [speaker: string, text: string, ...rest: unknown[]];
interface Files {
  writing: { tasks: { id: string; t: string; points: string[]; red: string[]; model: string; words: number[] }[] };
  speaking: { units: { id: string; t: { de: string }; prep: string[]; phr: string[][]; lines: Line[] }[] };
  reading: { texts: { id: string; paras: string[] }[] };
  listening: { items: { id: string; lines: Line[] }[] };
}
const textOf = (lines: readonly Line[]) => lines.map(([, text]) => text).join("\n");

/** The task behind the reference of a homework, such as ["write", "A1", "a1-w1"]. */
export async function schoolTask(assets: Fetcher, ref: unknown): Promise<SchoolTask | null> {
  const [kind, level, wanted] = Array.isArray(ref) ? (ref as unknown[]) : [];
  if (!isLevel(level)) return null;
  const file = <Name extends keyof Files>(name: Name) =>
    contentFile<Files[Name]>(assets, `/learn/lv/${level}/${name}.json`);
  const isWanted = ({ id }: { id: string }) => id === String(wanted);
  switch (kind) {
    case "write": {
      const task = (await file("writing"))?.tasks.find(isWanted);
      return task ? { task: task.t, points: task.points, say: task.red, model: task.model, words: task.words } : null;
    }
    case "speak": {
      const unit = (await file("speaking"))?.units.find(isWanted);
      if (!unit) return null;
      const say = unit.phr.flatMap(([phrase]) => phrase?.split(" / ") ?? []);
      return { task: unit.t.de, points: unit.prep, say, model: textOf(unit.lines) };
    }
    case "read": {
      const text = (await file("reading"))?.texts.find(isWanted);
      return text ? { points: [], src: text.paras.join("\n") } : null;
    }
    case "hear": {
      const item = (await file("listening"))?.items.find(isWanted);
      return item ? { points: [], src: textOf(item.lines) } : null;
    }
    default:
      return null;
  }
}

/** Whether a phrase of the lesson was put in but not completed («es tut mir leid, aber …»). */
export const hasOpenGap = (text: string, task: SchoolTask | null) =>
  Boolean(task?.say?.some((phrase) => phrase.includes("…") && text.replaceAll("...", "…").includes(phrase)));
