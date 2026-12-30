import { Download, Hand, Plus, Volume2 } from "lucide-react";
import { type FormEvent, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AppButton, AppCard, appInput, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { Pill } from "../student/parts";
import type { Film } from "./films";
import type { Dictionary, LessonKeeper, ReadingText, WordsQuiz } from "./lessons";
import { BackTo, GoTo } from "./parts";
import { Finished } from "./practice-parts";
import { Quiz } from "./quiz";
import { WORDS_TEXTS } from "./texts-words";
import {
  ankiFile,
  checkTyped,
  type DeckWord,
  isDue,
  type NewWord,
  newWords,
  shuffle,
  type Typed,
  withGap,
} from "./vocabulary";

interface Overview {
  /** The levels whose words this account may add, with these words. */
  levels: { name: string; words: NewWord[] }[];
  /** Words of the level, for a student who has nothing to repeat. */
  pool: NewWord[];
}

interface Practice {
  words: DeckWord[];
  typing: boolean;
  /** The words of one reading text, and how many of them were new. */
  set?: { text: string; added: number };
}

interface LoadedWords {
  level: string;
  overview?: Overview;
  practice?: Practice;
}

const AT_ONCE = 20;

interface Texts {
  texts: ReadingText[];
  lex: Dictionary["lex"];
}

/** The key words of a reading text. */
const entriesOf = ({ lex }: Texts, text: ReadingText): NewWord[] =>
  (text.voc ?? []).flatMap((entry) => {
    const word = lex[entry];
    return word ? [word] : [];
  });

export async function loadWords(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  mode: string | undefined,
): Promise<LoadedWords> {
  await keeper.ready();
  const level = keeper.levelOf(wantedLevel);
  if (mode?.startsWith("t:")) {
    const reading = await keeper.contents<Texts>("reading");
    const text = reading.texts.find(({ id }) => id === mode.slice(2));
    if (text) {
      const words = entriesOf(reading, text);
      const added = keeper.addWords(words);
      const wanted = new Set(words.map(([german]) => german));
      const chosen = keeper.deck().filter(({ de }) => wanted.has(de));
      return { level, practice: { words: shuffle(chosen), typing: false, set: { text: text.id, added } } };
    }
  } else if (mode) {
    const deck = keeper.deck();
    const words = mode === "all" ? deck : deck.filter((word) => isDue(word));
    return { level, practice: { words: shuffle(words).slice(0, AT_ONCE), typing: mode === "type" } };
  }
  return { level, overview: await loadOverview(keeper, level) };
}

async function loadOverview(keeper: LessonKeeper, level: string): Promise<Overview> {
  const nothingDue = !keeper.deck().some((word) => isDue(word));
  if (nothingDue) keeper.announce("fun", "reading");
  const { items = [] } = await keeper.contents<{ items?: Film[] }>("fun").catch(() => ({ items: [] }));
  const levels = keeper
    .levels()
    .map(({ name }) => ({
      name,
      words: items
        .filter((film) => film.lv === name)
        .flatMap((film) => film.words ?? [])
        .map(([german, arabic, english]): NewWord => [german, "", arabic, english]),
    }))
    .filter(({ words }) => words.length);
  if (!nothingDue) return { levels, pool: [] };
  const reading = await keeper.contents<Texts>("reading").catch((): Texts => ({ texts: [], lex: [] }));
  const fromTexts = reading.texts
    .filter((text) => text.lv === level)
    .flatMap((text) => [
      ...(text.vw ?? []).map(([german, arabic, english]): NewWord => [german, "", arabic, english]),
      ...entriesOf(reading, text),
    ]);
  const films = levels.find(({ name }) => name === level) ?? levels[0];
  return { levels, pool: [...fromTexts, ...(films?.words ?? [])] };
}

export const WordsPage = ({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedWords }) =>
  loaded.practice ? (
    <PracticePage keeper={keeper} level={loaded.level} practice={loaded.practice} />
  ) : (
    <WordList keeper={keeper} level={loaded.level} overview={loaded.overview ?? { levels: [], pool: [] }} />
  );

const useMeaning = () => {
  const { language } = useLanguage();
  return ({ ar, en }: DeckWord) => (language === "ar" ? ar || en : en || ar);
};

function saveForAnki(words: DeckWord[]) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([ankiFile(words)], { type: "text/plain;charset=utf-8" }));
  link.download = "dabei-deutsch-woerter.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

const FROM_ONE_LEVEL = 15;

