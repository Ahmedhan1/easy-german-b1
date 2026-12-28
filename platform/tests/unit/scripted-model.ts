import { createHash } from "node:crypto";
import { beforeEach, expect } from "vitest";
import { randomNumbers } from "./study";
import { current, old } from "./two-workers";

type Pick = <T>(list: readonly T[]) => T;
/** The same question gets the same answer from both sides, so another prompt would show as another result. */
function numbersFor(question: string): { random: () => number; pick: Pick } {
  const random = randomNumbers(createHash("sha256").update(question).digest().readUInt32LE());
  return { random, pick: (list) => list[Math.floor(random() * list.length)] as never };
}

interface Message {
  role: string;
  content: string;
}
const wordsOf = (text: string) => text.split(/\s+/).filter(Boolean);
const countLines = (part: string | undefined) => (part?.match(/^\d+\. /gm) ?? []).length;

function marker(question: string, { random, pick }: ReturnType<typeof numbersFor>) {
  const written = question.split(/\n(?:Transcript|Learner text):\n/)[1] ?? "";
  const words = wordsOf(written.split("\n\n(")[0] ?? "");
  const piece = (length: number) => {
    const start = Math.floor(random() * Math.max(1, words.length - length));
    return words.slice(start, start + length).join(" ");
  };
  const points = countLines(/\nPoints:\n((?:\d+\. .*\n?)+)/.exec(question)?.[1]);
  const quotes = () => [
    piece(5),
    piece(5),
    piece(9),
    piece(2),
    "",
    null,
    false,
    "nie geschrieben",
    piece(6).replace("e", "en"),
  ];
  const correction = () => {
    const original = piece(1 + Math.floor(random() * 4));
    const other = [
      original.replace("e", "a"),
      original,
      `${original} ja`,
      original.toLowerCase(),
      "[Name]",
      original.split(" ").reverse().join(" "),
    ];
    return { original, corrected: pick(other), explanation: pick(["Regel", "klingt besser", ""]) };
  };
  const isBad = random() < 0.15;
  return {
    ...(random() < 0.95 ? {} : { german: false }),
    cefr: pick(["A1", "B2", "C2", "?"]),
    points: Array.from({ length: isBad ? points + 1 : points }, () => (random() < 0.8 ? piece(6) : pick(quotes()))),
    vocabulary: pick([88, "75", 95, 60, isBad ? 5 : 92]),
    coherence: pick([90, 70, 66.6]),
    fluency: pick([80, 45, isBad ? "viel" : 71]),
    corrections: Array.from({ length: Math.floor(random() * 5) }, correction),
  };
}

function checker(question: string, { random, pick }: ReturnType<typeof numbersFor>) {
  const corrections = countLines(/\nCorrections:\n([\s\S]*?)\n\nClaims:/.exec(question)?.[1]);
  const claims = countLines(/\nClaims:\n([\s\S]*)$/.exec(question)?.[1]);
  const isShort = random() < 0.15;
  const verdict = () => pick([{ ok: true, why: "Neue Regel" }, { ok: true, why: "" }, { ok: false }, true, false]);
  const proof = () =>
    pick([{ ok: true, says: "etwas" }, { ok: true, says: "mehr" }, { ok: true, says: " " }, { ok: false }, false]);
  return {
    ...(random() < 0.9 ? { about: random() < 0.9 } : {}),
    k: Array.from({ length: isShort ? corrections + 1 : corrections }, verdict),
    p: Array.from({ length: isShort ? 0 : claims }, random() < 0.05 ? () => true : proof),
  };
}

function recruiter(_: string, { random, pick }: ReturnType<typeof numbersFor>) {
  const fix = () =>
    pick([
      { original: "komme aus", corrected: "stamme aus" },
      { original: "x", corrected: 5 },
      { original: "nie", corrected: "y" },
      null,
    ]);
  return {
    ...{
      score: pick([70, 101.4, 64.5, "70", null]),
      content: 55,
      german: pick([60, "x"]),
      politeness: -3,
      cefr: "B1+",
    },
    ...{ verdict: "strong", summary: "Gut. ", tips: ["eins", 2, "drei", "vier", "fünf"], better: pick(["Besser", 7]) },
    corrections: pick<unknown>(["keine", Array.from({ length: Math.floor(random() * 6) }, fix)]),
  };
}

const TRANSCRIPT =
  "Guten Tag ich heiße Mona und ich komme aus Kairo ich lerne Deutsch weil ich in Deutschland arbeiten will";
/** The questions of the old and of the new Worker. */
export const asked: string[][] = [[], []];
/** Workers AI with answers of its own. */
const languageModel = (log: string[]) => ({
  AI: {
    run: async (model: string, { messages }: { messages?: Message[] }) => {
      if (!messages) return { text: TRANSCRIPT };
      // asked again only for the points, the existing Worker counts the corrections that are left and not those it lists
      const question = messages
        .map(({ role, content }) => `${role}: ${content}`)
        .join("\n")
        .replace(/«k» must have exactly \d+ entries/, "«k» must have exactly … entries");
      log.push(`${model}\n${question}`);
      const numbers = numbersFor(question);
      const isCheck = messages[0]?.content.includes("strict German proofreader");
      const isRecruiter = messages[0]?.content.includes("German recruiter");
      const role = isRecruiter ? recruiter : isCheck ? checker : marker;
      const answer = JSON.stringify(role(messages[1]?.content ?? "", numbers));
      const form = numbers.random();
      if (form < 0.05) return { response: "" };
      if (form < 0.1) return { response: "kein JSON" };
      if (form < 0.4) return { response: `Hier: ${answer}` };
      return form < 0.7 ? { choices: [{ message: { content: answer } }] } : { response: JSON.parse(answer) as object };
    },
  },
});

/** Both sides of `compareWorkers` get the scripted model for every test. */
export const useScriptedModel = () =>
  beforeEach(() => {
    for (const [index, side] of [old(), current()].entries()) {
      const log = asked[index] as string[];
      log.length = 0;
      side.bindings = { ...side.bindings, ...languageModel(log) };
    }
  });

/** Both Workers asked the model the same questions; the new one marks a text and a recording at the same time. */
export const expectSameQuestions = () => expect([...(asked[1] ?? [])].sort()).toEqual([...(asked[0] ?? [])].sort());
