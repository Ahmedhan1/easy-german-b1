/** Where a page was left: its scroll position and its open boxes. Kept in the history of the browser. */
export interface Spot {
  y: number;
  /** The numbers of the open boxes, and how many boxes the page had. */
  o: number[];
  n: number;
}

const boxes = () => [...document.querySelectorAll<HTMLDetailsElement>("#view details")];
export const isLoading = () => document.querySelector("#view > [aria-busy=true]") !== null;

export function currentSpot(): Spot {
  const all = boxes();
  return { y: Math.round(scrollY), o: all.flatMap((box, index) => (box.open ? [index] : [])), n: all.length };
}

const READER_MOVES = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
const PATIENCE = 6000;
const STEP = 60;
/** So many steps in a row the page has to stay where it is. */
const STILL = 22;

let holding: { end: () => void } | null = null;
/** A position is being restored: the page's own movement is not remembered. */
export const isHolding = () => holding !== null;
export const letGo = () => holding?.end();

/** Brings a page back to where it was left, also while its parts are still arriving; the first move of the reader ends it. */
export function holdSpot(spot: Spot, onEnd: () => void) {
  letGo();
  const root = document.documentElement;
  const started = Date.now();
  let isOpened = false;
  let still = 0;
  let timer: ReturnType<typeof setTimeout>;
  const end = () => {
    if (holding?.end !== end) return;
    holding = null;
    clearTimeout(timer);
    for (const name of READER_MOVES) removeEventListener(name, end, true);
    root.classList.remove("holding");
    onEnd();
  };
  const step = () => {
    if (Date.now() - started > PATIENCE) return end();
    if (!isLoading()) {
      const all = boxes();
      if (spot.n === all.length && !isOpened) {
        isOpened = true;
        for (const index of spot.o) if (all[index]) all[index].open = true;
      }
      const lowest = root.scrollHeight - innerHeight;
      const top = Math.min(spot.y, Math.max(0, lowest));
      if (Math.abs(scrollY - top) > 2) {
        scrollTo({ top, behavior: "instant" });
        still = 0;
      } else if (lowest >= spot.y - 2 && ++still > STILL) return end();
    }
    timer = setTimeout(step, STEP);
  };
  holding = { end };
  root.classList.add("holding");
  for (const name of READER_MOVES) addEventListener(name, end, true);
  step();
}
