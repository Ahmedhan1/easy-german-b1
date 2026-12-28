import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLanguage } from "../../lib/language";
import { playWild } from "../wild-sounds";
import type { DuelEvent } from "./duel";
import { DuelHud, Hud } from "./hud";
import { Atlas, Design, Island } from "./island-panels";
import { listenToKeys } from "./keys";
import { Kingdom, type Screen } from "./kingdom";
import { loadRealm, saveRealm } from "./logbook";
import {
  Briefing,
  Construction,
  Defence,
  Destinations,
  DuelPause,
  Help,
  Intro,
  Journal,
  Lesson,
  Saga,
  TearDown,
  Verdict,
} from "./panels";
import { KingdomProvider, useKroneTexts } from "./parts";
import type { Valley } from "./valley";

const MAX_FRAME_S = 0.094;
const NOTICE_MS = 2800;
const DUEL_SOUNDS = {
  move: "move",
  dodge: "dodge",
  hit: "hit",
  warn: "warn",
  fire: "fire",
  heal: "heal",
  burst: "burst",
  win: "win",
  loss: "loss",
  open: undefined,
  miss: undefined,
} as const satisfies Record<DuelEvent, unknown>;
const LOOKS: Partial<Record<Screen["at"], string>> = {
  intro: "intro",
  briefing: "intro tempest",
  construction: "building",
  design: "planning",
};
/** The picture moves behind these; behind other cards it stands still. */
const DRAWN: Screen["at"][] = ["play", "construction", "design"];

