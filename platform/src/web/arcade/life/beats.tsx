import { type ReactNode, useEffect, useEffectEvent, useRef, useState } from "react";
import { feedback } from "../effects";
import { GapTask } from "../quick-task";
import { useStore } from "../store";
import type { Translated } from "../story";
import { useStoryText } from "../use-story-text";
import {
  type DecideBeat,
  type DecisionCard,
  type ExploreBeat,
  holds,
  isAdvanced,
  progressIn,
  type Reply,
  type ShotBeat,
  type StoryLine,
  shortName,
  signed,
  type TalkBeat,
  type TimedBeat,
} from "./episode";
import type { Visit } from "./episode-story";
import { Meaning, NextButton, SpokenLine, useEpisode, useMoney, useShownMeaning } from "./life-context";
import { lifeSounds } from "./life-sounds";

export function Panel({ isWide = false, children }: { isWide?: boolean; children: ReactNode }) {
  return (
    <div className={`gpanel${isWide ? " wide" : ""}`} id="gpanel">
      {children}
    </div>
  );
}

/** Lines one after another. Without `onDone` the last one stays, and what follows appears below it. */
export function useLines(lines: readonly StoryLine[], onDone?: () => void, gap?: Visit["gap"]) {
  const { story, episode } = useEpisode();
  const [spoken] = useState(() => lines.filter(({ when }) => holds(when, story.status.value.life, episode.id)));
  const [at, setAt] = useState(0);
  const line = spoken[at];
  const isLast = at >= spoken.length - 1;
  useEffect(() => {
    if (line) story.speak(line.audio);
    else onDone?.();
  }, [line]);
  if (!line) return { view: null, isLast };
  const goOn = () => {
    story.silence();
    if (isLast) onDone?.();
    else setAt(at + 1);
  };
  const view =
    gap?.line === line ? (
      <GapTask
        key={at}
        gap={gap.gap}
        line={line}
        onReplay={() => story.speak(line.audio)}
        onAnswer={(isRight) => lifeSounds.play(isRight ? "ok" : "bad")}
        onDone={goOn}
      />
    ) : (
      <SpokenLine
        key={at}
        line={line}
        onNext={
          isLast && !onDone
            ? undefined
            : () => {
                lifeSounds.play("click");
                goOn();
              }
        }
      />
    );
  return { view, isLast };
}

export function Shot({ beat, gap }: { beat: ShotBeat; gap: Visit["gap"] }) {
  const { story } = useEpisode();
  const { view } = useLines(beat.lines, () => void story.advance("next"), gap);
  return <Panel>{view}</Panel>;
}

/** A place to look around in. The list is another way to the things in the picture. */
export function Explore({ beat }: { beat: ExploreBeat }) {
  const { story, life, episode, texts } = useEpisode();
  const { meaning } = useStoryText();
  const [task] = beat.lines;
  useEffect(() => story.speak(task.audio), []);
  const { seen } = progressIn(life, episode.id);
  const isSeen = (id: string) => seen.includes(`${beat.id}:${id}`);
  const found = seen.filter((thing) => thing.startsWith(`${beat.id}:`)).length;
  const isReady = found >= beat.need;
  return (
    <Panel>
      <div className="gline nar">
        <p className="gde" lang="de" dir="ltr">
          {task.de}
        </p>
        <ShownMeaning text={task} />
      </div>
      <p className="gcount" role="status">
        🔎 {texts.found(found, beat.spots.length)}
        {!isReady && ` · ${texts.need(beat.need)}`}
      </p>
      <details className="glist">
        <summary>{texts.things}</summary>
        {beat.spots.map((spot) => (
          <button
            key={spot.id}
            type="button"
            className="gopt sm"
            data-l={spot.id}
            onClick={async ({ currentTarget }) => {
              if (await story.look(spot)) feedback.find(currentTarget);
            }}
          >
            <span lang="de">{spot.de}</span> <small>{meaning(spot)}</small>
            {isSeen(spot.id) && " ✓"}
          </button>
        ))}
      </details>
      <div className="gctl">
        <span className="sp" />
        <NextButton
          label={texts.next}
          isReady={isReady}
          hasFocus={false}
          onNext={() => {
            lifeSounds.play("click");
            void story.advance("next");
          }}
        />
      </div>
    </Panel>
  );
}
export function ShownMeaning({ text }: { text: Translated }) {
  const meaning = useShownMeaning()(text);
  return meaning && <p className="gtr">{meaning}</p>;
}

