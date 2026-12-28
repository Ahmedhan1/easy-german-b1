import { useCallback, useEffect, useRef, useState } from "react";
import { utcDay } from "../today";
import { playWild, setWind, type WildSound } from "../wild-sounds";
import { afterStage, rankOfFlight, type Stage, stageOf, starsIn } from "./campaign";
import type { DragonScenery } from "./dragon-scenery";
import { Flight, type FlightEvent, type Plan, RECORDED_LINES, seedOf } from "./flight";
import { loadCampaign, saveCampaign, saveHighScore } from "./logbook";
import { LightWay, Riddle } from "./puzzles";
import {
  Briefing,
  CampaignMap,
  Card,
  Cockpit,
  Council,
  Crew,
  FlightEnd,
  Instruments,
  Menu,
  PauseMenu,
  PowerChoice,
  StageEnd,
  type StageResult,
  useDracheTexts,
} from "./screens";

type Screen =
  | { at: "loading" | "noPicture" | "menu" | "fly" | "pause" | "powers" }
  | { at: "brief"; isDaily: boolean }
  | { at: "end"; isWon: boolean }
  | { at: "map"; realm: number }
  | { at: "crew" | "council" | "puzzle"; stage: Stage }
  | { at: "stageEnd"; result: StageResult };

const MAX_FRAME_S = 0.09;
const SOUNDS: Partial<Record<FlightEvent["is"], WildSound>> = {
  burnt: "fire",
  hit: "hit",
  attack: "roar",
  ring: "ring",
  crystal: "crystal",
  shield: "shield",
};
const voice = new Audio();

