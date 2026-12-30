import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { useMessages } from "../messages";
import { FullScreen } from "../overlay";
import { hasQuickTasks, setQuickTasks } from "../quick-task";
import { Slot } from "../script";
import { loadStory, mediaFolder } from "../server";
import type { Run } from "../server-types";
import { useStore } from "../store";
import { useStoryText } from "../use-story-text";
import { DepthView } from "./depth-view";
import { ScoreScreen } from "./results";
import { glossaryOf, type Note, type Stage, type StageJudged, type StageProgress, type StageResult } from "./stage";
import { stageSounds } from "./stage-sounds";
import { NOT_STARTED, type StageStatus, StageStory } from "./stage-story";
import { type OpenStage, OpenStageContext, type StagePreferences, useStage } from "./stage-text";
import { Panel } from "./tasks";
import { STAGE_TEXTS } from "./texts";

export type StageRun = Run<StageProgress, StageJudged>;

/** `onLeave(true)`: the player wants to go on with the next stage. */
export function StagePlayer({
  run,
  preferences,
  hasNext,
  onLeave,
}: {
  run: StageRun;
  preferences: StagePreferences;
  hasNext: boolean;
  onLeave: (toNext: boolean) => void;
}) {
  const texts = useTexts(STAGE_TEXTS);
  const { notify } = useMessages();
  const [open, setOpen] = useState<OpenStage>();
  useEffect(() => {
    const folder = mediaFolder(run.game, run.chapter);
    loadStory<Stage>(`${folder}stage.json`).then(
      (stage) => setOpen({ stage, folder, preferences, glossary: glossaryOf(stage) }),
      () => {
        notify(texts.error, true);
        onLeave(false);
      },
    );
  }, [run]);
  return (
    <FullScreen>
      {open ? (
        <OpenStageContext value={open}>
          <Player run={run} hasNext={hasNext} onLeave={onLeave} />
        </OpenStageContext>
      ) : (
        <div className="lstage">
          <Loading />
        </div>
      )}
    </FullScreen>
  );
}

function Loading() {
  const texts = useTexts(STAGE_TEXTS);
  return (
    <div className="lload" id="lload" role="status">
      <div className="lspin" />
      <p>{texts.loading}</p>
    </div>
  );
}

function Player({ run, hasNext, onLeave }: { run: StageRun; hasNext: boolean; onLeave: (toNext: boolean) => void }) {
  const texts = useTexts(STAGE_TEXTS);
  const { language } = useStoryText();
  const { notify } = useMessages();
  const open = useStage();
  const { folder, preferences, stage } = open;
  const scene = useRef<HTMLDivElement>(null);
  const [story, setStory] = useState<StageStory>();
  const [result, setResult] = useState<StageResult>();
  const [panel, setPanel] = useState<"notes" | "settings">();

  const leave = async (toNext = false) => {
    await story?.leave();
    onLeave(toNext);
  };
  useEffect(() => {
    if (!scene.current) return;
    const view = new DepthView(scene.current, folder, () => preferences.value.fx);
    const next = new StageStory(open, run, view, notify, texts, language);
    setStory(next);
    void next.play().then((isFinished) => {
      if (next.isClosed) return onLeave(false);
      if (!isFinished) return;
      stageSounds.stop();
      if (!next.result) return onLeave(false);
      stageSounds.play(next.result.stars >= 2 ? "win" : "stamp");
      setResult(next.result);
    });
    return () => {
      next.stop();
      view.close();
    };
  }, []);
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape") return void leave();
    if (event.key !== " " && event.key !== "Enter") return;
    if ((event.target as Element).closest?.("button,input,summary,a")) return;
    event.preventDefault();
    story?.tap();
  });
  useEffect(() => {
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const status = useStore(story?.status ?? NOT_STARTED);
  const hitClass = useHitClass(status.hit);
  return (
    <section className={`lstage p-0 ${hitClass} ${status.isLost ? "dying" : ""}`} aria-label={stage.meta.title}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: a tap anywhere goes on; the keyboard has Space and Enter */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: as above */}
      <div ref={scene} className="lview" id="lv" onClick={story?.tap} />
      <div className="lletter" aria-hidden="true" />
      {status.isLoading && <Loading />}
      {story && (
        <>
          <div className="lhud">
            <span className="lttl" id="lttl">
              <b>
                {texts.level}{" "}
                <bdi dir="ltr">
                  {stage.meta.level}.{stage.meta.n}
                </bdi>
              </b>{" "}
              <bdi lang="de" dir="ltr">
                {stage.meta.title}
              </bdi>
            </span>
            <span className="lsc" id="lsc" dir="ltr" aria-live="polite">
              <bdi dir="ltr">{`${status.score} / ${stage.total}`}</bdi>
            </span>
            <span className="lfocus" id="lfoc" title={texts.focus}>
              {status.focus > 0 && `⏱ +${status.focus}`}
            </span>
            <span className="sp" />
            <button type="button" className="ib" id="lnote" onClick={() => setPanel("notes")}>
              <span aria-hidden="true">📓</span>
              <span className="sr">{texts.notebook}</span>
              <i id="lnn">{status.notes.length || ""}</i>
            </button>
            <button
              type="button"
              className="ib"
              id="lset"
              aria-label={texts.settings}
              onClick={() => setPanel("settings")}
            >
              ⚙
            </button>
            <button type="button" className="ib" id="lexit" aria-label={texts.leave} onClick={() => leave()}>
              ⏸
            </button>
          </div>
          <div className="lsteps" id="lsteps" aria-hidden="true">
            {stage.steps.map((step, i) => (
              <i
                key={i}
                className={["judged" in step && "j", i === status.step && "on", i < status.step && "past"]
                  .filter(Boolean)
                  .join(" ")}
              />
            ))}
          </div>
          <div className="lui" id="lui">
            <div className={status.isAsking ? "hidden" : "contents"}>
              <Slot script={story.script} name="box" />
            </div>
            <Slot script={story.script} name="quick" />
            <Slot script={story.script} name="result" />
          </div>
          {/* biome-ignore lint/a11y/noStaticElementInteractions: as above */}
          {/* biome-ignore lint/a11y/useKeyWithClickEvents: as above */}
          <div
            className={`lsub${status.isSpeaking ? " on" : ""}`}
            id="lsub"
            aria-live="polite"
            onClick={(event) => (event.target as Element).closest("button") || story.tap()}
          >
            <Slot script={story.script} name="subtitle" />
          </div>
          <Slot script={story.script} name="banner" />
          <Slot script={story.script} name="chip" />
          <Slot script={story.script} name="window" />
          {result && (
            <ScoreScreen result={result} onMap={() => leave()} onNext={hasNext ? () => leave(true) : undefined} />
          )}
          {panel === "notes" && <Notebook notes={status.notes} onClose={() => setPanel(undefined)} />}
          {panel === "settings" && <Settings onClose={() => setPanel(undefined)} />}
        </>
      )}
    </section>
  );
}

