import { type ReactNode, useCallback, useEffect, useState } from "react";
import { useTexts } from "../lib/language";
import { ACTION_GAMES, FIRST_CHAPTER, STORIES } from "./games";
import { HUB_TEXTS } from "./hub-texts";
import { useMessages } from "./messages";
import { askOnce, mediaFolder, startSession, UNLIMITED } from "./server";
import type { Allowance, GameId, Run } from "./server-types";
import { agreesToSession } from "./session";
import { today } from "./today";
import { useStoryText } from "./use-story-text";

interface OpenArcade extends Allowance {
  open: true;
  paid: boolean;
  reason: string;
  tier: string;
  games: GameId[];
  flag: { enabled: boolean; staff_only: boolean };
  trial: { game?: GameId; active?: boolean; available?: boolean; expires?: string } | null;
  released: Partial<Record<GameId, string[]>>;
  runs: Run[];
}
type Arcade = OpenArcade | { open: false };

const GREY = "linear-gradient(135deg,#1A2340,#2B1940)";
const pictureOf = (address: string) => ({ backgroundImage: `url('${address}')` });
const hoursUntil = (time: string) => `${Math.max(0, Math.round((Date.parse(time) - Date.now()) / 36e5))} h`;

export type StoryPlace = "lieordie" | "germanlife" | "last60";

