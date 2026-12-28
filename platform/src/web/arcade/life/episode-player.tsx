import { useEffect, useState } from "react";
import { feedback } from "../effects";
import { useMessages } from "../messages";
import { FullScreen, Overlay } from "../overlay";
import { askOnce, loadStory, mediaFolder } from "../server";
import { useStore } from "../store";
import { today } from "../today";
import { useStoryText } from "../use-story-text";
import { CloseUpLines, Decide, Explore, Panel, Shot, Talk, Timed } from "./beats";
import {
  type Camera,
  type Episode,
  type Life,
  progressIn,
  type Spot,
  type StoryGame,
  shortName,
  signed,
} from "./episode";
import { EpisodeStory, type Visit } from "./episode-story";
import { EpisodeContext, type LifePreferences, NextButton, useEpisode, useMoney, useStoryTexts } from "./life-context";
import { lifeSounds } from "./life-sounds";
import { PanelButtons, type PanelName, SidePanel } from "./panels";
import { Recap } from "./recap";
import { Task } from "./tasks";

const FADE_MS = 700;
/** Phones and connections that save data get the small pictures. */
const isSmall = () => {
  const { connection } = navigator as Navigator & { connection?: { saveData: boolean } };
  return matchMedia("(max-width: 760px)").matches || Boolean(connection?.saveData);
};

export function EpisodePlayer({
  game,
  id,
  preferences,
  onLeave,
}: {
  game: StoryGame;
  id: string;
  preferences: LifePreferences;
  onLeave: () => void;
}) {
  const texts = useStoryTexts(game);
  const { notify } = useMessages();
  const [open, setOpen] = useState<React.ContextType<typeof EpisodeContext>>(null);
  useEffect(() => {
    let story: EpisodeStory | undefined;
    let isLeft = false;
    const folder = mediaFolder(game, id);
    const small = isSmall() ? "_s" : "";
    void Promise.all([
      loadStory<Episode>(`${folder}episode.json`).catch(() => undefined),
      askOnce<{ state: Life | null }>(`/api/me/arcade/life?game=${game}&day=${today()}`),
    ]).then(([episode, answer]) => {
      if (isLeft) return;
      if (!episode || !answer.ok) {
        notify(texts.error, true);
        return onLeave();
      }
      const opened = { game, episode, preferences, picture: (name: string) => `${folder}${name}${small}.webp` };
      story = new EpisodeStory(opened, answer.state, { notify, error: texts.error, onSessionOver: onLeave });
      setOpen({ ...opened, story });
    });
    return () => {
      isLeft = true;
      story?.leave();
    };
  }, []);
  return (
    <FullScreen>
      {open ? (
        <EpisodeContext value={open}>
          <Player onLeave={onLeave} />
        </EpisodeContext>
      ) : (
        <div className="gstage">
          <div className="gload" id="gload" role="status">
            <div className="size-[46px] animate-spin rounded-full border-3 border-white/10 border-t-[#E8B64A]" />
          </div>
        </div>
      )}
    </FullScreen>
  );
}

/** Space and Enter go on, wherever the focus is lost to. */
function goOnByKey(event: KeyboardEvent) {
  if ((event.key !== " " && event.key !== "Enter") || event.target !== document.body) return;
  if (document.querySelector(".ov")) return;
  const button = document.querySelector<HTMLButtonElement>(".gstage [data-go]:not(:disabled)");
  if (!button) return;
  event.preventDefault();
  button.click();
}

function Player({ onLeave }: { onLeave: () => void }) {
  const { story, episode, preferences, picture, texts } = useEpisode();
  const { visit, closeUp } = useStore(story.status);
  const { size } = useStore(preferences);
  const [panel, setPanel] = useState<PanelName>();
  const { beat, kind, count } = visit;
  useEffect(() => {
    document.addEventListener("keydown", goOnByKey);
    return () => document.removeEventListener("keydown", goOnByKey);
  }, []);
  return (
    <section
      className="gstage p-0"
      aria-label={texts.title}
      data-scene={kind === "intro" ? undefined : episode.scenes[beat.scene]?.id}
      data-kind={kind}
      style={{ "--ts": size }}
    >
      <Status onOpen={setPanel} onLeave={onLeave} />
      <div className={`gview${kind === "explore" ? " full" : ""}`} id="gview">
        <Pictures visit={visit} />
        <div className="gspots" id="gspots" key={count}>
          {kind !== "intro" && <Spots />}
        </div>
        <Changes />
      </div>
      <BeatView key={count} visit={visit} onLeave={onLeave} />
      {closeUp && (
        <Overlay label={closeUp.de} className="gins" onClose={() => story.closeCloseUp()}>
          <div className="gbox wide">
            {closeUp.insert && (
              <div className="ginsimg">
                <img src={picture(closeUp.insert)} alt="" />
                {closeUp.labels?.map(({ x, y, t }) => (
                  <span key={`${x} ${y}`} className="glab" style={{ left: `${x}%`, top: `${y}%` }} lang="de">
                    {t}
                  </span>
                ))}
              </div>
            )}
            <CloseUpLines lines={closeUp.lines} onDone={() => story.closeCloseUp()} />
          </div>
        </Overlay>
      )}
      {panel && <SidePanel name={panel} onClose={() => setPanel(undefined)} />}
    </section>
  );
}

