import { useEffect, useMemo, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { PLAYER } from "../lessons/film-address";
import { fullScreenOption, useFilmQuestions } from "../lessons/film-player";
import { FilmMissing } from "../lessons/film-question";
import { choicesFor, type KidsVideo, type KidsWord, mixedWords, secondsOf } from "./kids";
import {
  type CardState,
  EarButton,
  FOCUS,
  German,
  HEADING,
  KidButton,
  PictureChoice,
  Right,
  type StepProps,
  useLater,
} from "./parts";
import { KIDS_TEXTS } from "./texts";

/** The questions after a video. */
const QUESTIONS = 3;

const playerAddress = (id: string, autoplay: boolean) =>
  `${PLAYER}/embed/${encodeURIComponent(id)}?${autoplay ? "autoplay=1&" : ""}rel=0&playsinline=1&iv_load_policy=3&hl=de&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${fullScreenOption()}`;

/**
 * A video inside the lesson, then three questions about the words of the unit. It does not stop for them: nobody has
 * noted what is said or seen in it, and a question in the middle would seem to be about that.
 */
export function LessonVideo({
  unit,
  keeper,
  video: [id, , title, length],
  autoplay = false,
  onScore,
}: Pick<StepProps, "unit" | "keeper" | "onScore"> & { video: KidsVideo; autoplay?: boolean }) {
  const texts = useTexts(KIDS_TEXTS);
  const later = useLater();
  const frame = useRef<HTMLIFrameElement>(null);
  const question = useRef<HTMLDivElement>(null);
  const film = useFilmQuestions(
    frame,
    Array.from({ length: QUESTIONS }, () => secondsOf(length) - 1),
    keeper.stopSpeaking,
    true,
  );
  const { at, open } = film;
  const word = useMemo(() => mixedWords(keeper, unit.w, id)[at], [keeper, unit, id, at]);
  const choices = useMemo(
    () => (word ? choicesFor(keeper, unit.w, word, 3, id + at) : []),
    [keeper, unit, word, id, at],
  );
  const [right, setRight] = useState(0);
  const [missed, setMissed] = useState(false);
  const [tapped, setTapped] = useState<{ word: KidsWord; state: CardState }>();
  const [praised, setPraised] = useState<KidsWord>();

  const say = (rate: number) => word && keeper.sayParts([["G", word[0]]], rate);
  const ask = useRef(say);
  ask.current = say;
  useEffect(() => {
    if (!open || !word) return;
    question.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const timer = setTimeout(() => ask.current(0.8), 350);
    return () => clearTimeout(timer);
  }, [open, word]);

  function choose(chosen: KidsWord) {
    if (!word || tapped?.state === "right") return;
    if (chosen !== word) {
      setMissed(true);
      setTapped({ word: chosen, state: "wrong" });
      later(500, () => setTapped((now) => (now?.state === "wrong" ? undefined : now)));
      return say(0.7);
    }
    const score = right + (missed ? 0 : 1);
    setTapped({ word, state: "right" });
    setRight(score);
    say(0.9);
    later(1100, () => {
      setTapped(undefined);
      setMissed(false);
      setPraised(word);
      film.goOn();
      if (at + 1 === QUESTIONS) onScore(Math.max(40, (score / QUESTIONS) * 100));
    });
  }

  return (
    <div className="overflow-hidden rounded-[26px] bg-[#0f2440]">
      <div
        className="bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg)` }}
      >
        <iframe
          ref={frame}
          className="ytbox block aspect-video w-full border-0"
          loading="lazy"
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          src={playerAddress(id, autoplay)}
        />
      </div>
      {/* the margin keeps the answers above the menu bar of the phone */}
      <div ref={question} role="status" className="scroll-mb-24">
        {film.isMissing && <FilmMissing />}
        {open && word && (
          <div className="kq-ask grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-b-[22px] bg-[#fff8e1] p-4 max-[761px]:grid-cols-1 max-[761px]:gap-2.5 max-[761px]:p-3">
            <p className="col-span-full m-0 text-center text-[20px] font-extrabold">{texts.video.stop}</p>
            <EarButton onClick={() => say(0.7)} />
            <div className="grid max-w-[560px] grid-cols-3 gap-3 max-[761px]:gap-2">
              <PictureChoice
                choices={choices}
                right={word}
                mark="data-a"
                stateOf={(choice) => (choice === tapped?.word ? tapped.state : undefined)}
                onChoose={choose}
              />
            </div>
          </div>
        )}
        {!open && praised && (
          <p className="m-0 bg-[#e6f6ec] p-3 text-center text-[19px] font-extrabold text-[#14643a]">
            {texts.good} <German>{praised[0]}</German>{" "}
            {at === QUESTIONS && (
              <>
                ·{" "}
                <bdi dir="ltr">
                  {right} / {QUESTIONS}
                </bdi>{" "}
                ⭐
              </>
            )}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-4.5 py-3 text-white">
        <German className="text-[20px] font-bold">{title}</German>
        {at < QUESTIONS && (
          <KidButton size="small" data-now="" onClick={film.ask}>
            {texts.video.askNow}
          </KidButton>
        )}
      </div>
    </div>
  );
}

const SHOTS = ["1", "2", "3"];

/** Three pictures of the video: which one came first? */
function PictureOrder({ id, keeper }: { id: string } & Pick<StepProps, "keeper">) {
  const texts = useTexts(KIDS_TEXTS);
  const shots = useMemo(() => keeper.shuffled(SHOTS, `${id}o`).map(([shot]) => Number(shot)), [keeper, id]);
  const [found, setFound] = useState(0);
  const [misses, setMisses] = useState(0);
  const shown = misses > 2;
  const known = (shot: number) => shown || shot <= found;
  return (
    <>
      <h4 className={`mt-[22px]! mb-3! text-[20px] ${HEADING}`}>{texts.video.order}</h4>
      <div dir="ltr" className="grid grid-cols-3 gap-3">
        {shots.map((shot) => (
          <button
            key={shot}
            type="button"
            data-o={shot}
            aria-label={known(shot) ? String(shot) : "?"}
            disabled={known(shot)}
            onClick={() => (shot === found + 1 ? setFound(shot) : setMisses(misses + 1))}
            className={`relative cursor-pointer overflow-hidden rounded-[18px] border-3 border-solid border-kid-line bg-kid-sky p-0 ${FOCUS}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/mq${shot}.jpg`}
              alt=""
              width={320}
              height={180}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="block aspect-video h-auto w-full object-cover"
            />
            {known(shot) && (
              <b className="absolute top-1.5 left-1.5 grid size-[38px] place-items-center rounded-full bg-kid-leaf text-white">
                {shot}
              </b>
            )}
          </button>
        ))}
      </div>
      <p id="kdVo" role="status" className="mt-3 mb-0 text-center text-[20px] font-extrabold empty:hidden">
        {shown ? (
          texts.video.rightOrder
        ) : found === SHOTS.length ? (
          <Right>{texts.good}</Right>
        ) : (
          misses > 0 && texts.again
        )}
      </p>
    </>
  );
}

/** All videos of the unit; `start` is the one the child came for. */
export function VideoStep({ unit, keeper, onScore, start }: StepProps & { start?: number | undefined }) {
  const texts = useTexts(KIDS_TEXTS);
  const top = useRef<HTMLDivElement>(null);
  const [chosen, setChosen] = useState({ number: start ?? 0, autoplay: start !== undefined });
  const video = unit.v[chosen.number] ?? unit.v[0];
  if (!video) return null;
  const [id, , , , far] = video;
  return (
    <div ref={top} className="scroll-mt-[130px]">
      <LessonVideo key={id} unit={unit} keeper={keeper} video={video} autoplay={chosen.autoplay} onScore={onScore} />
      <h4 className={`mt-[22px]! mb-3! text-[20px] ${HEADING}`}>{texts.video.all}</h4>
      <nav
        aria-label={texts.video.all}
        className="grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-3.5 max-[761px]:grid-cols-2"
      >
        {unit.v.map(([address, , title], number) => (
          <button
            key={address}
            type="button"
            data-vn={number}
            aria-current={address === id ? "true" : undefined}
            onClick={() => {
              keeper.stopSpeaking();
              setChosen({ number, autoplay: true });
              top.current?.scrollIntoView({ block: "start" });
            }}
            className={`cursor-pointer overflow-hidden rounded-[20px] border-3 border-solid p-0 text-center text-kid-ink ${FOCUS} ${address === id ? "border-kid-sun bg-[#fff8e1]" : "border-kid-line bg-white"}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${encodeURIComponent(address)}/mqdefault.jpg`}
              alt=""
              width={320}
              height={180}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="block aspect-video h-auto w-full bg-kid-sky object-cover"
            />
            <German className="block p-2 text-[17px] leading-[1.25] font-bold">{title}</German>
          </button>
        ))}
      </nav>
      {far && <PictureOrder key={`order${id}`} id={id} keeper={keeper} />}
    </div>
  );
}
