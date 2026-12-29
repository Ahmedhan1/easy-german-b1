import { Headphones, Star } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppCard, appButton, ViewTitle } from "../../app/ui";
import { shortDay } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { GoTo } from "../lessons/parts";
import { German } from "../student/parts";
import {
  type Article,
  articleFor,
  byTopic,
  chosenLevel,
  keepLevel,
  LEVELS,
  type ReadingList,
  type Topic,
} from "./articles";
import { Levels, ReadingClosed } from "./parts";
import { READING_TEXTS } from "./texts";

const opens = (article: Article) => ({
  "data-lgo": JSON.stringify(["maga", null, article.id]),
  "data-rid": article.id,
});
const CARD =
  "rdc card flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-solid border-line bg-white p-0 text-start text-[16px]/[1.6] text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold";
const PICTURE = "block aspect-video h-auto w-full bg-[#0b1222] bg-linear-135 from-[#0b1222] to-[#1e3a8a] object-cover";
const GRID = "grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3.5";
const HEADING = "text-[17px] font-bold";

const Fact = ({ children, done = false }: { children: ReactNode; done?: boolean }) => (
  <span
    className={`inline-flex items-center rounded-full px-[9px] py-0.5 ${done ? "bg-[#dcfce7] text-[#166534]" : "bg-[#f1f5f9]"}`}
  >
    {children}
  </span>
);

/** The small facts above a title. */
const Facts = ({ article, children }: { article: Article; children: ReactNode }) => {
  const texts = useTexts(READING_TEXTS);
  return (
    <span className="flex flex-wrap gap-1.5 text-[12.8px] text-[#475569] ">
      {children}
      <Fact done={article.st === "done"}>{texts.state[article.st]}</Fact>
    </span>
  );
};

function ArticleCard({ article }: { article: Article }) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  return (
    <button type="button" className={CARD} {...opens(article)}>
      {article.img ? (
        <img src={article.img} alt={article.alt ?? ""} loading="lazy" width="640" height="360" className={PICTURE} />
      ) : (
        <span className={PICTURE} />
      )}
      <span className="flex flex-col gap-1.5 px-3.5 pt-3 pb-3.5">
        <Facts article={article}>
          {article.cat && <Fact>{article.cat}</Fact>}
          <Fact>{article.lv}</Fact>
          <Fact>{texts.minutes(article.minutes || 1)}</Fact>
          {article.published_at && <Fact>{shortDay(article.published_at, language)}</Fact>}
          {article.best != null && <b dir="ltr">{article.best}%</b>}
        </Facts>
        <German className="text-[16.8px]/[1.35] font-bold">{article.title}</German>
        {article.summary && <German className="text-[13.6px] text-muted">{article.summary}</German>}
        {article.src?.name && (
          <span className="text-[13.6px] text-muted">
            {texts.basedOn} <bdi>{article.src.name}</bdi>
          </span>
        )}
      </span>
    </button>
  );
}

function TopicOfTheDay({ topic, level }: { topic: Topic; level: string }) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  const article = articleFor(topic, level);
  if (!article) return null;
  return (
    <button
      type="button"
      id="mgHero"
      {...opens(article)}
      className="group relative mb-[22px] block min-h-[340px] w-full cursor-pointer overflow-hidden rounded-[22px] border-0 bg-[#0b1222] p-0 text-start text-[16px]/[1.6] text-white after:absolute after:inset-0 after:bg-linear-to-b after:from-[#0b1222]/5 after:from-20% after:to-[#0b1222]/90 after:to-78% focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold max-[601px]:min-h-[420px]"
    >
      <img
        src={article.img}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-103"
      />
      <div className="absolute inset-x-0 bottom-0 z-1 flex flex-col gap-2 px-[22px] pt-5 pb-[22px] max-[601px]:p-4">
        <span className="self-start rounded-full bg-gold px-3 py-1 text-[13.6px] font-bold text-[#0b1222]">
          {texts.today}
        </span>
        <h3 lang="de" dir="ltr" className="m-0 text-[clamp(1.45rem,4.6vw,2.3rem)] leading-[1.2] text-white">
          {article.title}
        </h3>
        {language === "ar" && topic.arabic && <p className="m-0 max-w-[62ch] leading-[1.55]">{topic.arabic}</p>}
        <p lang="de" dir="ltr" className="m-0 max-w-[62ch] leading-[1.55]">
          {article.summary}
        </p>
        <span className="flex flex-wrap gap-3 text-[14px]">
          <bdi>{article.lv}</bdi>
          <span>{texts.minutes(article.minutes || 1)}</span>
          {Boolean(article.au) && (
            <span className="inline-flex items-center gap-1">
              <Headphones aria-hidden className="size-4" /> {texts.listenToText}
            </span>
          )}
          <span>{texts.state[article.st]}</span>
        </span>
        <span className="self-start rounded-xl bg-white px-[18px] py-[11px] font-bold text-[#0b1222]">
          {{ done: texts.readAgain, open: texts.goOn, new: texts.readNow }[article.st]}
        </span>
      </div>
    </button>
  );
}

