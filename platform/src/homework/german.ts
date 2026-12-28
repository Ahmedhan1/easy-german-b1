/** What the server itself knows about German: comparing phrases, and the comma in front of a clause. */

/** Letters and digits only, in small letters: to compare two phrases. */
export const plainGerman = (text: unknown) =>
  String(text || "")
    .toLowerCase()
    .replace(/[^a-zäöüßéèàç0-9]+/g, " ")
    .trim();

export const germanSentences = (text: unknown) =>
  String(text || "")
    .split(/(?<=[.!?])\s+|\n+/)
    .map(plainGerman)
    .filter(Boolean);

export interface MissingComma {
  original: string;
  corrected: string;
  /** The word that begins the clause; empty when the clause stands first. */
  why: string;
}

const CLAUSE =
  /(?<![\p{L}\p{N}-])([\p{L}\p{N}-]+)([ \t]+)(weil|dass|obwohl|wenn|ob|falls|sobald|bevor|nachdem)(?![\p{L}\p{N}-])/gu;
/** Behind these the comma can stand one word earlier («nur weil», «ohne dass»), or there is none («und weil»). */
const NO_COMMA_BEHIND =
  /^(und|oder|aber|denn|sondern|sowie|als|wie|so|nur|auch|selbst|erst|schon|noch|ohne|statt|anstatt|außer|besonders|vor|kurz|lange|immer|je|insbesondere|gerade|allem|sogar|nicht|bis|seit|ob|wenn|dass|weil|falls|doch|egal|vorausgesetzt|angenommen|jedes|mal|tag|tage|woche|wochen|stunde|stunden|minute|minuten|monat|monate|jahr|jahre|ja|nein|beispiel|etwa|vielleicht|eben|genau|einfach|bloß|zumindest|eher|außerdem|dann|oft|rothenburg)$/i;

/** «nicht» belongs to the main clause («Ich komme nicht, weil …») except in «…, nicht weil …, sondern weil …». */
function endsMainClause(text: string, match: RegExpExecArray): boolean {
  const [, word = "", , conjunction = ""] = match;
  const front = text.slice(0, match.index);
  return (
    /^nicht$/i.test(word) &&
    !/^(bevor|nachdem)$/.test(conjunction) &&
    /[\p{L}\p{N}] +$/u.test(front) &&
    !/(^|[^\p{L}])(und|oder|aber|zwar|also|vielleicht|sicher|bestimmt) +$/iu.test(front) &&
    !/^[^.!?\n]*(sondern|aber)(?!\p{L})/u.test(text.slice(match.index))
  );
}

function beforeConjunction(text: string): MissingComma[] {
  return [...text.matchAll(CLAUSE)].flatMap((match) => {
    const [original, word = "", , why = ""] = match;
    if (NO_COMMA_BEHIND.test(word) && !endsMainClause(text, match)) return [];
    return [{ original, corrected: `${word}, ${why}`, why }];
  });
}

/**
 * «damit», «während» and «seit» are also an adverb or a preposition («Ich fahre damit», «während des Essens»): they only
 * begin a clause with a subject behind them and the verb at its end.
 */
const AMBIGUOUS_CLAUSE =
  /(?<![\p{L}\p{N}-])([\p{L}\p{N}-]+)([ \t]+)(?:(damit)[ \t]+(?:ich|du|er|wir|man|sie|Sie|es)|(während|seit)[ \t]+(?:ich|du|er|es|wir|ihr|man|sie|Sie|die|das))[ \t]+([^,.;:!?\n–]+)/gu;
const VERB_AT_END =
  /^(?:bin|bist|ist|sind|seid|war|waren|habe|hast|hat|haben|habt|hatte|hatten|werde|wirst|wird|werden|kann|kannst|können|könnt|konnte|konnten|muss|musst|müssen|müsst|musste|will|willst|wollen|soll|sollen|darf|dürfen|möchte|möchten|\p{Ll}{2,}(?:e|st|t|en|ern|eln))$/u;

function beforeAmbiguousWord(text: string): MissingComma[] {
  return [...text.matchAll(AMBIGUOUS_CLAUSE)].flatMap(([, word = "", space, purpose, time, rest = ""]) => {
    const why = purpose || time || "";
    const lastWord = /[\p{L}\p{N}-]+(?=[^\p{L}\p{N}]*$)/u.exec(rest)?.[0] ?? "";
    if (NO_COMMA_BEHIND.test(word) || !VERB_AT_END.test(lastWord)) return [];
    return [{ original: `${word}${space}${why}`, corrected: `${word}, ${why}`, why }];
  });
}

/** «erst wenn», «nur weil»: the comma stands before the small word. */
const SMALL_WORD_CLAUSE = /(?<![\p{L}\p{N}-])([\p{L}\p{N}-]+)([ \t]+)(erst|nur) (wenn|weil)(?![\p{L}\p{N}-])/gu;
const NO_COMMA_BEFORE_SMALL_WORD = /^(und|oder|aber|sondern|denn|nicht|auch|ist|sind|war|das|dann|also)$/i;

function beforeSmallWord(text: string): MissingComma[] {
  return [...text.matchAll(SMALL_WORD_CLAUSE)].flatMap((match) => {
    const [original, word = "", , small, why = ""] = match;
    const isInside = /[\p{L}\p{N}] +$/u.test(text.slice(0, match.index));
    if (NO_COMMA_BEFORE_SMALL_WORD.test(word) || !isInside) return [];
    return [{ original, corrected: `${word} ${small}, ${why}`, why }];
  });
}

