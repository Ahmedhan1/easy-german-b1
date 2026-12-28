import { type ReactNode, useEffect, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { burst, confetti, pop } from "../effects";
import { Recall } from "../recall";
import { askOnce } from "../server";
import { today } from "../today";
import type { Debrief, Judgement, StageResult } from "./stage";
import { GermanParagraph, useStage } from "./stage-text";
import { Why, WordList } from "./tasks";
import { STAGE_TEXTS } from "./texts";

const ATTEMPTS = 3;
const STARS = [0, 1, 2];
const COUNT_MS = 1400;

/** What an answer was worth; without `done` another attempt follows. */
export function Result({
  judgement: { correct, done, pts, tries = 0, why },
  onNext,
}: {
  judgement: Judgement;
  onNext?: () => void;
}) {
  const texts = useTexts(STAGE_TEXTS);
  const title = useRef<HTMLHeadingElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    next.current?.focus();
    if (!correct) return;
    burst(title.current, 12);
    if (pts) pop(title.current, `+${pts}`);
  }, [correct, pts]);
  return (
    <div className={`lres ${correct ? "ok" : "bad"}`} role="status">
      <h3 ref={title}>
        {correct ? (
          <>
            ✔ {texts.right} {Boolean(pts) && <em>+{pts}</em>}
          </>
        ) : done ? (
          `✖ ${texts.rightAnswer}`
        ) : (
          `✖ ${texts.wrong} · ${texts.attempt(Math.min(ATTEMPTS, tries + 1))}`
        )}
      </h3>
      {done && (
        <>
          {why && <Why text={why} />}
          <button ref={next} type="button" className="abtn" data-n onClick={onNext}>
            {texts.next} ▸
          </button>
        </>
      )}
    </div>
  );
}

export function DebriefBox({ step: { reveal, phrases, words }, onNext }: { step: Debrief; onNext: () => void }) {
  const texts = useTexts(STAGE_TEXTS);
  const next = useRef<HTMLButtonElement>(null);
  useEffect(() => next.current?.focus(), []);
  return (
    <div className="lbox ldeb">
      {reveal.length > 0 && (
        <>
          <h3>{texts.truth}</h3>
          {reveal.map((line) => (
            <GermanParagraph key={line.de} text={line} />
          ))}
        </>
      )}
      <h3>{texts.phrases}</h3>
      <ul>
        <WordList items={phrases} />
      </ul>
      <h3>{texts.words}</h3>
      <ul className="lwords">
        <WordList items={words} />
      </ul>
      <details className="lcredits">
        <summary>{texts.credits}</summary>
        <p lang="de">
          Stimmen: Piper (kerstin-medium, thorsten-medium; Datensatz hifi_tts speaker 92, CC BY 4.0) · Bilder &amp;
          Story: Dabei Deutsch
        </p>
      </details>
      <div className="lbar">
        <button ref={next} type="button" className="abtn" data-n onClick={onNext}>
          {texts.next} ▸
        </button>
      </div>
      <Recall words={words} />
    </div>
  );
}

const asClock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** Counts up to a number once. */
function useCountUp(target: number): number {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const startedAt = performance.now();
    let frame = requestAnimationFrame(function count(now) {
      const part = Math.min(1, (now - startedAt) / COUNT_MS);
      setShown(Math.round(target * (1 - (1 - part) ** 3)));
      if (part < 1) frame = requestAnimationFrame(count);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return shown;
}

export function ScoreScreen({
  result: { score, stars, earned, total, clean, hints, wrong, secs },
  onMap,
  onNext,
}: {
  result: StageResult;
  onMap: () => void;
  onNext: (() => void) | undefined;
}) {
  const texts = useTexts(STAGE_TEXTS);
  const { meta } = useStage().stage;
  const count = useCountUp(score);
  const [rank, setRank] = useState<{ rank: number; pts: number }>();
  const map = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    map.current?.focus();
    void askOnce<{ me: { rank: number; pts: number } | null }>(`/api/me/arcade/lod?day=${today()}`).then(
      (answer) => answer.ok && answer.me && setRank(answer.me),
    );
  }, []);
  useEffect(() => {
    if (stars < 2) return;
    const timer = setTimeout(() => confetti(stars >= 3 ? 90 : 50), 500);
    return () => clearTimeout(timer);
  }, [stars]);
  const row = (label: string, value: ReactNode) => (
    <div>
      <dt>{label}</dt>
      <dd dir="ltr">{value}</dd>
    </div>
  );
  return (
    <div className="lscore" role="dialog" aria-label={texts.score}>
      <div className="lsc-in">
        <small>
          {texts.level} {meta.level}.{meta.n} · <span lang="de">{meta.title}</span>
        </small>
        <div className="lstamp">{texts.verdict}</div>
        <div className="lbig">
          <b id="lcount">{count}</b>
          <span>/100</span>
        </div>
        <div className="lstars">
          {STARS.map((star) => (
            <i key={star} className={star < stars ? "on" : ""} style={{ "--d": `${0.4 + star * 0.25}s` }}>
              ★
            </i>
          ))}
        </div>
        <dl>
          {row(texts.score, `${earned} / ${total}`)}
          {row(texts.clean, `+${clean}`)}
          {row(texts.hints, hints)}
          {row(texts.mistakes, wrong)}
          {row(texts.time, asClock(secs))}
        </dl>
        <p id="lrank" className="lmuted">
          {rank && `${texts.rank}: #${rank.rank} · ${rank.pts}`}
        </p>
        <div className="ovbar">
          <button ref={map} type="button" className="abtn ghost" data-m onClick={onMap}>
            {texts.toMap}
          </button>
          {onNext && (
            <button type="button" className="abtn" data-nx onClick={onNext}>
              {texts.nextStage} ▸
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
