import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { shortDay } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { GoTo } from "../lessons/parts";
import { German } from "../student/parts";
import { type FullArticle, keepLevel, meaningOf } from "./articles";
import { OwnAnswer } from "./own-answer";
import { BaseForm, Levels, sayWord, stopRecording } from "./parts";
import { Player } from "./player";
import { Questions } from "./questions";
import { READING_TEXTS } from "./texts";
import { type TappedWord, WordPopup } from "./word-popup";

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-[30px]">
    <h2 className="mt-0 mb-2.5 text-[20px]">{title}</h2>
    {children}
  </section>
);

const Source = ({ href, children }: { href: string | undefined; children: ReactNode }) =>
  href ? (
    <a href={href} target="_blank" rel="noopener nofollow">
      {children}
    </a>
  ) : (
    children
  );

/** How far the text has been read, for articles without a recording. */
function ReadingProgress({ text }: { text: React.RefObject<HTMLElement | null> }) {
  const [done, setDone] = useState(0);
  useEffect(() => {
    const measure = () => {
      const place = text.current?.getBoundingClientRect();
      if (!place) return;
      const way = place.height - innerHeight * 0.6;
      setDone(way > 0 ? Math.max(0, Math.min(100, (-place.top / way) * 100)) : 100);
    };
    measure();
    addEventListener("scroll", measure, { passive: true });
    return () => removeEventListener("scroll", measure);
  }, [text]);
  return (
    <div aria-hidden className="sticky top-0 z-5 -mt-1 mb-2.5 h-1 bg-[#e5e7eb]">
      <div className="h-full bg-gold" style={{ width: `${done}%` }} />
    </div>
  );
}

const WORD =
  "w m-0 cursor-pointer rounded border-0 bg-transparent px-px py-0 [font:inherit] leading-[inherit] text-inherit hover:bg-[#fef3c7] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-navy";
const KEY_WORD = "k underline decoration-gold decoration-3 underline-offset-4";
const TAPPED_WORD = "sel bg-[#fde68a] shadow-[0_0_0_2px_#fde68a]";

