const WORDS = /[A-Za-zÄÖÜäöüß0-9-]+/g;
const CONNECTORS =
  /\b(und|oder|weil|dass|denn|deshalb|deswegen|obwohl|wenn|als|damit|trotzdem|außerdem|aber|sondern|darum|während|nachdem|bevor|ob|da|daher|doch|jedoch|allerdings|zudem|sodass|sowie|zuerst|dann|danach|schließlich|dennoch|statt)\b/gi;
const GREETING = /^(Liebe|Lieber|Hallo|Sehr geehrter?|Guten Tag|Hi)(?![a-zäöüß])/;
const CLOSING =
  /(Grüße|Grüßen|Gruß|Bis (bald|gleich|dann|später|morgen|zum|nächste|[A-ZÄÖÜ][a-zäöü]+tag)|Alles Gute|Tschüss|Dein|Deine|Ihr|Ihre)(?![a-zäöüß])/;
const CONNECTORS_NEEDED: Record<string, number> = { A1: 1, A2: 2, B1: 2 };

export const countWords = (text: string): number => text.match(WORDS)?.length ?? 0;

/** A letter or an e-mail, which needs a greeting and a closing. */
export const isLetter = (model: string): boolean => /^(Liebe|Lieber|Hallo|Sehr geehrte|Hi)/.test(model.trim());

interface WritingCheck {
  what: "length" | "greeting" | "closing" | "connectors" | "capitals";
  ok: boolean;
  /** What was found and what is wanted. */
  found?: string;
}

/** What can be seen in a text without a correction: length, form of a letter, connectors, capitals. */
export function checkWriting(
  text: string,
  task: { lv: string; words: [least: number, most: number]; model: string },
): WritingCheck[] {
  const written = text.trim();
  const words = countWords(written);
  const [least, most] = task.words;
  const lines = written
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const connectors = new Set(written.match(CONNECTORS)?.map((word) => word.toLowerCase())).size;
  const needed = CONNECTORS_NEEDED[task.lv] ?? 3;
  const sentences = written.split(/(?<=[a-zäöüß)“"][.!?])\s+/).filter((part) => /[A-Za-zÄÖÜäöüß]/.test(part));
  return [
    { what: "length", ok: words >= least && words <= most, found: `${words} / ${least}–${most}` },
    ...(isLetter(task.model)
      ? [
          { what: "greeting" as const, ok: GREETING.test(lines[0] ?? "") },
          { what: "closing" as const, ok: CLOSING.test(lines.slice(-3).join(" ")) },
        ]
      : []),
    { what: "connectors", ok: connectors >= needed, found: `${connectors} / ${needed}` },
    {
      what: "capitals",
      ok: written !== "" && sentences.every((sentence) => /^[„"(]?[A-ZÄÖÜ0-9]/.test(sentence.trim())),
    },
  ];
}
