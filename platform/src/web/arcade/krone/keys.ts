import type { Held, Kingdom } from "./kingdom";

const HELD: Record<string, Held> = {
  KeyW: "ahead",
  ArrowUp: "ahead",
  KeyS: "back",
  ArrowDown: "back",
  KeyA: "left",
  ArrowLeft: "left",
  KeyD: "right",
  ArrowRight: "right",
  KeyQ: "rise",
  KeyE: "sink",
  ShiftLeft: "fast",
  KeyF: "attack",
  Space: "attack",
};
const DUEL_DIRECTIONS: Record<string, number> = {
  ArrowLeft: 0,
  KeyA: 0,
  ArrowRight: 1,
  KeyD: 1,
  ArrowUp: 2,
  KeyW: 2,
  ArrowDown: 3,
  KeyS: 3,
};
const DUEL_COMMANDS = { KeyF: "fire", KeyH: "heal", KeyX: "burst" } as const;
const ACROSS_THE_PLAN: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

function duelKey(kingdom: Kingdom, code: string) {
  const direction = DUEL_DIRECTIONS[code];
  if (direction !== undefined) return () => kingdom.steerDuel(direction);
  if (code in DUEL_COMMANDS) return () => kingdom.commandDuel(DUEL_COMMANDS[code as keyof typeof DUEL_COMMANDS]);
  if (code === "KeyG") return () => kingdom.showMeaning();
  if (code === "Escape") return () => kingdom.pauseDuel();
}
function planKey(kingdom: Kingdom, island: number, code: string) {
  const step = ACROSS_THE_PLAN[code];
  if (step) return () => kingdom.chooseTile(kingdom.world.tile + step);
  if (code === "Space") return () => kingdom.putPiece();
  if (code === "Escape") return () => kingdom.openIsland(island);
}
function rideKey(kingdom: Kingdom, code: string) {
  if (code === "KeyR") return () => kingdom.mount();
  if (code === "KeyL") return () => kingdom.land();
  if (code === "KeyB") return () => kingdom.openInPeace("construction");
  if (code === "KeyG") return () => kingdom.learn();
  if (code === "Escape") return () => kingdom.open("help");
}

/** The keyboard, for as long as the game is on the page. */
export function listenToKeys(kingdom: Kingdom): () => void {
  function onDown(event: KeyboardEvent) {
    const { code, repeat } = event;
    const { screen, held } = kingdom;
    if (screen.at === "design") {
      const act = planKey(kingdom, screen.island, code);
      if (!act) return;
      event.preventDefault();
      act();
    } else if (screen.at === "duel") {
      const act = duelKey(kingdom, code);
      if (!act) return;
      event.preventDefault();
      if (!repeat) act();
    } else if (screen.at === "play") {
      if (code === "Space" || code.startsWith("Arrow")) event.preventDefault();
      const direction = HELD[code];
      if (direction) held.add(direction);
      if (!repeat) rideKey(kingdom, code)?.();
    }
  }
  const onUp = ({ code }: KeyboardEvent) => {
    const direction = HELD[code];
    if (direction) kingdom.held.delete(direction);
  };
  function onLeave() {
    kingdom.isLooking = false;
    if (kingdom.screen.at === "duel") kingdom.pauseDuel();
    else if (kingdom.screen.at === "play") kingdom.open("help");
  }
  document.addEventListener("keydown", onDown);
  document.addEventListener("keyup", onUp);
  addEventListener("blur", onLeave);
  return () => {
    document.removeEventListener("keydown", onDown);
    document.removeEventListener("keyup", onUp);
    removeEventListener("blur", onLeave);
  };
}
