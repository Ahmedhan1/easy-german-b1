import { useCallback, useEffect, useState } from "react";
import { useTexts } from "../../lib/language";
import { readText, writeText } from "../../lib/storage";
import "../../../../../10_platform/public/arcade/lod.css";
import { useMessages } from "../messages";
import { Preferences } from "../preferences";
import { askOnce, mediaFolder, startSession, UNLIMITED } from "../server";
import type { Allowance, GameId } from "../server-types";
import { agreesToSession } from "../session";
import type { Translated } from "../story";
import { today } from "../today";
import { useStoryText } from "../use-story-text";
import type { StageJudged, StageProgress } from "./stage";
import { StagePlayer, type StageRun } from "./stage-player";
import { stageSounds } from "./stage-sounds";
import type { StagePreferences } from "./stage-text";
import { STAGE_TEXTS } from "./texts";

interface StageTile {
  id: string;
  level: number;
  n: number;
  title: string;
  title_ar: string;
  title_en: string;
}
interface LevelMapData extends Allowance {
  open: true;
  games: GameId[];
  stages: StageTile[];
  unlocked: string[];
  best: Record<string, { best: number }>;
  week: string;
  board: { rank: number; name: string; pts: number; me: boolean }[];
  me: { rank: number; pts: number } | null;
  runs: { chapter: string }[];
}

const CASES: (Translated & { cefr: string })[] = [
  { de: "Die Gästeliste", ar: "قائمة الضيوف", en: "The Guest List", cefr: "A1" },
  { de: "Ein Signal ohne Zug", ar: "إشارة بلا قطار", en: "A Signal Without a Train", cefr: "A2" },
  { de: "Die geliehene Stimme", ar: "الصوت المستعار", en: "The Borrowed Voice", cefr: "A2+" },
  { de: "Die verschwundene Förderung", ar: "المنحة المختفية", en: "The Vanished Grant", cefr: "B1" },
  { de: "Der Zeugenraum", ar: "غرفة الشهود", en: "The Witness Room", cefr: "B1+" },
  { de: "Das Haus der Versionen", ar: "بيت النُسخ", en: "The House of Versions", cefr: "B2" },
  { de: "Die Anhörung", ar: "جلسة الاستماع", en: "The Hearing", cefr: "B2+" },
];
const MEDALS = ["🥇", "🥈", "🥉"];
const LISTED_RANKS = 20;
/** The level whose ranking is shown; it is remembered until the tab is closed. */
const LEVEL_KEY = "lod_lv";
const starsFor = (score: number) => (score >= 90 ? 3 : score >= 70 ? 2 : score >= 40 ? 1 : 0);
const mayPlay = ({ staff, games }: LevelMapData) => staff || games.includes("lieordie");

