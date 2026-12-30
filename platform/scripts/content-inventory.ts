/**
 * The list of everything the platform teaches, with the state of its review: `bun run content:inventory` writes
 * docs/content/inventory.json. Each entry carries a fingerprint of its text, so a unit test can say which entries were
 * changed since somebody read them.
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import bank from "../src/exams/bank.json";
import { GRAMMAR, LISTENING, READING } from "../src/web/features/placement/bank";

const OLD = join(import.meta.dirname, "../../10_platform");
export const FOLDER = join(import.meta.dirname, "../docs/content");

/** read = read by the reviewer · checked = compared by a script only · open = nobody has compared it with its source */
type State = "read" | "checked" | "open";
export interface Entry {
  level?: string;
  questions: number;
  /** German lines of a game episode */
  lines?: number;
  state: State;
  mark: string;
}
type Fields = Record<string, unknown>;

const read = <T>(file: string) => JSON.parse(readFileSync(join(OLD, file), "utf8")) as T;
const fingerprint = (value: unknown) => createHash("sha1").update(JSON.stringify(value)).digest("hex").slice(0, 10);
/** How many questions a path leads to: "q" is a list of them, "units.q" the lists of all units. */
function size(value: unknown, [key, ...rest]: string[]): number {
  if (Array.isArray(value) && key) return value.reduce((sum: number, item) => sum + size(item, [key, ...rest]), 0);
  if (key) return value && typeof value === "object" ? size((value as Fields)[key], rest) : 0;
  return value && typeof value === "object" ? Object.keys(value).length : 0;
}
/** The German lines of a game episode. */
const lines = (value: unknown): number =>
  value && typeof value === "object"
    ? Object.entries(value).reduce((sum, [key, part]) => sum + (key === "de" ? 1 : lines(part)), 0)
    : 0;

/** `paths` lead to the questions of an entry. */
function entries(list: Fields[], paths: string[], state: State = "read") {
  return Object.fromEntries(
    list.map((item): [string, Entry] => [
      String(item.id ?? `${item.key}-${item.lv}`),
      {
        ...(typeof item.lv === "string" && { level: item.lv }),
        ...(item.beats || item.steps ? { lines: lines(item) } : {}),
        questions: paths.reduce((sum, path) => sum + size(item, path.split(".")), 0),
        state,
        mark: fingerprint(item),
      },
    ]),
  );
}

const byLevel = (levels: Record<string, Fields[]>) =>
  Object.entries(levels).flatMap(([lv, items]) => items.map((item, at) => ({ id: `${lv}-${at + 1}`, ...item, lv })));

function lessonFilms() {
  const compared = new Set(JSON.parse(readFileSync(join(FOLDER, "films-compared.json"), "utf8")) as string[]);
  const folder = "public/app/vq";
  const films = readdirSync(join(OLD, folder)).filter((name) => name !== "index.json");
  return Object.fromEntries(
    films.sort().map((name): [string, Entry] => {
      const id = name.replace(".json", "");
      const questions = read<unknown[]>(`${folder}/${name}`);
      return [
        id,
        {
          questions: questions.filter((item) => typeof item === "object").length,
          state: compared.has(id) ? "read" : "open",
          mark: fingerprint(questions),
        },
      ];
    }),
  );
}

function books() {
  const rows = JSON.parse(readFileSync(join(FOLDER, "books.json"), "utf8")) as Record<string, Fields>;
  return Object.fromEntries(
    Object.entries(rows).map(([id, row]): [string, Entry] => [
      id,
      { level: String(row.level), questions: Number(row.questions), state: "read", mark: fingerprint(row) },
    ]),
  );
}

function game(name: string, file: string) {
  const folder = `arcade_media/${name}`;
  const chapters = readdirSync(join(OLD, folder)).filter((id) => existsSync(join(OLD, folder, id, file)));
  return entries(
    chapters.sort().map((id) => ({ ...read<Fields>(`${folder}/${id}/${file}`), id })),
    [],
  );
}

export function inventory(): Record<string, Record<string, Entry>> {
  const list = (file: string, key: string) => read<Record<string, Fields[]>>(file)[key] ?? [];
  const placement = Object.entries({ grammar: GRAMMAR, reading: READING, listening: LISTENING }).flatMap(
    ([kind, levels]) =>
      Object.entries(levels).map(([lv, items]) => {
        const nested = [items].flat().flatMap((item) => (item as { items?: unknown[] }).items ?? [item]);
        return { id: `${kind}-${lv}`, lv, items, nested };
      }),
  );
  return {
    "lesson films": lessonFilms(),
    "films to watch": entries(list("public/learn/fun.json", "items"), ["q"]),
    grammar: entries(list("public/learn/grammar.json", "topics"), ["q"]),
    reading: entries(list("public/learn/reading.json", "texts"), ["q", "ex"]),
    listening: entries(list("public/learn/listening.json", "items"), ["q"]),
    speaking: entries(list("public/learn/speaking.json", "units"), []),
    writing: entries(list("public/learn/writing.json", "tasks"), []),
    "chapter tests": entries(byLevel(read<{ tests: Record<string, Fields[]> }>("public/learn/exams.json").tests), [
      "items",
    ]),
    "level exams": entries(byLevel(bank as unknown as Record<string, Fields[]>), [
      "grammar",
      "reading.items",
      "listening.items",
    ]),
    "placement test": entries(placement, ["nested"]),
    "job German": entries(list("public/learn/beruf.json", "fields"), ["units.q", "tasks"]),
    "train to hire": entries(list("public/learn/lv/paid/hire.json", "units"), ["vq", "gq", "q", "rf"]),
    magazine: entries(read<Fields[]>("content/magazine/bank.json"), ["quiz"]),
    "C1 book": entries(list("public/learn/lv/C1/book.json", "ch"), ["Q", "gap"]),
    kids: entries(list("public/learn/lv/paid/kids.json", "units"), ["q"]),
    pronunciation: entries(list("content/learn/phonetik.json", "lessons"), ["q"]),
    interview: entries(list("content/learn/interview.json", "tracks"), ["q"]),
    homework: entries(byLevel(read<Record<string, Fields[]>>("public/learn/hwplan.json")), [], "checked"),
    "game German Life": game("germanlife", "episode.json"),
    "game The last 60 seconds": game("last60", "episode.json"),
    "game Lie or die": game("lieordie", "stage.json"),
    "interactive books": books(),
  };
}

export const summary = (areas: ReturnType<typeof inventory>) =>
  Object.fromEntries(
    Object.entries(areas).map(([area, items]) => {
      const all = Object.values(items);
      const count = (state: State) => all.filter((item) => item.state === state);
      const questions = (some: Entry[]) => some.reduce((sum, item) => sum + item.questions, 0);
      return [
        area,
        {
          entries: all.length,
          read: count("read").length,
          checked: count("checked").length,
          open: count("open").length,
          questions: questions(all),
          "questions read": questions(count("read")),
        },
      ];
    }),
  );

if (import.meta.main) {
  const areas = inventory();
  const rows = Object.entries(areas).map(([area, items]) => {
    const lines = Object.entries(items).map(([id, item]) => `   ${JSON.stringify(id)}: ${JSON.stringify(item)}`);
    return `  ${JSON.stringify(area)}: {\n${lines.join(",\n")}\n  }`;
  });
  const text = `{\n "summary": ${JSON.stringify(summary(areas), null, 1).replaceAll("\n", "\n ")},\n "areas": {\n${rows.join(",\n")}\n }\n}\n`;
  writeFileSync(join(FOLDER, "inventory.json"), text);
  console.table(summary(areas));
}
