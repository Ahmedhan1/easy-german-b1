import { type ReactNode, useEffect, useRef, useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import { useStore } from "../store";
import { playSound, setHeat, speakWord, startMusic, stopMusic } from "./kurier-sounds";
import { BIKES, progress, type RideResult } from "./progress";
import { Ride, type RideEvent } from "./ride";
import { StreetView } from "./street-view";
import { KURIER_TEXTS } from "./texts";
import { ARTICLES, COLOURS, type District, meaningOf, type Noun } from "./words";

const MAX_FRAME_S = 0.05;
const NOTE_MS = 1300;
const SWIPE_PX = 28;
const EVERY_COMBO = 3;

interface Note {
  id: number;
  mood: "ok" | "bad";
  text: ReactNode;
}

export function RidePage({
  index,
  district,
  onEnd,
  onQuit,
}: {
  index: number;
  district: District;
  onEnd: (result: RideResult) => void;
  onQuit: () => void;
}) {
  const texts = useTexts(KURIER_TEXTS);
  const { language } = useLanguage();
  const { trans, bike } = useStore(progress);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ride, setRide] = useState<Ride>();
  const [isPaused, setIsPaused] = useState(false);
  const [note, setNote] = useState<Note>();
  const [, redraw] = useState(0);
  const swipeFrom = useRef<number>(undefined);

  useEffect(() => {
    if (!canvas.current) return;
    let frame = 0;
    let last: number | undefined;
    let notes = 0;
    let end: ReturnType<typeof setTimeout> | undefined;
    const say = (mood: Note["mood"], text: ReactNode) => setNote({ id: ++notes, mood, text });
    const next = new Ride(index, district.words, (event) => {
      react(event);
      redraw((count) => count + 1);
    });
    const view = new StreetView(canvas.current, next, {
      sky: district.sky,
      bike: (BIKES.find(({ id }) => id === bike) ?? BIKES[0]).colour,
      getReady: texts.ready,
    });
    function react(event: RideEvent) {
      switch (event.is) {
        case "right": {
          const { word, factor, combo } = event;
          playSound(combo % EVERY_COMBO === 0 ? "combo" : "ok");
          setHeat(factor);
          view.flash(COLOURS[word.article]);
          view.burst(ARTICLES.indexOf(word.article), COLOURS[word.article]);
          say(
            "ok",
            <>
              <b>{texts.right}</b> <WithArticle word={word} /> {factor > 1 && <em dir="ltr">×{factor}</em>}
            </>,
          );
          return speakWord(word);
        }
        case "wrong":
          playSound("bad");
          setHeat(0);
          view.shake(14);
          view.flash("#000");
          say(
            "bad",
            <>
              {texts.wrong} <WithArticle word={event.word} />
            </>,
          );
          return speakWord(event.word);
        case "cone":
          playSound("cone");
          view.shake(10);
          view.flash("#F97316", 0.3);
          return say("bad", "⚠️");
        case "bottle":
          playSound("bottle");
          return view.burst(event.lane, "#A7F3D0");
        case "end":
          stopMusic();
          playSound(event.isWon ? "win" : "lose");
          end = setTimeout(() => onEnd(next.result), event.isWon ? 900 : 1200);
          return;
        default:
          playSound(event.is);
      }
    }
    function drive(now: number) {
      frame = requestAnimationFrame(drive);
      const seconds = last === undefined ? 0 : Math.min(MAX_FRAME_S, (now - last) / 1000);
      last = now;
      if (next.isPaused) return;
      next.step(seconds);
      view.step(seconds);
      view.draw();
    }
    const pause = () => {
      if (next.isOver) return;
      next.isPaused = true;
      stopMusic();
      setIsPaused(true);
    };
    const onKey = (event: KeyboardEvent) => {
      if (next.isOver) return;
      const { key } = event;
      if (key === "ArrowLeft" || key === "a") next.move(next.lane - 1);
      else if (key === "ArrowRight" || key === "d") next.move(next.lane + 1);
      else if (/^[123]$/.test(key)) next.move(Number(key) - 1);
      else if (key === "Escape" || key === "p") pause();
      else return;
      event.preventDefault();
    };
    const onHidden = () => document.hidden && pause();
    const onResize = () => view.resize();
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onHidden);
    setRide(next);
    startMusic();
    frame = requestAnimationFrame(drive);
    // tests/kurier_play.js looks at the street through this, like a player does
    Object.assign(window, { __kurier: { state: () => describe(next) } });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(end);
      stopMusic();
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);

  function setPaused(paused: boolean) {
    if (!ride || ride.isOver) return;
    ride.isPaused = paused;
    setIsPaused(paused);
    if (paused) stopMusic();
    else startMusic();
  }
  function endSwipe(event: React.PointerEvent) {
    const from = swipeFrom.current;
    swipeFrom.current = undefined;
    if (from === undefined || !ride) return;
    const way = event.clientX - from;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const toRight = Math.abs(way) > SWIPE_PX ? way > 0 : event.clientX >= left + width / 2;
    ride.move(ride.lane + (toRight ? 1 : -1));
  }
  const word = ride?.word;
  const [a, b] = district.sky;
  return (
    <div className="kgame" id="kg" style={{ "--a": a, "--b": b }}>
      <div className="khud">
        <button type="button" className="kib" id="kpause" aria-label={texts.pause} onClick={() => setPaused(true)}>
          ❚❚
        </button>
        <div className="kh" id="khearts" role="img" aria-label={`${texts.hearts}: ${ride?.hearts ?? 0}`}>
          {[1, 2, 3].map((heart) => (
            <i key={heart} className={heart <= (ride?.hearts ?? 0) ? "on" : ""}>
              ♥
            </i>
          ))}
        </div>
        <div className="kh">
          <small>{texts.score}</small>
          <b id="kscore" dir="ltr">
            {ride?.score}
          </b>
        </div>
        <div className="kh">
          <small>🍾</small>
          <b id="kbot" dir="ltr">
            {ride?.bottles}
          </b>
        </div>
        <div className="kh">
          <small id="kleft">
            {ride && ride.words.length - ride.at} {texts.left}
          </small>
        </div>
      </div>
      <div className="kparcel" aria-live="polite">
        <span className="kpw" dir="ltr" id="kword">
          {word?.noun}
        </span>
        <small id="ktr">{word && trans && meaningOf(word, language)}</small>
      </div>
      <canvas
        id="kc"
        ref={canvas}
        role="img"
        aria-label={texts.title}
        onPointerDown={(event) => {
          swipeFrom.current = event.clientX;
        }}
        onPointerUp={endSwipe}
      />
      <Message key={note?.id} note={note} />
      {/* biome-ignore lint/a11y/useSemanticElements: buttons, not fields of a form */}
      <div className="kpad" role="group">
        {ARTICLES.map((article, lane) => (
          <button
            key={article}
            type="button"
            className="klane"
            data-lane={lane}
            style={{ "--c": COLOURS[article] }}
            dir="ltr"
            onClick={() => ride?.move(lane)}
          >
            {article}
          </button>
        ))}
      </div>
      <div className="kover" id="kover" hidden={!isPaused}>
        {isPaused && <PauseMenu onResume={() => setPaused(false)} onQuit={onQuit} />}
      </div>
    </div>
  );
}