/** The scene glows with a right answer and shakes with a wrong one, every time again. */
function useHitClass(hit: StageStatus["hit"]): string {
  const [shown, setShown] = useState(hit);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(hit));
    return () => cancelAnimationFrame(frame);
  }, [hit]);
  return !hit.count || shown !== hit ? "" : hit.isRight ? "hit-ok" : "hit-bad";
}

function Notebook({ notes, onClose }: { notes: Note[]; onClose: () => void }) {
  const texts = useTexts(STAGE_TEXTS);
  const { meaning } = useStoryText();
  const values = useStore(useStage().preferences);
  return (
    <Panel title={texts.notebook} onClose={onClose}>
      {notes.length ? (
        <ul className="lnotes">
          {notes.map((note) => (
            <li key={note.de}>
              <p lang="de">{note.de}</p>
              {values.tr && <small>{meaning(note)}</small>}
            </li>
          ))}
        </ul>
      ) : (
        <p>{texts.emptyNotebook}</p>
      )}
    </Panel>
  );
}

function Settings({ onClose }: { onClose: () => void }) {
  const texts = useTexts(STAGE_TEXTS);
  const { preferences } = useStage();
  const values = useStore(preferences);
  const [asksQuickly, setAsksQuickly] = useState(hasQuickTasks);
  const slider = (id: string, label: string, name: "vol" | "mus") => (
    <label className="lrow">
      {label}
      <input
        id={id}
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={values[name]}
        onChange={(event) => preferences.set({ [name]: Number(event.currentTarget.value) })}
      />
    </label>
  );
  const tick = (id: string, label: string, isOn: boolean, set: (isOn: boolean) => void) => (
    <label className="lrow">
      <input id={id} type="checkbox" checked={isOn} onChange={(event) => set(event.currentTarget.checked)} /> {label}
    </label>
  );
  return (
    <Panel title={texts.settings} onClose={onClose}>
      {slider("pv", texts.voices, "vol")}
      {slider("pm", texts.music, "mus")}
      {tick("pt", texts.translation, values.tr, (tr) => preferences.set({ tr }))}
      {tick("pf", texts.effects, values.fx, (fx) => preferences.set({ fx }))}
      {tick("pq", texts.quickQuestions, asksQuickly, (isOn) => {
        setQuickTasks(isOn);
        setAsksQuickly(isOn);
      })}
      {tick("ptm", texts.timer, values.timer, (timer) => preferences.set({ timer }))}
    </Panel>
  );
}
