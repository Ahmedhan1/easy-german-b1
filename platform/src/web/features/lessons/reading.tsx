import { Hand, Ruler, Volume2 } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import {
  countOf,
  type Dictionary,
  type LessonKeeper,
  type ListedText,
  type PhotoCredit,
  type ReadingText,
} from "./lessons";
import { BackTo, Drawn, GoTo } from "./parts";
import { Done, LISTS, ListIntro, StopMark, useReading } from "./practice-parts";
import { Quiz } from "./quiz";
import { LESSON_TEXTS } from "./texts";
import { PRACTICE_TEXTS } from "./texts-practice";

interface LoadedReading {
  level: string;
  texts: ListedText[];
  dictionary: Dictionary;
  text?: ReadingText;
  credits: Record<string, PhotoCredit>;
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      /** A word of a text that can be tapped (the existing word card looks for this element). */
      w: { key?: React.Key; "data-k": number; className?: string; children: string };
    }
  }
}

const COMMONS = /^de\/(.+)\.webp$/;
let credits: Promise<Record<string, PhotoCredit>> | undefined;
const loadCredits = () => {
  credits ??= fetch("/learn/img/de/credits.json")
    .then((response) => response.json() as Promise<Record<string, PhotoCredit>>)
    .catch(() => ({}));
  return credits;
};

export async function loadReading(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedReading> {
  await keeper.ready();
  const level = keeper.levelOf(wantedLevel);
  const { texts, ...dictionary } = await keeper.contents<{ texts: ListedText[] } & Dictionary>("reading");
  const wanted = texts.find((one) => one.id === id);
  const text = wanted?.lock ? undefined : wanted;
  const photo = text && COMMONS.test(text.img ?? "");
  return { level, texts, dictionary, ...(text ? { text } : {}), credits: photo ? await loadCredits() : {} };
}

export const ReadingPage = ({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedReading }) =>
  loaded.text ? (
    <Lesson keeper={keeper} loaded={loaded} text={loaded.text} />
  ) : (
    <TextList keeper={keeper} loaded={loaded} />
  );

function TextList({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedReading }) {
  const { language } = useLanguage();
  const lessons = useTexts(LESSON_TEXTS);
  const texts = useTexts(PRACTICE_TEXTS);
  return (
    <>
      <ViewTitle>{texts.read.title}</ViewTitle>
      <ListIntro keeper={keeper} level={loaded.level} view="read" about={texts.read.about} />
      <div className={LISTS}>
        {loaded.texts
          .filter((text) => text.lv === loaded.level)
          .map((text) => (
            <button
              key={text.id}
              type="button"
              data-lgo={JSON.stringify(["read", loaded.level, text.id])}
              className="card tcard cursor-pointer overflow-hidden rounded-[14px] border border-solid border-transparent bg-white p-0 text-start text-ink shadow-[0_1px_2px_rgb(16_24_40/.05)] hover:border-[#c6cfdd] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2f6feb]"
            >
              {text.img && (
                <img
                  src={`/learn/img/${text.img}`}
                  alt=""
                  loading="lazy"
                  className="block aspect-video w-full bg-[#eef2f8] object-cover"
                />
              )}
              <span className="block px-3.5 py-3">
                <b lang="de" dir="ltr" className="de block font-latin text-[17px] leading-normal">
                  {text.title}
                </b>
                {language !== "de" && (
                  <span className="mt-1 block text-[15px] text-muted">{text[language] ?? text.en}</span>
                )}
                <span className="mt-2 flex flex-wrap gap-1.5">
                  <Pill>{texts.words(text.words)}</Pill>
                  <Pill>{texts.minutes(text.min)}</Pill>
                  <Pill>{lessons.questions(countOf(text, "q"))}</Pill>
                  <Done score={keeper.best("read", text.id)} />
                </span>
              </span>
            </button>
          ))}
      </div>
      <Drawn html={keeper.savedWords(loaded.dictionary)} />
    </>
  );
}

const WORD = /[A-Za-zÄÖÜäöüßé]+(?:-[A-Za-zÄÖÜäöüßé0-9]+)*/g;

/** A sentence whose words can be tapped. */
function TappableWords({
  sentence,
  dictionary,
  isSaved,
}: {
  sentence: string;
  dictionary: Dictionary;
  isSaved: (word: string) => boolean;
}) {
  const pieces = [];
  let done = 0;
  for (const match of sentence.matchAll(WORD)) {
    const word = match[0];
    const entry = dictionary.forms[word] ?? dictionary.forms[word.toLowerCase()];
    if (entry === undefined) continue;
    pieces.push(sentence.slice(done, match.index));
    pieces.push(
      <w
        key={match.index}
        data-k={entry}
        className={`cursor-pointer rounded px-px ${isSaved(dictionary.lex[entry]?.[0] ?? "") ? "sv" : ""}`}
      >
        {word}
      </w>,
    );
    done = match.index + word.length;
  }
  pieces.push(sentence.slice(done));
  return pieces;
}

/** The words of a long text are drawn once; only the sentence that is being read changes. */
const Sentence = memo(function Sentence({
  text,
  current,
  dictionary,
  keeper,
}: {
  text: string;
  current: boolean;
  dictionary: Dictionary;
  keeper: LessonKeeper;
}) {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (current && box.current && box.current.getBoundingClientRect().bottom > innerHeight - 80)
      box.current.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [current]);
  const words = <TappableWords sentence={text} dictionary={dictionary} isSaved={keeper.isSaved} />;
  return (
    <span
      ref={box}
      className={`sn rounded-md transition-colors ${current ? "cur bg-[#e3ecff] shadow-[0_0_0_3px_#e3ecff]" : ""}`}
    >
      {words}
    </span>
  );
});