export default function LevelMap({ onLeave }: { onLeave: () => void }) {
  const texts = useTexts(STAGE_TEXTS);
  const { language, own } = useStoryText();
  const messages = useMessages();
  const [preferences] = useState<StagePreferences>(
    () =>
      new Preferences("lod_prefs", {
        vol: 0.9,
        mus: 0.6,
        tr: language !== "de",
        fx: !matchMedia("(prefers-reduced-motion: reduce)").matches,
        timer: true,
      }),
  );
  const [level, setLevel] = useState(() => Number(readText(() => sessionStorage, LEVEL_KEY)));
  const [map, setMap] = useState<LevelMapData | "failed">();
  const [run, setRun] = useState<StageRun>();
  const [starting, setStarting] = useState<string>();

  const load = useCallback(async () => {
    const path = `/api/me/arcade/lod?day=${today()}${level ? `&level=${level}` : ""}`;
    const answer = await askOnce<LevelMapData | { open: false }>(path);
    const next = answer.ok && answer.open ? answer : "failed";
    setMap(next);
    return next;
  }, [level]);
  useEffect(() => {
    void load();
  }, [load]);

  if (!map)
    return (
      <div className="loading" role="status">
        …
      </div>
    );
  if (map === "failed")
    return (
      <div className="note">
        <p>{texts.error}</p>
        <button type="button" className="abtn" id="lback" onClick={onLeave}>
          ← {texts.back}
        </button>
      </div>
    );

  async function begin(stage: string, current: LevelMapData) {
    stageSounds.play("click");
    const isOpen = current.runs.some((other) => other.chapter === stage);
    if (!isOpen && !(await agreesToSession(current, texts, messages))) return;
    setStarting(stage);
    const isRepeated = !isOpen && Boolean(current.best[stage]);
    const answer = await startSession<StageProgress, StageJudged>("lieordie", stage, isRepeated);
    setStarting(undefined);
    if (answer.ok) return setRun(answer.run);
    const reasons: Record<string, string> = {
      mission: texts.missionFirst,
      limit: texts.limit,
      order: texts.orderFirst,
      subscribe: texts.forPlans,
    };
    messages.notify(reasons[answer.error ?? ""] ?? texts.error, true);
    void load();
  }
  const { stages, best, unlocked, board, me, week, staff, left, daily } = map;
  const stageAfter = run && stages[stages.findIndex(({ id }) => id === run.chapter) + 1]?.id;
  async function leaveStage(toNext: boolean) {
    setRun(undefined);
    const next = await load();
    if (toNext && stageAfter && next !== "failed" && mayPlay(next) && next.unlocked.includes(stageAfter))
      await begin(stageAfter, next);
  }
  const levels = CASES.map((story, i) => ({
    ...story,
    number: i + 1,
    stages: stages.filter((stage) => stage.level === i + 1).sort((a, b) => a.n - b.n),
  })).filter((story) => story.stages.length);
  return (
    <div className="lhome">
      <div className="lhero">
        <div
          className="lhbg"
          style={{ backgroundImage: `url('${mediaFolder("lieordie", stages[0]?.id ?? "s0101")}sc01d.webp')` }}
        />
        <div className="lhtx">
          <button type="button" className="abtn ghost sm" id="lback" onClick={onLeave}>
            ← {texts.back}
          </button>
          <h1 className="lglitch" data-t={texts.title}>
            {texts.title}
          </h1>
          <p>{texts.intro}</p>
          {!staff && daily < UNLIMITED && (
            <p className="lmeta">
              {texts.sessions}:{" "}
              <b dir="ltr">
                {left} / {daily}
              </b>
            </p>
          )}
          {!mayPlay(map) && <p className="lwarn">{texts.forPlans}</p>}
        </div>
      </div>
      <div className="lgrid">
        <div className="lmap">
          {levels.map((story) => (
            <section key={story.number} className="lseason" style={{ "--i": story.number }}>
              <header>
                <span className="lnum">{story.number}</span>
                <div>
                  <small>
                    {texts.level} {story.number} · {story.cefr}
                  </small>
                  <h2>
                    <span lang="de">{story.de}</span>
                  </h2>
                  <p>{own(story)}</p>
                </div>
                <span className="lprog">
                  {story.stages.filter(({ id }) => best[id]).length}/{story.stages.length}
                </span>
              </header>
              <div className="ltiles">
                {story.stages.map((stage) => (
                  <Tile
                    key={stage.id}
                    stage={stage}
                    isUnlocked={unlocked.includes(stage.id)}
                    isStarted={map.runs.some((other) => other.chapter === stage.id)}
                    best={best[stage.id]?.best}
                    onPlay={mayPlay(map) && starting === undefined ? () => begin(stage.id, map) : undefined}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="lside">
          <h2>
            🏆 {texts.board} <small>{week}</small>
          </h2>
          {/* biome-ignore lint/a11y/useSemanticElements: buttons, not fields of a form */}
          <div className="ltabs" role="group" aria-label={texts.level}>
            {[0, ...levels.map(({ number }) => number)].map((number) => (
              <button
                key={number}
                type="button"
                className={number === level ? "on" : ""}
                data-lv={number}
                aria-pressed={number === level}
                onClick={() => {
                  writeText(() => sessionStorage, LEVEL_KEY, String(number));
                  setLevel(number);
                }}
              >
                {number ? `${texts.level} ${number}` : texts.all}
              </button>
            ))}
          </div>
          {board.length ? (
            <ol className="lboard">
              {board.map(({ rank, name, pts, me: isMe }) => (
                <li key={rank} className={isMe ? "me" : ""}>
                  <span className="rk">{MEDALS[rank - 1] ?? rank}</span>
                  <b>
                    {name} {isMe && <small>({texts.you})</small>}
                  </b>
                  <span>{pts}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="lmuted">{texts.emptyBoard}</p>
          )}
          {me && me.rank > LISTED_RANKS && (
            <p className="lme">
              {texts.you}: #{me.rank} · {me.pts}
            </p>
          )}
        </aside>
      </div>
      {run && (
        <StagePlayer
          key={run.id}
          run={run}
          preferences={preferences}
          hasNext={Boolean(stageAfter)}
          onLeave={leaveStage}
        />
      )}
    </div>
  );
}

function Tile({
  stage: { id, n, title, title_ar, title_en },
  isUnlocked,
  isStarted,
  best,
  onPlay,
}: {
  stage: StageTile;
  isUnlocked: boolean;
  isStarted: boolean;
  best: number | undefined;
  onPlay: (() => void) | undefined;
}) {
  const texts = useTexts(STAGE_TEXTS);
  const { language } = useStoryText();
  const isWon = best !== undefined;
  const stars = starsFor(best ?? 0);
  return (
    <button
      type="button"
      className={`ltile${isUnlocked ? "" : " lock"}${isWon ? " won" : ""}`}
      data-s={id}
      disabled={!isUnlocked || !onPlay}
      onClick={onPlay}
      onPointerEnter={() => stageSounds.hover()}
    >
      {!isUnlocked && <span className="sr">{texts.locked}</span>}
      {isWon && <span className="sr">{texts.best}</span>}
      <span className="lth" style={{ backgroundImage: `url('${mediaFolder("lieordie", id)}sc01a.webp')` }} />
      <span className="ltn">{n}</span>
      <span className="ltt">
        <b lang="de">{title}</b>
        <small>{language === "ar" ? title_ar : title_en}</small>
      </span>
      <span className="lts">
        {isUnlocked ? (
          <>
            {isWon && (
              <i className="stars" aria-hidden="true">
                {"★".repeat(stars)}
                {"☆".repeat(3 - stars)}
              </i>
            )}
            {isStarted ? (
              <em className="go">{texts.goOn} ▸</em>
            ) : isWon ? (
              <em>{best}</em>
            ) : (
              <em className="go">{texts.play} ▸</em>
            )}
          </>
        ) : (
          "🔒"
        )}
      </span>
    </button>
  );
}