function WordList({ keeper, level, overview }: { keeper: LessonKeeper; level: string; overview: Overview }) {
  const texts = useTexts(WORDS_TEXTS);
  const meaning = useMeaning();
  const [deck, setDeck] = useState(keeper.deck);
  const [note, setNote] = useState("");
  const due = deck.filter((word) => isDue(word)).length;
  const fresh = due ? [] : newWords(overview.pool, keeper.isSaved, 10);
  const counts: [number, string][] = [
    [due, texts.due],
    [deck.length, texts.total],
    [deck.filter(({ s }) => s.b >= 5).length, texts.learned],
  ];
  return (
    <div className="grid gap-3.5">
      <div>
        <ViewTitle>{texts.title}</ViewTitle>
        <p className="m-0 max-w-[68ch] text-[15px] text-muted">{texts.about}</p>
      </div>
      {fresh.length > 0 && (
        <AppCard className="border-2 border-gold">
          <CardTitle>{texts.today}</CardTitle>
          <p className="mt-0">{texts.todayHow}</p>
          <p lang="de" dir="ltr" className="de flex flex-wrap items-center gap-1.5 text-left font-latin">
            {fresh.slice(0, 5).map(([german]) => (
              <Pill key={german}>{german}</Pill>
            ))}{" "}
            …
          </p>
          <div className="grid">
            <GoTo to={["words", level, "cards"]} arrow={false} data-new="" onClick={() => keeper.addWords(fresh)}>
              {texts.startNew(fresh.length)}
            </GoTo>
          </div>
        </AppCard>
      )}
      <AppCard className="[&:not([hidden])]:flex justify-around gap-2 text-center">
        {counts.map(([count, name]) => (
          <div key={name}>
            <b className="block text-[28px]">{count}</b>
            <span className="text-[14px] text-muted">{name}</span>
          </div>
        ))}
      </AppCard>
      {deck.length > 0 && (
        <AppCard className="[&:not([hidden])]:flex flex-wrap items-center gap-2">
          {due ? (
            <>
              <GoTo to={["words", level, "cards"]}>{`${texts.review} (${due})`}</GoTo>
              <GoTo to={["words", level, "type"]} variant="navy">
                {texts.type}
              </GoTo>
            </>
          ) : (
            <>
              <span>{texts.noneDue}</span>
              <GoTo to={["words", level, "all"]} variant="navy">
                {texts.practiceAll}
              </GoTo>
            </>
          )}
        </AppCard>
      )}
      {!deck.length && !fresh.length && <AppCard>{texts.empty}</AppCard>}
      <div>
        {overview.levels.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {overview.levels.map(({ name, words }) => (
              <AppButton
                key={name}
                variant="soft"
                data-starter={name}
                onClick={() => {
                  const added = keeper.addWords(newWords(words, keeper.isSaved, FROM_ONE_LEVEL));
                  setDeck(keeper.deck());
                  setNote(added ? `＋ ${texts.added(added)}` : texts.allThere);
                }}
              >
                <Plus aria-hidden className="size-4" /> {texts.addLevel(name)}
              </AppButton>
            ))}
          </div>
        )}
        <p role="status" className="mt-2 mb-0 text-[14px] text-muted empty:m-0">
          {note}
        </p>
      </div>
      {deck.length > 0 && (
        <>
          <AppCard className="[&:not([hidden])]:flex flex-wrap items-center gap-2.5">
            <AppButton variant="navy" id="wAnki" onClick={() => saveForAnki(deck)}>
              <Download aria-hidden className="size-4" /> {texts.export}
            </AppButton>
            <span className="flex-1 basis-60 text-[14px] text-muted">{texts.exportHow}</span>
          </AppCard>
          <AppCard>
            <table className="tb w-full border-collapse">
              <tbody>
                {[...deck]
                  .sort((one, other) => (one.s.d || 0) - (other.s.d || 0))
                  .map((word) => (
                    <tr key={word.de}>
                      <td lang="de" dir="ltr" className="de text-left font-latin wrap-anywhere">
                        <b>{word.de}</b>
                        {word.g && <small className="block text-muted">{word.g}</small>}
                      </td>
                      <td>{meaning(word)}</td>
                      <td className="whitespace-nowrap">
                        <Steps known={word.s.b} />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </AppCard>
        </>
      )}
    </div>
  );
}

/** How often a word was known in a row. */
function Steps({ known }: { known: number }) {
  const texts = useTexts(WORDS_TEXTS);
  return (
    <span role="img" aria-label={texts.step(known)} title={`${known}/6`} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5, 6].map((step) => (
        <i key={step} className={`size-2 rounded-full ${known >= step ? "bg-gold" : "bg-[#e9ecf4]"}`} />
      ))}
    </span>
  );
}

