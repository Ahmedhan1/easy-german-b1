import { useRef, useState } from "react";
import { feedback } from "../effects";
import type { Translated } from "../story";
import { focusFirst, Panel, ShownMeaning, useLines } from "./beats";
import { progressIn, type TaskBeat } from "./episode";
import { Meaning, NextButton, useEpisode } from "./life-context";
import { lifeSounds } from "./life-sounds";

const REVEAL = "_reveal";
const ATTEMPTS_BEFORE_REVEAL = 3;
const STREAK_AFTER_MS = 260;

function solutionOf(beat: TaskBeat): string {
  if (beat.kind === "quiz") return beat.opts.find(({ ok }) => ok)?.de ?? "";
  if (beat.kind === "type") return beat.accept[0] ?? "";
  return beat.answer.map((part) => beat.items.find(({ id }) => id === part)?.de).join(" ");
}

/**
 * Choose, put in order or type: the server checks the answer. A wrong one is explained, a hint costs a point, and after
 * three attempts the answer can be shown.
 */
export function Task({ beat }: { beat: TaskBeat }) {
  const { story, life, episode, texts } = useEpisode();
  const { view, isLast } = useLines(beat.lines);
  const box = useRef<HTMLDivElement>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const [order, setOrder] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState<{ isRight: boolean; why: Translated; streak: number; given?: string }>();
  const { tries = 0, hint: hasHint = false } = progressIn(life, episode.id).q?.[beat.id] ?? {};
  const isSolved = result?.isRight ?? false;

  function solve(why: Translated, points: number, isFirstAttempt: boolean, given?: string, target?: Element | null) {
    const streak = story.countRight(isFirstAttempt);
    setResult({ isRight: true, why, streak, given });
    lifeSounds.play(streak > 1 ? "streak" : "ok");
    feedback.right(target ?? box.current, points > 0 ? `+${points}` : "✓");
    if (streak > 1) setTimeout(() => feedback.streak(target ?? box.current, streak), STREAK_AFTER_MS);
  }
  async function check(answer: string, target: Element | null) {
    if (!answer) return;
    const before = life?.pts ?? 0;
    const judged = await story.act("answer", answer);
    if (!judged) return;
    const option = beat.kind === "quiz" ? beat.opts.find(({ id }) => id === answer) : undefined;
    if (judged.right) {
      const points = (story.status.value.life?.pts ?? 0) - before;
      const why = option?.why ?? ("why" in beat ? beat.why : undefined);
      if (why) solve(why, points, wrong.length === 0, answer, target);
      return;
    }
    story.countRight(false);
    lifeSounds.play("bad");
    feedback.wrong(box.current);
    setWrong([...wrong, answer]);
    setOrder([]);
    const why = option?.why ?? ("wrong_why" in beat ? beat.wrong_why : undefined);
    if (why) setResult({ isRight: false, why, streak: 0 });
  }
  async function reveal() {
    if (!(await story.act("answer", REVEAL))) return;
    const { ar = "", en = "" } = "why" in beat ? beat.why : {};
    solve({ de: `${texts.answer}: ${solutionOf(beat)}`, ar, en }, 0, false);
  }
  if (!isLast) return <Panel>{view}</Panel>;
  return (
    <Panel>
      {view}
      <div
        className="gask"
        ref={(element) => {
          if (element && !box.current) focusFirst(element);
          box.current = element;
        }}
      >
        <p className="gq" lang="de" dir="ltr">
          {beat.q.de}
        </p>
        <ShownMeaning text={beat.q} />
        {beat.kind === "quiz" && (
          // biome-ignore lint/a11y/useSemanticElements: answers, not fields of a form
          <div className="gopts" role="group">
            {beat.opts.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`gopt${wrong.includes(option.id) ? " no" : ""}${isSolved && result?.given === option.id ? " yes" : ""}`}
                data-a={option.id}
                disabled={wrong.includes(option.id)}
                onClick={({ currentTarget }) => {
                  if (isSolved) return;
                  lifeSounds.play("click");
                  void check(option.id, currentTarget);
                }}
              >
                <span lang="de" dir="ltr">
                  {option.de}
                </span>
                <Meaning text={option} />
              </button>
            ))}
          </div>
        )}
        {beat.kind === "order" && (
          <>
            <p className="gsmall">{texts.orderText}</p>
            <ol className="gord">
              {order.map((part) => (
                <li key={part} lang="de">
                  {beat.items.find(({ id }) => id === part)?.de}
                </li>
              ))}
            </ol>
            <div className="gopts">
              {beat.items
                .filter(({ id }) => !order.includes(id))
                .map(({ id, de }) => (
                  <button
                    key={id}
                    type="button"
                    className="gopt sm"
                    data-i={id}
                    onClick={() => {
                      lifeSounds.play("click");
                      setOrder([...order, id]);
                    }}
                  >
                    <span lang="de" dir="ltr">
                      {de}
                    </span>
                  </button>
                ))}
            </div>
            {order.length > 0 && !isSolved && (
              <button type="button" className="glink" data-rs onClick={() => setOrder([])}>
                ↺ {texts.startAgain}
              </button>
            )}
          </>
        )}
        {beat.kind === "type" && (
          <label className="gtype">
            <span className="gsmall">{texts.typeText}</span>
            <input
              type="text"
              lang="de"
              dir="ltr"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={60}
              readOnly={isSolved}
              value={typed}
              onChange={(event) => setTyped(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" || isSolved) return;
                event.preventDefault();
                void check(typed.trim(), event.currentTarget);
              }}
            />
          </label>
        )}
      </div>
      <div className="gfb" aria-live="polite">
        {result && (
          <p className={result.isRight ? "gok" : "gno"}>
            <b>
              {result.isRight ? `✓ ${texts.right}` : `✗ ${texts.wrong}`}
              {result.streak > 1 && <span className="afx-streak">🔥 ×{result.streak}</span>}
            </b>{" "}
            <span lang="de">{result.why.de}</span> <Meaning text={result.why} />
          </p>
        )}
        {hasHint && beat.hint && (
          <p className="ghint">
            💡 <span lang="de">{beat.hint.de}</span> <Meaning text={beat.hint} />
          </p>
        )}
      </div>
      {isSolved ? (
        <div className="gctl">
          <span className="sp" />
          <NextButton
            label={texts.next}
            onNext={() => {
              lifeSounds.play("click");
              story.goOn();
            }}
          />
        </div>
      ) : (
        <div className="gctl">
          {beat.hint && !hasHint && (
            <button type="button" className="abtn ghost sm" data-h onClick={() => story.act("hint")}>
              💡 {texts.hint}
            </button>
          )}
          {tries >= ATTEMPTS_BEFORE_REVEAL && (
            <button type="button" className="abtn ghost sm" data-rv onClick={reveal}>
              {texts.reveal}
            </button>
          )}
          <span className="sp" />
          {beat.kind !== "quiz" && (
            <button
              type="button"
              className="abtn"
              data-ck
              onClick={({ currentTarget }) =>
                check(beat.kind === "order" ? order.join(",") : typed.trim(), currentTarget)
              }
            >
              {texts.check}
            </button>
          )}
        </div>
      )}
    </Panel>
  );
}
