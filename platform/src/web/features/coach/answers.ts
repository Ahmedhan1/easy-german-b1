import { type CoachTexts, QUESTIONS, type Question } from "./texts";

/** A button under an answer: where it leads and what it says. */
export type Action = [go: (string | null)[], name: string];
/** The sections this account can open, with their names. */
export type Sections = Record<string, string>;

/** What the student does next, from the results in this browser. */
export interface Guide {
  level: string;
  percent: number;
  next: { step: string; title: string; go: (string | null)[]; isHomework?: boolean } | null;
  /** The course waits for this. */
  waiting: string | null;
  advice: { t: string; l: string; go: (string | null)[] }[];
  /** Words to repeat today. */
  due: number;
}

/** The words with which students look for a section, in three languages. */
const NAMES: [section: string, names: RegExp][] = [
  ["gram", /قواعد|جرامر|grammar|grammatik/i],
  ["read", /قراءة|قراية|نصوص|reading|lesen/i],
  ["hear", /استماع|سماع|listening|hören/i],
  ["words", /كلمات|مفردات|vocab|words|wörter|wortschatz/i],
  ["write", /كتابة|writing|schreib/i],
  ["speak", /محادثة|كلام|تحدث|شادو|speaking|shadow|sprechen/i],
  ["hw", /واجب|homework|hausaufgabe/i],
  ["exam", /امتحان المستوى|level exam|niveauprüfung/i],
  ["prep", /امتحان|اختبار|جوته|تيلك|exam|test|goethe|telc|prüfung/i],
  ["interview", /مقابل|انترفيو|إنترفيو|interview|vorstellungs/i],
  ["beruf", /مهن|اوسبيلدونج|أوسبيلدونج|ausbildung|beruf|job/i],
  ["hire", /كول ?سنتر|train to hire|call ?cent/i],
  ["sess", /جلس|حصة|موعد|session|termin|sitzung/i],
  ["msgs", /رسائل|رسالة|مدر[ّ]?ب|ترينر|trainer|message|nachricht/i],
  ["certs", /شهاد|certificate|zertifikat/i],
  ["files", /ملفات|مذكرات|files|dateien/i],
  ["watch", /فيديو|يوتيوب|video/i],
  ["fun", /مسلسل|ترفيه|fun|serien/i],
  ["germany", /فيزا|سفر|ألمانيا|المانيا|visa|visum|germany|deutschland/i],
  ["kids", /أطفال|اطفال|kids|kinder/i],
  ["shop", /باق|اشتراك|سعر|دفع|package|price|paket|preis/i],
  ["acct", /حسابي|كلمة السر|باسورد|account|password|konto|passwort/i],
  ["placement", /تحديد المستوى|placement|einstufung/i],
];
const WHERE =
  /(^|\s)(أين|اين|فين|وين|افتح|وديني|خذني|أريد فتح|عايز افتح)(\s|$)|\b(where|open|take me|go to|wo ist|wo sind|wo finde|öffne|zeig mir)\b/i;
const MAX_ACTIONS = 3;

/** A question the page can answer: one of the four, or the sections somebody looks for; null goes to the assistant. */
export function readQuestion(asked: string, sections: Sections, texts: CoachTexts): Question | string[] | null {
  const question = QUESTIONS.find((name) => texts.questions[name] === asked);
  if (question) return question;
  if (asked.length > 70 || !WHERE.test(asked)) return null;
  const found = NAMES.filter(([section, names]) => sections[section] && names.test(asked)).map(([section]) => section);
  return found.length ? found.slice(0, MAX_ACTIONS) : null;
}

export async function answerHere(
  asked: Question | string[],
  sections: Sections,
  texts: CoachTexts,
  loadGuide: () => Promise<Guide>,
): Promise<[text: string, actions: Action[]]> {
  const toSection = (section: string): Action[] => (sections[section] ? [[[section], sections[section]]] : []);
  if (Array.isArray(asked)) return [texts.here, asked.flatMap(toSection)];
  if (asked === "map")
    return [texts.map, Object.keys(sections).flatMap((name) => (name === "home" ? [] : toSection(name)))];
  const { next, due, advice, waiting, level, percent } = await loadGuide();
  const repeat: Action = [["words"], texts.repeat];
  // what is waiting for a mark is on the page of the homework
  const start: Action[] = next ? [[next.isHomework ? ["hw"] : next.go, texts.start]] : [];
  if (asked === "due") return [texts.due(due), due ? [repeat] : toSection("read")];
  if (asked === "weak") {
    if (!advice.length) return [texts.noWeak, start];
    return [[texts.weak, ...advice.map(({ t }) => `• ${t}`)].join("\n"), advice.map(({ go, l }) => [go, l])];
  }
  if (!next) return [waiting ?? texts.allDone, [...(waiting ? toSection("hw") : []), ...toSection("prep")]];
  const now = texts.now({ level, percent, step: next.step, title: next.title });
  return due ? [`${now}\n\n${texts.next} ${texts.due(due)}`, [...start, repeat]] : [now, start];
}

const TAG = /\[\[\s*go:\s*([a-z]+)\s*\]\]/gi;
/** The assistant may end an answer with [[go:section]]: buttons, only for sections this account can open. */
export function splitAnswer(answer: string, sections: Sections): [text: string, actions: Action[]] {
  const named = [...answer.matchAll(TAG)].map(([, section = ""]) => section.toLowerCase());
  const actions = [...new Set(named)].flatMap((section): Action[] =>
    sections[section] ? [[[section], sections[section]]] : [],
  );
  return [answer.replace(TAG, "").trim(), actions.slice(0, MAX_ACTIONS)];
}

const SEPARATOR = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
/** The assistant sometimes answers like a text file: tables become lines, headings bold, rules and fences go. */
export function plainLines(answer: string): string {
  const lines = answer
    .replaceAll("\r", "")
    .replace(/```[a-zA-Z]*\n?/g, "")
    .replace(/^\s*(-{3,}|\*{3,}|_{3,})\s*$/gm, "")
    .split("\n")
    .flatMap((line) => {
      if (SEPARATOR.test(line)) return [];
      if (/^\s*\|.*\|\s*$/.test(line)) {
        const cells = line.trim().slice(1, -1).split("|");
        return `• ${cells.flatMap((cell) => cell.trim() || []).join(" — ")}`;
      }
      const heading = /^\s*#{1,6}\s+(.*)$/.exec(line)?.[1];
      return heading ? `**${heading.replaceAll("**", "")}**` : line.replace(/^\s*[-*]\s+/, "• ");
    });
  return lines
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