function PracticePage({ keeper, level, practice }: { keeper: LessonKeeper; level: string; practice: Practice }) {
  const texts = useTexts(WORDS_TEXTS);
  const { typing, set } = practice;
  // a word that was not known comes again at the end
  const [round, setRound] = useState({ words: practice.words, done: 0, right: 0 });
  const [word] = round.words;
  const [asked, setAsked] = useState(false);

  function end({ done }: { done: number }) {
    if (done) keeper.wordsReviewed(set?.text);
  }
  function next(known: boolean) {
    if (!word) return;
    const rest = round.words.slice(1);
    const after = {
      words: known ? rest : [...rest, word],
      done: round.done + 1,
      right: round.right + (known ? 1 : 0),
    };
    setRound(after);
    if (!after.words.length) end(after);
  }

  if (!word || asked) return <End keeper={keeper} level={level} round={round} set={set?.text} />;
  const shared = { keeper, word, onNext: next };
  return (
    <>
      <ViewTitle action={<BackTo to={["words", level]} />}>{typing ? texts.type : texts.review}</ViewTitle>
      <p className="text-center text-[14px] text-muted">
        <bdi dir="ltr">
          {round.done + 1} / {round.done + round.words.length}
        </bdi>
      </p>
      {set && set.added > 0 && !round.done && (
        <p className="text-center text-[14px] text-muted">＋ {texts.added(set.added)}</p>
      )}
      {typing ? <TypeCard key={round.done} {...shared} /> : <FlashCard key={round.done} {...shared} />}
      {set && keeper.runsCourse(level) && (
        <p className="text-center">
          <AppButton
            variant="soft"
            id="wQz"
            onClick={() => {
              setAsked(true);
              end(round);
              scrollTo(0, 0);
            }}
          >
            {texts.toQuestions}
          </AppButton>
        </p>
      )}
    </>
  );
}

function End({
  keeper,
  level,
  round,
  set,
}: {
  keeper: LessonKeeper;
  level: string;
  round: { done: number; right: number };
  set: string | undefined;
}) {
  const texts = useTexts(WORDS_TEXTS);
  const heading = useRef<HTMLHeadingElement>(null);
  const [quiz, setQuiz] = useState<WordsQuiz | null>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  useEffect(() => {
    if (!set || !keeper.runsCourse(level)) return;
    let left = false;
    keeper.wordsQuiz(level, set).then((found) => left || setQuiz(found));
    return () => {
      left = true;
    };
  }, [keeper, level, set]);
  return (
    <>
      <ViewTitle action={<BackTo to={["words", level]} />}>{texts.title}</ViewTitle>
      <Finished
        heading={heading}
        note={round.done ? texts.result(round.right, round.done) : undefined}
        actions={
          <GoTo to={["words", level]} variant="navy">
            {texts.title}
          </GoTo>
        }
      >
        {round.done || set ? texts.finished : texts.noneDue}
      </Finished>
      {quiz && set && (
        <section id="vocQ" className="mx-auto mt-3.5 max-w-[860px]">
          <AppCard className="mb-3.5">
            <CardTitle>{texts.quiz}</CardTitle>
            <p className="m-0 text-muted">{texts.quizHow}</p>
          </AppCard>
          <Quiz
            name={`voc-${set}`}
            questions={quiz.questions}
            place={quiz.place}
            byServer
            keeper={keeper}
            onScore={(score, pass) => {
              if (pass) keeper.mark("voc", set, score);
            }}
          />
        </section>
      )}
    </>
  );
}

interface CardProps {
  keeper: LessonKeeper;
  word: DeckWord;
  onNext: (known: boolean) => void;
}

const CARD = "fc mx-auto max-w-[560px] px-[18px] py-[26px] text-center";

const WordPicture = ({ keeper, word }: Pick<CardProps, "keeper" | "word">) => {
  const picture = keeper.wordPicture(word.de, word.en);
  return (
    picture && (
      <img
        src={picture}
        alt=""
        className="wpic mx-auto mb-3 block aspect-4/3 w-full max-w-[280px] rounded-[14px] bg-[#eef2f8] object-cover"
      />
    )
  );
};

const Grammar = ({ children }: { children: ReactNode }) => (
  <div lang="de" dir="ltr" className="g font-latin text-muted">
    {children}
  </div>
);

