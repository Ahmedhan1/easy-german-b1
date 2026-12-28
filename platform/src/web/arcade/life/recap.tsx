import { useEffect, useState } from "react";
import { feedback } from "../effects";
import { Recall } from "../recall";
import { useStoryText } from "../use-story-text";
import { Panel } from "./beats";
import { closingLine, isAdvanced, type Life, progressIn, signed } from "./episode";
import { Entry, Meaning, useEpisode, useMoney } from "./life-context";
import { lifeSounds } from "./life-sounds";
import { type PanelName, SidePanel } from "./panels";

const CELEBRATED_AFTER_MS = 350;
const POINTS_PER_TASK = 3;

/** The end of an episode: what was decided, learned and changed. */
export function Recap({ life, onLeave }: { life: Life; onLeave: () => void }) {
  const { story, game, episode, texts } = useEpisode();
  const { own, meaning } = useStoryText();
  const [panel, setPanel] = useState<PanelName>();
  useEffect(() => {
    lifeSounds.play("end");
    const timer = setTimeout(feedback.win, CELEBRATED_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);
  const { choice, done } = progressIn(life, episode.id);
  const decisions = Object.entries(choice).flatMap(([beatId, optionId]) => {
    const beat = episode.beats.find(({ id }) => id === beatId);
    const option = beat && "opts" in beat && beat.opts.find(({ id }) => id === optionId);
    return option ? [option] : [];
  });
  const learned = life.learned.filter(({ ep }) => ep === episode.id);
  const closing = closingLine(episode);
  return (
    <Panel isWide>
      <div className="grecap">
        <h2>✦ {texts.finished}</h2>
        <p lang="de" className="gde">
          {episode.title.de}
        </p>
        <div className="grgrid">
          <section>
            <h3>{texts.choices}</h3>
            <ul>
              {decisions.map((option) => (
                <li key={option.id}>
                  <span lang="de">{isAdvanced(life) && "de_b" in option ? option.de_b : option.de}</span>{" "}
                  <small>{meaning(option)}</small>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>{texts.learned}</h3>
            <ul>
              {learned.map((phrase) => (
                <li key={phrase.de}>
                  <Entry text={phrase} />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>{texts.journal}</h3>
            <ul>
              {life.journal
                .filter(({ ep }) => ep === episode.id)
                .map((entry) => (
                  <li key={entry.de}>
                    <span lang="de">{entry.de}</span>
                    <Meaning text={entry} />
                  </li>
                ))}
            </ul>
          </section>
          {game === "last60" ? <CaseScore life={life} /> : <LifeChanges life={life} />}
        </div>
        {closing && (
          <p className="ghook" lang="de">
            „{closing.de}“
          </p>
        )}
        <p className="gsmall">
          {episode.next ? (
            <>
              {texts.nextEpisode}: <span lang="de">{episode.next.de}</span> ({own(episode.next)}) – {texts.soon}
            </>
          ) : (
            texts.theEnd
          )}
        </p>
        <div className="gctl">
          <button type="button" className="abtn ghost" data-p2="tasks" onClick={() => setPanel("tasks")}>
            ☑ {texts.tasks}
          </button>
          <button type="button" className="abtn ghost" data-p2="map" onClick={() => setPanel("map")}>
            🗺 {texts.map}
          </button>
          <span className="sp" />
          <button
            ref={focusOnFinish}
            type="button"
            className="abtn"
            data-fin
            onClick={async () => {
              if (done || (await story.act("finish"))) onLeave();
            }}
          >
            {texts.finish} ▸
          </button>
        </div>
        {episode.credits && (
          <details className="gcred">
            <summary>{texts.credits}</summary>
            <p lang="de">{episode.credits}</p>
          </details>
        )}
        <Recall words={learned} />
      </div>
      {panel && <SidePanel name={panel} onClose={() => setPanel(undefined)} />}
    </Panel>
  );
}
const focusOnFinish = (button: HTMLElement | null) => button?.focus();

function LifeChanges({ life }: { life: Life }) {
  const { episode, texts } = useEpisode();
  const toMoney = useMoney();
  return (
    <section>
      <h3>{texts.changes}</h3>
      <ul>
        <li>💶 {toMoney(life.money)}</li>
        <li>
          ⚡ {life.energy} · ☁ {life.stress} · ★ {life.confidence}
        </li>
        <li>🏠 {texts.housing[life.housing] ?? life.housing}</li>
        {episode.people
          .filter(({ locked }) => !locked)
          .map(({ id, name }) => (
            <li key={id}>
              ♥ {name}: {signed(life.rel[id] ?? 0)}
            </li>
          ))}
      </ul>
    </section>
  );
}

function CaseScore({ life }: { life: Life }) {
  const { episode, texts } = useEpisode();
  const { pts = 0, q = {} } = progressIn(life, episode.id);
  const tasks = episode.beats.filter(({ kind }) => kind === "quiz" || kind === "order" || kind === "type");
  const toReview = tasks.flatMap((beat) => {
    const { tries, revealed } = q[beat.id] ?? {};
    return (tries || revealed) && "review" in beat && beat.review ? [beat.review] : [];
  });
  return (
    <section>
      <h3>🎯 {texts.score}</h3>
      <p className="gbig" dir="ltr">
        {`${pts} / ${tasks.length * POINTS_PER_TASK}`}
      </p>
      <ul>
        <li>
          ☁ {life.stress} · ★ {life.confidence}
        </li>
        <li>
          🎯 {texts.points}: {life.pts ?? 0}
        </li>
      </ul>
      {toReview.length > 0 && (
        <>
          <h3>{texts.review}</h3>
          <ul>
            {toReview.map((phrase) => (
              <li key={phrase.de}>
                <Entry text={phrase} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
