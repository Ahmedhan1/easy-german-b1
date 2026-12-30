import { Play } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { AppButton, AppCard, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { examplesApart, findPassage, markedWords, transformations } from "./german-runs";
import { InTheBook } from "./in-the-book";
import { LessonCards } from "./lesson-locks";
import {
  type Cell,
  type ChapterLink,
  countOf,
  type Explained,
  type GrammarTopic,
  type LessonKeeper,
  type LessonPlace,
  type ListedText,
  type ListedTopic,
  type ReadingText,
} from "./lessons";
import { BackTo, Explanation, GoTo, LevelBar, Picture, Say } from "./parts";
import { CARD_PICTURE } from "./practice-parts";
import { Quiz } from "./quiz";
import { LESSON_TEXTS } from "./texts";
import { YouTubeVideo } from "./video-player";

export interface LoadedGrammar {
  level: string;
  topics: ListedTopic[];
  /** The open topic, with the texts its passages come from and its chapters in the interactive books. */
  open?: { topic: GrammarTopic; texts: ListedText[]; chapters: ChapterLink[] };
}

export async function loadGrammar(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedGrammar> {
  const level = keeper.levelOf(wantedLevel);
  keeper.announce("grammar", "reading");
  const [{ topics }, { texts }] = await Promise.all([
    keeper.contents<{ topics: ListedTopic[] }>("grammar"),
    keeper.contents<{ texts: ListedText[] }>("reading"),
  ]);
  const topic = topics.find((one) => one.id === id);
  if (!topic || topic.lock) return { level, topics };
  return {
    level,
    topics,
    open: { topic, texts, chapters: await keeper.bookChapters(topic.id, topic.lv).catch(() => []) },
  };
}

const useExplained = () => {
  const { language } = useLanguage();
  return (text: Explained | undefined) => text?.[language] ?? text?.en ?? "";
};

const EXAMPLE = "de my-1 block rounded-[10px] px-3 py-1.5 text-left font-latin leading-[1.7]";
/** An explanation; in Arabic its longer German examples stand on lines of their own. */
const WithExamples = ({ text, onBlue }: { text: string; onBlue?: boolean }) =>
  examplesApart(text).map((part, place) =>
    part.example ? (
      <span key={place} lang="de" dir="ltr" className={`${EXAMPLE} ${onBlue ? "bg-white" : "bg-[#f2f5fb]"}`}>
        {part.text}
      </span>
    ) : (
      <Explanation key={place} text={part.text} />
    ),
  );

export const GrammarPage = ({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedGrammar }) =>
  loaded.open ? (
    <Lesson keeper={keeper} level={loaded.level} topics={loaded.topics} {...loaded.open} />
  ) : (
    <TopicList
      keeper={keeper}
      level={loaded.level}
      topics={loaded.topics.filter((topic) => topic.lv === loaded.level)}
    />
  );

const placeOf = ({ lv, id }: ListedTopic) => ["gram", lv, id];

function TopicCard({ keeper, topic, tag }: { keeper: LessonKeeper; topic: ListedTopic; tag: ReactNode }) {
  const { language } = useLanguage();
  const all = useTexts(LESSON_TEXTS);
  const score = keeper.best("gram", topic.id);
  const videos = countOf(topic, "v");
  return (
    <AppCard className="pc *:flex-none [&:not([hidden])]:flex flex-col flex-nowrap">
      <Picture src={keeper.picture(topic.xt ?? topic.id)} className={CARD_PICTURE} />
      <span className="flex flex-wrap gap-1.5">
        <Pill>{tag}</Pill>
        {score !== undefined && <Score value={score} />}
      </span>
      <h3 className="mt-2 mb-0 text-[17px] leading-normal font-bold">
        {language === "de" ? (
          topic.de
        ) : (
          <>
            <German>{topic.de}</German>{" "}
            <span className="inline-block text-[14px] font-normal text-muted">{topic[language] ?? topic.en}</span>
          </>
        )}
      </h3>
      <p className="mt-1 mb-1.5 flex flex-wrap items-center gap-x-2.5 text-[14px] text-muted">
        {all.questions(countOf(topic, "q"))}
        {videos > 0 && (
          <span className="inline-flex items-center gap-1">
            <Play aria-hidden className="size-3.5" /> {all.grammar.videos(videos)}
          </span>
        )}
      </p>
      <span className="mt-auto pt-1.5">
        <GoTo to={placeOf(topic)} variant="soft">
          {all.open}
        </GoTo>
      </span>
    </AppCard>
  );
}

const Score = ({ value }: { value: number }) => (
  <span
    className={`rounded-md px-2 py-0.5 text-[13px]/[1.6] font-semibold text-navy ${value >= 70 ? "bg-[#e8f7ee]" : "bg-[#fff4e0]"}`}
  >
    {value > 1 ? `${value}%` : "✓"}
  </span>
);

const CARDS = "grid g2 grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5";

function TopicList({ keeper, level, topics }: { keeper: LessonKeeper; level: string; topics: ListedTopic[] }) {
  const texts = useTexts(LESSON_TEXTS).grammar;
  const main = topics.filter((topic) => !topic.xt);
  const extra = topics.filter((topic) => topic.xt);
  const weak = topics.flatMap((topic) => {
    const score = keeper.best("gram", topic.id) ?? 0;
    return score > 1 && score < 70 ? [{ topic, score }] : [];
  });
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <p className="mt-0 mb-4 max-w-[68ch] text-[15px] text-muted">{texts.about}</p>
      <LevelBar keeper={keeper} level={level} view="gram" />
      {weak.length > 0 && (
        <AppCard className="mb-3" tone="hint">
          <b>{texts.repeat}</b>
          <div className="mt-2 flex flex-wrap gap-2">
            {weak.map(({ topic, score }) => (
              <GoTo key={topic.id} to={["gram", level, topic.id]} variant="soft" arrow={false}>
                <span dir="ltr">
                  {topic.de} · {score}%
                </span>
              </GoTo>
            ))}
          </div>
        </AppCard>
      )}
      <LessonCards className={CARDS} lessons={main} placeOf={placeOf}>
        {(topic, index) => <TopicCard key={topic.id} keeper={keeper} topic={topic} tag={index + 1} />}
      </LessonCards>
      {extra.length > 0 && (
        <details id="gMoreD" className="mt-4.5">
          <summary className="card cursor-pointer list-inside rounded-[14px] bg-white p-5 max-[901px]:p-4">
            <b>
              {texts.extra.title} ({extra.length})
            </b>
            <span className="mt-1 block text-[14px] text-muted">{texts.extra.about}</span>
          </summary>
          <LessonCards id="gMore" className={`mt-3 ${CARDS}`} lessons={extra} placeOf={placeOf}>
            {(topic) => <TopicCard key={topic.id} keeper={keeper} topic={topic} tag={texts.extra.tag} />}
          </LessonCards>
        </details>
      )}
    </>
  );
}

function CellText({ cell }: { cell: Cell }) {
  const { language } = useLanguage();
  if (!Array.isArray(cell)) return <Explanation text={cell} />;
  const [arabic, english, german] = cell;
  return <Explanation text={{ ar: arabic, en: english, de: german ?? english }[language]} />;
}

function RuleTable({ table }: { table: NonNullable<GrammarTopic["t"]> }) {
  const texts = useTexts(LESSON_TEXTS).grammar;
  const { language } = useLanguage();
  const isArabic = (cell: Cell) => /[\u0621-\u064a]/.test(Array.isArray(cell) ? cell[language === "ar" ? 0 : 1] : cell);
  const space =
    "min-w-21 px-3 py-2.5 text-start align-top leading-[1.6] max-[561px]:min-w-18 max-[561px]:px-2 max-[561px]:py-[9px] max-[561px]:text-[.94em]";
  return (
    <AppCard className="mt-3">
      <CardTitle>{texts.table}</CardTitle>
      <div className="overflow-x-auto rounded-[14px] border border-solid border-line">
        <table className="gtt w-full border-collapse">
          <thead>
            <tr>
              {table.h.map((cell, index) => (
                <th key={index} scope="col" className={`bg-navy font-bold text-white ${space}`}>
                  <CellText cell={cell} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.r.map((row, line) => (
              <tr key={line} className="odd:bg-[#f7f9fd]">
                {row.map((cell, column) => (
                  <td
                    key={column}
                    {...(isArabic(cell) ? {} : { lang: "de", dir: "ltr" })}
                    className={`border-0 border-t border-solid border-line first:font-bold ${space} ${isArabic(cell) ? "" : "de font-latin in-[[dir=rtl]]:text-right"}`}
                  >
                    <CellText cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppCard>
  );
}

function Steps({ steps, rule }: { steps: Explained[]; rule: Explained }) {
  const texts = useTexts(LESSON_TEXTS).grammar;
  const explained = useExplained();
  return (
    <AppCard className="mt-3">
      <CardTitle>{texts.steps}</CardTitle>
      <ol className="gst m-0 list-none p-0">
        {steps.map((step, index) => (
          <li
            key={index}
            className="flex items-start gap-3 border-0 border-t border-dashed border-line py-2.5 text-[1.04em] leading-[1.95] first:border-t-0"
          >
            <span
              aria-hidden
              className="mt-[3px] grid size-8 flex-none place-items-center rounded-full bg-gold font-extrabold text-deep"
            >
              {index + 1}
            </span>
            <span className="min-w-0 wrap-anywhere">
              {transformations(explained(step)).map((part, place) =>
                typeof part === "string" ? (
                  <Explanation key={place} text={part} />
                ) : (
                  <span
                    key={place}
                    lang="de"
                    dir="ltr"
                    className="de mt-1.5 block rounded-[10px] bg-[#f2f5fb] px-3 py-1.5 text-left font-latin"
                  >
                    {part.from} → <b>{part.to}</b>
                  </span>
                ),
              )}
            </span>
          </li>
        ))}
      </ol>
      <details className="mt-2 border-0 border-t border-solid border-line pt-1">
        <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-bold before:text-[#8a6a00] before:content-['＋'] in-open:before:content-['－']">
          {texts.rule}
        </summary>
        <p className="m-0 text-[1.06em] leading-[1.95]">
          <WithExamples text={explained(rule)} />
        </p>
      </details>
    </AppCard>
  );
}

function Examples({ keeper, topic }: { keeper: LessonKeeper; topic: GrammarTopic }) {
  const texts = useTexts(LESSON_TEXTS).grammar;
  const { language } = useLanguage();
  const forms = topic.lb ?? texts.forms;
  return (
    <AppCard className="mt-3">
      <CardTitle>{texts.examples}</CardTitle>
      <p className="mt-0 text-muted">{texts.examplesTip}</p>
      {topic.f.map((sentences, line) => (
        <div
          key={sentences[0]}
          className="mt-2.5 overflow-hidden rounded-[14px] border border-solid border-line min-[900px]:grid min-[900px]:grid-cols-3"
        >
          {sentences.map((sentence, form) => {
            if (sentence === "–") return null;
            const translation = topic.e?.[line]?.[form]?.[language === "ar" ? 0 : 1];
            return (
              <div
                key={sentence}
                className="gx flex items-start gap-2.5 border-0 border-solid border-line px-3 py-2.5 not-first:border-t min-[900px]:not-first:border-s min-[900px]:not-first:border-t-0"
              >
                <Say text={sentence} keeper={keeper} />
                <div className="min-w-0 flex-auto">
                  {forms[form] && <small className="block text-[.78em] text-muted">{forms[form]}</small>}
                  <b lang="de" dir="ltr" className="de block text-left font-latin text-[1.1em] leading-[1.6]">
                    {sentence}
                  </b>
                  {translation && <span className="gtr block leading-[1.7] text-[#4a5570]">{translation}</span>}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </AppCard>
  );
}

function Mistakes({ mistakes }: { mistakes: GrammarTopic["x"] }) {
  const texts = useTexts(LESSON_TEXTS).grammar;
  const { language } = useLanguage();
  return (
    <AppCard className="mt-3">
      <CardTitle>{texts.mistakes}</CardTitle>
      {mistakes.map(([wrong, right, arabic, english, german]) => (
        <div key={wrong} className="my-2 rounded-[10px] bg-[#fbf7f2] px-2.5 py-2">
          <div lang="de" dir="ltr" className="de text-left font-latin leading-[1.7]">
            <span className="text-danger">
              ✗ <s>{wrong}</s>
            </span>
            <br />
            <b className="text-[#1e7a4f]">✓ {right}</b>
          </div>
          <div className="text-[14px] text-muted">{{ ar: arabic, en: english, de: german ?? english }[language]}</div>
        </div>
      ))}
    </AppCard>
  );
}

function FinerPoints({ points, arabic }: { points: Explained[]; arabic: string | undefined }) {
  const texts = useTexts(LESSON_TEXTS).grammar;
  const { language } = useLanguage();
  const explained = useExplained();
  return (
    <AppCard id="gFine" className="mt-3">
      <CardTitle>{texts.finer}</CardTitle>
      <ul className="m-0 ps-5">
        {points.map((point) => (
          <li key={point.en} className="py-1.5 leading-[1.95] wrap-anywhere marker:text-gold">
            <WithExamples text={explained(point)} />
          </li>
        ))}
      </ul>
      {arabic && language === "ar" && (
        <p className="mt-2 mb-0 rounded-[10px] bg-[#f2f5fb] px-3 py-2.5 leading-[1.95]">
          <b className="block text-navy">{texts.arabic}</b>
          <WithExamples text={arabic} onBlue />
        </p>
      )}
    </AppCard>
  );
}

const Marked = ({ text }: { text: string }) =>
  markedWords(text).map((piece, index) =>
    piece.marked ? (
      <mark key={index} className="rounded-md bg-[#ffe9a8] px-1 py-px font-bold text-[#3a2a00]">
        {piece.text}
      </mark>
    ) : (
      piece.text
    ),
  );

const PASSAGE = "de mt-0 mb-2 text-left font-latin text-[1.08em] leading-[1.9]";

/** The rule in a real text; the whole text opens under it and closes again to the same place. */
function Passage({
  keeper,
  passage,
  text,
}: {
  keeper: LessonKeeper;
  passage: { t: string; p: string; id?: string };
  text: ReadingText | undefined;
}) {
  const texts = useTexts(LESSON_TEXTS).grammar;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const switchRef = useRef<HTMLButtonElement>(null);
  const show = (on: boolean) => {
    setOpen(on);
    requestAnimationFrame(() => {
      const at = on ? box.current?.querySelector(".gph") : box.current;
      at?.scrollIntoView({ block: "center" });
      if (!on) switchRef.current?.focus({ preventScroll: true });
    });
  };
  return (
    <div ref={box} className="gpl mt-2.5 rounded-[14px] border border-solid border-line px-3.5 py-3">
      <p lang="de" dir="ltr" className={PASSAGE}>
        <Marked text={passage.p} />
      </p>
      <p className="m-0 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <Say text={passage.p.replace(/\[\[|\]\]/g, "")} keeper={keeper} />
        <span className="flex-[1_1_140px] text-[14px] text-muted">
          {passage.id ? texts.from : texts.example} <German>{passage.t}</German>
        </span>
        {text && (
          <button
            ref={switchRef}
            type="button"
            data-pl=""
            aria-expanded={open}
            onClick={() => show(!open)}
            className="cursor-pointer rounded-[10px] border border-solid border-[#c6cfdd] bg-white px-3.5 py-[9px] text-[14px] font-semibold text-navy max-[901px]:min-h-11"
          >
            {open ? texts.closeText : texts.wholeText}
          </button>
        )}
      </p>
      {text && (
        <div className="gpa mt-3 border-0 border-t border-dashed border-[#c9d3e4] pt-2.5" hidden={!open}>
          <h4 dir="ltr" className="de mt-0 mb-2 text-left font-latin">
            {text.title}
          </h4>
          {(text.paras ?? []).map((paragraph) => {
            const found = findPassage(paragraph, passage.p);
            return (
              <p key={paragraph} lang="de" dir="ltr" className={PASSAGE}>
                {found ? (
                  <>
                    {found.before}
                    <span className="gph rounded-md bg-[#fff7db]">
                      <Marked text={found.passage} />
                    </span>
                    {found.after}
                  </>
                ) : (
                  paragraph
                )}
              </p>
            );
          })}
          <AppButton variant="gold" data-plx="" onClick={() => show(false)}>
            ✓ {texts.haveRead}
          </AppButton>
        </div>
      )}
    </div>
  );
}

function Lesson({
  keeper,
  level,
  topics,
  topic,
  texts: readingTexts,
  chapters,
}: { keeper: LessonKeeper; level: string; topics: ListedTopic[] } & NonNullable<LoadedGrammar["open"]>) {
  const texts = useTexts(LESSON_TEXTS).grammar;
  const { language } = useLanguage();
  const explained = useExplained();
  const main = topics.filter((one) => one.lv === topic.lv && !one.xt);
  const next = topic.xt ? undefined : main[main.findIndex((one) => one.id === topic.id) + 1];
  const related = topics.filter((one) => (topic.xt ? one.id === topic.xt : one.xt === topic.id));
  const [place] = useState<LessonPlace>(() => ({
    k: "gram",
    lv: topic.lv,
    id: topic.id,
    ...(topic.quiz_version ? { version: topic.quiz_version } : {}),
  }));
  return (
    <>
      <ViewTitle action={<BackTo to={["gram", level]} />}>
        {language === "de" ? (
          topic.de
        ) : (
          <>
            <span lang="de" className="de block">
              {topic.de}
            </span>
            <span className="mt-1 block text-[.72em] font-medium text-muted">{topic[language] ?? topic.en}</span>
          </>
        )}
      </ViewTitle>
      <AppCard>
        <Picture
          src={keeper.picture(topic.xt ?? topic.id)}
          className="cpic m-0 mb-3.5 aspect-9/5 h-auto w-full rounded-[14px]"
        />
        <CardTitle>{texts.idea}</CardTitle>
        <p className="m-0 text-[1.06em] leading-[1.95]">
          <WithExamples text={explained(topic.a ?? topic.r)} />
        </p>
      </AppCard>
      {topic.t && <RuleTable table={topic.t} />}
      {topic.s && topic.s.length > 0 && <Steps steps={topic.s} rule={topic.r} />}
      <Examples keeper={keeper} topic={topic} />
      <Mistakes mistakes={topic.x} />
      {topic.n && <FinerPoints points={topic.n} arabic={topic.y} />}
      {topic.v.length > 0 && (
        <AppCard className="mt-3">
          <CardTitle>{texts.onVideo}</CardTitle>
          <div className={CARDS}>
            {topic.v.map((video) => (
              <YouTubeVideo
                key={video.y}
                id={video.y}
                title={video.t}
                details={[video.ch, video.d].filter(Boolean).join(" · ")}
              />
            ))}
          </div>
        </AppCard>
      )}
      {topic.pl && topic.pl.length > 0 && (
        <AppCard id="gPl" className="mt-3">
          <CardTitle>{texts.inTexts}</CardTitle>
          <p className="mt-0 text-muted">{texts.inTextsTip}</p>
          {topic.pl.map((passage) => (
            <Passage
              key={passage.p}
              keeper={keeper}
              passage={passage}
              text={readingTexts.find((text): text is ReadingText => text.id === passage.id && !!text.paras?.length)}
            />
          ))}
        </AppCard>
      )}
      {chapters.length > 0 && <InTheBook chapters={chapters} />}
      <h3 className="mt-5.5 mb-2 text-[17px] font-bold">{texts.exercises}</h3>
      <Quiz
        name={`g-${topic.id}`}
        questions={topic.q}
        place={place}
        byServer={!!topic.kx}
        keeper={keeper}
        onScore={(score) => keeper.mark("gram", topic.id, Math.max(score, keeper.best("gram", topic.id) ?? 0))}
      />
      {related.length > 0 && (
        <AppCard id="gXt" className="mt-3.5">
          <b>{topic.xt ? texts.extra.main : texts.extra.more}</b>
          <div className="mt-2 flex flex-wrap gap-2">
            {related.map((one) => (
              <GoTo key={one.id} to={["gram", level, one.id]} variant="soft" arrow={false}>
                {one.de}
              </GoTo>
            ))}
          </div>
        </AppCard>
      )}
      {next && (
        <p className="gnext mt-3.5">
          <GoTo to={["gram", level, next.id]} variant="navy">
            {next.de}
          </GoTo>
        </p>
      )}
    </>
  );
}
