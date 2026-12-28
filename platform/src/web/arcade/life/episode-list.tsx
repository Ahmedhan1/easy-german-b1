import { useCallback, useEffect, useState } from "react";
import "../../../../../10_platform/public/arcade/life.css";
import { setMotion } from "../effects";
import { useMessages } from "../messages";
import { Preferences } from "../preferences";
import { askOnce, mediaFolder, startSession } from "../server";
import type { Allowance } from "../server-types";
import { agreesToSession } from "../session";
import type { Translated } from "../story";
import { today } from "../today";
import { useStoryText } from "../use-story-text";
import { LEVELS, type Life, type StoryGame } from "./episode";
import { EpisodePlayer } from "./episode-player";
import { formatMoney, type LifePreferences, useStoryTexts } from "./life-context";
import { lifeSounds } from "./life-sounds";

interface EpisodeCard {
  id: string;
  season: number;
  season_title: Translated;
  episode: number;
  title: Translated;
  premise: Translated;
  cefr: string;
  minutes: number;
  cover: string;
}
interface ListData extends Allowance {
  open: true;
  may: boolean;
  episodes: EpisodeCard[];
  unlocked: string[];
  state: Life | null;
  runs: { chapter: string }[];
}
const LIFE_COVER = `${mediaFolder("germanlife", "s01e01")}BYGL_S01_E01_ENV_01_s.webp`;

