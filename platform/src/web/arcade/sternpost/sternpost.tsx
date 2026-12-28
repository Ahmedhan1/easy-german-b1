import { type ReactNode, useEffect, useEffectEvent, useRef, useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import { read } from "../../lib/storage";
import { ArcadeOnly } from "../game-page";
import { Synth } from "../synth";
import { utcDay } from "../today";
import { Flight } from "./flight";
import { PORTS } from "./letters";
import {
  arrive,
  checkedLog,
  countStamps,
  fill,
  type Log,
  type Message,
  type Mode,
  messageOf,
  planTrip,
  pointsFor,
  shuffle,
  stampsOf,
  type Trip,
} from "./route";
import { Telegram } from "./telegram";
import { STAR_TEXTS } from "./texts";

const KEY = "dd.sternpost.1";
/** Colours that are earned with stamps. */
const PAINTS = [
  { stamps: 0, hue: 0 },
  { stamps: 1, hue: 180 },
  { stamps: 5, hue: 260 },
  { stamps: 10, hue: 90 },
  { stamps: 18, hue: 325 },
];
const ALL_STAMPS = 18;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

function store(log: Log): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(log));
    return true;
  } catch {
    return false;
  }
}

let synth: Synth | undefined;
function tone(frequency: number) {
  synth ??= new Synth();
  synth.tone(synth.output, frequency, "sine", { attack: 0.005, decay: 0.26, volume: 0.06 });
}

type View =
  | { at: "map" }
  | { at: "flight" }
  | { at: "gate"; choices: string[] }
  | { at: "answer"; isRight: boolean; points: number }
  | { at: "telegram" }
  | { at: "arrival" };

