/**
 * Moves the photo of an interviewer: a person who does not exist (tools/avatar_build.py). Only the triangles around the
 * mouth and the eyes are drawn again: the jaw opens with the loudness of the voice, the eyes blink, the camera drifts a
 * little, and the head nods while listening.
 */
type Point = [x: number, y: number];
type Triangle = [Point, Point, Point];

/** What tools/avatar_build.py measured in a photo. */
interface Mask {
  w: number;
  h: number;
  /** The points of the face, and the triangles between them. */
  p: Point[];
  t: [number, number, number][];
  /** How far a point goes down with the open jaw (0 to 1) or with the closing eye (pixels). */
  jaw: number[];
  eye: Record<number, number>;
  /** The widest opening of the mouth, in pixels, and its width. */
  drop: number;
  mw: number;
  /** The inner edges of the lips, from left to right and back. */
  inUp: number[];
  inLo: number[];
}
export interface Portrait {
  image: HTMLImageElement;
  mask: Mask;
}

export async function loadPortrait(name: string): Promise<Portrait> {
  const response = await fetch(`/app/avatar/${name}.json`);
  if (!response.ok) throw new Error(`No portrait: ${name}`);
  const mask = (await response.json()) as Mask;
  const image = new Image();
  image.src = `/app/avatar/${name}.webp`;
  await image.decode();
  return { image, mask };
}

let loudness: Promise<Record<string, string>> | undefined;
/** The loudness of the interviewers' recordings: a digit (0 to 9) for every 40 milliseconds. */
export const loadLoudness = () => {
  loudness ??= fetch("/app/avatar/env.json")
    .then((response) => (response.ok ? (response.json() as Promise<Record<string, string>>) : {}))
    .catch(() => ({}));
  return loudness;
};

/** Noise without jumps: a person who sits still drifts a little. */
function smoothNoise() {
  const values = Array.from({ length: 64 }, () => Math.random() * 2 - 1);
  const value = (place: number) => values[place & 63] ?? 0;
  return (at: number) => {
    const place = Math.floor(at);
    const rest = at - place;
    const mix = rest * rest * (3 - 2 * rest);
    return value(place) * (1 - mix) + value(place + 1) * mix;
  };
}

/** Draws a triangle of the picture in the place of another one. */
function drawTriangle(context: CanvasRenderingContext2D, image: HTMLImageElement, from: Triangle, to: Triangle) {
  const [[x0, y0], [x1, y1], [x2, y2]] = from;
  const size = x0 * (y1 - y2) + x1 * (y2 - y0) + x2 * (y0 - y1);
  if (!size) return;
  const row = (axis: 0 | 1): [number, number, number] => {
    const [a, b, c] = [to[0][axis], to[1][axis], to[2][axis]];
    return [
      (a * (y1 - y2) + b * (y2 - y0) + c * (y0 - y1)) / size,
      (a * (x2 - x1) + b * (x0 - x2) + c * (x1 - x0)) / size,
      (a * (x1 * y2 - x2 * y1) + b * (x2 * y0 - x0 * y2) + c * (x0 * y1 - x1 * y0)) / size,
    ];
  };
  const [horizontal, vertical] = [row(0), row(1)];
  const middle: Point = [(to[0][0] + to[1][0] + to[2][0]) / 3, (to[0][1] + to[1][1] + to[2][1]) / 3];
  // a hair larger, so that no seams are seen
  const wider = (value: number, center: number) => value + (value - center) * 0.04 + Math.sign(value - center) * 0.4;
  context.save();
  context.beginPath();
  for (const [x, y] of to) context.lineTo(wider(x, middle[0]), wider(y, middle[1]));
  context.closePath();
  context.clip();
  context.transform(horizontal[0], vertical[0], horizontal[1], vertical[1], horizontal[2], vertical[2]);
  context.drawImage(image, 0, 0);
  context.restore();
}

/** The height of a line of points at one place. */
function heightAt(line: Point[], x: number): number {
  const right = line.findIndex((point, place) => place > 0 && (x - (line[place - 1]?.[0] ?? 0)) * (x - point[0]) <= 0);
  const [from, to] = right > 0 ? [line[right - 1], line[right]] : [line[0], line.at(-1)];
  if (!from || !to) return 0;
  return from[1] + (to[1] - from[1]) * (to[0] === from[0] ? 0 : (x - from[0]) / (to[0] - from[0]));
}

/** The widths of the upper teeth from the middle outwards, as a part of the mouth, and how much darker each one is. */
const TEETH = [
  [0.11, 0],
  [0.088, 4],
  [0.08, 10],
  [0.072, 18],
  [0.066, 26],
  [0.062, 32],
] as const;

