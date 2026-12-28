import type { Language } from "../../../shared/languages";
import type { LessonKeeper } from "../lessons/lessons";

/** A word with its meanings and its picture. */
export type KidsWord = [german: string, arabic: string, english: string, emoji: string, picture: string];
export type KidsSentence = [german: string, arabic: string, english: string, picture: string];
/** "far": the pictures of the video differ enough to be put into order. */
export type KidsVideo = [id: string, channel: string, title: string, length: string, far?: 1];
type KidsQuestion = [question: string, right: string, ...wrong: string[]];

export type KidsLevel = "A1" | "A2";
/** What everyone may see of a unit: its place on the map. */
export interface UnitOutline {
  id: string;
  n: number;
  lv: KidsLevel;
  t: Record<Language, string>;
  img: string;
}
/** A unit as tools/kids_build.py writes it. */
export interface Unit extends UnitOutline {
  w: KidsWord[];
  s: KidsSentence[];
  /** The story as a comic: who speaks, and the line in three languages; three pictures. */
  d: [speaker: string, german: string, arabic: string, english: string][];
  c: string[];
  /** The rule and the mission at home. */
  g: Record<Language, string>;
  m: Record<Language, string>;
  q: KidsQuestion[];
  /** A riddle for each word. */
  r: string[];
  /** The rhyme, and something about Germany. */
  rh: string[];
  fx: Record<Language, string>;
  /** The second story: its title, sentences and questions. */
  more: {
    t: [german: string, arabic: string, english: string];
    e: [german: string, arabic: string, english: string][];
    q: KidsQuestion[];
  };
  v: KidsVideo[];
}
export const isOpen = (unit: UnitOutline): unit is Unit => "w" in unit;

/** A unit is a book with six pages, and every page has its steps. */
export const PAGES = {
  words: ["words", "listen"],
  story: ["story", "quiz", "read"],
  play: ["memory", "riddle"],
  write: ["build", "spell"],
  talk: ["speak", "mission"],
  video: ["video"],
} as const;
export type PageName = keyof typeof PAGES;
export type StepName = (typeof PAGES)[PageName][number];
export const PAGE_NAMES = Object.keys(PAGES) as PageName[];

/** The best score of each step from 1 to 100, and when the unit was finished. */
export interface UnitProgress {
  st?: Partial<Record<StepName, number>>;
  done?: number;
}
export type KidsProgress = Record<string, UnitProgress | undefined>;

export const isStepDone = (progress: UnitProgress | undefined, step: StepName) => (progress?.st?.[step] ?? 0) > 0;

/**
 * The steps that belong to the finished unit. The younger children do not write yet; and the second story came later, so
 * a unit that was finished without it stays finished. The videos are extra.
 */
export function stepsOf(unit: UnitOutline, progress: UnitProgress | undefined, writes: boolean): StepName[] {
  const secondStory = isOpen(unit) && (!progress?.done || isStepDone(progress, "read"));
  return [
    "words",
    "listen",
    "memory",
    "build",
    ...(writes ? (["spell"] as const) : []),
    "story",
    "quiz",
    ...(secondStory ? (["read"] as const) : []),
    "riddle",
    "speak",
    "mission",
  ];
}

/** Every step of the page that counts for this child is done. */
export const isPageDone = (page: PageName, progress: UnitProgress | undefined, steps: StepName[]) =>
  PAGES[page]
    .filter((step) => step === "video" || steps.includes(step))
    .every((step: StepName) => isStepDone(progress, step));

/** One star for half of the steps, two for all of them, three with a good result. */
export function starsOf(progress: UnitProgress | undefined, steps: StepName[]): number {
  const scores = steps.map((step) => progress?.st?.[step] ?? 0).filter((score) => score > 0);
  if (!scores.length) return 0;
  if (scores.length < steps.length) return scores.length >= steps.length / 2 ? 1 : 0;
  return scores.reduce((sum, score) => sum + score, 0) / scores.length >= 85 ? 3 : 2;
}

/** The unit with a new result: only a better one counts, and with all steps the unit is finished. */
export function withStep(
  progress: UnitProgress | undefined,
  step: StepName,
  score: number,
  steps: StepName[],
  now = Date.now(),
): UnitProgress {
  const st = { ...progress?.st };
  st[step] = Math.max(st[step] ?? 0, 1, Math.round(score));
  const done = progress?.done || (steps.every((name) => (st[name] ?? 0) > 0) ? now : undefined);
  return { ...progress, st, ...(done && { done }) };
}

/** Words whose pictures could be taken for each other never stand side by side in a choice. */
const ALIKE = [
  ["Hallo!", "Tschüss!", "der Junge", "das Mädchen", "der Freund", "das Kind", "Danke!"],
  ["der Bruder", "das Baby"],
  ["die Mutter", "die Schwester"],
  ["der Vater", "der Opa"],
  ["der Kuchen", "die Torte", "die Feier"],
  ["das Heft", "das Buch"],
  ["die Jacke", "das T-Shirt"],
  ["die Schuhe", "die Stiefel"],
  ["der Regen", "die Wolke", "der Wind"],
  ["der Schnee", "der Winter"],
  ["der Computer", "der Bildschirm", "das Tablet", "das Handy"],
  ["der Baum", "der Wald"],
  ["der Strand", "das Meer"],
  ["das Fest", "zusammen feiern", "die Datteln"],
  ["weinen", "traurig", "trösten"],
  ["froh", "lachen"],
  ["das Fieber", "krank", "der Husten", "die Bauchschmerzen"],
  ["die Medizin", "das Pflaster"],
  ["die Mannschaft", "gewinnen", "das Training", "laufen"],
  ["der Ausflug", "die Gruppe"],
  ["am Mittag", "am Abend", "die Nacht"],
  ["aufstehen", "schlafen"],
  ["der Mond", "der Stern"],
  ["der Rucksack", "das Picknick"],
  ["die Landkarte", "die Reise"],
  ["der Fuß", "das Bein"],
  ["die Tomate", "das Obst"],
];
const areAlike = (one: KidsWord, other: KidsWord) =>
  one === other ||
  one[3] === other[3] ||
  one[1] === other[1] ||
  ALIKE.some((group) => group.includes(one[0]) && group.includes(other[0]));