function FlashCard({ keeper, word, onNext }: CardProps) {
  const { language } = useLanguage();
  const texts = useTexts(WORDS_TEXTS);
  const meaning = useMeaning();
  const [turned, setTurned] = useState(false);
  useEffect(() => {
    keeper.say(word.de, 0.85);
  }, [keeper, word]);
  function answer(known: boolean) {
    keeper.gradeWord(word.de, known);
    onNext(known);
  }
  // space turns the card; → or 1: I knew it, ← or 2: not yet. Before the card is drawn, so that no key is lost
  useLayoutEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof Element && event.target.closest("input,textarea,select")) return;
      if (!turned && event.key === " ") {
        event.preventDefault();
        setTurned(true);
      } else if (turned && ["ArrowRight", "1"].includes(event.key)) answer(true);
      else if (turned && ["ArrowLeft", "2"].includes(event.key)) answer(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
  return (
    // the button below does the same for the keyboard
    // biome-ignore lint/a11y/useKeyWithClickEvents: see above
    // biome-ignore lint/a11y/noStaticElementInteractions: see above
    <div onClick={(event) => event.target instanceof Element && !event.target.closest("button") && setTurned(true)}>
      <AppCard className={CARD}>
        <WordPicture keeper={keeper} word={word} />
        <div
          lang="de"
          dir="ltr"
          className="de1 hyphens-auto font-latin text-[clamp(24px,7.6vw,32px)] leading-tight font-extrabold wrap-anywhere"
        >
          {word.de}
        </div>
        {word.g && <Grammar>{word.g}</Grammar>}
        <p>
          <AppButton variant="soft" id="wSay" onClick={() => keeper.say(word.de, 0.85)}>
            <Volume2 aria-hidden className="size-4" /> {texts.say}
          </AppButton>
        </p>
        <p className="mt-0 mb-2 flex items-center justify-center gap-1.5 text-[14px] text-muted">
          <Hand aria-hidden className="size-4 flex-none" /> {texts.turnHint}
        </p>
        <div role="status">
          {turned && (
            <div
              id="wM"
              className="transition duration-260 ease-out motion-reduce:transition-none starting:rotate-x-90 starting:opacity-0"
            >
              <div className="m my-3.5 text-[20px]">{meaning(word)}</div>
              {language !== "en" && word.en && (
                <div lang="en" dir="ltr" className="text-muted">
                  {word.en}
                </div>
              )}
            </div>
          )}
        </div>
        {turned ? (
          <p className="mt-4 mb-0 flex justify-center gap-2">
            <AppButton variant="soft" id="wNo" onClick={() => answer(false)}>
              ✗ {texts.forgot}
            </AppButton>
            <AppButton variant="gold" id="wOk" onClick={() => answer(true)}>
              ✓ {texts.knew}
            </AppButton>
          </p>
        ) : (
          <AppButton variant="navy" id="wShow" onClick={() => setTurned(true)}>
            {texts.show}
          </AppButton>
        )}
      </AppCard>
    </div>
  );
}

function TypeCard({ keeper, word, onNext }: CardProps) {
  const texts = useTexts(WORDS_TEXTS);
  const meaning = useMeaning();
  const field = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<Typed>();
  useEffect(() => {
    field.current?.focus();
  }, []);
  function submit(event: FormEvent) {
    event.preventDefault();
    if (result) return onNext(result.right);
    const checked = checkTyped(word, field.current?.value ?? "");
    keeper.gradeWord(word.de, checked.right);
    keeper.say(checked.solution, 0.85);
    setResult(checked);
  }
  return (
    <AppCard className={CARD}>
      <WordPicture keeper={keeper} word={word} />
      <div className="m my-3.5 text-[20px]">{meaning(word)}</div>
      {word.g && <Grammar>{withGap(word)}</Grammar>}
      <form onSubmit={submit}>
        <input
          ref={field}
          id="wIn"
          lang="de"
          dir="ltr"
          aria-label={texts.germanWord}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Deutsch…"
          readOnly={!!result}
          className={`${appInput} mt-3.5 text-center font-latin text-[19px]`}
        />
        <div id="wFb" role="status" className="my-3 min-h-[30px]">
          {result && (
            <>
              <b lang="de" dir="ltr" className={`block font-latin ${result.right ? "text-[#1e7a4f]" : "text-danger"}`}>
                {result.right ? "✓" : "✗"} {result.solution}
              </b>
              {result.hint && (
                <small className="text-muted">
                  {result.hint === "capitals" ? (
                    texts.capitals
                  ) : (
                    <>
                      {texts.withArticle}: <bdi lang="de">{result.solution}</bdi>
                    </>
                  )}
                </small>
              )}
            </>
          )}
        </div>
        <AppButton type="submit" variant="gold" id="wChk">
          {result ? texts.next : texts.check}
        </AppButton>
      </form>
    </AppCard>
  );
}