/** The player says something and hears the answer; some questions leave the conversation open. */
export function Talk({ beat }: { beat: TalkBeat }) {
  const { story, life, episode, texts } = useEpisode();
  const { view, isLast } = useLines(beat.lines);
  const [said, setSaid] = useState<Reply>();
  const [isAskedAgain, setIsAskedAgain] = useState(false);
  if (said)
    return (
      <Answer
        key={said.id}
        lines={said.reply}
        onDone={() => {
          if (!said.keep) return story.goOn();
          setIsAskedAgain(true);
          setSaid(undefined);
        }}
      />
    );
  const alreadySaid = progressIn(life, episode.id).said[beat.id] ?? [];
  return (
    <Panel>
      {!isAskedAgain && view}
      {(isLast || isAskedAgain) && (
        // biome-ignore lint/a11y/useSemanticElements: answers, not fields of a form
        <div className="gopts" role="group" ref={focusFirst}>
          {beat.opts
            .filter((reply) => holds(reply.when, life, episode.id))
            .map((reply) => {
              const isLong = isAdvanced(life);
              const sentence = isLong ? reply.de_b : reply.de;
              const audio = (isLong && reply.audio_b) || reply.audio;
              return (
                <div key={reply.id} className="goptw">
                  <button
                    type="button"
                    className={`gopt${alreadySaid.includes(reply.id) ? " used" : ""}`}
                    data-o={reply.id}
                    onClick={async () => {
                      lifeSounds.play("click");
                      if (!(await story.act("say", reply.id))) return;
                      story.silence();
                      setSaid(reply);
                    }}
                  >
                    <span lang="de" dir="ltr">
                      {sentence}
                    </span>
                    <Meaning text={reply} />
                  </button>
                  {audio && (
                    <button
                      type="button"
                      className="ib sm"
                      data-m={audio}
                      aria-label={`${texts.listen}: ${sentence}`}
                      onClick={() => story.speak(audio)}
                    >
                      🔊
                    </button>
                  )}
                </div>
              );
            })}
        </div>
      )}
    </Panel>
  );
}
function Answer({ lines, onDone }: { lines: StoryLine[]; onDone: () => void }) {
  return <Panel>{useLines(lines, onDone).view}</Panel>;
}
/** The first answer gets the focus when the answers appear. */
export function focusFirst(box: HTMLElement | null) {
  box?.querySelector<HTMLElement>("button,input")?.focus({ preventScroll: true });
}