/** The inside of the open mouth, over the moved lips; `open` is 0 to 1. */
function drawMouth(context: CanvasRenderingContext2D, { w, mw }: Mask, upper: Point[], lower: Point[], open: number) {
  const [first, last] = [upper[0], upper.at(-1)];
  if (!first || !last) return;
  const edge = [...upper, ...lower.slice(1, -1)];
  const left = Math.min(first[0], last[0]);
  const right = Math.max(first[0], last[0]);
  const middle = (left + right) / 2;
  const half = (right - left) / 2;
  const top = Math.min(...upper.map(([, y]) => y));
  const bottom = Math.max(...lower.map(([, y]) => y));
  const gap = Math.max(1, bottom - top);
  const upperAt = (x: number) => heightAt(upper, x);
  const lowerAt = (x: number) => heightAt(lower, x);
  const canBlur = "filter" in context;
  const blur = (part: number) => (canBlur ? `blur(${(w / part).toFixed(2)}px)` : "none");
  const outline = () => {
    context.beginPath();
    edge.forEach(([x, y], place) => {
      const [nextX, nextY] = edge[(place + 1) % edge.length] ?? [x, y];
      if (!place) {
        const [lastX, lastY] = edge.at(-1) ?? [x, y];
        context.moveTo((lastX + x) / 2, (lastY + y) / 2);
      }
      context.quadraticCurveTo(x, y, (x + nextX) / 2, (y + nextY) / 2);
    });
    context.closePath();
  };
  const shades = (gradient: CanvasGradient, stops: [number, string][]) => {
    for (const [place, color] of stops) gradient.addColorStop(place, color);
    context.fillStyle = gradient;
  };

  context.save();
  outline();
  shades(context.createLinearGradient(0, top, 0, bottom), [
    [0, "#160707"],
    [0.55, "#2a0d0d"],
    [1, "#4a1c1c"],
  ]);
  context.filter = blur(1400);
  context.fill();
  context.filter = "none";
  context.clip();
  if (open > 0.35) {
    // the tongue rests low in the mouth
    const height = bottom - gap * 0.07;
    shades(context.createRadialGradient(middle, height, 1, middle, height, half * 0.7), [
      [0, "rgba(150,70,68,.9)"],
      [1, "rgba(90,34,34,0)"],
    ]);
    context.beginPath();
    context.ellipse(middle, bottom - gap * 0.02, half * 0.62, gap * 0.38, 0, 0, Math.PI * 2);
    context.fill();
  }
  // the front teeth are the longest; each has round corners and its own shade: one white strip looks like dentures
  const longest = Math.min(gap * 0.5, mw * 0.1);
  const span = half * 0.8;
  const lengthAt = (x: number) => longest * (1 - 0.6 * Math.min(1, Math.abs(x - middle) / span) ** 2);
  const tooth = (from: number, to: number, darker: number) => {
    const center = (from + to) / 2;
    const length = lengthAt(center);
    const round = Math.min((to - from) * 0.32, length * 0.35);
    const end = Math.max(upperAt(from), upperAt(to)) + length;
    context.beginPath();
    context.moveTo(from, upperAt(from) - 2);
    context.lineTo(to, upperAt(to) - 2);
    context.lineTo(to, end - round);
    context.quadraticCurveTo(to, end, to - round, end + round * 0.15);
    context.lineTo(from + round, end + round * 0.15);
    context.quadraticCurveTo(from, end, from, end - round);
    context.closePath();
    const shade = (...color: number[]) => `rgb(${color.map((part) => part - darker).join()})`;
    shades(context.createLinearGradient(0, upperAt(center) - 2, 0, end), [
      [0, shade(196, 188, 176)],
      [0.45, shade(226, 219, 207)],
      [1, shade(206, 197, 184)],
    ]);
    context.fill();
  };
  context.filter = blur(950);
  for (const side of [-1, 1]) {
    let from = middle;
    for (const [width, darker] of TEETH) {
      const to = from + side * width * mw;
      if (Math.abs(to - middle) > span * 1.05) break;
      tooth(Math.min(from, to), Math.max(from, to), darker);
      from = to;
    }
  }
  // a faint line where two teeth meet
  context.strokeStyle = "rgba(110,90,78,.22)";
  context.lineWidth = Math.max(0.5, w / 1600);
  for (const side of [-1, 1]) {
    let x = middle;
    for (const width of [0, ...TEETH.slice(0, -1).map(([one]) => one)]) {
      x += side * width * mw;
      if (Math.abs(x - middle) > span) break;
      context.beginPath();
      context.moveTo(x, upperAt(x));
      context.lineTo(x, upperAt(x) + lengthAt(x) * 0.8);
      context.stroke();
    }
  }
  context.filter = "none";
  if (open > 0.55) {
    // the edge of the lower teeth
    const height = Math.min(gap * 0.14, mw * 0.035) * Math.min(1, (open - 0.55) / 0.25);
    const wide = span * 0.55;
    const places = Array.from({ length: 28 }, (_, place) => middle - wide + (place / 27) * wide * 2);
    context.beginPath();
    for (const x of places) context.lineTo(x, lowerAt(x) + 4);
    for (const x of places.reverse())
      context.lineTo(x, lowerAt(x) + 2 - height * (1 - 0.7 * ((x - middle) / wide) ** 2));
    context.closePath();
    context.fillStyle = "rgba(186,175,162,.42)";
    context.filter = blur(1400);
    context.fill();
    context.filter = "none";
  }
  // the corners lie in the shadow, and so do the teeth below the lip
  const dark = (strength: number) => `rgba(20,6,6,${strength})`;
  shades(context.createLinearGradient(left, 0, right, 0), [
    [0, dark(0.97)],
    [0.16, dark(0.6)],
    [0.32, dark(0.12)],
    [0.42, dark(0)],
    [0.58, dark(0)],
    [0.68, dark(0.12)],
    [0.84, dark(0.6)],
    [1, dark(0.97)],
  ]);
  context.fillRect(left - 4, top - 4, right - left + 8, gap + 8);
  shades(context.createLinearGradient(0, top - 2, 0, top + longest * 0.45), [
    [0, "rgba(40,14,12,.55)"],
    [1, "rgba(40,14,12,0)"],
  ]);
  context.fillRect(left - 4, top - 4, right - left + 8, longest * 0.6);
  context.restore();
  // the edge of the lips is soft
  context.save();
  outline();
  context.strokeStyle = "rgba(110,52,50,.4)";
  context.lineWidth = w / 650;
  context.filter = blur(1400);
  context.stroke();
  context.restore();
}

