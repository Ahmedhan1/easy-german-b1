/** The kinds of work a trainer can comment on: a homework, an exercise, the level exam, a page of a book. */
export type WorkKind = "sub" | "work" | "exam" | "book";

export interface Notice {
  id: number;
  created: string;
  seen: string | null;
  /** The address the notice leads to. */
  go: string | null;
  k: string;
  d: NoticeData;
}
export interface NoticeData {
  /** Title, quote, grade. */
  t?: string;
  q?: string;
  g?: number | null;
  /** Number of comments; with a voice; passed. */
  c?: number;
  v?: number;
  p?: number;
  /** The time of a live lesson, now and before. */
  at?: string;
  was?: string;
}

export interface CorrectedWork {
  src: WorkKind;
  src_id: string;
  title: string;
  /** Comments the student has not ticked yet. */
  open: number;
  q: string | null;
}

/** One comment of the trainer. Its place is a part of the text (a–b), a second of the recording, a question, or the whole work. */
export interface Note {
  id: number;
  part: "t" | "a" | "q" | "w";
  a: number;
  b: number;
  quote: string;
  fix: string;
  body: string;
  voice: boolean;
  done: string | null;
}
type Question = [question: string, answer: string, right: boolean, solution: string];

export interface Work {
  ok: true;
  title: string;
  task: string;
  text: string;
  audio: boolean;
  q: Question[] | null;
  grade: number | null;
  status?: string;
  feedback?: string;
  /** The homework, for a new version. */
  asg: number | null;
  /** The place in the app or in a book where it was done. */
  go: (string | null)[] | null;
  book: string | null;
  at: string | null;
  notes: Note[];
}

/** The hand-in of a book lists every exercise: headings, right answers, wrong answers. */
export type Tone = "heading" | "right" | "wrong";
export interface Piece {
  /** Where the piece starts in the text. */
  at: number;
  text: string;
  tone?: Tone;
  note?: Note;
}

const toneOf = (line: string): Tone | undefined =>
  /^(?:■ |Noch offen: )/.test(line)
    ? "heading"
    : line.startsWith("   ✓ ")
      ? "right"
      : line.startsWith("   ✗ ")
        ? "wrong"
        : undefined;

function inLines(text: string, start: number, end: number): Piece[] {
  const pieces: Piece[] = [];
  for (let at = start; at < end; ) {
    const lineStart = text.lastIndexOf("\n", at - 1) + 1;
    const newline = text.indexOf("\n", at);
    const lineEnd = newline < 0 ? text.length : newline + 1;
    const until = Math.min(lineEnd, end);
    pieces.push({ at, text: text.slice(at, until), tone: toneOf(text.slice(lineStart, lineEnd)) });
    at = until;
  }
  return pieces;
}

/** Cuts the text of the student at the places with a comment. A place that no longer fits the text is left out. */
export function cutText(text: string, notes: Note[]): Piece[] {
  const pieces: Piece[] = [];
  let at = 0;
  for (const note of notes.filter(({ part }) => part === "t").sort((x, y) => x.a - y.a)) {
    if (note.a < at || text.slice(note.a, note.b) !== note.quote) continue;
    pieces.push(...inLines(text, at, note.a), { at: note.a, text: note.quote, note });
    at = note.b;
  }
  return [...pieces, ...inLines(text, at, text.length)];
}

/** What was written and what is right, for the two boxes of a comment. */
export function wrongAndRight(note: Note, questions: Question[] | null) {
  const question = note.part === "q" ? questions?.[note.a] : undefined;
  const [, answer = "", isRight = false, solution = ""] = question ?? [];
  return {
    question: question?.[0],
    /** The answer was right; the comment is about something else. */
    isRight,
    wrong: note.part === "t" ? note.quote : answer,
    right: note.fix || (isRight ? "" : solution),
  };
}

export const minuteAndSecond = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

export const workAddress = (kind: string, id: string) => `#fix/${kind}/${encodeURIComponent(id)}`;