/** Drachenflug: eighteen stages with a story, or a quick flight through the three realms. */
export function Drache() {
  const texts = useDracheTexts();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scenery, setScenery] = useState<DragonScenery>();
  const [screen, setScreen] = useState<Screen>({ at: "loading" });
  const [campaign, setCampaign] = useState(loadCampaign);
  const [hero, setHero] = useState(0);
  const [isMuted, setMuted] = useState(false);
  const muted = useRef(false);
  const [game, setGame] = useState<{ flight: Flight; instruments: Instruments; plan: Plan }>();
  const gates = useRef(new Map<number, HTMLButtonElement>());
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const notify = useCallback((text: string, duration = 1550) => {
    clearTimeout(toastTimer.current);
    setToast(text);
    toastTimer.current = setTimeout(() => setToast(""), duration);
  }, []);
  const play = (sound: WildSound) => {
    if (!muted.current) playWild(sound);
  };
  const show = (next: Screen) => {
    setToast("");
    setScreen(next);
  };

  useEffect(() => {
    let resize: (() => void) | undefined;
    import("./dragon-scenery")
      .then((module) => {
        if (!canvas.current) return;
        const next = new module.DragonScenery(canvas.current);
        resize = () => next.resize();
        addEventListener("resize", resize);
        setScenery(next);
        setScreen({ at: "menu" });
      })
      .catch(() => setScreen({ at: "noPicture" }));
    return () => {
      if (resize) removeEventListener("resize", resize);
    };
  }, []);

  function takeOff(plan: Plan) {
    const flight = new Flight(plan, (event) => react(flight, event));
    flight.begin();
    setGame({ flight, instruments: new Instruments(flight), plan });
    show({ at: "fly" });
    notify(nameOf(flight));
    if (!flight.stage) play("start");
  }
  const nameOf = ({ stage, realm }: Flight) => (stage ? texts.stages[stage.stage.index] : texts.realms[realm]) ?? "";
  function react(flight: Flight, event: FlightEvent) {
    const sound = SOUNDS[event.is];
    if (sound) play(sound);
    switch (event.is) {
      case "realm":
        return scenery?.enter(event.realm);
      case "burst":
        return scenery?.burst(event.x, event.y, event.isBad);
      case "call":
        return speak(event.line);
      case "burnt":
        return event.mines > 0 && notify(`✦ +${event.mines * 35}`, 850);
      case "hit":
        return notify("−1 ♥", 700);
      case "attack":
        return notify(texts.dodge, 1350);
      case "answered":
        play(event.isRight ? "good" : "hit");
        return notify(`${event.isRight ? "✓" : "↻"} ${event.line}`, 2300);
      case "powers":
        return show({ at: "powers" });
      case "end":
        return land(flight, event.isWon);
    }
  }
  function speak(line: string) {
    const index = RECORDED_LINES.indexOf(line);
    if (muted.current || index < 0) return;
    voice.src = `/arcade/drache/speech/${index}.mp3`;
    voice.play().catch(() => undefined);
  }
  function land(flight: Flight, isWon: boolean) {
    const { stage, hearts, mistakes, marks, score } = flight;
    if (stage)
      return endStage(stage.stage, isWon ? rankOfFlight(hearts, mistakes.length) : 0, marks, mistakes, stage.way);
    saveHighScore(score);
    show({ at: "end", isWon });
  }
  function endStage(stage: Stage, rank: number, done: number, mistakes: readonly string[] = [], way = -1) {
    const next = afterStage(campaign, stage, rank, way);
    saveCampaign(next);
    play(rank ? "win" : "loss");
    setCampaign(next);
    show({
      at: "stageEnd",
      result: { stage, rank, done, mistakes, campaign: next, starsBefore: starsIn(campaign) },
    });
  }
  function openStage(index: number) {
    const stage = stageOf(index);
    show({ at: stage.goal === 0 ? "puzzle" : "crew", stage });
  }
  const startStage = (stage: Stage, way = -1) => takeOff({ stage, hero, way, stars: starsIn(campaign) });
  const quickFlight = (pace: "normal" | "easy" | "daily") =>
    takeOff({ pace, seed: pace === "daily" ? seedOf(utcDay()) : Date.now() >>> 0 });
  const toMenu = () => {
    scenery?.enter(0);
    show({ at: "menu" });
  };
  const toMap = (realm = Math.min(2, Math.floor(campaign.stars.filter(Boolean).length / 6))) =>
    show({ at: "map", realm });
  function pause() {
    voice.pause();
    game?.flight.held.clear();
    show({ at: "pause" });
  }

  const isFlying = screen.at === "fly";
  // the picture moves on the start page and in the air; behind a card it stands still
  useEffect(() => {
    if (!scenery || (screen.at !== "menu" && !isFlying)) return;
    let frame = 0;
    let last: number | undefined;
    let menuDistance = 0;
    const flight = isFlying ? game?.flight : undefined;
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      const seconds = last === undefined ? 0 : Math.min(MAX_FRAME_S, (now - last) / 1000);
      last = now;
      flight?.step(seconds);
      game?.instruments.read();
      menuDistance += seconds * 2;
      scenery?.draw(sightOf(flight, menuDistance), seconds, (index, left, top) => {
        const style = gates.current.get(index)?.style;
        if (!style) return;
        style.left = `${left}px`;
        style.top = `${top}%`;
      });
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [scenery, screen.at, game]);

  useEffect(() => {
    setWind(isFlying && !isMuted);
    return () => setWind(false);
  }, [isFlying, isMuted]);

  useEffect(() => {
    if (screen.at !== "fly" && screen.at !== "pause") return;
    const onKey = (event: KeyboardEvent) => {
      const { key, code, repeat } = event;
      if (repeat && !key.startsWith("Arrow")) return;
      if (key === "Escape") return isFlying ? pause() : show({ at: "fly" });
      const flight = game?.flight;
      if (!isFlying || !flight) return;
      if (code === "KeyQ") flight.concentrate();
      if (code === "KeyF") flight.fire();
      if (key === " " && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        flight.raiseShield();
      }
      if (key.startsWith("Arrow")) {
        event.preventDefault();
        flight.held.add(key);
      }
      if (/^[123]$/.test(key)) flight.takeGate(Number(key) - 1);
    };
    const onKeyUp = ({ key }: KeyboardEvent) => game?.flight.held.delete(key);
    const onLeave = () => isFlying && pause();
    const onHidden = () => document.hidden && onLeave();
    addEventListener("keydown", onKey);
    addEventListener("keyup", onKeyUp);
    addEventListener("blur", onLeave);
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("keyup", onKeyUp);
      removeEventListener("blur", onLeave);
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, [screen.at, game]);

  function point({ clientX, clientY }: React.PointerEvent) {
    if (isFlying) game?.flight.steer((clientX / innerWidth - 0.5) * 14, 3.3 - (clientY / innerHeight - 0.5) * 10);
  }
  return (
    <>
      <canvas
        ref={canvas}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          point(event);
        }}
        onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && point(event)}
      />
      {screen.at === "noPicture" && (
        <Card>
          WebGL 2 · <a href="/arcade/">Arcade</a>
        </Card>
      )}
      {screen.at === "menu" && <Menu onMap={() => toMap()} onFly={(isDaily) => show({ at: "brief", isDaily })} />}
      {screen.at === "brief" && (
        <Briefing
          isDaily={screen.isDaily}
          onStart={(isEasy) => quickFlight(screen.isDaily ? "daily" : isEasy ? "easy" : "normal")}
          onHome={toMenu}
        />
      )}
      {screen.at === "map" && (
        <CampaignMap campaign={campaign} firstRealm={screen.realm} onStage={openStage} onHome={toMenu} />
      )}
      {screen.at === "crew" && (
        <Crew
          stage={screen.stage}
          hero={hero}
          onHero={setHero}
          onStart={() =>
            screen.stage.kind === "boss" ? show({ at: "council", stage: screen.stage }) : startStage(screen.stage)
          }
          onMap={() => toMap(screen.stage.realm)}
        />
      )}
      {screen.at === "council" && (
        <Council
          stage={screen.stage}
          onChoose={(way) => startStage(screen.stage, way)}
          onMap={() => toMap(screen.stage.realm)}
        />
      )}
      {screen.at === "puzzle" && (
        <PuzzleOf
          key={screen.stage.index}
          stage={screen.stage}
          onSolved={(rank, moves) => endStage(screen.stage, rank, moves)}
          onMap={() => toMap(screen.stage.realm)}
          onTap={() => play("tap")}
          onWrong={() => notify(texts.checkOrder)}
        />
      )}
      {screen.at === "stageEnd" && (
        <StageEnd result={screen.result} onStage={openStage} onMap={() => toMap(screen.result.stage.realm)} />
      )}
      {game && isFlying && (
        <Cockpit
          flight={game.flight}
          instruments={game.instruments}
          gates={gates.current}
          isMuted={isMuted}
          onMute={() => {
            muted.current = !isMuted;
            setMuted(!isMuted);
            if (!isMuted) voice.pause();
          }}
          onPause={pause}
        />
      )}
      {game && screen.at === "pause" && (
        <PauseMenu realm={game.flight.realm} onResume={() => show({ at: "fly" })} onHome={toMenu} />
      )}
      {game && screen.at === "powers" && (
        <PowerChoice
          flight={game.flight}
          onChoose={(power) => {
            game.flight.goOnWith(power);
            show({ at: "fly" });
            notify(nameOf(game.flight));
          }}
        />
      )}
      {game && screen.at === "end" && (
        <FlightEnd
          flight={game.flight}
          isWon={screen.isWon}
          onAgain={() => "pace" in game.plan && quickFlight(game.plan.pace)}
          onHome={toMenu}
        />
      )}
      <div id="toast" role="status" dir="auto">
        {toast}
      </div>
    </>
  );
}
const PuzzleOf = (props: Parameters<typeof Riddle>[0]) =>
  props.stage.kind === "riddle" ? <Riddle {...props} /> : <LightWay {...props} />;

function sightOf(flight: Flight | undefined, menuDistance: number) {
  if (!flight)
    return {
      isMenu: true,
      isFight: false,
      rider: -1,
      x: 0,
      y: 3,
      bank: 0,
      pitch: 0,
      distance: menuDistance,
      things: [],
      shield: 0,
      beam: 0,
      fall: 0,
    };
  const { isFight, stage, place, bank, pitch, distance, things, shield, beam, fall } = flight;
  return {
    isMenu: false,
    isFight,
    rider: stage?.hero ?? -1,
    ...place,
    bank,
    pitch,
    distance,
    things,
    shield,
    beam,
    fall,
  };
}
