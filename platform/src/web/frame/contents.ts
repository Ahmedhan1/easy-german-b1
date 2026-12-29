import type { Access } from "../features/overview/overview";

export const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

/** What this account may open. The server refuses everything else; the pages only do not ask for it. */
export interface Rights {
  opens: (level: string) => boolean;
  /** Open, or the first level of a trial, whose locked lessons are shown with their titles. */
  shows: (level: string) => boolean;
  /** The wanted level when it is shown, otherwise the student's own. */
  levelOf: (wanted: string | null | undefined) => string;
  isTrial: boolean;
  /** The trial sees the rest of A1 locked. */
  teases: (level: string) => boolean;
}

export function rightsOf(access: Access, ownLevel: string): Rights {
  const opens = (level: string) => Boolean(access.all) || (access.levels ?? []).includes(level);
  const shows = (level: string) => opens(level) || (Boolean(access.trial) && level === "A1");
  const own = ownLevel.slice(0, 2).toUpperCase();
  return {
    opens,
    shows,
    levelOf: (wanted) => {
      if (wanted && LEVELS.includes(wanted) && shows(wanted)) return wanted;
      return shows(own) ? own : (LEVELS.find(shows) ?? "A1");
    },
    isTrial: Boolean(access.trial && !access.paid && !access.all),
    teases: (level) => Boolean(access.trial) && !access.all && !opens("A1") && level === "A1",
  };
}

type Json = Record<string, unknown>;
const isObject = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const idOf = (value: unknown) => (isObject(value) ? value.id : undefined);

/** One file out of its parts: lists follow each other without the same lesson twice, tables are put together. */
export function joinParts(parts: unknown[]): Json {
  const whole: Json = {};
  for (const one of parts)
    for (const [name, value] of Object.entries(isObject(one) ? one : {})) {
      const before = whole[name];
      if (Array.isArray(value)) {
        const list = Array.isArray(before) ? before : [];
        const known = new Set(list.map(idOf));
        whole[name] = [...list, ...value.filter((entry) => !(idOf(entry) && known.has(idOf(entry))))];
      } else if (isObject(value) && isObject(before)) {
        const table: Json = { ...before };
        for (const [key, entry] of Object.entries(value))
          table[key] =
            Array.isArray(entry) && Array.isArray(table[key])
              ? joinParts([{ list: table[key] }, { list: entry }]).list
              : entry;
        whole[name] = table;
      } else if (!(name in whole)) whole[name] = value;
    }
  return whole;
}

class Refused extends Error {
  constructor(readonly status: number) {
    super(`locked ${status}`);
  }
}
async function loadJson(address: string): Promise<unknown> {
  const response = await fetch(address);
  if (!response.ok) throw new Refused(response.status);
  return response.json();
}
const pause = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

export interface Contents {
  /** A file of contents, with the parts this account may read. */
  load: <T>(name: string) => Promise<T>;
  announce: (...names: string[]) => void;
  /** The course has opened something: what is asked for next comes from the server again. */
  forget: () => void;
}

export function createContents(access: Access): Contents {
  const files = new Map<string, Promise<unknown>>();
  const levels = access.levels ?? [];
  const hasSample = Boolean(access.trial || access.paid) && !levels.includes("A1");
  const folders = ["common", ...levels, ...(hasSample ? ["trial"] : [])];

  /** Files that are asked for in the same moment travel in one request. */
  let together: { names: Set<string>; answer: Promise<Record<string, unknown[]>> } | undefined;
  const loadPack = async (name: string): Promise<unknown[]> => {
    if (!together) {
      const names = new Set<string>();
      const ask = async () => {
        await Promise.resolve();
        together = undefined;
        const address = `/learn/pack/${[...names].join(",")}.json?b=${folders.join(",")}`;
        const answer = await loadJson(address).catch(async (error) => {
          if (!(error instanceof Refused && error.status === 503)) throw error;
          // very busy this second: once more a moment later
          await pause(1000 + Math.random() * 3000);
          return loadJson(address);
        });
        return names.size > 1 ? (answer as Record<string, unknown[]>) : { [name]: answer as unknown[] };
      };
      together = { names, answer: ask() };
    }
    together.names.add(name);
    return (await together.answer)[name] ?? [];
  };
  const loadParts = (name: string) =>
    loadPack(name).catch((error) =>
      error instanceof Refused && error.status === 403
        ? []
        : // the server cannot build the pack: the same parts one by one as plain files
          Promise.all(folders.map((folder) => loadJson(`/learn/lv/${folder}/${name}.json`).catch(() => ({})))),
    );
  const read = async (name: string): Promise<unknown> => {
    if (access.all) return loadJson(`/learn/${name}.json`);
    if (name === "beruf") return loadJson("/learn/lv/paid/beruf.json");
    const parts = await loadParts(name);
    return joinParts(Array.isArray(parts) ? parts : []);
  };
  const load = <T>(name: string): Promise<T> => {
    const known = files.get(name);
    if (known) return known as Promise<T>;
    const file = read(name);
    files.set(name, file);
    return file as Promise<T>;
  };
  return {
    load,
    announce: (...names) => {
      for (const name of names) load(name).catch(() => undefined);
    },
    forget: () => files.clear(),
  };
}

/** The titles of the locked lessons of A1, for a trial: by kind. */
type Titled = Record<string, string | undefined>;
export type LockedTitles = Record<
  "gram" | "voc" | "read" | "dict" | "hear" | "write" | "speak" | "fun" | "test",
  string[]
>;

let locked: Promise<LockedTitles> | undefined;
export function loadLockedTitles(): Promise<LockedTitles> {
  const file = (name: string) =>
    loadJson(`/learn/lv/teaser/${name}.json`).catch(() => ({})) as Promise<Record<string, unknown>>;
  const titles = (list: unknown, ...names: string[]) =>
    (Array.isArray(list) ? (list as Titled[]) : []).flatMap((lesson) => {
      const title = names.map((name) => lesson[name]).find(Boolean);
      return title ? [title] : [];
    });
  locked ??= Promise.all(["grammar", "reading", "listening", "writing", "speaking", "fun", "exams"].map(file)).then(
    ([grammar, reading, listening, writing, speaking, fun, exams]) => {
      const texts = titles(reading?.texts, "title", "t");
      return {
        gram: titles(grammar?.topics, "de", "title"),
        voc: texts,
        read: texts,
        dict: texts,
        hear: titles(listening?.items, "t", "title"),
        write: titles(writing?.tasks, "exam", "title"),
        speak: titles(speaking?.units, "title", "t"),
        fun: titles(fun?.items, "t", "title"),
        test: titles((exams?.tests as Record<string, unknown> | undefined)?.A1, "t", "title"),
      };
    },
  );
  return locked;
}
