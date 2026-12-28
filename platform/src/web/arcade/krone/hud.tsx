import { type PointerEvent, type ReactNode, useEffect, useRef } from "react";
import { useLanguage } from "../../lib/language";
import { SPIRE_STAGE } from "./isles";
import { type Held, journeyOf, type Kingdom, purseOf } from "./kingdom";
import { CALL_LINES, CRIES, LESSONS } from "./lines";
import { drawMap, MAP_SIZE } from "./minimap";
import { useKingdom, useKroneTexts } from "./parts";
import { isOrderDone, maxHealth } from "./realm";
import { ground, SITE, SITES } from "./terrain";
import { distance } from "./world";

const REACH_OF_DRAGON = 6.8;

/** What lies over the picture while the rider is on the way. */
export function Hud({ isHidden }: { isHidden: boolean }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { realm, world, fight } = kingdom;
  const isFighting = Boolean(fight);
  const map = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const context = map.current?.getContext("2d");
    if (context && !isHidden) drawMap(context, kingdom);
  });
  return (
    <div id="hud" hidden={isHidden}>
      <div className="top">
        <button type="button" id="realm" onClick={() => kingdom.open("intro")}>
          ♜ {realm.name}
        </button>
        <div id="stock">{purseOf(realm.bag)}</div>
        <button type="button" id="pause" aria-label={texts.pause} onClick={() => kingdom.open("help")}>
          II
        </button>
      </div>
      <canvas ref={map} id="map" width={MAP_SIZE} height={MAP_SIZE} />
      <button type="button" id="atlas" disabled={isFighting} onClick={() => kingdom.openInPeace("atlas")}>
        ✦ {texts.islands}
      </button>
      <Target />
      <Status />
      <div className="tools">
        <button type="button" id="saga" className="gold" onClick={() => kingdom.open("saga")}>
          ♛ {texts.saga} {isOrderDone(realm) && "✓"}
        </button>
        <button type="button" id="storm" disabled={isFighting} onClick={() => kingdom.openInPeace("briefing")}>
          ϟ {texts.storm}
        </button>
        <button type="button" id="build" disabled={isFighting} onClick={() => kingdom.openBuilding()}>
          {texts.build}
        </button>
        <button type="button" id="book" onClick={() => kingdom.open("journal")}>
          {texts.book}
        </button>
        <button type="button" id="raid" disabled={isFighting} onClick={() => kingdom.openInPeace("defence")}>
          ⚔ {texts.raid} {realm.wave + 1}
        </button>
      </div>
      <Stick kingdom={kingdom} />
      <div id="actions">
        <button type="button" id="mount" disabled={kingdom.isAirborne} onClick={() => kingdom.mount()}>
          {world.isMounted
            ? texts.dismount
            : distance(world, world.dragon) > REACH_OF_DRAGON
              ? texts.callDragon
              : texts.mount}
        </button>
        <button type="button" id="land" disabled={!world.isMounted} onClick={() => kingdom.land()}>
          {kingdom.isAirborne ? texts.land : texts.takeOff}
        </button>
        <HoldButton
          id="rise"
          held="rise"
          label={texts.climb}
          disabled={!world.isMounted}
          onClick={() => kingdom.nudge("rise")}
        >
          ↑
        </HoldButton>
        <HoldButton
          id="lower"
          held="sink"
          label={texts.descend}
          disabled={!world.isMounted}
          onClick={() => kingdom.nudge("sink")}
        >
          ↓
        </HoldButton>
        <HoldButton id="attack" held="attack" onClick={() => kingdom.attack()}>
          {world.isMounted ? texts.fire : texts.sword}
        </HoldButton>
      </div>
      <Learn />
    </div>
  );
}

function Target() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { world, destination, fight } = kingdom;
  const [x = 0, z = 0] = SITES[destination]?.place ?? [];
  const direction = Math.atan2(x - world.x, world.z - z) - world.heading;
  function press() {
    if (world.run) kingdom.showSpire();
    else if (fight) kingdom.faceTarget();
    else kingdom.open("destinations");
  }
  return (
    <button type="button" id="target" onClick={press}>
      {fight ? (
        texts.faceFoe
      ) : world.run ? (
        `▷ ${texts.spireHint} ${world.run.count}/3`
      ) : (
        <>
          <span style={{ display: "inline-block", transform: `rotate(${direction}rad)` }}>↑</span>{" "}
          {texts.sites[destination]} · {Math.round(distance(world, { x, z }))} m
        </>
      )}
    </button>
  );
}
function Status() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { realm, world, fight, siege, isAirborne } = kingdom;
  const height = Math.round(world.y - ground(world.x, world.z));
  const place = isAirborne ? `${height} m` : world.isMounted ? texts.onGround : texts.rider;
  return (
    <div id="status">
      {siege ? `🛡 ${siege.shield}` : `♥ ${realm.health}/${maxHealth(realm)}`}
      {"　"}
      {fight ? `⚔ ${world.enemies.length}` : place}
    </div>
  );
}
/** The German word of the place, or what the dragon calls. */
function Learn() {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { language } = useLanguage();
  const { world, siege, nearest, fight, lesson } = kingdom;
  const word = LESSONS[lesson]?.word;
  const site = nearest?.site ?? -1;
  let label = `▷ ${word?.de}${language === "de" ? "" : ` · ${word?.[language]}`}`;
  if (siege?.call !== undefined) label = `▷ ${CALL_LINES[siege.call]?.de} · ${Math.ceil(siege.callLeft)}`;
  if (site >= SITE.islands && !fight) label = `✦ ${texts.sites[site]}`;
  if (world.run) label = `▷ ${journeyOf(world.run.island, SPIRE_STAGE)?.de}`;
  return (
    <button type="button" id="learn" onClick={() => kingdom.learn()}>
      {label}
    </button>
  );
}