/** Closes fast and opens slower; `since` in seconds. */
const eyelid = (since: number) =>
  since < 0 || since >= 0.2 ? 0 : since < 0.07 ? since / 0.07 : 1 - (since - 0.07) / 0.13;

/** What the interviewer does: speaks this loud (0 to 1; undefined when it is not known), or listens. */
export type Mood = () => { speaks: boolean; loudness?: number | undefined; listens: boolean };

/** Runs until the returned function is called. */
export function animatePortrait(canvas: HTMLCanvasElement, { image, mask }: Portrait, mood: Mood): () => void {
  const context = canvas.getContext("2d");
  if (!context) return () => undefined;
  const { p: points, t: triangles, jaw, eye } = mask;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noise = smoothNoise();
  const centerOf = (axis: 0 | 1) => points.reduce((sum, point) => sum + point[axis], 0) / points.length;
  const [centerX, centerY] = [centerOf(0), centerOf(1)];
  const moving = triangles.filter((corners) => corners.some((corner) => jaw[corner] || eye[corner] != null));
  // the jaw is a damped spring: it opens quickly, closes a little slower and never flaps
  let open = 0;
  let speed = 0;
  let blinkAt = Number.POSITIVE_INFINITY;
  let nextBlink = performance.now() + 1500;
  let last = 0;
  let request = 0;

  const draw = (now: number) => {
    request = requestAnimationFrame(draw);
    if (now - last < 33) return;
    const passed = Math.min(0.1, (now - (last || now)) / 1000) || 0.033;
    last = now;
    const time = now / 1000;
    const { speaks, loudness: voice, listens } = mood();
    // the rhythm of syllables stands in for a voice without a recording
    const loud = speaks ? (voice ?? 0.3 + 0.25 * Math.max(0, noise(time * 6) + 0.3)) : 0;
    const target = Math.min(1, loud) ** 0.8 * 0.78;
    const stiffness = target > open ? 70 : 45;
    speed += (stiffness * (target - open) - 1.8 * Math.sqrt(stiffness) * speed) * passed;
    open = Math.max(0, Math.min(1, open + speed * passed));
    if (now > nextBlink) {
      blinkAt = now;
      // now and then twice
      nextBlink = now + (Math.random() < 0.15 ? 350 : 2600 + Math.random() * 3600);
    }
    const lid = eyelid((now - blinkAt) / 1000);

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, mask.w, mask.h);
    if (still) context.translate(centerX, centerY);
    else {
      const nod = listens ? Math.max(0, Math.sin(time * 1.6)) ** 8 * 2.5 : 0;
      const breath = Math.sin(time * 1.3) * 0.5 + (speaks ? open * 0.8 : 0);
      context.translate(centerX + noise(time * 0.25) * 1.6, centerY + noise(time * 0.21 + 17) * 1.2 + nod + breath);
    }
    context.scale(1.03, 1.03);
    context.translate(-centerX, -centerY);
    context.drawImage(image, 0, 0);
    if (open < 0.02 && lid < 0.02) return;
    const drop = mask.drop * open;
    const moved = points.map(([x, y], place): Point => [x, y + (jaw[place] ?? 0) * drop + (eye[place] ?? 0) * lid]);
    const corners = (all: Point[], [a, b, c]: [number, number, number]) => [all[a], all[b], all[c]] as Triangle;
    for (const triangle of moving) drawTriangle(context, image, corners(points, triangle), corners(moved, triangle));
    const line = (places: number[]) => places.map((place) => moved[place] as Point);
    if (drop > 0.8) drawMouth(context, mask, line(mask.inUp), line(mask.inLo), open);
  };
  request = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(request);
}