function BeatView({ visit: { beat, kind, gap }, onLeave }: { visit: Visit; onLeave: () => void }) {
  const { life } = useEpisode();
  if (kind === "intro") return <Title />;
  switch (beat.kind) {
    case "shot":
      return <Shot beat={beat} gap={gap} />;
    case "explore":
      return <Explore beat={beat} />;
    case "talk":
      return <Talk beat={beat} />;
    case "decide":
      return <Decide beat={beat} />;
    case "timed":
      return <Timed beat={beat} />;
    case "recap":
      return life && <Recap life={life} onLeave={onLeave} />;
    default:
      return <Task beat={beat} />;
  }
}

function Title() {
  const { story, episode, texts } = useEpisode();
  const { own } = useStoryText();
  return (
    <Panel>
      <div className="gtitle">
        <small>
          {texts.season} {episode.season} · {texts.episode} {episode.episode} · {episode.cefr}
        </small>
        <h2 lang="de">{episode.title.de}</h2>
        <p>
          {own(episode.title)} – {own(episode.premise)}
        </p>
        <p className="gsmall">ⓘ {texts.note}</p>
      </div>
      <div className="gctl">
        <span className="sp" />
        <NextButton
          label={texts.start}
          onNext={() => {
            lifeSounds.play("click");
            story.goOn();
          }}
        />
      </div>
    </Panel>
  );
}

function Status({ onOpen, onLeave }: { onOpen: (panel: PanelName) => void; onLeave: () => void }) {
  const { story, game, episode, life, texts } = useEpisode();
  const { save } = useStore(story.status);
  const toMoney = useMoney();
  const meter = (label: string, value: number, colour: string) => (
    <span className="gstat">
      <small>{label}</small>
      <b>{value}</b>
      <i className="ghud-meter" style={{ "--v": `${value}%`, "--c": colour }} aria-hidden="true" />
    </span>
  );
  return (
    <div className="ghud" id="ghud">
      {life &&
        (game === "last60" ? (
          <>
            <span className="gtime">
              <b>{episode.clock}</b> {episode.title.de}
            </span>
            <span className="gstat">
              <small>🎯 {texts.points}</small>
              <b>{life.pts ?? 0}</b>
            </span>
            {meter(`☁ ${texts.nerves}`, life.stress, "#E8897B")}
          </>
        ) : (
          <>
            <span className="gtime">
              <b>
                {texts.day} {life.day}
              </b>{" "}
              {texts.days[(life.day - 1) % 7]} · {texts.blocks[life.block]}
            </span>
            <span className="gstat" title={texts.fictional}>
              <small>{texts.money}</small>
              <b>{toMoney(life.money)}</b>
            </span>
            {meter(`⚡ ${texts.energy}`, life.energy, "#7BD389")}
            {meter(`☁ ${texts.stress}`, life.stress, "#E8897B")}
          </>
        ))}
      {life && meter(`★ ${texts.confidence}`, life.confidence, "#E8C14A")}
      <span className={`gsave ${save}`} role="status">
        {{ saving: texts.saving, offline: `⚠ ${texts.offline}`, saved: `✓ ${texts.saved}` }[save]}
      </span>
      <span className="sp" />
      {life && <PanelButtons onOpen={onOpen} />}
      <button type="button" className="ib" id="gexit" aria-label={texts.leave} onClick={onLeave}>
        ⏸
      </button>
    </div>
  );
}