export function Decide({ beat }: { beat: DecideBeat }) {
  const { story, life, episode, picture, texts } = useEpisode();
  const { own, meaning } = useStoryText();
  const toMoney = useMoney();
  const showsMeaning = useShownMeaning();
  const { view, isLast } = useLines(beat.lines);
  const [picked, setPicked] = useState<DecisionCard>();

  /** What a choice costs and brings, before it is made. */
  function announced({ fx = {}, show = {}, plus }: DecisionCard): string[] {
    const relations = { ...fx.rel };
    if (plus && holds(plus.when, life, episode.id))
      for (const [person, value] of Object.entries(plus.fx.rel ?? {}))
        relations[person] = (relations[person] ?? 0) + value;
    const { money, energy, stress, confidence, time } = fx;
    return [
      time ? `⏱ +${time} ${texts.time}` : "⏱ 0",
      show.money ? `💶 −${show.money} T` : money && `💶 ${money > 0 ? "+" : "−"}${toMoney(Math.abs(money))}`,
      show.energy ? `⚡ ${show.energy}` : energy && `⚡ ${signed(energy)}`,
      stress && `☁ ${signed(stress)}`,
      show.confidence ? `★ ${show.confidence}` : confidence && `★ ${signed(confidence)}`,
      ...Object.entries(relations).map(([person, value]) => `♥ ${shortName(episode, person)} ${signed(value)}`),
    ].filter((change) => typeof change === "string");
  }
  return (
    <Panel isWide={isLast}>
      {view}
      {isLast && (
        <>
          <p className="gsmall gtrade">{texts.tradeoff}</p>
          <div className="gdec">
            {beat.opts.map((card) => {
              const isTooDear = Boolean(card.need && life && life.money < card.need.money);
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`gcard${card === picked ? " pick" : ""}`}
                  data-d={card.id}
                  disabled={isTooDear}
                  onClick={() => {
                    lifeSounds.play("click");
                    setPicked(card);
                  }}
                >
                  <span className="gcimg" style={{ backgroundImage: `url('${picture(card.img)}')` }} />
                  <span className="gcbd">
                    <b lang="de">{card.de}</b>
                    <small>{own(card)}</small>
                    <span className="gcx" lang="de">
                      {card.x.de}
                    </span>
                    {showsMeaning(card.x) && <span className="gcx t">{meaning(card.x)}</span>}
                    {card.plus && holds(card.plus.when, life, episode.id) && (
                      <span className="gcx p">+ {own(card.plus)}</span>
                    )}
                    <span className="gchips">
                      {announced(card).map((change) => (
                        <i key={change}>{change}</i>
                      ))}
                    </span>
                    {isTooDear && <span className="gcx no">{texts.notEnough}</span>}
                  </span>
                </button>
              );
            })}
          </div>
          {picked && (
            <div className="gctl gconf" key={picked.id}>
              <span className="gsmall" lang="de">
                {picked.de}
              </span>
              <span className="sp" />
              <button type="button" className="abtn ghost" data-c="0" onClick={() => setPicked(undefined)}>
                {texts.cancel}
              </button>
              <button
                ref={focusOnce}
                type="button"
                className="abtn"
                data-c="1"
                onClick={() => {
                  lifeSounds.play("decide");
                  void story.advance("decide", picked.id);
                }}
              >
                {texts.confirm} ✓
              </button>
            </div>
          )}
        </>
      )}
    </Panel>
  );
}
const focusOnce = (button: HTMLElement | null) => button?.focus();

const ALMOST_OVER_S = 10;
const LAST_SECONDS = 3;

/** The decision against the clock. Every answer is possible; when the time is up, one happens by itself. */
export function Timed({ beat }: { beat: TimedBeat }) {
  const { story, picture, preferences, texts } = useEpisode();
  const { own } = useStoryText();
  const { timer } = useStore(preferences);
  const { view, isLast } = useLines(beat.lines);
  const [left, setLeft] = useState(beat.seconds);
  const isDecided = useRef(false);

  const decide = async (id: string, extra?: { late: true }) => {
    if (isDecided.current) return;
    isDecided.current = true;
    lifeSounds.play("decide");
    isDecided.current = await story.advance("decide", id, extra);
  };
  const tick = useEffectEvent(() => {
    if (isDecided.current || document.hidden || document.querySelector(".ov")) return;
    const now = left - 1;
    if (now < 0) return;
    setLeft(now);
    if (now <= ALMOST_OVER_S) lifeSounds.play(now <= LAST_SECONDS ? "lastTick" : "tick");
    if (now === 0) void decide(beat.timeout, { late: true });
  });
  useEffect(() => {
    if (!isLast || !timer) return;
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [isLast, timer]);
  return (
    <Panel isWide={isLast}>
      {view}
      {isLast && (
        <>
          <div className={`gclock${timer && left <= ALMOST_OVER_S ? " low" : ""}`} role="timer">
            {timer && <i style={{ "--v": `${(left / beat.seconds) * 100}%` }} />}
            <span>⏱ {timer ? texts.secondsLeft(left) : texts.untimed}</span>
          </div>
          <div className="gdec" ref={focusFirst}>
            {beat.opts.map((option) => (
              <button
                key={option.id}
                type="button"
                className="gcard"
                data-d={option.id}
                onClick={({ currentTarget }) => {
                  feedback.tap(currentTarget);
                  void decide(option.id);
                }}
              >
                {option.img && <span className="gcimg" style={{ backgroundImage: `url('${picture(option.img)}')` }} />}
                <span className="gcbd">
                  <b lang="de">{option.de}</b>
                  <small>{own(option)}</small>
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </Panel>
  );
}

/** What is said about something that was opened. */
export function CloseUpLines({ lines, onDone }: { lines: StoryLine[]; onDone: () => void }) {
  return <div className="gpanel in">{useLines(lines, onDone).view}</div>;
}
