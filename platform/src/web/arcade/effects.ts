/**
 * Bursts, pops, shakes and glows on the moments that matter. They only accompany what the page says anyway, and are left
 * out when the player asked for less motion (the setting of the device or of the game). Flashes stay far below three a
 * second (WCAG 2.3.1).
 */
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let isMotionOff = false;
const isCalm = () => isMotionOff || reducedMotion.matches;
/** The game's own switch for motion. */
export const setMotion = (on: boolean) => {
  isMotionOff = !on;
};

const COLOURS = {
  ok: ["#34D399", "#A7F3D0", "#FACC15", "#FFFFFF"],
  gold: ["#FACC15", "#FDE68A", "#F59E0B", "#FFFFFF"],
  find: ["#FDE68A", "#FFFFFF", "#93C5FD"],
  party: ["#F87171", "#FACC15", "#34D399", "#60A5FA", "#C084FC", "#FFFFFF"],
};
type Palette = Exclude<keyof typeof COLOURS, "party">;
type Target = Element | null | undefined;

let layer: HTMLElement | undefined;
function add(tag: string, className: string): HTMLElement {
  if (!layer?.isConnected) {
    layer = document.createElement("div");
    layer.className = "afx-layer";
    layer.ariaHidden = "true";
    document.body.append(layer);
  }
  const element = document.createElement(tag);
  element.className = className;
  layer.append(element);
  return element;
}
function centreOf(target: Target) {
  if (!target) return { x: innerWidth / 2, y: innerHeight / 2 };
  const { left, top, width, height } = target.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
}
function moveAndRemove(element: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions) {
  element.animate(frames, options).onfinish = () => element.remove();
}
const colour = (palette: keyof typeof COLOURS, index: number) =>
  COLOURS[palette][index % COLOURS[palette].length] as string;

/** Particles thrown out of an element. */
export function burst(target: Target, count = 10, palette: Palette = "ok", spread = 1) {
  if (isCalm()) return;
  const { x, y } = centreOf(target);
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = (40 + Math.random() * 70) * spread;
    const size = 5 + Math.random() * 6;
    const [dx, dy] = [Math.cos(angle) * distance, Math.sin(angle) * distance];
    const particle = add("i", "afx-p");
    particle.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${colour(palette, i)}`;
    moveAndRemove(
      particle,
      [
        { transform: "translate(-50%,-50%) scale(1) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.9) rotate(${Math.random() * 360}deg)`,
          opacity: 1,
          offset: 0.45,
        },
        {
          transform: `translate(calc(-50% + ${dx * 1.25}px), calc(-50% + ${dy + 30}px)) scale(.4) rotate(${Math.random() * 720}deg)`,
          opacity: 0,
        },
      ],
      { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.3,1)" },
    );
  }
}

/** A number or word that rises from an element and fades. */
export function pop(target: Target, text: string, size: "" | "hot" | "big" = "") {
  const { x, y } = centreOf(target);
  const word = add("b", `afx-pop ${size}`);
  word.dir = "ltr";
  word.textContent = text;
  word.style.cssText = `left:${x}px;top:${y}px`;
  const frames = isCalm()
    ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }]
    : [
        { transform: "translate(-50%,-30%) scale(.4)", opacity: 0 },
        { transform: "translate(-50%,-90%) scale(1.25)", opacity: 1, offset: 0.25 },
        { transform: "translate(-50%,-110%) scale(1)", opacity: 1, offset: 0.6 },
        { transform: "translate(-50%,-170%) scale(.95)", opacity: 0 },
      ];
  moveAndRemove(word, frames, { duration: 1100, easing: "ease-out" });
}

/** Never the whole page, only a panel; it ends exactly where it began. */
function shake(target: Target) {
  if (isCalm() || target?.getAnimations().some((animation) => animation.id === "shake")) return;
  const steps = [0, -9, 7.2, -5.4, 3.6, -1.8, 0];
  target?.animate(
    steps.map((x) => ({ transform: `translateX(${x}px)` })),
    { id: "shake", duration: 380 },
  );
}
function press(target: Target) {
  if (isCalm()) return;
  const steps = [1, 0.93, 1.04, 1];
  target?.animate(
    steps.map((scale) => ({ transform: `scale(${scale})` })),
    { duration: 260, easing: "ease-out" },
  );
}

let lastGlow = 0;
function glow(kind: "ok" | "bad") {
  const now = performance.now();
  if (now - lastGlow < 400) return;
  lastGlow = now;
  moveAndRemove(add("div", `afx-flash ${kind}`), [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 0 }], {
    duration: isCalm() ? 500 : 650,
    easing: "ease-out",
  });
}
function buzz(pattern: number | number[]) {
  if (!isCalm() && "vibrate" in navigator) navigator.vibrate(pattern);
}

/** Paper from both sides of the screen, for a solved case. */
export function confetti(count = 60) {
  if (isCalm()) return;
  for (let i = 0; i < count; i++) {
    const fromLeft = i % 2 === 0;
    const size = 6 + Math.random() * 6;
    const paper = add("i", "afx-p sq");
    paper.style.cssText = `left:${fromLeft ? -10 : innerWidth + 10}px;top:${innerHeight * 0.35}px;width:${size}px;height:${size * 0.6}px;background:${colour("party", i)}`;
    const dx = (fromLeft ? 1 : -1) * innerWidth * (0.25 + Math.random() * 0.45);
    const up = innerHeight * (0.25 + Math.random() * 0.3);
    const down = innerHeight * (0.5 + Math.random() * 0.4);
    moveAndRemove(
      paper,
      [
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(${dx * 0.6}px,${-up}px) rotate(${Math.random() * 540}deg)`,
          opacity: 1,
          offset: 0.35,
        },
        { transform: `translate(${dx}px,${down}px) rotate(${Math.random() * 1080}deg)`, opacity: 0 },
      ],
      {
        duration: 1800 + Math.random() * 1200,
        easing: "cubic-bezier(.15,.6,.35,1)",
        delay: Math.random() * 250,
      },
    );
  }
}

/** One call for each event keeps the games proportional: a tick for a tap, confetti for a solved case. */
export const feedback = {
  tap: press,
  find: (target: Target) => burst(target, 8, "find", 0.7),
  right(target: Target, points: string) {
    press(target);
    burst(target, 12);
    glow("ok");
    pop(target, points);
    buzz(18);
  },
  wrong(target: Target) {
    shake(target);
    glow("bad");
    buzz([30, 40, 30]);
  },
  streak(target: Target, length: number) {
    pop(target, `🔥 ×${length}`, "hot");
    burst(target, 16, "gold", 1.2);
  },
  win() {
    glow("ok");
    confetti();
    buzz([20, 60, 40]);
  },
};
