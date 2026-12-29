import * as z from "zod";
import { type Assistant, ask, isAvailable, objectIn } from "../ai/assistant";
import { integer, text } from "../shared/fields";
import type { Paragraph, WordRecord } from "./article";
import { type Lexicon, readLexicon } from "./lexicon";

const WORD = /([A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*)/;
const CLAUSE_END = /[.,!?;:]/;
/** The words and what stands between them. */
export const piecesOf = (paragraph: string) => paragraph.split(WORD).filter(Boolean);

export interface Analysis {
  paras: Paragraph[];
  words: WordRecord[];
  /** How many words there are, how many have a meaning, and how many of these the language model gave. */
  stats: { words: number; known: number; ai: number };
}

/** The records of a text, each once. */
class WordList {
  readonly words: WordRecord[] = [];
  private readonly places = new Map<string, number>();

  add(record: WordRecord): number {
    const key = [record.l, record.p, record.ar].join("|");
    const known = this.places.get(key);
    if (known !== undefined) return known;
    this.places.set(key, this.words.length);
    return this.words.push(record) - 1;
  }
}

/**
 * A conjugated verb is the one whose separable prefix closes the clause («nimmt … teil»: teilnehmen, not the preposition
 * «an» in the middle), otherwise the one without a prefix. A verb whose prefix is missing here is not that verb.
 */
function verbAt(candidates: readonly WordRecord[], pieces: readonly string[], place: number): WordRecord | undefined {
  const end = pieces.findIndex((piece, index) => index > place && CLAUSE_END.test(piece));
  const rest = pieces.slice(place + 1, end < 0 ? undefined : end).filter((piece) => WORD.test(piece));
  const last = rest.at(-1)?.toLowerCase();
  return candidates.find(({ sep }) => sep && sep === last) ?? candidates.find(({ sep }) => !sep);
}

function recordOf({ forms, verbs }: Lexicon, pieces: readonly string[], place: number): WordRecord | undefined {
  const word = (pieces[place] ?? "").toLowerCase();
  const candidates = verbs.get(word);
  if (candidates) return verbAt(candidates, pieces, place);
  return forms.get(word) ?? (word.endsWith("n") ? forms.get(word.slice(0, -1)) : undefined);
}

const ANNOTATE =
  'You annotate German text for Arabic-speaking learners. Reply with JSON only: {"w":[[n, lemma, pos, article, plural, infinitive, separable_prefix, arabic, english], ...]} for every numbered word. pos is one of Nomen, Verb, Adjektiv, Adverb, Präposition, Konjunktion, Pronomen, Artikel, Zahl, Name. Give the meaning the word has in THIS sentence (Egyptian-friendly Modern Standard Arabic, short). article/plural only for nouns, infinitive and separable_prefix only for verbs (e.g. «fängt … an» → anfangen, an). Use "" when not applicable. If you are not sure of a meaning, give "" – never guess.';
const UNKNOWN = -1;
const annotation = z.tuple([
  integer(UNKNOWN),
  ...([text(60), text(20), text(3), text(60), text(60), text(20), text(120), text(120)] as const),
]);

/** Asks the language model for the words of a paragraph that the lexicon does not know. */
async function annotate(assistant: Assistant, lexicon: Lexicon, paragraph: Paragraph, level: string, list: WordList) {
  const numbered = paragraph
    .map((part, index) => (Array.isArray(part) ? part[0] + (part[1] === UNKNOWN ? `[${index}]` : "") : part))
    .join("");
  const question = { role: "user", content: `Level ${level}. Text:\n${numbered}` } as const;
  const answer = await ask(assistant, { system: ANNOTATE, turns: [question], json: true }).catch(() => null);
  const rows = answer && objectIn<{ w?: unknown }>(answer.text)?.w;
  let count = 0;
  for (const row of Array.isArray(rows) ? rows : []) {
    const { data } = annotation.safeParse(Array.isArray(row) ? Array.from({ length: 9 }, (_, i) => row[i]) : null);
    const part = data && paragraph[data[0]];
    if (!data || !Array.isArray(part) || part[1] !== UNKNOWN) continue;
    const [, lemma, p, article, pl, inf, sep, ar, en] = data;
    const g = /^(der|die|das)$/.test(article) ? article : "";
    const record: WordRecord = { l: lemma || part[0], p, g, pl, inf, sep, ar, en, src: "ai" };
    // the model named a basic form the lexicon knows: its article and plural win
    const known = lexicon.forms.get(record.l.toLowerCase());
    if (known) {
      Object.assign(record, { g: known.g || g, pl: known.pl || pl, src: ar ? "ai" : "lex" });
      Object.assign(record, { ar: ar || known.ar, en: en || known.en });
    }
    part[1] = list.add(record);
    count++;
  }
  return count;
}

const isUnknown = (part: Paragraph[number]) => Array.isArray(part) && part[1] === UNKNOWN;

/**
 * The words of a text with their records. What the lexicon does not know the language model explains in its sentence; that
 * is shown as an automatic meaning. Without a model a word has no meaning rather than an invented one.
 */
export async function analyse(
  assets: Fetcher,
  paragraphs: readonly string[],
  { level, assistant }: { level: string; assistant?: Assistant },
): Promise<Analysis> {
  const lexicon = await readLexicon(assets);
  const list = new WordList();
  const paras = paragraphs.map((paragraph): Paragraph => {
    const pieces = piecesOf(paragraph);
    return pieces.map((piece, place) => {
      if (!WORD.test(piece)) return piece;
      const record = recordOf(lexicon, pieces, place);
      return [piece, record ? list.add({ ...record }) : UNKNOWN];
    });
  });
  let ai = 0;
  if (assistant && !assistant.env.AI_MOCK && isAvailable(assistant)) {
    for (const paragraph of paras) {
      if (paragraph.some(isUnknown)) ai += await annotate(assistant, lexicon, paragraph, level, list);
    }
  }
  const { words } = list;
  let count = 0;
  let known = 0;
  for (const part of paras.flat()) {
    if (!Array.isArray(part)) continue;
    if (part[1] === UNKNOWN) {
      part[1] = list.add({ l: part[0], p: "", g: "", pl: "", inf: "", sep: "", ar: "", en: "", src: "" });
    }
    count++;
    if (words[part[1]]?.src) known++;
  }
  return { paras, words, stats: { words: count, known, ai } };
}
