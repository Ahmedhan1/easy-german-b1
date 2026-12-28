type Confetti = (options: object) => void;
const ready = () => (window as { confetti?: Confetti }).confetti;

function throwIt() {
  ready()?.({ particleCount: 110, spread: 80, origin: { y: 0.7 }, zIndex: 400, disableForReducedMotion: true });
}

/** Confetti for a success (canvas-confetti, ISC licence); it is loaded at the first one. */
export function celebrate() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (ready()) return throwIt();
  const script = document.createElement("script");
  script.src = "/app/vendor/confetti.js";
  script.onload = throwIt;
  document.head.append(script);
}
