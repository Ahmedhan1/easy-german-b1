import { type ReactNode, useState } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import { Store, useStore } from "../store";
import type { Campaign, Stage } from "./campaign";
import { isOpen, KINDS, MAX_STARS, RELICS, STAGES_PER_REALM, starsIn } from "./campaign";
import { type Flight, WAVES } from "./flight";
import { canSave, highScore } from "./logbook";
import { DRACHE_TEXTS } from "./texts";

export const useDracheTexts = () => useTexts(DRACHE_TEXTS);

export function Button({
  id,
  look = "",
  disabled,
  onClick,
  children,
}: {
  id: string;
  look?: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" id={id} className={look} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
const Front = ({ children }: { children: ReactNode }) => (
  <main id="ui" className="front">
    {children}
  </main>
);
export const Card = ({ look = "", children }: { look?: string; children: ReactNode }) => (
  <Front>
    <section className={`card ${look}`}>{children}</section>
  </Front>
);
function Face({ hero }: { hero: number }) {
  const { heroes } = useDracheTexts();
  return (
    <div
      className="face"
      style={{ backgroundPosition: `${hero * 50}% center` }}
      role="img"
      aria-label={heroes[hero]?.name}
    />
  );
}
export function MapButton({ onMap, look }: { onMap: () => void; look?: string }) {
  const texts = useDracheTexts();
  return (
    <Button id="map" look={look} onClick={onMap}>
      {texts.campaign}
    </Button>
  );
}
const stageNumber = (index: number) => `${index + 1}　/　18`;
const starRow = (count: number) => "★".repeat(count) + "☆".repeat(MAX_STARS - count);

export function Menu({ onMap, onFly }: { onMap: () => void; onFly: (isDaily: boolean) => void }) {
  const texts = useDracheTexts();
  return (
    <Front>
      <section className="hero">
        <small>✦ DABEI ARCADE　 /　 3D</small>
        <h1 dir="ltr">
          Drachen<span>flug</span>
        </h1>
        <p>{texts.intro}</p>
        <small>
          ★ {highScore()}　·　{texts.bestFlight}
        </small>
        <div className="row">
          <Button id="map" look="gold" onClick={onMap}>
            {texts.campaign} · 18
          </Button>
          <Button id="play" onClick={() => onFly(false)}>
            {texts.quickFlight}
          </Button>
          <Button id="daily" onClick={() => onFly(true)}>
            {texts.dailyRun}
          </Button>
        </div>
        <div className="row">
          <a href="/arcade/">‹ Arcade</a>
        </div>
      </section>
    </Front>
  );
}

export function Briefing({
  isDaily,
  onStart,
  onHome,
}: {
  isDaily: boolean;
  onStart: (isEasy: boolean) => void;
  onHome: () => void;
}) {
  const texts = useDracheTexts();
  return (
    <Card>
      <small>01　/　03</small>
      <h1>{texts.realms[0]}</h1>
      <p>{texts.help}</p>
      <p>{texts.rules}</p>
      <Button id="go" look="gold" onClick={() => onStart(false)}>
        {texts.start}
      </Button>
      {!isDaily && (
        <Button id="easy" onClick={() => onStart(true)}>
          {texts.easyPace}
        </Button>
      )}
      <Button id="home" onClick={onHome}>
        {texts.home}
      </Button>
    </Card>
  );
}

export function CampaignMap({
  campaign,
  firstRealm,
  onStage,
  onHome,
}: {
  campaign: Campaign;
  firstRealm: number;
  onStage: (index: number) => void;
  onHome: () => void;
}) {
  const texts = useDracheTexts();
  const [realm, setRealm] = useState(firstRealm);
  const stars = starsIn(campaign);
  const hero = texts.heroes[realm];
  const ending = texts.vows[realm]?.endings[campaign.ways[realm] ?? -1];
  return (
    <Front>
      <section className="book">
        <div className="bookhead">
          <Button id="home" onClick={onHome}>
            ‹ {texts.home}
          </Button>
          <b>
            {texts.campaign}　★ {`${stars}/54`}
          </b>
        </div>
        <nav>
          {texts.realms.map((name, i) => (
            <Button key={name} id={`chapter${i}`} look={i === realm ? "gold" : ""} onClick={() => setRealm(i)}>
              {name}
            </Button>
          ))}
        </nav>
        <div className="page">
          <article>
            <Face hero={realm} />
            <h2>
              {hero?.name} · {hero?.title}
            </h2>
            <p>{hero?.story}</p>
            {ending && <small>✦ {ending}</small>}
          </article>
          <div className="trail">
            {KINDS.map((kind, i) => {
              const index = realm * STAGES_PER_REALM + i;
              const open = isOpen(campaign, index);
              return (
                <Button key={kind} id={`stage${index}`} disabled={!open} onClick={() => onStage(index)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <b>{texts.stages[index]}</b>
                    <br />
                    <small>{texts.stageKinds[i]}</small>
                  </div>
                  <em>{open ? starRow(campaign.stars[index] ?? 0) : "🔒"}</em>
                </Button>
              );
            })}
          </div>
        </div>
        <div className="relics">
          {RELICS.map((needed, i) => (
            <small key={needed}>
              {stars >= needed ? "✓" : `★ ${needed}`} · {texts.relics[i]}
            </small>
          ))}
        </div>
        {!canSave() && texts.noSaving}
      </section>
    </Front>
  );
}

export function Crew({
  stage,
  hero,
  onHero,
  onStart,
  onMap,
}: {
  stage: Stage;
  hero: number;
  onHero: (hero: number) => void;
  onStart: () => void;
  onMap: () => void;
}) {
  const texts = useDracheTexts();
  const kind = KINDS.indexOf(stage.kind);
  return (
    <Card look="party">
      <small>{stageNumber(stage.index)}</small>
      <h1>{texts.stages[stage.index]}</h1>
      <p>
        {texts.goals[kind]} × {stage.goal}　·　{stage.kind === "boss" ? texts.stageKinds[kind] : texts.fourWaves}
      </p>
      <div className="partyrow">
        {texts.heroes.map(({ name }, i) => (
          <Button key={name} id={`hero${i}`} look={i === hero ? "chosen" : ""} onClick={() => onHero(i)}>
            <Face hero={i} />
            {name}
          </Button>
        ))}
      </div>
      <b>{texts.heroes[hero]?.gift}</b>
      <p>{texts.help}</p>
      <small>{texts.focusHelp}</small>
      <div>
        <Button id="begin" look="gold" onClick={onStart}>
          {texts.start}
        </Button>
        <MapButton onMap={onMap} />
      </div>
    </Card>
  );
}

/** Before the boss of a realm: one of two ways, which changes the fight and the end of the story. */
export function Council({
  stage,
  onChoose,
  onMap,
}: {
  stage: Stage;
  onChoose: (way: number) => void;
  onMap: () => void;
}) {
  const texts = useDracheTexts();
  const vow = texts.vows[stage.realm];
  return (
    <Card look="council">
      <Face hero={stage.realm} />
      <h2>{texts.stages[stage.index]}</h2>
      <p>{vow?.question}</p>
      {vow?.ways.map((way, i) => (
        <Button key={way} id={`choice${i}`} look="pick" onClick={() => onChoose(i)}>
          {way}
        </Button>
      ))}
      <MapButton onMap={onMap} />
    </Card>
  );
}

export interface StageResult {
  stage: Stage;
  rank: number;
  starsBefore: number;
  campaign: Campaign;
  /** The moves of a puzzle, or what was reached of the goal. */
  done: number;
  mistakes: readonly string[];
}
export function StageEnd({
  result: { stage, rank, starsBefore, campaign, done, mistakes },
  onStage,
  onMap,
}: {
  result: StageResult;
  onStage: (index: number) => void;
  onMap: () => void;
}) {
  const texts = useDracheTexts();
  const isWon = rank > 0;
  const isTheEnd = isWon && stage.index === texts.stages.length - 1;
  const isPuzzle = stage.goal === 0;
  const starsNow = starsIn(campaign);
  return (
    <Card>
      <small>
        {stageNumber(stage.index)} · {texts.stages[stage.index]}
      </small>
      <h1>{isTheEnd ? texts.sisterIsHome : isWon ? starRow(rank) : texts.anotherRoute}</h1>
      {RELICS.map((needed, i) => starsBefore < needed && starsNow >= needed && <p key={needed}>✦ {texts.relics[i]}</p>)}
      <p>{isPuzzle ? `${done} · ${texts.moves}` : `${texts.goals[KINDS.indexOf(stage.kind)]} ${done}/${stage.goal}`}</p>
      <GermanLines lines={mistakes} />
      {isWon &&
        stage.kind === "boss" &&
        campaign.ways.map(
          (way, realm) =>
            way >= 0 &&
            (isTheEnd || realm === stage.realm) && <p key={texts.realms[realm]}>✦ {texts.vows[realm]?.endings[way]}</p>,
        )}
      <div>
        {isWon && !isTheEnd && (
          <Button id="nextStage" look="gold" onClick={() => onStage(stage.index + 1)}>
            {texts.next}
          </Button>
        )}
        <Button id="repeat" onClick={() => onStage(stage.index)}>
          {texts.replay}
        </Button>
        <MapButton onMap={onMap} />
      </div>
    </Card>
  );
}
const GermanLines = ({ lines }: { lines: readonly string[] }) =>
  lines.map((line, i) => (
    <p key={`${i}${line}`} dir="ltr" lang="de">
      {line}
    </p>
  ));

/** The end of a quick flight. */
export function FlightEnd({
  flight,
  isWon,
  onAgain,
  onHome,
}: {
  flight: Flight;
  isWon: boolean;
  onAgain: () => void;
  onHome: () => void;
}) {
  const texts = useDracheTexts();
  const { score, realm, marks, rings, combo, mistakes } = flight;
  return (
    <Card>
      <small>
        ✦ {score}　·　◆ {`${realm * 3 + marks}/9`}
      </small>
      <p>
        ◎ {rings}　·　{texts.streak} ×{combo}
      </p>
      <h1>{isWon ? texts.won : texts.lost}</h1>
      {mistakes.length > 0 && <p>{texts.reviewCalls}</p>}
      <GermanLines lines={mistakes} />
      <Button id="retry" look="gold" onClick={onAgain}>
        {texts.flyAgain}
      </Button>
      <Button id="home" onClick={onHome}>
        {texts.home}
      </Button>
    </Card>
  );
}

export function PowerChoice({ flight, onChoose }: { flight: Flight; onChoose: (power: number) => void }) {
  const texts = useDracheTexts();
  return (
    <Card>
      <small>
        ✦ {flight.score}　 /　{texts.realms[flight.realm + 1]}
      </small>
      <h1>{texts.choosePower}</h1>
      {texts.powers.map(
        ({ name, text }, power) =>
          !flight.powers.has(power) && (
            <Button key={name} id={`perk${power}`} look="pick" onClick={() => onChoose(power)}>
              <b>{name}</b>
              {text}
            </Button>
          ),
      )}
    </Card>
  );
}

export function PauseMenu({ realm, onResume, onHome }: { realm: number; onResume: () => void; onHome: () => void }) {
  const texts = useDracheTexts();
  return (
    <Card>
      <h1>{texts.realms[realm]}</h1>
      <p>{texts.help}</p>
      <Button id="resume" look="gold" onClick={onResume}>
        {texts.resume}
      </Button>
      <Button id="home" onClick={onHome}>
        {texts.home}
      </Button>
    </Card>
  );
}

/** What the page shows of a flight. Seconds are whole here, so that it changes a few times a second and not with every frame. */
const readings = (flight: Flight) => ({
  hearts: flight.hearts,
  score: flight.score,
  combo: flight.combo,
  marks: flight.marks,
  goal: flight.goal,
  waves: flight.waves,
  realm: flight.realm,
  energy: flight.energy,
  isShielded: flight.shield > 0,
  canFire: flight.canFire,
  reload: Math.ceil(flight.reload),
  focus: Math.ceil(flight.focus),
  focusPause: Math.ceil(flight.focusPause),
  mission: flight.isAtGates ? flight.mission : undefined,
  chosenGate: flight.chosenGate,
});
export class Instruments extends Store<ReturnType<typeof readings>> {
  constructor(private readonly flight: Flight) {
    super(readings(flight));
  }
  read() {
    const now = readings(this.flight);
    const names = Object.keys(now) as (keyof typeof now)[];
    if (names.some((name) => now[name] !== this.value[name])) this.set(now);
  }
}

export function Cockpit({
  flight,
  instruments,
  isMuted,
  onMute,
  onPause,
  gates,
}: {
  flight: Flight;
  instruments: Instruments;
  isMuted: boolean;
  onMute: () => void;
  onPause: () => void;
  gates: Map<number, HTMLButtonElement>;
}) {
  const texts = useDracheTexts();
  const { language } = useLanguage();
  const now = useStore(instruments);
  const { mission, goal, marks, realm, reload, focus, focusPause } = now;
  const { stage } = flight;
  const kind = stage ? KINDS.indexOf(stage.stage.kind) : -1;
  const act = (change: () => void) => () => {
    change();
    instruments.read();
  };
  const meaning =
    mission &&
    { ar: mission.ar, en: mission.en, de: mission.call.includes("…") ? "Ergänze den Satz" : "Wähle das passende Tor" }[
      language
    ];
  return (
    <>
      <main id="ui">
        <div className="hud">
          <div className="info">
            <strong className="hp">{"♥".repeat(Math.max(0, now.hearts))}</strong>
            <br />
            <small id="points">
              ✦ {now.score}　×{now.combo + 1}
            </small>
          </div>
          <div className="info" id="progress">
            {stage
              ? `${marks}/${goal}`
              : `${realm === 2 ? "♛ " : `0${realm + 1}　`}${"◆".repeat(marks)}${"◇".repeat(goal - marks)}`}
          </div>
          <button type="button" id="pause" aria-label={texts.pause} onClick={onPause}>
            II
          </button>
        </div>
        {stage && (
          <div id="partner">
            <Face hero={stage.hero} />
            <b>{texts.heroes[stage.hero]?.name}</b>
          </div>
        )}
        <div className="task" dir={flight.isRace ? "auto" : "ltr"}>
          {flight.isRace ? texts.goals[kind] : mission ? <b lang="de">{mission.call}</b> : <b>{texts.realms[realm]}</b>}
        </div>
        {stage && (
          <Button id="focus" disabled={focusPause > 0} onClick={act(() => flight.concentrate())}>
            {focus > 0 ? `◷ ${focus}` : focusPause > 0 ? `Q ${focusPause}` : "◷ Q"}
          </Button>
        )}
        <div className="controls">
          <button type="button" id="voice" aria-label={texts.sound} aria-pressed={!isMuted} onClick={onMute}>
            {isMuted ? "♪ ×" : "♪"}
          </button>
          <Button id="flare" disabled={!now.canFire} onClick={act(() => flight.fire())}>
            {reload > 0 ? `${reload}s` : texts.fire}
          </Button>
          <span className="hint" dir="auto">
            {flight.isRace ? `${now.waves} / ${WAVES}　·　${texts.stageKinds[kind]}` : (meaning ?? texts.steer)}
          </span>
          <Button id="shield" disabled={!now.energy || now.isShielded} onClick={act(() => flight.raiseShield())}>
            {`${now.isShielded ? "✦" : "⬡"} ${now.energy}/3`}
          </Button>
        </div>
      </main>
      <div id="labels">
        {mission &&
          flight.things.map(({ name }, i) => (
            <button
              key={name}
              ref={(button) => {
                if (button) gates.set(i, button);
                return () => void gates.delete(i);
              }}
              type="button"
              lang="de"
              data-gate={i}
              className={`${realm === 0 ? "symbol" : ""} ${now.chosenGate === i ? "chosen" : ""}`}
              onClick={act(() => flight.takeGate(i))}
            >
              {name}
            </button>
          ))}
      </div>
    </>
  );
}