function Article({ host, article }: { host: AppHost; article: FullArticle }) {
  const { language } = useLanguage();
  const texts = useTexts(READING_TEXTS);
  const text = useRef<HTMLDivElement>(null);
  const [tapped, setTapped] = useState<TappedWord>();
  const [spoken, setSpoken] = useState(-1);
  const [allSaved, setAllSaved] = useState(false);
  const { pack, src = {}, xp } = article;
  const recordings = pack?.audio ?? [];
  const Back = language === "ar" ? ArrowRight : ArrowLeft;

  useEffect(() => stopRecording, []);
  const close = useCallback(
    (backToWord: boolean) => {
      if (backToWord) tapped?.button.focus({ preventScroll: true });
      setTapped(undefined);
    },
    [tapped],
  );
  const follow = useCallback((part: number) => {
    // the first recording is the title
    setSpoken(part - 1);
    const paragraph = text.current?.children[part - 1];
    const place = paragraph?.getBoundingClientRect();
    if (!place || (place.top >= 90 && place.bottom <= innerHeight)) return;
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    paragraph?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  }, []);
  const saveKeyWords = async () => {
    const result = await post("/api/me/vocab", { a: article.id, all: 1 }, language);
    if (result.ok) setAllSaved(true);
  };

  return (
    <article className="mga mx-auto max-w-[760px]">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <GoTo to={["mag"]} variant="soft" arrow={false}>
          <Back aria-hidden className="size-4" /> {texts.allArticles}
        </GoTo>
        <GoTo to={["vocab"]} variant="soft" arrow={false}>
          <Star aria-hidden className="size-4" /> {texts.myWords}
        </GoTo>
      </div>
      {(article.sib?.length ?? 0) > 1 && (
        <Levels
          legend={texts.otherLevel}
          levels={article.sib?.map(({ lv }) => lv) ?? []}
          current={article.lv}
          mark={(level) => ({
            "data-slv": level,
            "data-lgo": JSON.stringify(["maga", null, article.sib?.find(({ lv }) => lv === level)?.id]),
          })}
          onChoose={keepLevel}
        />
      )}
      {article.img && (
        <img
          src={article.img}
          alt={article.alt ?? ""}
          width="1024"
          height="576"
          className="mb-3.5 block aspect-video h-auto w-full rounded-[20px] bg-[#e2e8f0] object-cover"
        />
      )}
      <div className="flex flex-wrap gap-1.5 text-[12.8px] text-[#475569] *:rounded-full *:bg-[#f1f5f9] *:px-[9px] *:py-0.5">
        {article.cat && <span>{article.cat}</span>}
        <span>{article.lv}</span>
        <span>{texts.minutes(article.minutes || 1)}</span>
        {article.published_at && <span>{shortDay(article.published_at, language)}</span>}
        <span>{texts.points((xp.read || 0) + (article.quiz.length ? xp.quiz || 0 : 0))}</span>
      </div>
      <h1 lang="de" dir="ltr" className="de my-2 font-latin text-[clamp(1.6rem,5.4vw,2.5rem)] leading-[1.18]">
        {article.title}
      </h1>
      {article.summary && (
        <p lang="de" dir="ltr" className="de mt-0 mb-3.5 font-latin text-[18.4px]/[1.6] text-[#334155]">
          {article.summary}
        </p>
      )}
      {pack?.sum_ar && language !== "de" && (
        <details id="mgGist" className="mb-3.5 rounded-[14px] bg-[#f1f5f9] px-4 py-0.5">
          <summary className="flex min-h-11 cursor-pointer items-center font-bold">{texts.gist}</summary>
          <p lang="ar" dir="rtl" className="mt-0 mb-3.5 leading-[1.8]">
            {pack.sum_ar}
          </p>
        </details>
      )}
      {article.expired && (
        <AppCard id="rdExp" tone="hint" className="mb-3.5 text-[13.6px]">
          {texts.archived}
        </AppCard>
      )}
      {recordings.length > 0 ? (
        <Player files={recordings} onStart={host.stopSpeaking} onPart={follow} />
      ) : (
        <ReadingProgress text={text} />
      )}
      <p className="text-[13.6px] text-muted">{texts.tapHint}</p>
      <div id="rdText" ref={text} lang="de" dir="ltr" className="rdt de font-latin text-[19.2px]/[1.85]">
        {article.paras.map((pieces, paragraph) => (
          <p
            key={paragraph}
            className={`-mx-3 mt-0 mb-[.7em] rounded-xl px-3 py-1.5 ${spoken === paragraph ? "now bg-[#fef9e7] shadow-[inset_3px_0_0_var(--color-gold)]" : ""}`}
          >
            {pieces.map((piece, index) => {
              if (typeof piece === "string") return piece;
              const word = article.words[piece[1]] ?? { l: "" };
              const open = tapped?.paragraph === paragraph && tapped.piece === index;
              return (
                <button
                  key={index}
                  type="button"
                  aria-haspopup="dialog"
                  onClick={({ currentTarget }) =>
                    setTapped({
                      button: currentTarget,
                      article: article.id,
                      paragraph,
                      piece: index,
                      text: piece[0],
                      word,
                    })
                  }
                  className={`${WORD} ${word.k ? KEY_WORD : ""} ${open ? TAPPED_WORD : ""}`}
                >
                  {piece[0]}
                </button>
              );
            })}
          </p>
        ))}
      </div>
      {tapped && <WordPopup key={`${tapped.paragraph}/${tapped.piece}`} host={host} tapped={tapped} onClose={close} />}
      {Boolean(pack?.key?.length) && (
        <Part title={texts.keyWords}>
          <div className="mb-3 grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-2">
            {pack?.key?.map((word) => (
              <button
                key={word.l}
                type="button"
                data-kw={word.l}
                onClick={() => sayWord(host, word.l, word.au)}
                className="flex min-h-11 cursor-pointer flex-col items-start gap-0.5 rounded-xl border border-solid border-[#e2e8f0] bg-white px-3 py-2.5 text-start text-[16px] text-ink"
              >
                <b lang="de" dir="ltr" className="de font-latin">
                  <BaseForm word={word} />
                </b>
                <small className="text-[14.7px] text-[#475569]">{meaningOf(word, language)}</small>
              </button>
            ))}
          </div>
          <AppButton id="mgSave" variant="soft" disabled={allSaved} onClick={saveKeyWords}>
            {allSaved ? (
              texts.allSaved
            ) : (
              <>
                <Star aria-hidden className="size-4" /> {texts.saveAll}
              </>
            )}
          </AppButton>
        </Part>
      )}
      {pack?.gram && (
        <Part title={texts.grammar}>
          <div className="rounded-2xl border border-solid border-[#bae6fd] bg-[#f0f9ff] px-[18px] py-4 leading-[1.75]">
            <p className="mt-0 mb-2 font-bold">
              <German>{pack.gram.t}</German>
            </p>
            <p className="mt-0 mb-2">{language === "ar" ? pack.gram.ar : pack.gram.en || pack.gram.ar}</p>
            <p lang="de" dir="ltr" className="de m-0 font-latin text-[17.6px] font-semibold">
              {pack.gram.ex}
            </p>
          </div>
        </Part>
      )}
      {article.quiz.length > 0 ? (
        <Part title={texts.questions}>
          <Questions article={article} />
        </Part>
      ) : (
        <Questions article={article} />
      )}
      {pack?.talk && <OwnAnswer article={article.id} question={pack.talk} />}
      {src.name && (
        <p
          id="rdSrc"
          className="mt-[26px] mb-3.5 border-0 border-s-3 border-solid border-gold px-2.5 py-1 text-[13.6px] text-[#475569]"
        >
          {Boolean(pack?.ai) && (
            <>
              {texts.writtenAutomatically}
              <br />
            </>
          )}
          {texts.basedOn} <Source href={src.url}>{src.name}</Source>
          {src.lic && (
            <>
              {" "}
              · {texts.licence}: <Source href={src.lic_url}>{src.lic}</Source>
            </>
          )}
          {src.pic && (
            <>
              <br />
              {texts.photo}:{" "}
              <Source href={src.pic.page}>
                <bdi>{src.pic.by || "Wikimedia Commons"}</bdi>
              </Source>{" "}
              · {src.pic.lic}
            </>
          )}
        </p>
      )}
    </article>
  );
}

export function ArticlePage({ host, article }: { host: AppHost; article: FullArticle | undefined }) {
  const texts = useTexts(READING_TEXTS);
  if (article) return <Article host={host} article={article} />;
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <AppCard>{texts.noneNow}</AppCard>
      <p>
        <GoTo to={["mag"]} variant="soft" arrow={false}>
          {texts.allArticles}
        </GoTo>
      </p>
    </>
  );
}