/** The clause first, then an order without a subject («Falls du Zeit hast, ruf mich an.»). */
const CLAUSE_THEN_ORDER =
  /(?:^|[.!?:\n]\s*)((?:Wenn|Falls|Sobald|Bevor|Nachdem) (?:du|Sie|ihr) [^,.;:!?\n–]*? (hast|kannst|bist|willst|musst|möchtest|kommst|gehst|brauchst|haben|können|sind|wollen|möchten|habt|könnt|seid)) ((?:ruf|ruft|rufen|komm|kommt|kommen|schreib|schreibt|schreiben|sag|sagt|sagen|geh|geht|gehen|hilf|helft|helfen|nimm|nehmt|nehmen|bring|bringt|bringen|warte|wartet|warten|frag|fragt|fragen|melde|meldet|melden|mach|macht|machen)) (?=mich|mir|uns|bitte|doch|einfach|zu|nach|dich|Sie|den|die|das|ein)/gu;

const behindClauseBeforeOrder = (text: string): MissingComma[] =>
  [...text.matchAll(CLAUSE_THEN_ORDER)].map(([, , verb, order]) => ({
    original: `${verb} ${order}`,
    corrected: `${verb}, ${order}`,
    why: "",
  }));

/** A sentence that begins with a clause and has no comma so far. */
const CLAUSE_FIRST =
  /(?:^|[.!?:\n]\s*|(?:^|[.!?\n]\s*)(?:Und|Aber|Denn) )((?:Wenn|Weil|Obwohl|Falls|Sobald|Nachdem|Bevor|Als|Da|Während) [^,.;:!?\n–]*)/gu;
const BEGINS_WITH_SUBJECT =
  /^(ich|du|er|es|wir|ihr|man|sie|Sie|mein\p{Ll}*|dein\p{Ll}*|sein\p{Ll}*|unser\p{Ll}*|der|die|das|den|dem|ein\p{Ll}*|\p{Lu}\p{Ll}+)$/u;
const SUBJECT = /^(ich|du|er|es|wir|ihr|man|sie|Sie)$/;
const ENDS_CLAUSE =
  /^(?:bin|bist|ist|sind|seid|war|warst|waren|wart|habe|hast|hat|haben|habt|hatte|hattest|hatten|hattet|werde|wirst|wird|werden|werdet|kann|kannst|können|könnt|konnte|konnten|muss|musst|müssen|müsst|musste|mussten|will|willst|wollen|wollt|wollte|wollten|soll|sollst|sollen|darf|darfst|dürfen|möchte|möchtest|möchten|mag|magst|mögen|(?:an|auf|ab|ein|mit|zurück|vorbei|her|hin)?(?:komm|geh|brauch|arbeit|wohn|lern|regn|schnei|ruf|halt|schreib|bleib|find|mach|sag|frag|kauf|spiel|koch|trink|schein|steh|versteh|lieg|beginn|bekomm|besuch|bezahl)(?:e|st|est|t|et|en)|kommst|gibt|gibst|nimmt|nimmst|fährt|fährst|isst|liest|liest|sieht|siehst|schläft|läuft|spricht|sprichst|hilft|hilfst|trifft|hält|hältst|weiß|weißt|kam|kamen|ging|gingen|fand|blieb)$/;
const BEGINS_MAIN_CLAUSE =
  /^(?:bin|bist|ist|sind|seid|war|waren|habe|hast|hat|haben|habt|hatte|hatten|werde|wirst|wird|werden|werdet|kann|kannst|können|könnt|konnte|konnten|muss|musst|müssen|müsst|musste|mussten|will|willst|wollen|wollt|wollte|wollten|soll|sollst|sollen|sollte|darf|darfst|dürfen|möchte|möchtest|möchten|würde|würden|\p{Ll}{2,}(?:e|st|t|en|ern|eln))$/u;
const FORMS: Record<string, RegExp> = {
  ich: /(?:e|bin|war|kann|muss|will|soll|darf|weiß|ging|kam|fand|blieb)$/,
  du: /st$|isst$/,
  wir: /(?:n|sind)$/,
  ihr: /t$|seid$/,
};
const OTHER_FORMS = /(?:t|e|n|war|kann|muss|will|soll|darf|weiß|sind|ging|kam|fand|blieb)$/;
/** The conjunction, a subject and at least one more word stand before the main clause. */
const FIRST_PLACE = 3;

/**
 * «Wenn du kommst, essen wir»: only the clear case, the verb that ends the clause directly before the verb and the subject
 * of the main clause. Anything less certain is left to the trainer.
 */
function behindFirstClause(text: string): MissingComma[] {
  return [...text.matchAll(CLAUSE_FIRST)].flatMap(([, sentence = ""]) => {
    const words = sentence.match(/[\p{L}\p{N}-]+/gu) ?? [];
    if (!BEGINS_WITH_SUBJECT.test(words[1] ?? "")) return [];
    for (let place = FIRST_PLACE; place < words.length - 1; place++) {
      const [end = "", verb = "", subject = ""] = words.slice(place - 1, place + 2);
      const isMainClause = ENDS_CLAUSE.test(end) && BEGINS_MAIN_CLAUSE.test(verb) && SUBJECT.test(subject);
      if (!isMainClause || !(FORMS[subject] ?? OTHER_FORMS).test(verb)) continue;
      const original = `${end} ${verb}`;
      return sentence.includes(original) ? [{ original, corrected: `${end}, ${verb}`, why: "" }] : [];
    }
    return [];
  });
}

/** The only punctuation that counts as a mistake: a missing comma where a clause begins or ends. */
export function missingCommas(text: string): MissingComma[] {
  const found = [
    ...beforeConjunction(text),
    ...beforeAmbiguousWord(text),
    ...beforeSmallWord(text),
    ...behindClauseBeforeOrder(text),
    ...behindFirstClause(text),
  ];
  return found.filter((one, index) => found.findIndex(({ original }) => original === one.original) === index);
}