/** The page of the game: the picture, what lies over it, and one card at a time. */
export function Krone() {
  const texts = useKroneTexts();
  const { language } = useLanguage();
  const canvas = useRef<HTMLCanvasElement>(null);
  const timer = useRef<HTMLElement>(null);
  const panel = useRef<HTMLElement>(null);
  const [valley, setValley] = useState<Valley | "none">();
  const [notice, setNotice] = useState("");
  const [isVoiceOn, setVoiceOn] = useState(true);
  const [game] = useState(() => newGame());

  /** The game is not a value of React: it says when the page has to be drawn again. */
  function newGame() {
    const clip = new Audio();
    const voice = { isOn: true };
    let version = 0;
    let listener: (() => void) | undefined;
    let noticeTimer: ReturnType<typeof setTimeout> | undefined;
    function notify(text: string) {
      clearTimeout(noticeTimer);
      setNotice(text);
      noticeTimer = setTimeout(() => setNotice(""), NOTICE_MS);
    }
    function speak(recording: number) {
      if (!voice.isOn) return;
      clip.src = `/arcade/krone/speech/${recording}.mp3?v=2`;
      const { src } = clip;
      clip.play().catch(({ name }: DOMException) => {
        // the browser wants a tap before it plays anything; another line taking over is no failure
        if (name === "NotAllowedError" && clip.src === src) notify(texts.tapToHear);
      });
    }
    const kingdom = new Kingdom(loadRealm(), texts, language, {
      notify,
      speak,
      silence: () => clip.pause(),
      duelSound(event) {
        const sound = DUEL_SOUNDS[event];
        if (voice.isOn && sound) playWild(sound);
      },
      save: saveRealm,
      changed() {
        version++;
        listener?.();
      },
    });
    return {
      kingdom,
      voice,
      speak,
      version: () => version,
      subscribe(next: () => void) {
        listener = next;
        return () => {
          listener = undefined;
        };
      },
    };
  }
  const { kingdom, speak } = game;
  useSyncExternalStore(game.subscribe, game.version);
  const { screen, realm } = kingdom;

  useEffect(() => {
    import("./valley")
      .then((module) => canvas.current && setValley(new module.Valley(canvas.current)))
      .catch((error) => {
        setValley("none");
        throw error;
      });
  }, []);
  useEffect(() => listenToKeys(kingdom), [kingdom]);

  useEffect(() => {
    if (!valley || valley === "none") return;
    const picture = valley;
    let frame = 0;
    let last = 0;
    let built: unknown;
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      const seconds = Math.min(MAX_FRAME_S, (now - last) / 1000);
      last = now;
      const before = kingdom.screen.at;
      kingdom.step(seconds);
      const { duel, world } = kingdom;
      // the buildings only change together with what stands in the way
      if (built !== world.blocks) {
        built = world.blocks;
        picture.build(realm.lots, realm.levels);
      }
      if (duel && kingdom.screen.at === "duel") {
        picture.duel(duel, realm.breed);
        if (timer.current) timer.current.style.width = `${(100 * duel.left) / duel.span}%`;
      } else if (DRAWN.includes(before)) picture.draw(world, kingdom.now, seconds);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [valley, kingdom, realm]);

  // a new card begins at its top
  useEffect(() => void panel.current?.scrollTo(0, 0), [screen]);

  function pick({ clientX, clientY }: { clientX: number; clientY: number }) {
    if (screen.at !== "design" || !valley || valley === "none") return;
    const tile = valley.pick(clientX, clientY, screen.island);
    if (tile !== undefined) kingdom.chooseTile(tile);
  }
  const isReady = valley !== undefined && valley !== "none";
  const isCard = !isReady || (screen.at !== "play" && screen.at !== "duel");
  return (
    <KingdomProvider value={kingdom}>
      <canvas
        ref={canvas}
        id="world"
        onPointerDown={(event) => {
          if (screen.at === "design") return pick(event);
          event.currentTarget.setPointerCapture(event.pointerId);
          kingdom.isLooking = true;
        }}
        onPointerMove={({ currentTarget, pointerId, movementX, movementY }) => {
          if (!currentTarget.hasPointerCapture(pointerId)) return;
          const { world } = kingdom;
          world.orbit += movementX * 0.008;
          world.pitch = Math.max(-0.19, Math.min(0.74, world.pitch + movementY * 0.004));
        }}
        onLostPointerCapture={() => {
          kingdom.isLooking = false;
        }}
        onWheel={({ deltaY }) => {
          const { world } = kingdom;
          world.zoom = Math.max(0.65, Math.min(1.65, world.zoom + deltaY * 0.001));
        }}
      />
      <Hud isHidden={isCard || screen.at !== "play"} />
      <DuelHud timer={timer} />
      <div id="notice" role="status">
        {notice}
      </div>
      <main ref={panel} id="panel" className={LOOKS[screen.at] ?? ""} hidden={!isCard}>
        {valley === undefined && "…"}
        {valley === "none" && "WebGL 2 required"}
        {isReady && isCard && (
          <section className="card">
            <Card
              screen={screen}
              speak={speak}
              isVoiceOn={isVoiceOn}
              onVoice={() => {
                game.voice.isOn = !isVoiceOn;
                setVoiceOn(!isVoiceOn);
              }}
            />
          </section>
        )}
      </main>
    </KingdomProvider>
  );
}

interface CardProps {
  screen: Screen;
  speak: (recording: number) => void;
  isVoiceOn: boolean;
  onVoice: () => void;
}
function Card({ screen, speak, isVoiceOn, onVoice }: CardProps) {
  switch (screen.at) {
    case "intro":
      return <Intro />;
    case "help":
      return <Help isVoiceOn={isVoiceOn} onVoice={onVoice} />;
    case "lesson":
      return <Lesson lesson={screen.lesson} isHere={screen.isHere} speak={speak} />;
    case "construction":
      return <Construction />;
    case "remove":
      return <TearDown />;
    case "journal":
      return <Journal />;
    case "destinations":
      return <Destinations />;
    case "saga":
      return <Saga speak={speak} />;
    case "atlas":
      return <Atlas />;
    case "island":
      return <Island island={screen.island} speak={speak} />;
    case "design":
      return <Design island={screen.island} />;
    case "defence":
      return <Defence />;
    case "briefing":
      return <Briefing />;
    case "duelPause":
      return <DuelPause />;
    case "verdict":
      return <Verdict {...screen} />;
    default:
      return null;
  }
}