export default function EpisodeList({ game, onLeave }: { game: StoryGame; onLeave: () => void }) {
  const texts = useStoryTexts(game);
  const { own } = useStoryText();
  const messages = useMessages();
  const [preferences] = useState<LifePreferences>(
    () =>
      new Preferences("gl_prefs", {
        size: 1,
        motion: !matchMedia("(prefers-reduced-motion: reduce)").matches,
        vol: 0.8,
        caps: "auto",
        timer: true,
      }),
  );
  useEffect(() => {
    const apply = () => setMotion(preferences.value.motion);
    apply();
    const stop = preferences.subscribe(apply);
    return () => {
      stop();
      setMotion(true);
    };
  }, [preferences]);
  const [list, setList] = useState<ListData | "failed">();
  const [starting, setStarting] = useState<string>();
  const [playing, setPlaying] = useState<string>();

  const load = useCallback(async () => {
    const answer = await askOnce<ListData | { open: false }>(`/api/me/arcade/life?game=${game}&day=${today()}`);
    setList(answer.ok && answer.open ? answer : "failed");
  }, [game]);
  useEffect(() => {
    void load();
  }, [load]);
  if (!list)
    return (
      <div className="loading" role="status">
        …
      </div>
    );
  if (list === "failed")
    return (
      <div className="note">
        <p>{texts.error}</p>
        <button type="button" className="abtn" id="gback" onClick={onLeave}>
          ← {texts.back}
        </button>
      </div>
    );

  const { state: life, episodes, unlocked, runs, may, staff } = list;
  async function begin(id: string, current: ListData) {
    lifeSounds.wake();
    lifeSounds.play("click");
    const isOpen = current.runs.some(({ chapter }) => chapter === id);
    if (!isOpen && !(await agreesToSession(current, texts, messages))) return;
    setStarting(id);
    const answer = await startSession(game, id);
    setStarting(undefined);
    if (answer.ok) {
      // the list behind the episode is seen again before the server has told what changed
      if (!isOpen) setList({ ...current, runs: [...current.runs, { chapter: id }] });
      return setPlaying(id);
    }
    const reasons: Record<string, string> = { mission: texts.missionFirst, limit: texts.limit };
    messages.notify(reasons[answer.error ?? ""] ?? texts.error, true);
    void load();
  }
  async function setLevel(level: string) {
    const answer = await askOnce("/api/me/arcade/life/prefs", { game, level, tr: level < "B1" });
    if (answer.ok) void load();
    else messages.notify(texts.error, true);
  }
  async function reset() {
    const answer = await askOnce("/api/me/arcade/life/reset", { game });
    messages.notify(answer.ok ? "✓" : texts.error, !answer.ok);
    void load();
  }
  const seasons = new Set(episodes.map(({ season }) => season));
  const [first] = episodes;
  const cover = game === "germanlife" ? LIFE_COVER : first && `${mediaFolder(game, first.id)}${first.cover}_s.webp`;
  return (
    <div className="ghome">
      <div className="ghero">
        <div className="ghbg" style={{ backgroundImage: cover && `url('${cover}')` }} />
        <div className="ghtx">
          <button type="button" className="abtn ghost sm" id="gback" onClick={onLeave}>
            ← {texts.back}
          </button>
          <h1>{texts.title}</h1>
          <p>{texts.intro}</p>
          {staff && <p className="gstaff">🛠 {texts.staff}</p>}
        </div>
      </div>
      {life && <Standing game={game} life={life} episodes={episodes.length} />}
      <div className="gset">
        <label>
          {texts.level}{" "}
          <select id="glvl" value={life?.level ?? LEVELS[0]} onChange={(event) => setLevel(event.currentTarget.value)}>
            {LEVELS.map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </label>
      </div>
      {[...seasons].map((number) => {
        const inSeason = episodes.filter(({ season }) => season === number);
        return (
          <section key={number} className="gseason">
            <header>
              <small>
                {texts.season} {number}
              </small>
              <h2>
                <span lang="de">{inSeason[0]?.season_title.de}</span> <small>{own(inSeason[0]?.season_title)}</small>
              </h2>
            </header>
            {inSeason.map((card) => {
              const isUnlocked = unlocked.includes(card.id);
              const progress = life?.ep[card.id];
              const isStarted = progress !== undefined || runs.some(({ chapter }) => chapter === card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  className={`gep${isUnlocked ? "" : " lock"}${progress?.done ? " won" : ""}`}
                  data-e={card.id}
                  disabled={!isUnlocked || !may || starting !== undefined}
                  onClick={() => begin(card.id, list)}
                >
                  <span
                    className="geth"
                    style={{ backgroundImage: `url('${mediaFolder(game, card.id)}${card.cover}_s.webp')` }}
                  />
                  <span className="gen">
                    {texts.episode} {card.episode}
                  </span>
                  <span className="get">
                    <b lang="de">{card.title.de}</b>
                    <small>
                      {own(card.title)} · {card.cefr} · ~{card.minutes} min
                    </small>
                    <small className="gp">{own(card.premise)}</small>
                  </span>
                  <span className="ges">
                    {!isUnlocked ? (
                      <>
                        <span aria-hidden="true">🔒</span>
                        <span className="sr">{texts.locked}</span>
                      </>
                    ) : progress?.done ? (
                      `✓ ${texts.done}`
                    ) : (
                      <em>{isStarted ? texts.goOn : texts.play} ▸</em>
                    )}
                  </span>
                </button>
              );
            })}
          </section>
        );
      })}
      {!episodes.length && <p className="muted">{texts.soon}</p>}
      <p className="gnote">ⓘ {texts.note}</p>
      {staff && (
        <button type="button" className="abtn ghost sm" id="greset" onClick={reset}>
          ↺ {texts.reset}
        </button>
      )}
      {playing && (
        <EpisodePlayer
          key={playing}
          game={game}
          id={playing}
          preferences={preferences}
          onLeave={() => {
            setPlaying(undefined);
            void load();
          }}
        />
      )}
    </div>
  );
}

/** Where the life, or the case, stands. */
function Standing({ game, life, episodes }: { game: StoryGame; life: Life; episodes: number }) {
  const texts = useStoryTexts(game);
  const { language } = useStoryText();
  const facts: [label: string, value: string | number | undefined][] =
    game === "last60"
      ? [
          [`🎯 ${texts.points}`, life.pts ?? 0],
          [`✓ ${texts.done}`, `${Object.values(life.ep).filter(({ done }) => done).length} / ${episodes}`],
          [`🔎 ${texts.clues}`, life.clues.length],
        ]
      : [
          [`${texts.day} ${life.day} · ${texts.days[(life.day - 1) % 7]}`, texts.blocks[life.block]],
          [texts.money, formatMoney(life.money, language)],
          [texts.home, texts.housing[life.housing] ?? life.housing],
          [texts.energy, life.energy],
        ];
  return (
    <div className="glife">
      {facts.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <b>
            <bdi>{value}</bdi>
          </b>
        </div>
      ))}
    </div>
  );
}
