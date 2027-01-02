import { Clapperboard, Eye, Lock, Play, Star, Volume2 } from "lucide-react";
import { type ReactNode, type RefObject, useRef, useState } from "react";
import { AppButton, AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { AT_ONCE, levelsOf, PLAYER, partsOf, playlistAddress } from "./film-address";
import { command, fullScreenOption, listen, useFilmQuestions } from "./film-player";
import { FilmDone, FilmMissing, FilmQuestion, type Verdict } from "./film-question";
import type { Checked, Explained, LessonKeeper, LessonPlace, Word } from "./lessons";
import { BackTo, GoTo, LevelBar, PictureCard } from "./parts";
import { SaveWords } from "./practice-parts";
import { Quiz, type QuizHandle } from "./quiz";
import { FILM_TEXTS } from "./texts-films";
import { PRACTICE_TEXTS } from "./texts-practice";

export interface Film {
  id: string;
  /** The series it belongs to. */
  s: string;
  lv: string;
  /** Its address; missing while the subscription does not open it. */
  yt?: string;
  t: string;
  len: string;
  words?: Word[];
  task?: Explained;
  /** The seconds at which it stops, one for each question. */
  at?: number[];
  q?: [question: string, options: string[], right?: number, why?: Explained][];
  kx?: unknown;
  quiz_version?: string;
}

interface Playlist {
  id: string;
  lv: string;
  /** "B2–C1": it belongs to both levels. */
  range?: string;
  t: string;
  x: Explained;
  img: string;
  /** Its videos; older entries have the address of a list or of one long video. */
  vids?: string[];
  pl?: string;
  yt?: string;
}

interface FilmContents {
  how: Explained;
  series: { id: string; name: string; kind: Explained; x: Explained }[];
  items: Film[];
  playlists?: Playlist[];
}

interface LoadedFilms extends FilmContents {
  /** Empty for all levels. */
  level: string;
  film?: Film;
  playlist?: Playlist;
}

export async function loadFilms(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedFilms> {
  await keeper.ready();
  const contents = await keeper.contents<FilmContents>("fun");
  const level = keeper.levels().some(({ name, open }) => open && name === wantedLevel) ? (wantedLevel ?? "") : "";
  const film = contents.items.find((one) => one.id === id);
  const playlist = contents.playlists?.find((one) => one.id === id);
  return { ...contents, level, ...(film?.yt ? { film } : {}), ...(playlist ? { playlist } : {}) };
}

export function FilmsPage({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedFilms }) {
  if (loaded.playlist) return <PlaylistPage keeper={keeper} level={loaded.level} playlist={loaded.playlist} />;
  if (loaded.film) return <FilmPage keeper={keeper} loaded={loaded} film={loaded.film} />;
  return <FilmList keeper={keeper} loaded={loaded} />;
}

const GRID = "grid grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-3.5";

function FilmCard({
  to,
  picture,
  title,
  seen,
  tags,
  className = "",
  children,
}: {
  to: string[];
  picture: string | undefined;
  title: string;
  seen: boolean;
  tags: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  const texts = useTexts(PRACTICE_TEXTS);
  return (
    <PictureCard to={["fun", ...to]} className={`${className} [&:not([hidden])]:flex flex-col text-[16px]`}>
      {picture ? (
        <img
          src={`https://i.ytimg.com/vi/${encodeURIComponent(picture)}/mqdefault.jpg`}
          alt=""
          loading="lazy"
          className="block aspect-video w-full bg-[#111] object-cover"
        />
      ) : (
        <span className="grid aspect-video w-full place-items-center bg-navy text-white">
          <Lock aria-hidden className="size-8" />
        </span>
      )}
      <span className="block w-full px-3.5 py-3">
        <b className="block wrap-anywhere">
          <German>{title}</German>
        </b>
        <span className="mt-1.5 flex flex-wrap gap-1.5">
          {tags}
          {seen && (
            <span className="rounded-md bg-[#e8f7ee] px-2 py-0.5 text-[13px]/[1.6] font-semibold text-navy">
              ✓ <span className="sr-only">{texts.done}</span>
            </span>
          )}
        </span>
        {children}
      </span>
    </PictureCard>
  );
}

function FilmList({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedFilms }) {
  const { language } = useLanguage();
  const texts = useTexts(FILM_TEXTS);
  const practice = useTexts(PRACTICE_TEXTS);
  const more = useRef<HTMLHeadingElement>(null);
  const { level } = loaded;
  const mayOpen = keeper.levels().flatMap(({ name, open }) => (open ? [name] : []));
  const shown = level ? [level] : mayOpen;
  const films = loaded.items.filter((film) => shown.includes(film.lv));
  const playlists = (loaded.playlists ?? []).filter((playlist) =>
    levelsOf(playlist).some((name) => shown.includes(name)),
  );
  const say = (text: Explained | undefined) => text?.[language] ?? text?.en;
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      <p className="mt-0 mb-4 max-w-[68ch] text-[15px] text-muted">{texts.about}</p>
      <LevelBar keeper={keeper} level={level} view="fun" all={texts.all} />
      <AppCard className="mb-3.5">
        <b>{practice.howTo}:</b> {say(loaded.how)}
        {playlists.length > 0 && (
          <p className="mt-2.5 mb-0">
            <AppButton variant="navy" id="plJump" onClick={() => more.current?.scrollIntoView({ behavior: "smooth" })}>
              <Play aria-hidden className="size-4" /> {texts.playlists} ({playlists.length})
            </AppButton>
          </p>
        )}
      </AppCard>
      {loaded.series.map((series) => {
        const own = films.filter((film) => film.s === series.id);
        if (!own.length) return null;
        return (
          <section key={series.id}>
            <h3 className="mt-6 mb-1.5 flex flex-wrap items-center gap-1.5 text-[17px] font-bold">
              <Clapperboard aria-hidden className="size-4.5" /> <German>{series.name}</German>
              <span className="font-normal text-muted">· {say(series.kind)}</span>
            </h3>
            <p className="mt-0 mb-3 text-muted">{say(series.x)}</p>
            <div className={GRID}>
              {own.map((film) => (
                <FilmCard
                  key={film.id}
                  to={[level, film.id]}
                  picture={film.yt}
                  title={film.t}
                  seen={keeper.best("fun", film.id) !== undefined}
                  tags={
                    <>
                      <Pill>{film.lv}</Pill>
                      <Pill>{film.len}</Pill>
                    </>
                  }
                />
              ))}
            </div>
          </section>
        );
      })}
      {playlists.length > 0 && (
        <section>
          <h3 ref={more} id="plH" className="mt-6 mb-1.5 flex scroll-mt-20 items-center gap-1.5 text-[17px] font-bold">
            <Play aria-hidden className="size-4.5" /> {texts.playlists}
          </h3>
          <p className="mt-0 mb-3 text-muted">{texts.playlistsAbout}</p>
          <div className={GRID}>
            {playlists.map((playlist) => (
              <FilmCard
                key={playlist.id}
                className="pl"
                to={[level, playlist.id]}
                picture={playlist.img}
                title={playlist.t}
                seen={keeper.best("fun", playlist.id) !== undefined}
                tags={
                  <>
                    <Pill>{playlist.range ?? playlist.lv}</Pill>
                    <Pill>
                      {playlist.vids ? texts.videos(playlist.vids.length) : playlist.pl ? texts.playlist : "1h"}
                    </Pill>
                  </>
                }
              >
                <span className="mt-1.5 block text-[14px] text-muted">{say(playlist.x)}</span>
              </FilmCard>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

/** YouTube's player, with a choice of subtitles. */
function Player({
  frame,
  address,
  title,
  children,
}: {
  frame: RefObject<HTMLIFrameElement | null>;
  address: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <>
      <div className="overflow-hidden rounded-2xl bg-navy">
        <iframe
          ref={frame}
          id="ytF"
          title={title}
          src={`${address}${address.includes("?") ? "&" : "?"}rel=0&playsinline=1&cc_load_policy=1&cc_lang_pref=de&hl=de&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${children ? fullScreenOption() : ""}`}
          allow="encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="ytbox rounded-none"
        />
        {children}
      </div>
      <Subtitles frame={frame} />
    </>
  );
}

const SUBTITLES = [
  ["de", "Deutsch"],
  ["ar", "عربي"],
  ["en", "English"],
] as const;

function Subtitles({ frame }: { frame: RefObject<HTMLIFrameElement | null> }) {
  const texts = useTexts(FILM_TEXTS);
  const [chosen, setChosen] = useState("de");
  const sending = useRef(0);
  // YouTube translates the German subtitles. It takes the choice only once its subtitles are loaded, after the film has
  // started, so it is told several times
  function choose(code: string) {
    setChosen(code);
    const tell = () => {
      if (!frame.current?.isConnected) return clearInterval(sending.current);
      if (code === "off") return command(frame.current, "unloadModule", ["captions"]);
      command(frame.current, "loadModule", ["captions"]);
      const track = { languageCode: "de", ...(code === "de" ? {} : { translationLanguage: { languageCode: code } }) };
      command(frame.current, "setOption", ["captions", "track", track]);
    };
    clearInterval(sending.current);
    listen(frame.current);
    tell();
    const started = Date.now();
    sending.current = window.setInterval(() => {
      tell();
      if (Date.now() - started > 11_000) clearInterval(sending.current);
    }, 1200);
  }
  return (
    <>
      <fieldset className="mx-0 mt-2 mb-0.5 flex flex-wrap items-center gap-1.5 border-0 p-0 text-[14px]">
        <legend className="float-start me-1.5 p-0 font-bold">{texts.subtitles}:</legend>
        {[...SUBTITLES, ["off", texts.noSubtitles] as const].map(([code, name]) => (
          <button
            key={code}
            type="button"
            data-cc={code}
            lang={code === "off" ? undefined : code}
            aria-pressed={chosen === code}
            onClick={() => choose(code)}
            className={chosen === code ? `gold ${appButton("gold")}` : `soft ${appButton("soft")}`}
          >
            {name}
          </button>
        ))}
      </fieldset>
      <p className="mt-0.5 mb-2 text-[14px] text-muted">{texts.subtitlesTip}</p>
    </>
  );
}

function PlaylistPage({ keeper, level, playlist }: { keeper: LessonKeeper; level: string; playlist: Playlist }) {
  const { language } = useLanguage();
  const texts = useTexts(FILM_TEXTS);
  const frame = useRef<HTMLIFrameElement>(null);
  const [part, setPart] = useState(0);
  const [seen, setSeen] = useState(() => keeper.best("fun", playlist.id) !== undefined);
  const parts = partsOf(playlist.vids ?? []);
  return (
    <>
      <ViewTitle action={<BackTo to={["fun", level]} />}>
        <German>{playlist.t}</German>
      </ViewTitle>
      <div className="max-w-[960px]">
        {/* a new frame for each part: changing its address would add a step to "back" */}
        <Player key={part} frame={frame} address={playlistAddress(playlist, part)} title={playlist.t} />
        {parts.length > 1 && (
          <div className="my-1 flex flex-wrap items-center gap-1.5 text-[14px]">
            <b>{texts.part}:</b>
            {parts.map((videos, number) => (
              <button
                key={videos[0]}
                type="button"
                dir="ltr"
                data-plpart={number}
                aria-pressed={number === part}
                onClick={() => setPart(number)}
                className={appButton(number === part ? "gold" : "soft")}
              >
                {number * AT_ONCE + 1}–{number * AT_ONCE + videos.length}
              </button>
            ))}
          </div>
        )}
        <p>
          <Pill>{playlist.range ?? playlist.lv}</Pill>
        </p>
        <AppCard>
          <p className="mt-0">{playlist.x[language] ?? playlist.x.en}</p>
          <p className="mt-0">{texts.tip}</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              id="plOk"
              className={seen ? `soft ${appButton("soft")}` : `gold ${appButton("gold")}`}
              onClick={() => {
                keeper.mark("fun", playlist.id, 1);
                setSeen(true);
              }}
            >
              ✓ {texts.watchedToday}
            </button>
            <GoTo to={["words", level]} variant="soft">
              <Star aria-hidden className="size-4" /> {texts.words}
            </GoTo>
          </div>
        </AppCard>
      </div>
    </>
  );
}

/** The server marks a single answer, as long as the lesson is not passed. */
async function askServer(place: LessonPlace, question: number, option: string, language: string): Promise<Verdict> {
  const answer = await fetch("/api/me/course/check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...place, one: question, a: option, lang: language }),
  })
    .then((response) => response.json() as Promise<Pick<Checked, "ok"> & { right?: boolean; x?: Explained }>)
    .catch(() => null);
  if (!answer?.ok) return "unmarked";
  return { right: !!answer.right, why: answer.x?.[language as keyof Explained] ?? answer.x?.en };
}

/** Questions in one second after the other: they are asked when the film is over. */
const afterFilm = (stops: number[]) => stops.length > 1 && (stops.at(-1) ?? 0) - (stops[0] ?? 0) === stops.length - 1;

function FilmPage({ keeper, loaded, film }: { keeper: LessonKeeper; loaded: LoadedFilms; film: Film }) {
  const { language } = useLanguage();
  const texts = useTexts(FILM_TEXTS);
  const practice = useTexts(PRACTICE_TEXTS);
  const frame = useRef<HTMLIFrameElement>(null);
  const quiz = useRef<QuizHandle>(null);
  const { level } = loaded;
  const words = film.words ?? [];
  const [content] = useState(() => {
    const questions = (film.q ?? []).map(([q, o, a, x]) => ({ t: "mc" as const, q, o, a, x }));
    return {
      questions,
      stops: film.at ?? [],
      options: questions.map(({ o }) =>
        keeper.shuffled(o, `${film.id}v${o.join()}`).map(([text]) => ({ text, german: true })),
      ),
      place: { k: "fun" as const, lv: film.lv, id: film.id, version: film.quiz_version },
    };
  });
  const asking = useFilmQuestions(frame, content.stops, keeper.stopSpeaking);
  const { questions, stops } = content;
  const open = questions[asking.at];

  async function mark(option: string): Promise<Verdict> {
    if (!open) return "unmarked";
    const verdict = film.kx
      ? await askServer(content.place, asking.at, option, language)
      : { right: option === open.o[open.a ?? -1], why: open.x?.[language] ?? open.x?.en };
    if (verdict !== "unmarked" && verdict.right) quiz.current?.choose(asking.at, option);
    return verdict;
  }

  return (
    <>
      <ViewTitle action={<BackTo to={["fun", level]} />}>
        <German>
          {loaded.series.find(({ id }) => id === film.s)?.name} · {film.t}
        </German>
      </ViewTitle>
      <div className="grid items-start gap-3.5 min-[901px]:grid-cols-2">
        <div>
          <Player frame={frame} address={`${PLAYER}/embed/${film.yt}`} title={film.t}>
            {asking.isMissing && <FilmMissing />}
            {stops.length > 0 && (
              <div id="vsQ" className="lv-q" data-n={asking.at}>
                {asking.open && open && (
                  <FilmQuestion
                    key={asking.at}
                    film={asking}
                    count={stops.length}
                    options={content.options[asking.at] ?? []}
                    onAnswer={({ text }) => mark(text)}
                  >
                    <p lang="de" dir="ltr" className="de mt-0 mb-2.5 font-latin text-[1.2em] font-bold">
                      {open.q}
                    </p>
                  </FilmQuestion>
                )}
                {asking.at >= stops.length && (
                  <FilmDone>
                    {texts.allDone}{" "}
                    <AppButton variant="gold" id="vsHand" onClick={() => quiz.current?.handIn()}>
                      {texts.handIn}
                    </AppButton>
                  </FilmDone>
                )}
              </div>
            )}
          </Player>
          {stops.length > 0 && (
            <div className="mt-2.5 mb-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <span className="text-muted">
                {afterFilm(stops) ? texts.after(stops.length) : texts.stops(stops.length)}
              </span>
              {asking.at < stops.length && !asking.isMissing && (
                <AppButton variant="navy" id="vsNow" onClick={asking.ask}>
                  {texts.askNow}
                </AppButton>
              )}
            </div>
          )}
          <AppCard>
            <CardTitle>
              <Eye aria-hidden className="size-4.5" /> {texts.whileWatching}
            </CardTitle>
            <p className="m-0">{film.task?.[language] ?? film.task?.en}</p>
            <p className="mt-2 mb-0 text-[14px] text-muted">
              <b>{texts.checkAlone}:</b> {texts.checkTask}
            </p>
          </AppCard>
        </div>
        <div>
          <AppCard className="mb-3.5">
            <CardTitle>{practice.keyWords}</CardTitle>
            <FilmWords keeper={keeper} words={words} />
          </AppCard>
          <h3 className="mt-0 mb-2 text-[17px] font-bold">{practice.questions}</h3>
          <Quiz
            ref={quiz}
            name={film.id}
            questions={questions}
            place={content.place}
            byServer={!!film.kx}
            keeper={keeper}
            onScore={() => keeper.mark("fun", film.id, 1)}
          />
        </div>
      </div>
    </>
  );
}

function FilmWords({ keeper, words }: { keeper: LessonKeeper; words: Word[] }) {
  const { language } = useLanguage();
  const texts = useTexts(FILM_TEXTS);
  const [saved, setSaved] = useState(() => words.map(([german]) => keeper.isSaved(german)));
  return (
    <>
      <SaveWords keeper={keeper} words={words} onSaved={() => setSaved(words.map(() => true))} />
      <div className="fwl">
        {words.map((word, number) => {
          const [german, arabic, english] = word;
          return (
            <div key={german}>
              <button
                type="button"
                aria-label={`${texts.listen}: ${german}`}
                onClick={() => keeper.say(german, 0.85)}
                className="grid size-10 flex-none cursor-pointer place-items-center rounded-[10px] border-0 bg-[#eef2fa] text-navy hover:bg-[#dfe6f4] max-[901px]:size-11"
              >
                <Volume2 aria-hidden className="size-4.5" />
              </button>
              <span>
                <b lang="de" dir="ltr" className="de font-latin">
                  {german}
                </b>
                <small>{language === "ar" ? arabic : english}</small>
              </span>
              <button
                type="button"
                data-svw=""
                aria-pressed={!!saved[number]}
                aria-label={`${texts.save}: ${german}`}
                onClick={() => {
                  const now = keeper.toggleWord(word);
                  setSaved(saved.map((before, other) => (other === number ? now : before)));
                }}
                className={appButton("soft")}
              >
                <span aria-hidden>{saved[number] ? "★" : "☆"}</span> {texts.save}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