/** Star Mail: fly to a port, complete the messages on the way and put the last one together again. */
export function Sternpost() {
  const texts = useTexts(STAR_TEXTS);
  const [log, setLog] = useState(() => checkedLog(read<Partial<Log>>(() => localStorage, KEY)));
  const [isStored, setIsStored] = useState(true);
  const [view, setView] = useState<View>({ at: "map" });
  const [trip, setTrip] = useState<Trip>();
  const game = useRef<HTMLElement>(null);
  const isMap = view.at === "map";

  const keep = (next: Log) => {
    setLog(next);
    setIsStored(store(next));
  };
  const play = (frequency: number) => log.mute || tone(frequency);
  const go = (next: View) => {
    window.speechSynthesis?.cancel();
    setView(next);
  };
  useEffect(() => {
    game.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [view]);

  const message = trip && messageOf(trip.ids[Math.min(trip.at, trip.ids.length - 1)] ?? 0);
  const toGate = (of: Trip) => go({ at: "gate", choices: shuffle(messageOf(of.ids[of.at] ?? 0).choices, of.random) });
  function fly(next: Trip) {
    setTrip(next);
    if (calm.matches || next.mode === "review") toGate(next);
    else go({ at: "flight" });
  }
  const start = (mode: Mode) => fly(planTrip(mode, log.errors));
  function finish(at: Trip) {
    setTrip(at);
    keep(arrive(log, at));
    go({ at: "arrival" });
  }
  function answer(choice: string, isHelped: boolean) {
    if (!trip || !message) return;
    const isRight = choice === message.answer;
    const combo = isRight ? trip.combo + 1 : 0;
    const points = isRight ? pointsFor(combo, isHelped) : 0;
    setTrip({ ...trip, combo, points: trip.points + points, right: trip.right + Number(isRight) });
    const errors = log.errors.filter((id) => id !== message.id);
    keep({ ...log, errors: isRight && !isHelped ? errors : [...errors, message.id] });
    play(isRight ? 680 : 165);
    go({ at: "answer", isRight, points });
  }
  function goOn() {
    if (!trip) return;
    const next = { ...trip, at: trip.at + 1 };
    if (next.at < next.ids.length) return fly(next);
    setTrip(next);
    if (next.mode === "review") finish(next);
    else go({ at: "telegram" });
  }

  const status = trip && message && (
    <div className="hud">
      <button type="button" data-act="home" onClick={() => go({ at: "map" })}>
        ‹ {texts.map}
      </button>
      <b>
        <PortName port={message.port} /> · {Math.min(trip.at + 1, trip.ids.length)}/{trip.ids.length}
      </b>
      <strong id="score" dir="ltr">
        ★ {trip.points}
        {"\u3000"}✓{trip.combo}
      </strong>
    </div>
  );
  return (
    <div data-zone={isMap ? 0 : message?.port} style={{ "--paint": `${PAINTS[log.paint]?.hue ?? 0}deg` }}>
      <header>
        <a href="/arcade/">‹ Arcade</a>
        <strong lang="de">✦ Sternpost</strong>
        <button
          type="button"
          id="sound"
          aria-pressed={!log.mute}
          onClick={() => {
            if (log.mute) tone(600);
            else window.speechSynthesis?.cancel();
            keep({ ...log, mute: !log.mute });
          }}
        >
          {texts.sound} {log.mute ? "−" : "+"}
        </button>
      </header>
      <main id="game" ref={game} tabIndex={-1} aria-live="polite">
        <ArcadeOnly>
          {isMap && (
            <StarMap log={log} isStored={isStored} onStart={start}>
              <PaintShop
                log={log}
                onPaint={(paint) => {
                  play(520);
                  keep({ ...log, paint });
                }}
              />
            </StarMap>
          )}
          {view.at === "flight" && trip && message && (
            <Flight
              key={trip.at}
              trip={trip}
              port={message.port}
              status={status}
              onHit={(isStar) => {
                play(isStar ? 820 : 135);
                setTrip({
                  ...trip,
                  points: Math.max(0, trip.points + (isStar ? 2 : -2)),
                  stars: trip.stars + Number(isStar),
                });
              }}
              onArrive={() => toGate(trip)}
            >
              <Sentence message={message} />
            </Flight>
          )}
          {view.at === "gate" && message && (
            <Gate key={message.id} message={message} choices={view.choices} status={status} onAnswer={answer} />
          )}
          {view.at === "answer" && message && <Feedback {...view} message={message} status={status} onNext={goOn} />}
          {view.at === "telegram" && trip && (
            <Telegram
              trip={trip}
              onHome={() => go({ at: "map" })}
              onWrong={() => play(180)}
              onDone={(bonus) => {
                if (bonus) play(920);
                finish({ ...trip, isDecoded: bonus > 0, points: trip.points + bonus });
              }}
            />
          )}
          {view.at === "arrival" && trip && message && (
            <Arrival
              trip={trip}
              log={log}
              onStart={start}
              onAgain={() => start(trip.mode === "review" ? { to: message.port } : trip.mode)}
              onHome={() => go({ at: "map" })}
            />
          )}
        </ArcadeOnly>
      </main>
    </div>
  );
}

export const Ship = () => <img className="ship" src="/arcade/sternpost/ship.svg" alt="" />;

function PortName({ port }: { port: number }) {
  const { language } = useLanguage();
  return PORTS[port]?.name[language];
}
/** On the German site there is no translation. */
export function useMeaning() {
  const { language } = useLanguage();
  return ({ meaning }: Message) => (language === "de" ? "" : meaning[language]);
}
function Sentence({ message, answer }: { message: Message; answer?: string }) {
  const meaning = useMeaning();
  const [before, after = ""] = fill(message.gap, "|").split("|");
  return (
    <>
      <h1 lang="de" dir="ltr">
        {before}
        <mark>{answer ?? "…"}</mark>
        {after}
      </h1>
      <p>{meaning(message)}</p>
    </>
  );
}
const Stamps = ({ medals }: { medals: number | undefined }) =>
  stampsOf(medals)
    .map((isEarned) => (isEarned ? "★" : "☆"))
    .join("");

function ReviewButton({ log, isGold, onStart }: { log: Log; isGold?: boolean; onStart: (mode: Mode) => void }) {
  const texts = useTexts(STAR_TEXTS);
  return (
    log.errors.length > 0 && (
      <button type="button" className={isGold ? "gold" : ""} data-act="review" onClick={() => onStart("review")}>
        {texts.review} · {log.errors.length}
      </button>
    )
  );
}

function StarMap({
  log,
  isStored,
  onStart,
  children,
}: {
  log: Log;
  isStored: boolean;
  onStart: (mode: Mode) => void;
  children: ReactNode;
}) {
  const texts = useTexts(STAR_TEXTS);
  return (
    <>
      <section className="poster">
        <div>
          <b dir="ltr">DABEI ARCADE{"\u3000/\u3000"}A1 – B2</b>
          <h1>{texts.title}</h1>
          <p>{texts.guide}</p>
          <button type="button" className="gold" data-act="daily" onClick={() => onStart("daily")}>
            ✦ {texts.daily} · {log.best[utcDay()] ?? 0}
          </button>{" "}
          <ReviewButton log={log} onStart={onStart} />
        </div>
        <Ship />
      </section>
      <div className="ports">
        {PORTS.map(({ level, rule }, port) => (
          <button
            key={rule}
            type="button"
            className="port"
            data-act={`port${port}`}
            onClick={() => onStart({ to: port })}
          >
            <small>
              {level}
              {"\u3000 /\u3000"}0{port + 1}
            </small>
            <strong>
              <PortName port={port} />
            </strong>
            <span dir="ltr">
              {rule.split(" · ")[0]}
              <br />
              <Stamps medals={log.medals[port]} /> · {log.best[port] ?? 0}
            </span>
          </button>
        ))}
      </div>
      {children}
      <p>{isStored ? texts.records : texts.noStorage}</p>
    </>
  );
}

function PaintShop({ log, onPaint }: { log: Log; onPaint: (paint: number) => void }) {
  const texts = useTexts(STAR_TEXTS);
  const stamps = countStamps(log);
  return (
    <section id="paint">
      <b>
        {texts.colours} · ★ {stamps}/{ALL_STAMPS}
      </b>
      {PAINTS.map((paint, i) => {
        const isLocked = stamps < paint.stamps;
        return (
          <button
            key={paint.hue}
            type="button"
            style={{ "--hue": `${paint.hue}deg` }}
            data-act={`paint${i}`}
            aria-pressed={i === log.paint}
            disabled={isLocked}
            onClick={() => onPaint(i)}
          >
            {texts.paints[i]} {isLocked && `★ ${paint.stamps}`}
          </button>
        );
      })}
    </section>
  );
}

function Gate({
  message,
  choices,
  status,
  onAnswer,
}: {
  message: Message;
  choices: string[];
  status: ReactNode;
  onAnswer: (choice: string, isHelped: boolean) => void;
}) {
  const texts = useTexts(STAR_TEXTS);
  const [isHelped, setIsHelped] = useState(false);
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    const choice = /^[123]$/.test(event.key) && choices[Number(event.key) - 1];
    if (!choice) return;
    event.preventDefault();
    onAnswer(choice, isHelped);
  });
  useEffect(() => {
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      {status}
      <section className="gate" dir="ltr">
        <div className="cloud">
          <Ship />
        </div>
        <div className="answers" dir="ltr">
          {choices.map((choice, i) => (
            <button key={choice} type="button" data-act={`pick${i}`} onClick={() => onAnswer(choice, isHelped)}>
              <small>{i + 1}</small> <b lang="de">{choice}</b>
            </button>
          ))}
        </div>
      </section>
      <section className="panel">
        <Sentence message={message} />
        <button type="button" data-act="hint" onClick={() => setIsHelped(true)}>
          {texts.hint}
        </button>
        <p id="rule" lang="de" dir="ltr">
          {isHelped && `${PORTS[message.port]?.rule} · ${message.answer[0]}…`}
        </p>
      </section>
    </>
  );
}

