import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { burst, pop } from "../effects";
import { useStore } from "../store";
import { type Judgement, type Statement, VERDICTS, type Verdict } from "./stage";
import { stageSounds } from "./stage-sounds";
import { GermanParagraph, useStage, voiceColour } from "./stage-text";
import { Why } from "./tasks";
import { STAGE_TEXTS } from "./texts";
import { useSwipe } from "./use-swipe";

const CREDIBILITY = [0, 1, 2];
const GERMAN: Record<Verdict, string> = { WAHR: "Wahr", LUEGE: "Lüge", IRRTUM: "Irrtum" };
const HOT_STREAK = 2;
const LAST_SECONDS = 3;
export type GivenVerdict = Verdict | "NONE";

interface Judged {
  judgement: Judgement;
  streak: number;
}

/** One statement of the round: it is heard, then the player has a few seconds for the verdict. */
export function StatementCard({
  statement,
  position,
  credibility,
  streak,
  seconds,
  heard,
  onVerdict,
}: {
  statement: Statement;
  position: string;
  credibility: number;
  streak: number;
  seconds: number;
  heard: Promise<void>;
  onVerdict: (verdict: GivenVerdict) => Promise<Judged | undefined>;
}) {
  const texts = useTexts(STAGE_TEXTS);
  const { stage, preferences } = useStage();
  const [isTimed] = useState(useStore(preferences).timer);
  const [isOpen, setOpen] = useState(false);
  const [left, setLeft] = useState(seconds);
  const [given, setGiven] = useState<GivenVerdict>();
  const [judged, setJudged] = useState<Judged>();
  const row = useRef<HTMLDivElement>(null);
  const isWaiting = isOpen && given === undefined;

  const give = async (verdict: GivenVerdict) => {
    if (!isWaiting) return;
    setGiven(verdict);
    const result = await onVerdict(verdict);
    if (!result) return;
    setJudged(result);
    if (!result.judgement.correct) return;
    const button = row.current?.querySelector(`[data-v="${verdict}"]`);
    const isHot = result.streak >= HOT_STREAK;
    burst(button, isHot ? 18 : 10, isHot ? "gold" : "ok");
    if (isHot) pop(button, `🔥 ×${result.streak}`, "hot");
  };
  const { card, className, aim } = useSwipe(
    row,
    isWaiting ? (index) => void give(VERDICTS[index] ?? "NONE") : undefined,
  );

  useEffect(() => {
    let isShown = true;
    void heard.then(() => isShown && setOpen(true));
    return () => {
      isShown = false;
    };
  }, [heard]);
  useEffect(() => {
    if (isOpen) row.current?.querySelector("button")?.focus();
  }, [isOpen]);
  const onSecond = useEffectEvent(() => {
    const rest = left - 1;
    setLeft(rest);
    stageSounds.play(rest <= LAST_SECONDS ? "tock" : "tick");
    if (rest <= 0) void give("NONE");
  });
  useEffect(() => {
    if (!isWaiting || !isTimed) return;
    const timer = setInterval(onSecond, 1000);
    return () => clearInterval(timer);
  }, [isWaiting, isTimed]);
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    const verdict = VERDICTS[Number(event.key) - 1];
    if (verdict) void give(verdict);
  });
  useEffect(() => {
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const right = judged?.judgement.answer;
  const classOf = (verdict: Verdict, index: number) =>
    [
      `lv-${verdict}`,
      aim === index && "aim",
      judged && given === verdict && (judged.judgement.correct ? "good" : "badv"),
      judged && given !== verdict && right === verdict && "truth",
    ]
      .filter(Boolean)
      .join(" ");
  return (
    <div className="lbox lrh">
      <div className="lcred" role="img" aria-label={`${texts.credibility}: ${credibility}/3`}>
        <span>{texts.credibility}</span>
        {CREDIBILITY.map((point) => (
          <i key={point} className={point < credibility ? "on" : ""} />
        ))}
      </div>
      <div className={`lstreak${streak >= HOT_STREAK ? " hot" : ""}`}>
        {streak >= HOT_STREAK && `🔥 ${texts.streak} ×${streak}`}
      </div>
      <div className={`lstm ${className}`} style={voiceColour(statement.who)} {...card}>
        <span className="lwho">{stage.cast[statement.who]?.name ?? statement.who}</span>
        <GermanParagraph text={statement} isMarked />
        <div className={`lring${isOpen ? " run" : ""}`} hidden={!isTimed}>
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <circle cx="22" cy="22" r="19" />
            <circle className="rg" cx="22" cy="22" r="19" style={{ animationDuration: `${seconds}s` }} />
          </svg>
          <b id="lsec">{left}</b>
        </div>
      </div>
      <p className="lmuted">{texts.drag}</p>
      <div ref={row} className="lvb">
        {VERDICTS.map((verdict, i) => {
          const [name, text] = (
            {
              WAHR: [texts.true, texts.trueText],
              LUEGE: [texts.lie, texts.lieText],
              IRRTUM: [texts.mistake, texts.mistakeText],
            } as const
          )[verdict];
          return (
            <button
              key={verdict}
              type="button"
              className={classOf(verdict, i)}
              data-v={verdict}
              disabled={!isWaiting}
              onClick={() => give(verdict)}
            >
              <b>{name}</b>
              <small lang="de">{GERMAN[verdict]}</small>
              <em>{text}</em>
              <kbd>{i + 1}</kbd>
            </button>
          );
        })}
      </div>
      <p className="lmuted">
        <bdi dir="ltr">{position}</bdi>
      </p>
      {judged && right && (
        <div className={`lres ${judged.judgement.correct ? "ok" : "bad"}`}>
          <h3>
            {given === "NONE"
              ? `⏱ ${texts.timeUp}`
              : judged.judgement.correct
                ? `✔ ${texts.right}`
                : `✖ ${texts.wrong}`}{" "}
            · {{ WAHR: texts.true, LUEGE: texts.lie, IRRTUM: texts.mistake }[right]}
          </h3>
          {judged.judgement.why && <Why text={judged.judgement.why} />}
        </div>
      )}
    </div>
  );
}

/** The credibility is used up: the round begins again. */
export function LostRound({ onRetry }: { onRetry: () => void }) {
  const texts = useTexts(STAGE_TEXTS);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => button.current?.focus(), []);
  return (
    <div className="ldie" role="alertdialog" aria-label={texts.lost}>
      <h2 className="lglitch" data-t={texts.lost}>
        {texts.lost}
      </h2>
      <p>{texts.lostText}</p>
      <button ref={button} type="button" className="abtn" onClick={onRetry}>
        {texts.retry}
      </button>
    </div>
  );
}