export function Hub({ onOpen, onPlay }: { onOpen: (story: StoryPlace) => void; onPlay: (run: Run) => void }) {
  const texts = useTexts(HUB_TEXTS);
  const { own } = useStoryText();
  const messages = useMessages();
  const [arcade, setArcade] = useState<Arcade | "failed">();
  const load = useCallback(async () => {
    const answer = await askOnce<{ arcade: Arcade }>(`/api/me/arcade?day=${today()}`);
    setArcade(answer.ok ? answer.arcade : "failed");
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  if (!arcade)
    return (
      <div className="loading" role="status">
        …
      </div>
    );
  if (arcade === "failed")
    return (
      <div className="note">
        <p>{texts.error}</p>
        <button type="button" className="abtn" onClick={() => void load()}>
          ↻ {texts.retry}
        </button>
      </div>
    );
  if (!arcade.open)
    return (
      <>
        <div className="ahero">
          <h1>{texts.title}</h1>
        </div>
        <div className="note">
          <h2>{texts.closed}</h2>
          <p>{texts.closedText}</p>
          <a className="abtn ghost" href="/app/">
            ← {texts.back}
          </a>
        </div>
      </>
    );

  const { staff, trial, runs } = arcade;
  const released = (game: GameId) => arcade.released[game] ?? [];
  const mayPlay = (game: GameId) =>
    staff || arcade.games.includes(game) || (trial?.active === true && trial.game === game);

  async function start() {
    if (!arcade || arcade === "failed" || !arcade.open) return;
    const isFirst = ({ game, chapter }: Run) => game === "last60" && chapter === FIRST_CHAPTER.id;
    const isOpen = runs.some((run) => isFirst(run) && ["active", "paused"].includes(run.status));
    if (!isOpen && arcade.paid && !(await agreesToSession(arcade, texts, messages))) return;
    const isFinished = runs.some((run) => isFirst(run) && run.status === "completed");
    const answer = await startSession<Record<string, unknown>, unknown>(
      "last60",
      FIRST_CHAPTER.id,
      !isOpen && isFinished,
    );
    if (answer.ok) return onPlay(answer.run);
    const reasons: Record<string, string> = {
      mission: texts.missionFirst,
      limit: texts.limit,
      subscribe: texts.forSubscribers,
      trial: texts.forSubscribers,
    };
    messages.notify(reasons[answer.error ?? ""] ?? texts.error, true);
    void load();
  }
  async function startTrial() {
    const answer = await askOnce("/api/me/arcade/trial", {});
    if (!answer.ok) messages.notify(answer.error === "used" ? texts.trialUsed : texts.error, true);
    void load();
  }

  const storyActions: Record<GameId, () => ReactNode> = {
    last60: () => (
      <>
        {(staff || released("last60").includes(FIRST_CHAPTER.id)) && (
          <FirstChapter runs={runs} mayPlay={mayPlay("last60")} onPlay={start} />
        )}
        {(staff || released("last60").some((chapter) => chapter !== FIRST_CHAPTER.id)) && (
          <button
            type="button"
            className="abtn"
            data-l60
            disabled={!mayPlay("last60")}
            onClick={() => onOpen("last60")}
          >
            {texts.more60} ▸
          </button>
        )}
      </>
    ),
    lieordie: () => (
      <button type="button" className="abtn" data-lod onClick={() => onOpen("lieordie")}>
        {texts.play} ▸
      </button>
    ),
    germanlife: () => (
      <button type="button" className="abtn" data-life onClick={() => onOpen("germanlife")}>
        {texts.play} ▸
      </button>
    ),
  };
  // the pictures of these two come from the private files of a chapter: only for accounts that may open it
  const privatePicture = {
    lieordie: `${mediaFolder("lieordie", released("lieordie")[0] ?? "s0101")}sc01d.webp`,
    germanlife: `${mediaFolder("germanlife", released("germanlife")[0] ?? "s01e01")}BYGL_S01_E01_ENV_01_s.webp`,
  };
  return (
    <>
      <div className="ahero">
        <h1>{texts.title}</h1>
        <p>{texts.intro}</p>
      </div>
      <Notice arcade={arcade} onTrial={startTrial} />
      {arcade.paid && !staff && arcade.daily < UNLIMITED && <TodaysNumbers arcade={arcade} />}
      <h2 className="hubh">{texts.stories}</h2>
      <div className="games" id="gS">
        {STORIES.map(({ id, title, text, skill }) => {
          const isSoon = !staff && !released(id).length;
          const isLocked = id !== "last60" && !mayPlay(id);
          const picture = id === "last60" ? "/arcade/art/last60.webp" : isSoon || isLocked ? "" : privatePicture[id];
          return (
            <article key={id} className={`game${isSoon ? " soon" : ""}`}>
              <div className="art" style={picture ? pictureOf(picture) : { background: GREY }}>
                {isSoon ? (
                  <span className="tag">{texts.soon}</span>
                ) : (
                  id !== "last60" && (
                    <span className="tag" dir="ltr">
                      7 × 5
                    </span>
                  )
                )}
                <b>{own(skill)}</b>
              </div>
              <div className="bd">
                <h3>{own(title)}</h3>
                <p>{own(text)}</p>
                {!isSoon && (
                  <div className={`act${id === "last60" ? " flex-col items-stretch" : ""}`}>
                    {isLocked ? <span>🔒 {texts.forSubscribers}</span> : storyActions[id]()}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <h2 className="hubh">{texts.actionGames}</h2>
      <ActionGames />
    </>
  );
}

function FirstChapter({ runs, mayPlay, onPlay }: { runs: Run[]; mayPlay: boolean; onPlay: () => Promise<void> }) {
  const texts = useTexts(HUB_TEXTS);
  const { own } = useStoryText();
  const [isStarting, setStarting] = useState(false);
  const mine = runs.filter(({ game, chapter }) => game === "last60" && chapter === FIRST_CHAPTER.id);
  const isOpen = mine.some(({ status }) => status === "active" || status === "paused");
  const isFinished = mine.some(({ status }) => status === "completed");
  return (
    <div className="chap">
      <span>1</span>
      <b>{own(FIRST_CHAPTER.title)}</b>
      {isFinished && <span className="ok">✓ {texts.done}</span>}
      <span className="flex-1" />
      {mayPlay ? (
        <button
          type="button"
          className="abtn sm"
          data-play={`last60/${FIRST_CHAPTER.id}`}
          disabled={isStarting}
          onClick={async () => {
            setStarting(true);
            await onPlay();
            setStarting(false);
          }}
        >
          {isOpen ? texts.goOn : isFinished ? texts.again : texts.play}
        </button>
      ) : (
        "🔒"
      )}
    </div>
  );
}

/** Why the games are open, or what is missing. */
function Notice({ arcade, onTrial }: { arcade: OpenArcade; onTrial: () => Promise<void> }) {
  const texts = useTexts(HUB_TEXTS);
  const [isStarting, setStarting] = useState(false);
  const { staff, flag, paid, trial, mission, reason, left } = arcade;
  const plans = (className: string) => (
    <a className={className} href="/app/#shop">
      {texts.plans}
    </a>
  );
  const note = (title: string, content?: ReactNode) => (
    <div className="note">
      <h2>{title}</h2>
      {content}
    </div>
  );
  if (staff)
    return note(
      `🛠 ${texts.staff}`,
      <p>{!flag.enabled ? texts.staffOff : flag.staff_only ? texts.staffOnly : texts.staffAll}</p>,
    );
  if (!paid && trial?.active && trial.expires)
    return note(`🎟 ${texts.trialOn(hoursUntil(trial.expires))}`, <p>{texts.trialText}</p>);
  if (!paid && trial?.available)
    return note(
      `🎟 ${texts.trial}`,
      <>
        <p>{texts.trialText}</p>
        <button
          type="button"
          className="abtn"
          disabled={isStarting}
          onClick={async () => {
            setStarting(true);
            await onTrial();
            setStarting(false);
          }}
        >
          {texts.trialGo}
        </button>{" "}
        {plans("abtn ghost")}
      </>,
    );
  if (!paid)
    return note(
      reason === "expired" ? texts.expired : texts.forSubscribers,
      <>
        {trial?.expires && <p>{texts.trialUsed}</p>}
        {plans("abtn")}
      </>,
    );
  if (mission && !mission.done)
    return note(
      `🎯 ${texts.mission}`,
      <>
        <p>{texts.missionFirst}</p>
        <a className="abtn" href="/app/">
          {texts.missionGo}
        </a>
      </>,
    );
  return left <= 0 ? note(`🌙 ${texts.limit}`) : null;
}

function TodaysNumbers({ arcade: { left, daily, mission, tier } }: { arcade: OpenArcade }) {
  const texts = useTexts(HUB_TEXTS);
  return (
    <div className="stat">
      <div className="st">
        <span>{texts.sessions}</span>
        <b dir="ltr">
          {left} / {daily}
        </b>
      </div>
      {mission && (
        <div className="st">
          <span>{texts.mission}</span>
          <b>
            {mission.done && "✓ "}
            {texts.missionText(Math.min(mission.n, mission.goal), mission.goal)}
          </b>
          <div className="bar">
            <i style={{ width: `${Math.round(100 * Math.min(1, mission.n / Math.max(1, mission.goal)))}%` }} />
          </div>
        </div>
      )}
      <div className="st">
        <span>{texts.plan}</span>
        <b>{tier}</b>
      </div>
    </div>
  );
}

function ActionGames() {
  const texts = useTexts(HUB_TEXTS);
  const { own, language } = useStoryText();
  return (
    <>
      <div className="games" id="gA">
        {ACTION_GAMES.map(({ address, picture, name, text, skill }) => (
          <article key={address} className="game">
            <div className="art" style={pictureOf(picture)}>
              <b>{own(skill)}</b>
            </div>
            <div className="bd">
              <h3 lang="de" dir="ltr">
                {name}
              </h3>
              <p>{own(text)}</p>
              <div className="act">
                <a className="abtn" href={`${address}?lang=${language}`}>
                  {texts.play} ▸
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className="courier bg-[linear-gradient(90deg,#09243aea,#09243ac9),url(/arcade/sternpost/sky.webp)] bg-cover bg-center">
        <img width="76" height="60" alt="" src="/arcade/sternpost/ship.svg" />
        <div>
          <b lang="de">Sternpost</b>
          {texts.starMail}
        </div>
        <a className="abtn" href={`/arcade/sternpost/?lang=${language}`}>
          {texts.play} ▸
        </a>
      </section>
    </>
  );
}