const CREDIT_LINK = "text-muted";

function Lesson({ keeper, loaded, text }: { keeper: LessonKeeper; loaded: LoadedReading; text: ReadingText }) {
  const { level, dictionary } = loaded;
  const { language } = useLanguage();
  const texts = useTexts(PRACTICE_TEXTS);
  const { current, read, stop } = useReading(keeper);
  const [paragraphs] = useState(() => {
    let number = 0;
    return (text.paras ?? []).map((paragraph) =>
      keeper.sentencesOf(paragraph).map((sentence) => ({ sentence, number: number++ })),
    );
  });
  const [place] = useState(() => ({ k: "read" as const, lv: text.lv, id: text.id, version: text.quiz_version }));
  const readAloud = (rate: number) =>
    read(
      (text.paras ?? []).map((paragraph) => ["N", paragraph]),
      rate,
    );
  const credit = loaded.credits[COMMONS.exec(text.img ?? "")?.[1] ?? ""];
  const meaning = (arabic: string, english: string) => (language === "ar" ? arabic : english);
  return (
    <>
      <ViewTitle action={<BackTo to={["read", level]} />}>
        <span lang="de" className="de">
          {text.title}
        </span>
      </ViewTitle>
      <Drawn html={keeper.videoBox(text, text.vw ?? [])} />
      <AppCard className="max-w-[860px]">
        {text.img && (
          <img
            src={`/learn/img/${text.img}`}
            alt={text.title}
            className="mb-3.5 block aspect-9/4 w-full rounded-[10px] bg-[#eef2f8] object-cover"
          />
        )}
        {credit && (
          <p className="-mt-2 mb-2.5 text-[12px] text-muted">
            {texts.read.photoBy}:{" "}
            <a href={credit.page} target="_blank" rel="noopener" className={CREDIT_LINK}>
              {credit.author}
            </a>
            ,{" "}
            <a href={credit.licence_url} target="_blank" rel="noopener" className={CREDIT_LINK}>
              {credit.licence}
            </a>{" "}
            · Wikimedia Commons
          </p>
        )}
        <p className="mt-0 flex flex-wrap items-center gap-2 text-muted">
          {language !== "de" && <span>{text[language] ?? text.en}</span>}
          <Pill>{text.lv}</Pill>
          <Pill>{texts.words(text.words)}</Pill>
        </p>
        <p className="flex items-center gap-2 rounded-[10px] bg-[#fff8e1] px-3 py-2 text-[14px]">
          <Hand aria-hidden className="size-4 flex-none" /> {texts.read.tap}
        </p>
        <div className="mb-3 flex flex-wrap gap-1.5">
          <AppButton variant="navy" id="rdPlay" onClick={() => readAloud(0.95)}>
            <Volume2 aria-hidden className="size-4" /> {texts.read.listen}
          </AppButton>
          <AppButton variant="soft" id="rdSlow" onClick={() => readAloud(0.7)}>
            {texts.slower}
          </AppButton>
          <AppButton variant="soft" id="rdStop" onClick={stop}>
            <StopMark /> {texts.stop}
          </AppButton>
          <GoTo to={["dict", level, text.id]} variant="soft" arrow={false}>
            {texts.dict.title}
          </GoTo>
          <GoTo to={["speak", level, text.id]} variant="soft" arrow={false}>
            {texts.speak.title}
          </GoTo>
        </div>
        {/* biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: every word can be tapped; the words are also in the list below */}
        <div
          lang="de"
          dir="ltr"
          className="rd text-left font-latin text-[19px] leading-[1.95]"
          onClick={(event) => {
            const word = (event.target as Element).closest<HTMLElement>("w");
            if (word) keeper.openWord(dictionary, Number(word.dataset.k), word);
          }}
        >
          {paragraphs.map((sentences) => (
            <p key={sentences[0]?.number} className="mt-0 mb-3.5">
              {sentences.map(({ sentence, number }) => (
                <span key={number}>
                  <Sentence text={sentence} current={number === current} dictionary={dictionary} keeper={keeper} />{" "}
                </span>
              ))}
            </p>
          ))}
        </div>
      </AppCard>
      {(text.voc ?? []).length > 0 && (
        <AppCard className="mt-3 max-w-[860px]">
          <CardTitle>{texts.read.words}</CardTitle>
          <p className="mt-0">
            <GoTo to={["words", text.lv, `t:${text.id}`]} variant="soft" arrow={false}>
              {texts.read.cards}
            </GoTo>
          </p>
          <Pairs
            pairs={(text.voc ?? []).flatMap((number) => {
              const entry = dictionary.lex[number];
              return entry ? [{ german: entry[0], grammar: entry[1], meaning: meaning(entry[2], entry[3]) }] : [];
            })}
          />
        </AppCard>
      )}
      {(text.ex ?? []).length > 0 && (
        <AppCard className="mt-3 max-w-[860px]">
          <CardTitle>{texts.read.phrases}</CardTitle>
          <Pairs
            pairs={(text.ex ?? []).map(([german, arabic, english]) => ({ german, meaning: meaning(arabic, english) }))}
          />
        </AppCard>
      )}
      {text.gram && (
        <AppCard className="mt-3 flex max-w-[860px] flex-wrap items-center gap-2">
          <Ruler aria-hidden className="size-4 flex-none" />
          <b>{texts.read.grammar}:</b> <German>{text.gram}</German>
        </AppCard>
      )}
      <h3 className="mt-5.5 mb-2 text-[17px] font-bold">{texts.read.questions}</h3>
      <div className="max-w-[860px]">
        <Quiz
          name={text.id}
          questions={text.q}
          place={place}
          byServer={!!text.kx}
          keeper={keeper}
          onScore={(score) => keeper.mark("read", text.id, Math.max(score, keeper.best("read", text.id) ?? 0))}
        />
      </div>
    </>
  );
}

/** German words or phrases beside their meaning. */
const Pairs = ({ pairs }: { pairs: { german: string; grammar?: string; meaning: string }[] }) => (
  <table className="vtab w-full border-collapse text-[15px]">
    <tbody>
      {pairs.map(({ german, grammar, meaning }) => (
        <tr key={german}>
          <td
            lang="de"
            dir="ltr"
            className="border-0 border-b border-solid border-line px-1.5 py-3 text-left align-top font-latin font-bold wrap-break-word"
          >
            {german} {grammar && <span className="text-[13px] font-normal text-muted">{grammar}</span>}
          </td>
          <td className="border-0 border-b border-solid border-line px-1.5 py-3 align-top">{meaning}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
