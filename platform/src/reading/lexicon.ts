import { contentFile } from "../shared/content";
import type { WordRecord } from "./article";

/** The lexicon of the platform as a table of forms: basic form, plural and the third person of verbs. */
type Entry = [lemma: string, grammar: string | null, arabic: string | null, english: string | null];
export interface Lexicon {
  forms: Map<string, WordRecord>;
  /** A conjugated form and every verb with it: «nimmt» is annehmen, teilnehmen, nehmen. */
  verbs: Map<string, WordRecord[]>;
}

const NOUN = /^(der|die|das)(?:\/(?:der|die|das))? ([^,(]+?)(?:,\s*([^\s(]+))?(?:\s|\(|$)/;
/** «Verb: er nimmt teil». */
const VERB = /^Verb:\s*(?:er|sie|es|man)\s+([^\s,]+)(?:\s+([a-zäöü]+))?(?:,|$)/;
/** «fängt an, fing an, …» beside an infinitive. */
const VERB_FORMS = /^([a-zäöüß]+)(?:\s+([a-zäöü]+))?,/;
const INFINITIVE = /^[a-zäöüß].*(en|ern|eln)$/;
const OTHER = /^(Adjektiv|Adverb|Präposition|Konjunktion|Pronomen|Name|Stadt|Land)/;

const UMLAUTS: Record<string, string> = { a: "ä", o: "ö", u: "ü", au: "äu", A: "Ä", O: "Ö", U: "Ü", Au: "Äu" };
const withUmlaut = (word: string) => word.replace(/(au|a|o|u)(?=[^aouäöü]*$)/i, (vowel) => UMLAUTS[vowel] ?? vowel);

/** «-»: like the singular, «-e»: an ending, «¨-e»: umlaut and ending; otherwise the plural is written out. */
function pluralOf(noun: string, plural: string | undefined): string {
  if (!plural) return "";
  if (plural === "-") return noun;
  if (plural.startsWith("¨")) return withUmlaut(noun) + plural.replace(/^¨-?/, "");
  return plural.startsWith("-") ? noun + plural.slice(1) : plural;
}

function lexiconOf(entries: readonly Entry[]): Lexicon {
  const lexicon: Lexicon = { forms: new Map(), verbs: new Map() };
  const add = (form: string, record: WordRecord) => {
    if (!lexicon.forms.has(form)) lexicon.forms.set(form, record);
  };
  for (const [lemma, info, arabic, english] of entries) {
    if (!lemma) continue;
    const grammar = info ?? "";
    const meaning = { ar: arabic ?? "", en: english ?? "" };
    const record: WordRecord = { l: lemma, p: "", g: "", pl: "", inf: "", sep: "", ...meaning, src: "lex" };
    const noun = NOUN.exec(grammar);
    const verb = noun ? null : (VERB.exec(grammar) ?? (INFINITIVE.test(lemma) ? VERB_FORMS.exec(grammar) : null));
    if (noun) {
      Object.assign(record, { p: "Nomen", g: noun[1], pl: pluralOf(lemma, noun[3]) });
    } else if (verb) {
      const [, form = "", prefix = ""] = verb;
      record.p = "Verb";
      record.l = record.inf = lemma.charAt(0).toLowerCase() + lemma.slice(1);
      if (prefix && record.l.startsWith(prefix)) record.sep = prefix;
      const key = form.toLowerCase();
      lexicon.verbs.set(key, [...(lexicon.verbs.get(key) ?? []), record]);
      add(key, record);
    } else if (OTHER.test(grammar)) {
      record.p = grammar.split(/[\s:,]/)[0] ?? "";
    }
    add(lemma.toLowerCase(), record);
    if (record.pl) add(record.pl.toLowerCase(), record);
  }
  return lexicon;
}

let kept: Lexicon | undefined;
export async function readLexicon(assets: Fetcher): Promise<Lexicon> {
  if (kept) return kept;
  const file = await contentFile<{ lex?: Entry[] }>(assets, "/learn/reading.json");
  const lexicon = lexiconOf(file?.lex ?? []);
  if (file) kept = lexicon;
  return lexicon;
}
