/** A piece of an explanation; German words inside Arabic text are set apart, so that endings, brackets and full stops stay in place. */
export interface Run {
  text: string;
  german: boolean;
}

const LETTER = "A-Za-zÄÖÜäöüß";
const REST = `[${LETTER}0-9/.,'’+…()!?=-]`;
const GERMAN = new RegExp(
  `[-–]?\\(?[${LETTER}](?:${REST})*(?:[ /]+(?:[+…–=/]+ ?)?(?:[-–]?[${LETTER}(…](?:${REST})*|[0-9]+\\)))*`,
  "g",
);
const ARABIC = /[\u0621-\u064a]/;
const count = (text: string, sign: string) => text.split(sign).length - 1;

/** A sign at the end belongs to the German text only as part of a bracket or of a whole German sentence. */
function endsOutside(text: string): boolean {
  const last = text.slice(-1);
  if (!last || !".,)(!?".includes(last)) return false;
  const open = count(text, "(");
  const closed = count(text, ")");
  if (last === ")" && open > 0 && open >= closed) return false;
  return !(".!?".includes(last) && text.includes(" ") && open === closed && !/^[a-zäöüß(-]/.test(text));
}

export function germanRuns(text: string): Run[] {
  if (!ARABIC.test(text)) return [{ text, german: false }];
  const runs: Run[] = [];
  let done = 0;
  for (const match of text.matchAll(GERMAN)) {
    let start = match.index;
    let german = match[0];
    if (start && /[0-9]/.test(text.charAt(start - 1)) && /^[-–]/.test(german)) {
      start++;
      german = german.slice(1);
    }
    while (endsOutside(german)) german = german.slice(0, -1);
    while (german.startsWith("(") && count(german, "(") > count(german, ")")) {
      start++;
      german = german.slice(1);
    }
    german = german.trimEnd();
    if (!new RegExp(`[${LETTER}]`).test(german)) continue;
    if (start > done) runs.push({ text: text.slice(done, start), german: false });
    runs.push({ text: german, german: true });
    done = start + german.length;
  }
  if (done < text.length) runs.push({ text: text.slice(done), german: false });
  return runs;
}

const betweenExamples = (text: string) => text.replace(/^[\s.،؛]+/, "").trim();
const DIRECTION = /[\u200e\u200f]/g;
/**
 * Arabic text and the German examples in it. An example of several words after a colon gets a line of its own:
 * inside a line of Arabic it would be broken in two and its halves change places.
 */
export function examplesApart(text: string): { text: string; example: boolean }[] {
  if (!ARABIC.test(text)) return [{ text, example: false }];
  const parts: { text: string; example: boolean }[] = [];
  let done = 0;
  const STRETCH = new RegExp(`(?<=: )[\\u200e\\u200f]?[-…„(${LETTER}][^\\u0600-\\u06ff]*`, "g");
  for (const match of text.matchAll(STRETCH)) {
    const german = match[0].replace(DIRECTION, "").replace(/[\s←(،,]+$/, "");
    const next = text.slice(match.index + match[0].length - 1).trimStart();
    const glossed = next.startsWith("(") || /^-.*\(/.test(german) || count(german, "(") !== count(german, ")");
    const pair = german.split(" ← ");
    if (glossed || german.length < 14 || pair.some((side) => side.split(" ").length < (pair.length > 1 ? 2 : 3)))
      continue;
    parts.push({ text: betweenExamples(text.slice(done, match.index)), example: false });
    parts.push({ text: pair.join(" → "), example: true });
    done = match.index + match[0].length;
  }
  parts.push({ text: betweenExamples(text.slice(done)), example: false });
  return parts.filter((part) => part.text);
}

/** «long German sentence ← its new form» stands on a line of its own and is read from left to right. */
export function transformations(text: string): (string | { from: string; to: string })[] {
  const parts: (string | { from: string; to: string })[] = [];
  let done = 0;
  const ARROW = /([A-Za-zÄÖÜäöüß„(][^\u0600-\u06ff:←]*?) ← ([A-Za-zÄÖÜäöüß][^\u0600-\u06ff←]*)/g;
  for (const match of text.matchAll(ARROW)) {
    if (match[0].length < 28) continue;
    if (match.index > done) parts.push(text.slice(done, match.index));
    parts.push({ from: match[1] ?? "", to: (match[2] ?? "").trim() });
    done = match.index + match[0].length;
  }
  if (done < text.length) parts.push(text.slice(done));
  return parts;
}

/** Text with [[the words of the rule]] in brackets, as pieces. */
export const markedWords = (text: string): { text: string; marked: boolean }[] =>
  text
    .split(/\[\[|\]\]/)
    .map((piece, index) => ({ text: piece, marked: index % 2 === 1 }))
    .filter((piece) => piece.text);

/** Where a passage with marked words stands in the paragraph of the whole text. */
export function findPassage(paragraph: string, passage: string) {
  const plain = (text: string) => text.replace(/\[\[|\]\]/g, "");
  let found = passage.replace(/ …$/, "");
  let at = paragraph.indexOf(plain(found));
  if (at < 0) {
    found = found.replace(/^(\[*)(.)/, (_, brackets: string, first: string) => brackets + first.toLowerCase());
    at = paragraph.indexOf(plain(found));
  }
  if (at < 0) return null;
  return { before: paragraph.slice(0, at), passage: found, after: paragraph.slice(at + plain(found).length) };
}