function HoldButton({
  id,
  held,
  label,
  disabled,
  onClick,
  children,
}: {
  id: string;
  held: Held;
  label?: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  const kingdom = useKingdom();
  return (
    <button
      type="button"
      id={id}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      onPointerDown={({ currentTarget, pointerId }) => {
        currentTarget.setPointerCapture(pointerId);
        kingdom.held.add(held);
      }}
      onLostPointerCapture={() => kingdom.held.delete(held)}
    >
      {children}
    </button>
  );
}

/** Pulls the dragon where the thumb goes. */
function Stick({ kingdom }: { kingdom: Kingdom }) {
  const knob = useRef<HTMLElement>(null);
  function pull(x: number, y: number, width: number) {
    Object.assign(kingdom.stick, { x, y: -y });
    if (knob.current) knob.current.style.translate = `${x * width * 0.32}px ${y * width * 0.32}px`;
  }
  function move({ currentTarget, clientX, clientY }: PointerEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const [x, y] = [clientX - left - width / 2, clientY - top - height / 2];
    const reach = Math.max(width * 0.34, Math.hypot(x, y));
    pull(x / reach, y / reach, width);
  }
  const { at } = kingdom.screen;
  useEffect(() => {
    if (at !== "play" && knob.current) knob.current.style.translate = "0px 0px";
  }, [at]);
  return (
    <div
      id="stick"
      dir="ltr"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        move(event);
      }}
      onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && move(event)}
      onLostPointerCapture={() => pull(0, 0, 0)}
    >
      <i ref={knob} />
      <span>↑</span>
    </div>
  );
}

const PHASES = ["I", "II", "III"];
const ARROWS = ["←", "→", "↑", "↓"];
/** As they are on the screen: left, up, down, right. */
const DIRECTIONS = [0, 2, 3, 1];
export function DuelHud({ timer }: { timer: React.RefObject<HTMLElement | null> }) {
  const kingdom = useKingdom();
  const texts = useKroneTexts();
  const { language } = useLanguage();
  const { duel, screen, isMeaningShown } = kingdom;
  const { mode, charge = 0, chain, path = [], steps = [] } = duel ?? {};
  const cry = CRIES[duel?.cry ?? 0];
  const meaning = language === "de" ? path.map((direction) => ARROWS[direction]).join(" ") : cry?.[language];
  function call() {
    if (mode === "warn") return `▷ ${cry?.de}`;
    if (mode === "open") return texts.fireOrHeal;
    if (mode === "strike") return chain ? "✓" : `−${duel?.damage}`;
    return duel?.heal ? "✚" : "⚡";
  }
  return (
    <section id="duel" hidden={screen.at !== "duel"}>
      <button type="button" id="hold" aria-label="Pause" onClick={() => kingdom.pauseDuel()}>
        II
      </button>
      <div id="gauges" dir="ltr">
        <b id="throne">
          VOLTAR　{PHASES[(duel?.phase ?? 1) - 1]}　{duel?.boss} / {duel?.total}
        </b>
        <div className="track">
          <i id="foe" style={{ width: `${(100 * (duel?.boss ?? 0)) / (duel?.total ?? 1)}%` }} />
        </div>
        <b id="shield">
          🛡 {duel?.health}　{"◆".repeat(charge) + "◇".repeat(3 - charge)}　×{chain}
        </b>
      </div>
      <div id="orders">
        <button type="button" id="call" dir="auto" onClick={() => kingdom.showMeaning()}>
          {call()}
        </button>
        <div className="track">
          <i id="timer" ref={timer} />
        </div>
        <div id="cue" dir="auto">
          {mode === "warn" && (isMeaningShown ? `${meaning}　` : "")}
          {mode === "warn" && path.map((_, i) => ARROWS[steps[i] ?? -1] ?? "·").join(" ")}
        </div>
      </div>
      <div id="maneuver" dir="ltr" hidden={mode !== "warn"}>
        {DIRECTIONS.map((direction) => (
          <button key={direction} type="button" id={`dir${direction}`} onClick={() => kingdom.steerDuel(direction)}>
            {ARROWS[direction]}
          </button>
        ))}
      </div>
      <div id="counter" hidden={mode !== "open"}>
        <button type="button" id="fire" className="gold" onClick={() => kingdom.commandDuel("fire")}>
          {texts.fire} · F
        </button>
        <button type="button" id="burst" disabled={!duel?.canBurst} onClick={() => kingdom.commandDuel("burst")}>
          {texts.fury} ×3 · X
        </button>
        <button
          type="button"
          id="heal"
          disabled={duel && duel.health >= duel.kit.armour}
          onClick={() => kingdom.commandDuel("heal")}
        >
          {texts.heal} · H
        </button>
      </div>
    </section>
  );
}