function Feedback({
  isRight,
  points,
  message,
  status,
  onNext,
}: {
  isRight: boolean;
  points: number;
  message: Message;
  status: ReactNode;
  onNext: () => void;
}) {
  const texts = useTexts(STAR_TEXTS);
  const [hasNoVoice, setHasNoVoice] = useState(false);
  function speak() {
    speechSynthesis.cancel();
    const line = new SpeechSynthesisUtterance(message.line);
    line.lang = "de-DE";
    line.rate = 0.87;
    line.onerror = ({ error }) => setHasNoVoice(error !== "canceled" && error !== "interrupted");
    speechSynthesis.speak(line);
  }
  return (
    <>
      {status}
      <section className="gate dock">
        <Ship />
        <b>{isRight ? `✓ +${points}` : `↻ ${texts.saved}`}</b>
      </section>
      <section className="panel">
        <Sentence message={message} answer={message.answer} />
        <p dir="ltr" lang="de">
          {PORTS[message.port]?.rule}
        </p>
        {"speechSynthesis" in window && (
          <button type="button" data-act="hear" onClick={speak}>
            ▷ {texts.listen}
          </button>
        )}
        <button type="button" className="gold" data-act="next" onClick={onNext}>
          {texts.next} ›
        </button>
        <small id="audio">{hasNoVoice && texts.noVoice}</small>
      </section>
    </>
  );
}

function Arrival({
  trip: { mode, points, right, stars, ids, record },
  log,
  onStart,
  onAgain,
  onHome,
}: {
  trip: Trip;
  log: Log;
  onStart: (mode: Mode) => void;
  onAgain: () => void;
  onHome: () => void;
}) {
  const texts = useTexts(STAR_TEXTS);
  const meaning = useMeaning();
  return (
    <>
      <section className="poster">
        <div>
          <b>{texts.delivered}</b>
          <h1>★ {points}</h1>
          {typeof mode === "object" && (
            <>
              <strong dir="ltr">
                <Stamps medals={log.medals[record ?? ""]} />
              </strong>
              <p>{texts.stamps}</p>
            </>
          )}
          <p>
            ✓ {right}/{ids.length}
            {"\u3000"}✦ {stars}
          </p>
          <ReviewButton log={log} isGold onStart={onStart} />{" "}
          <button type="button" data-act="again" onClick={onAgain}>
            {texts.again}
          </button>{" "}
          <button type="button" data-act="home" onClick={onHome}>
            {texts.map}
          </button>
        </div>
        <Ship />
      </section>
      <section className="panel">
        {ids.map(messageOf).map((message) => (
          <p key={message.id}>
            <b lang="de" dir="ltr">
              {message.line}
            </b>
            <br />
            {meaning(message)}
          </p>
        ))}
      </section>
    </>
  );
}