const describe = (ride: Ride) => ({
  screen: ride.isOver ? "end" : ride.isPaused ? "pause" : ride.countdown > 0 ? "ready" : "ride",
  k: ride.at,
  word: ride.word && [ride.word.article, ride.word.noun],
  lane: ride.lane,
  gate: ride.things.find(({ kind, isPassed }) => kind === "gate" && !isPassed)?.z ?? null,
  hearts: ride.hearts,
  extras: ride.things.flatMap((thing) =>
    thing.kind === "gate" || thing.isPassed ? [] : [{ t: thing.kind, lane: thing.lane, z: thing.z }],
  ),
});

const WithArticle = ({ word: { article, noun } }: { word: Noun }) => (
  <span dir="ltr">
    <b style={{ color: COLOURS[article] }}>{article}</b> {noun}
  </span>
);

function Message({ note }: { note: Note | undefined }) {
  const [isShown, setIsShown] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsShown(false), NOTE_MS);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className={`kmsg${note && isShown ? ` show ${note.mood}` : ""}`} id="kmsg" aria-live="assertive">
      {note?.text}
    </div>
  );
}

function PauseMenu({ onResume, onQuit }: { onResume: () => void; onQuit: () => void }) {
  const texts = useTexts(KURIER_TEXTS);
  const values = useStore(progress);
  const tick = (id: string, name: "sound" | "music" | "trans", label: string) => (
    <label>
      <input
        id={id}
        type="checkbox"
        checked={values[name]}
        onChange={(event) => progress.set({ [name]: event.currentTarget.checked })}
      />{" "}
      {label}
    </label>
  );
  return (
    <div className="kbox">
      <h2>{texts.pause}</h2>
      {tick("ksnd", "sound", texts.sound)}
      {tick("kmus", "music", texts.music)}
      {tick("ktrn", "trans", texts.translation)}
      <div className="kact">
        {/* biome-ignore lint/a11y/noAutofocus: the menu covers the game */}
        <button type="button" className="kbtn big" id="kres" autoFocus onClick={onResume}>
          {texts.resume}
        </button>
        <button type="button" className="kbtn ghost" id="kquit" onClick={onQuit}>
          {texts.quit}
        </button>
      </div>
    </div>
  );
}
