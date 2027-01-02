import { Video, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppButton, AppCard, appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { PLAYER } from "./film-address";
import { fullScreenOption, useFilmQuestions } from "./film-player";
import { DoubtQuestion, FilmDone, FilmMissing, FilmQuestion } from "./film-question";
import { type Asked, afterFilm, type Heard, questionsFor, type WatchTask, watchTaskFor } from "./film-questions";
import type { LessonKeeper, WithVideos, Word } from "./lessons";
import { FILM_TEXTS } from "./texts-films";

type LessonFilm = NonNullable<WithVideos["vid"]>[number];

let withQuestions: Promise<string[] | null> | undefined;
const json = <T,>(path: string): Promise<T | null> =>
  fetch(path)
    .then((response) => (response.ok ? (response.json() as Promise<T>) : null))
    .catch(() => null);

async function heardIn(film: string): Promise<Heard[]> {
  withQuestions ??= json<string[]>("/app/vq/index.json");
  const films = await withQuestions;
  if (films && !films.includes(film)) return [];
  return (await json<Heard[]>(`/app/vq/${encodeURIComponent(film)}.json`)) ?? [];
}

let watchTasks: Promise<Record<string, WatchTask[]> | null> | undefined;
const taskFor = async (level: string, lesson: string, film: number) => {
  watchTasks ??= json("/app/watch.json");
  return watchTaskFor((await watchTasks)?.[level.slice(0, 2)] ?? [], lesson, film);
};

/** The videos of a lesson: three pictures to guess from, then the film, which stops and asks. */
export function LessonVideo({
  keeper,
  lesson,
  words = [],
  phrases = [],
}: {
  keeper: LessonKeeper;
  lesson: WithVideos & { id: string; lv: string };
  words?: Word[];
  phrases?: string[][];
}) {
  const { language } = useLanguage();
  const texts = useTexts(FILM_TEXTS);
  const [chosen, setChosen] = useState({ number: 0, play: false });
  const [asked, setAsked] = useState<{ film: string; questions: Asked[]; task?: WatchTask | undefined }>();
  const films = lesson.vid ?? [];
  const film = films[chosen.number];
  const [id, , seconds] = film ?? [];
  // the words belong to the lesson and do not change
  useEffect(() => {
    if (!id || !seconds) return;
    let left = false;
    heardIn(id).then(async (heard) => {
      const task = heard.length ? undefined : await taskFor(lesson.lv, lesson.id, chosen.number);
      if (!left) setAsked({ film: id, task, questions: questionsFor(seconds, heard, words, phrases, language) });
    });
    return () => {
      left = true;
    };
  }, [id]);
  if (!film) return null;
  const questions = asked?.film === id ? asked?.questions : undefined;
  const task = asked?.film === id ? asked?.task : undefined;
  const name = typeof lesson.t === "string" && lesson.t.length < 60 ? lesson.t : (lesson.title ?? "");
  return (
    <AppCard id="lvid" data-q={questions?.[0]?.kind} aria-label={texts.lesson} className="lvid mb-3.5 max-w-[860px]">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <h3 className="m-0 flex items-center gap-1.5 text-[17px] font-bold">
          <Video aria-hidden className="size-4.5" /> {texts.lesson}
        </h3>
        {films.length > 1 && (
          <div className="flex gap-1.5">
            {films.map(([id], number) => (
              <button
                key={id}
                type="button"
                data-lvn={number}
                aria-pressed={number === chosen.number}
                aria-label={`${texts.lesson} ${number + 1}`}
                className={appButton(number === chosen.number ? "navy" : "soft")}
                onClick={() => setChosen({ number, play: true })}
              >
                {number + 1}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="mt-1.5 mb-2.5 text-muted">{texts.guess}</p>
      {task && (
        <div data-watch="" className="mb-2.5 rounded-xl bg-[#fff8e1] p-3.5 text-ink">
          <p className="m-0">
            <b>{texts.watchTask}</b> {task[language]}
          </p>
          <details className="mt-1.5 text-[14px]">
            <summary className="cursor-pointer py-1 font-bold">{texts.checkAlone}</summary>
            <p className="mt-1 mb-0">{task.ck[language]}</p>
          </details>
        </div>
      )}
      <OneFilm
        key={film[0]}
        keeper={keeper}
        film={film}
        name={name || texts.lesson}
        play={chosen.play}
        questions={questions ?? []}
      />
    </AppCard>
  );
}

function OneFilm({
  keeper,
  film: [id, title, seconds],
  name,
  play,
  questions,
}: {
  keeper: LessonKeeper;
  film: LessonFilm;
  name: string;
  play: boolean;
  questions: Asked[];
}) {
  const texts = useTexts(FILM_TEXTS);
  const frame = useRef<HTMLIFrameElement>(null);
  const film = useFilmQuestions(
    frame,
    questions.map(({ second }) => second),
    keeper.stopSpeaking,
    afterFilm(questions),
  );
  const question = questions[film.at];
  const done = questions.length > 0 && !question;
  return (
    <div>
      <div aria-hidden className="mb-2.5 grid grid-cols-3 gap-2">
        {[1, 2, 3].map((picture) => (
          <img
            key={picture}
            src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hq${picture}.jpg`}
            alt=""
            width={480}
            height={270}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="aspect-video h-auto w-full rounded-xl bg-[#e6eaf0] object-cover"
          />
        ))}
      </div>
      <div className="overflow-hidden rounded-2xl bg-navy">
        <iframe
          ref={frame}
          title={title || name}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          src={`${PLAYER}/embed/${encodeURIComponent(id)}?${play ? "autoplay=1&" : ""}rel=0&playsinline=1&iv_load_policy=3&cc_load_policy=1&cc_lang_pref=de&hl=de&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${fullScreenOption()}`}
          className="block aspect-video w-full border-0"
        />
        {film.isMissing && <FilmMissing />}
        <div className="lv-q" data-n={film.at}>
          {film.open && question && (
            <FilmQuestion
              key={film.at}
              film={film}
              count={questions.length}
              {...(question.options ? { options: question.options } : {})}
              onAnswer={(option) => ({ right: !!option.right })}
              below={
                !afterFilm(questions) && (
                  <DoubtQuestion
                    film={id}
                    second={question.second}
                    note={question.german ?? question.options?.map(({ text }) => text).join(" / ") ?? ""}
                  />
                )
              }
            >
              <Question keeper={keeper} question={question} />
            </FilmQuestion>
          )}
          {done && <FilmDone>{texts.lessonDone}</FilmDone>}
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <b lang="de" dir="auto" className="de font-latin">
          {title || name}
        </b>
        <span className="text-[14px] text-muted">
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")} ·{" "}
          <span data-lvw="">
            {questions.length > 0 && (afterFilm(questions) ? texts.after : texts.stops)(questions.length)}
          </span>
        </span>
        {!done && !film.isMissing && (
          <span className="ms-auto">
            <AppButton variant="navy" data-now="" onClick={film.ask}>
              {texts.askNow}
            </AppButton>
          </span>
        )}
      </div>
    </div>
  );
}

function Question({ keeper, question: { kind, german = "" } }: { keeper: LessonKeeper; question: Asked }) {
  const texts = useTexts(FILM_TEXTS);
  const asked = {
    sentence: texts.whichSentence,
    gap: texts.whichGap,
    word: texts.whichWord,
    meaning: texts.meaning,
    say: texts.sayOne,
  };
  return (
    <>
      <p className="mt-0 mb-2.5 font-bold">{asked[kind]}</p>
      {german && (
        <p lang="de" dir="ltr" className="de mt-0 mb-2.5 font-latin text-[1.2em] font-bold">
          {kind !== "gap" && (
            <button
              type="button"
              aria-label={`${texts.listen}: ${german}`}
              onClick={() => keeper.say(german.replace(/…/g, ""), 0.85)}
              className="me-1.5 inline-grid size-9 cursor-pointer place-items-center rounded-full border-0 bg-white align-middle text-navy hover:bg-gold"
            >
              <Volume2 aria-hidden className="size-4.5" />
            </button>
          )}
          {german}
        </p>
      )}
    </>
  );
}