type Shuffler = Pick<LessonKeeper, "shuffled">;

/** The words in a mixed order, which is the same for the same name. */
export function mixedWords(keeper: Shuffler, words: KidsWord[], name: string): KidsWord[] {
  const order = keeper.shuffled(
    words.map(([german]) => german),
    name,
  );
  return order.map(([, number]) => words[number]).filter((word) => word !== undefined);
}

/** The word among some others, in a mixed order. */
export function choicesFor(keeper: Shuffler, words: KidsWord[], word: KidsWord, count: number, name: string) {
  const choices = [word];
  const mixed = mixedWords(keeper, words, name);
  for (const other of mixed)
    if (choices.length < count && !choices.some((chosen) => areAlike(chosen, other))) choices.push(other);
  for (const other of words) if (choices.length < count && !choices.includes(other)) choices.push(other);
  return mixedWords(keeper, choices, `${name}x`);
}

/** Up to six words with clearly different pictures, for the memory game. */
export function wordsForMemory(keeper: Shuffler, words: KidsWord[], name: string): KidsWord[] {
  const chosen: KidsWord[] = [];
  for (const word of mixedWords(keeper, words, name))
    if (chosen.length < 6 && !chosen.some((other) => areAlike(other, word))) chosen.push(word);
  return chosen;
}

/** Other word orders that are correct German too, read by a person. */
const ALSO_RIGHT = new Set([
  "Mach die Tür bitte zu!",
  "Ich darf am Tag eine Stunde am Tablet spielen.",
  "Ich darf am Tablet eine Stunde am Tag spielen.",
]);
export const isRightSentence = (wanted: string, built: string) => built === wanted || ALSO_RIGHT.has(built);

/** Written words count without punctuation and capitals, and with "ae" or "ss" from a keyboard without German letters. */
export function isSameWord(wanted: string, written: string): boolean {
  const plain = (text: string) =>
    text
      .toLowerCase()
      .replace(/[!?.…]/g, "")
      .replace(/ae/g, "ä")
      .replace(/oe/g, "ö")
      .replace(/ue/g, "ü")
      .replace(/ss/g, "ß")
      .replace(/\s+/g, " ")
      .trim();
  return plain(wanted) === plain(written);
}

/** The length "1:05" in seconds. */
export const secondsOf = (length: string) => length.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);

/** The meaning in the language of the page; the German page has none. */
export const meaningOf = ([, arabic, english]: readonly [string, string, string, ...unknown[]], language: Language) =>
  ({ ar: arabic, en: english, de: "" })[language];

/** A girl and a boy read their lines aloud (tools/voice_build.py). */
export const VOICES: Record<string, string> = { A: "G", B: "O", C: "W", D: "D" };

/** The woman in a story is not always the mother. */
const WOMEN: Record<string, string> = {
  "k1-schule": "lehrerin",
  "k1-koerper": "lehrerin",
  "k2-umwelt": "lehrerin",
  "k2-berufe": "lehrerin",
  "k2-klassenfahrt": "ausflug",
  "k1-bauernhof": "baeuerin",
  "k1-garten": "oma",
  "k2-arzt": "aerztin",
};
const FACES: Record<string, string> = {
  A: "k1-hallo-maedchen",
  B: "k1-hallo-junge",
  C: "k1-familie-mutter",
  D: "k1-familie-vater",
};
export const faceOf = (speaker: string, unit: string) => {
  const woman = speaker === "C" ? WOMEN[unit] : undefined;
  return `/learn/img/kids/${woman ? `face-${woman}` : FACES[speaker]}.webp`;
};

const AGE_KEY = "ddKidsAge";
/** The older children also write; that is the start for everyone. */
export function isOlder(): boolean {
  try {
    return localStorage.getItem(AGE_KEY) !== "s";
  } catch {
    return true;
  }
}
export function keepAge(older: boolean) {
  try {
    localStorage.setItem(AGE_KEY, older ? "b" : "s");
  } catch {
    // a browser without storage: the choice stays until the page is left
  }
}

let units: Promise<UnitOutline[]> | undefined;
/** Without the package the first unit is open, and the others are only names on the map. */
export function loadUnits(all: boolean): Promise<UnitOutline[]> {
  units ??= fetch(`/learn/lv/${all ? "paid" : "teaser"}/kids.json`)
    .then(async (response) => {
      if (!response.ok) throw new Error(`kids ${response.status}`);
      return ((await response.json()) as { units: UnitOutline[] }).units;
    })
    .catch((error: unknown) => {
      units = undefined;
      throw error;
    });
  return units;
}