function EarlierTopic({ topic, level }: { topic: Topic; level: string }) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  const article = articleFor(topic, level);
  if (!article) return null;
  return (
    <button type="button" className={CARD} {...opens(article)}>
      <img src={article.img} alt="" loading="lazy" width="640" height="360" className={PICTURE} />
      <span className="flex flex-col gap-1.5 px-3.5 pt-3 pb-3.5">
        <Facts article={article}>
          <Fact>{shortDay(topic.published ?? null, language)}</Fact>
          <Fact>{texts.minutes(article.minutes || 1)}</Fact>
          {Boolean(article.au) && (
            <Fact>
              <Headphones role="img" aria-label={texts.listenToText} className="size-3.5" />
            </Fact>
          )}
        </Facts>
        <German className="text-[16.8px]/[1.35] font-bold">{article.title}</German>
        {language === "ar" && topic.arabic && <span className="text-[13.6px] text-muted">{topic.arabic}</span>}
        <span lang="de" dir="ltr" className="flex gap-1">
          {LEVELS.map((name) => topic.articles[name]).map(
            (one) =>
              one && (
                <span
                  key={one.lv}
                  className={`rounded-md px-1.5 py-px text-[11.5px] ${one.st === "done" ? "bg-[#dcfce7] text-[#166534]" : "bg-[#f1f5f9] text-[#475569]"}`}
                >
                  {one.lv}
                  {one.st === "done" && " ✓"}
                </span>
              ),
          )}
        </span>
      </span>
    </button>
  );
}

/** The articles that can be read now and those already read. */
export function ReadingListPage({ host, list }: { host: AppHost; list: ReadingList }) {
  const texts = useTexts(READING_TEXTS);
  const [tab, setTab] = useState<"now" | "hist">("now");
  const [level, setLevel] = useState(() => chosenLevel(host.level));
  if (!list.ok) return <ReadingClosed />;
  const { topics, single } = byTopic(list.items);
  const [first, ...earlier] = topics;
  const REWARD = "rounded-xl border border-solid border-[#e5e7eb] bg-white px-3 py-2 text-[14.7px]";
  return (
    <>
      <ViewTitle
        action={
          <GoTo to={["vocab"]} variant="soft" arrow={false}>
            <Star aria-hidden className="size-4" /> {texts.myWords}
          </GoTo>
        }
      >
        {texts.title}
      </ViewTitle>
      <p className="-mt-1 text-muted">{texts.intro}</p>
      <div id="rdRewards" className="mb-3.5 flex flex-wrap gap-2.5">
        <b dir="ltr" className={`${REWARD} text-[#0f766e]`}>
          ★ {list.earned || 0} XP
        </b>
        {Boolean(list.streak) && <span className={REWARD}>{texts.streak(list.streak ?? 0)}</span>}
        <span className={REWARD}>{texts.finishedCount(list.history.filter(({ st }) => st === "done").length)}</span>
      </div>
      <fieldset className="rdtabs m-0 mb-3 flex gap-2 border-0 p-0">
        <legend className="sr-only">{texts.title}</legend>
        {(["now", "hist"] as const).map((name) => (
          <button
            key={name}
            type="button"
            data-tab={name}
            aria-pressed={tab === name}
            onClick={() => setTab(name)}
            className={appButton(tab === name ? "navy" : "soft")}
          >
            {name === "now" ? texts.now : `${texts.finished} (${list.history.length})`}
          </button>
        ))}
      </fieldset>
      {tab === "now" && first && (
        <>
          <Levels
            legend={texts.level}
            levels={LEVELS}
            current={level}
            mark={(name) => ({ "data-mlv": name })}
            onChoose={(name) => {
              keepLevel(name);
              setLevel(name);
            }}
          />
          <TopicOfTheDay topic={first} level={level} />
          {earlier.length > 0 && (
            <>
              <h3 className={HEADING}>{texts.earlier}</h3>
              <div id="mgWeek" className={GRID}>
                {earlier.map((topic) => (
                  <EarlierTopic key={topic.key} topic={topic} level={level} />
                ))}
              </div>
            </>
          )}
          {single.length > 0 && <h3 className={HEADING}>{texts.more}</h3>}
        </>
      )}
      <Cards articles={tab === "hist" ? list.history : single}>
        {tab === "hist" ? texts.noneFinished : !first && texts.noneNow}
      </Cards>
    </>
  );
}

const Cards = ({ articles, children }: { articles: Article[]; children: ReactNode }) =>
  articles.length > 0 ? (
    <div id="rdList" className={GRID}>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  ) : (
    children && (
      <AppCard id="rdEmpty" className="text-muted">
        {children}
      </AppCard>
    )
  );