function cameraFor({ beat, kind }: Visit): Camera {
  if (kind === "intro" || kind === "decide" || kind === "timed" || kind === "recap") return "push";
  return beat.kind === "shot" ? beat.cam : "still";
}
/** Every picture fades in over the one before it, which is taken away afterwards. */
function Pictures({ visit }: { visit: Visit }) {
  const [shown, setShown] = useState<Visit[]>([visit]);
  useEffect(() => {
    setShown((others) => [...others.filter(({ count }) => count !== visit.count), visit]);
  }, [visit]);
  return (
    <div className="gpic" id="gpic">
      {shown.map((one) => (
        <Picture
          key={one.count}
          visit={one}
          onShown={() => setShown((others) => others.filter(({ count }) => count >= one.count))}
        />
      ))}
    </div>
  );
}
function Picture({ visit, onShown }: { visit: Visit; onShown: () => void }) {
  const { episode, picture, preferences } = useEpisode();
  const [isLoaded, setIsLoaded] = useState(false);
  const [camera] = useState(() => (preferences.value.motion ? cameraFor(visit) : "still"));
  useEffect(() => {
    if (!isLoaded) return;
    const timer = setTimeout(onShown, FADE_MS);
    return () => clearTimeout(timer);
  }, [isLoaded]);
  const [x, y] = episode.assets[visit.beat.img]?.focal ?? [50, 50];
  const focus = `${x}% ${y}%`;
  return (
    <img
      src={picture(visit.beat.img)}
      alt=""
      decoding="async"
      className={`${camera === "still" ? "" : `cam-${camera}`} ${isLoaded ? "in" : ""}`}
      style={{ objectPosition: focus, transformOrigin: focus }}
      onLoad={() => setIsLoaded(true)}
    />
  );
}

/** What can be opened in the picture. */
function Spots() {
  const { story, episode, life } = useEpisode();
  const { meaning } = useStoryText();
  const { beat } = useStore(story.status).visit;
  const spots: Spot[] = beat.kind === "explore" ? beat.spots : beat.kind === "shot" && beat.hot ? [beat.hot] : [];
  const { seen } = progressIn(life, episode.id);
  return (
    <>
      {beat.kind === "shot" && beat.overlay && (
        <span
          className="gover"
          style={{
            left: `${beat.overlay.x}%`,
            top: `${beat.overlay.y}%`,
            transform: `rotate(${beat.overlay.rot ?? 0}deg)`,
          }}
        >
          {beat.overlay.t}
        </span>
      )}
      {spots.map((spot) => (
        <button
          key={spot.id}
          type="button"
          className={`gspot${seen.includes(`${beat.id}:${spot.id}`) ? " seen" : ""}`}
          data-s={spot.id}
          style={{ left: `${spot.x}%`, top: `${spot.y}%`, width: `${spot.w}%`, height: `${spot.h}%` }}
          aria-label={`${spot.de} – ${meaning(spot)}`}
          onClick={async ({ currentTarget }) => {
            if (await story.look(spot)) feedback.find(currentTarget);
          }}
        >
          <span aria-hidden="true" />
          <em lang="de">{spot.de}</em>
        </button>
      ))}
    </>
  );
}

/** What the last action changed floats by in the corner. */
function Changes() {
  const { story, episode, life, texts } = useEpisode();
  const { change: last } = useStore(story.status);
  const toMoney = useMoney();
  const describe = () => {
    if (!last || !life) return [];
    const { money, energy, stress, confidence, rel = {}, block, day, clues, learned, pts } = last.change;
    return [
      money && `💶 ${money > 0 ? "+" : "−"}${toMoney(Math.abs(money))}`,
      energy && `⚡ ${texts.energy} ${signed(energy)}`,
      stress && `☁ ${texts.stress} ${signed(stress)}`,
      confidence && `★ ${texts.confidence} ${signed(confidence)}`,
      ...Object.entries(rel).map(([person, value]) => `♥ ${shortName(episode, person)} ${signed(value)}`),
      (block || day) && `⏱ ${texts.blocks[life.block]}`,
      clues && `🔎 ${texts.clues} +${clues.length}`,
      learned && `📘 +${learned}`,
      pts && `🎯 ${texts.points} +${pts}`,
    ].filter((text) => typeof text === "string");
  };
  return (
    <div className="gdelta on" id="gdelta" aria-live="polite">
      {describe().map((text) => (
        <span key={`${last?.count} ${text}`}>{text}</span>
      ))}
    </div>
  );
}
