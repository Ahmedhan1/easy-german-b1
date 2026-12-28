import type { Article } from "./words";
import { COLOURS, DARK_COLOURS } from "./words";

/** Every picture of the game is drawn here; there are no files for them. */
export type Canvas = CanvasRenderingContext2D;
type Point = [x: number, y: number];
const FONT = "Inter,system-ui";
const FULL = Math.PI * 2;

export function fillPath(on: Canvas, colour: string | CanvasGradient, points: readonly Point[]) {
  on.fillStyle = colour;
  on.beginPath();
  for (const [x, y] of points) on.lineTo(x, y);
  on.fill();
}
export function strokePath(on: Canvas, colour: string, width: number, points: readonly Point[]) {
  on.strokeStyle = colour;
  on.lineWidth = width;
  on.beginPath();
  for (const [x, y] of points) on.lineTo(x, y);
  on.stroke();
}
function box(on: Canvas, colour: string, x: number, y: number, width: number, height: number, radius = 0) {
  on.fillStyle = colour;
  on.beginPath();
  on.roundRect(x, y, width, height, radius);
  on.fill();
}
export function disc(on: Canvas, colour: string, x: number, y: number, radius: number, from = 0, to = FULL) {
  on.fillStyle = colour;
  on.beginPath();
  on.arc(x, y, radius, from, to);
  on.fill();
}
function oval(on: Canvas, colour: string, x: number, y: number, width: number, height: number, from = 0, to = FULL) {
  on.fillStyle = colour;
  on.beginPath();
  on.ellipse(x, y, width, height, 0, from, to);
  on.fill();
}
function centred(on: Canvas, text: string, font: string, colour: string, x: number, y: number) {
  on.font = `${font} ${FONT}`;
  on.fillStyle = colour;
  on.textAlign = "center";
  on.textBaseline = "middle";
  on.fillText(text, x, y);
}

export { centred as drawText };

/** A place on the street: `size` 1 is right in front of the player. */
export interface Place {
  x: number;
  y: number;
  size: number;
  /** Half the width of the street there. */
  half: number;
}

const WALLS = ["#364364", "#464565", "#544460", "#35344f", "#284360"];
/** A row of old Berlin houses. It is drawn once for a screen size. */
export function drawHouses(width: number, height: number, density: number, district: number, isNear: boolean) {
  const layer = document.createElement("canvas");
  layer.width = Math.max(1, Math.round(width * density));
  layer.height = Math.max(1, Math.round(height * density));
  const on = layer.getContext("2d");
  if (!on) return layer;
  on.scale(density, density);
  const count = Math.max(6, Math.round(width / Math.max(32, height * (isNear ? 0.51 : 0.29))));
  const w = width / count;
  for (let i = 0; i < count; i++) {
    const kind = i + district * 7;
    const top = height * (isNear ? 0.52 : 0.34) + Math.sin(kind * 1.82) * height * 0.1;
    const h = height - top;
    on.save();
    on.translate(i * w, top);
    on.fillStyle = isNear ? (WALLS[kind % WALLS.length] ?? "") : "#a56279";
    on.fillRect(0, 0, w + 1, h + 2);
    on.fillRect(w * 0.65, -w * 0.17, w * 0.09, w * 0.2);
    fillPath(on, isNear ? "#292944" : "#925c74", [
      [0, 0],
      [w * 0.14, -w * 0.11],
      [w * 0.86, -w * 0.11],
      [w, 0],
    ]);
    if (isNear) drawFront(on, w, h, kind);
    on.restore();
  }
  return layer;
}
/** Windows, some of them lit, and a shop on the ground floor. */
function drawFront(on: Canvas, w: number, h: number, kind: number) {
  on.fillStyle = "#de9591";
  on.fillRect(0, 0, w, 1.5);
  on.fillStyle = "#100d2a52";
  on.fillRect(0, 1, w * 0.17, h);
  for (let row = 0; row < 3; row++)
    for (let column = 0; column < 4; column++) {
      const [x, y] = [w * (0.1 + column * 0.22), 5 + h * 0.235 * row];
      const isLit = (kind + row * 5 + column * 3) % 7 > 2;
      on.fillStyle = isLit ? ((kind + column) % 3 ? "#ffcf93" : "#ff9286") : "#252544";
      on.fillRect(x, y, w * 0.11, h * 0.13);
      on.fillStyle = "#28254496";
      on.fillRect(x + w * 0.05, y, 1, h * 0.13);
    }
  on.fillStyle = "#191f3b";
  on.fillRect(0, h * 0.78, w, h);
  on.fillStyle = kind % 3 ? "#c78178" : "#78bcbb";
  on.fillRect(w * 0.14, h * 0.8, w * 0.72, 3);
  on.fillStyle = "#ffb779";
  on.fillRect(w * 0.22, h * 0.88, w * 0.32, h);
}

export function drawTelevisionTower(on: Canvas, x: number, height: number) {
  on.save();
  on.translate(x, height);
  on.scale(height / 200, height / 200);
  const wall = "#353153";
  fillPath(on, wall, [
    [-6, 0],
    [0, -180],
    [6, 0],
  ]);
  on.fillRect(-1, -188, 2, 44);
  disc(on, wall, 0, -148, 13);
  on.fillStyle = "#ffdb91";
  on.fillRect(-13, -149, 26, 2);
  on.fillRect(-1, -188, 2, 3);
  on.restore();
}

export function drawLamp(on: Canvas, { x, y, size }: Place, isLeft: boolean) {
  on.save();
  on.translate(x, y);
  on.scale((isLeft ? 1 : -1) * size, size);
  on.fillStyle = "#24263f";
  on.fillRect(-12, -125, 5, 125);
  on.fillRect(-12, -128, 27, 5);
  on.fillStyle = "#ffe6a5";
  on.fillRect(5, -123, 14, 5);
  fillPath(on, "#ffdc8420", [
    [5, -118],
    [-4, -4],
    [46, -4],
    [19, -118],
  ]);
  on.restore();
}

/** A door with its article, wide enough to be read but never over the next one. */
export function drawDoor(on: Canvas, { x, y, size, half }: Place, article: Article) {
  const width = Math.min(138 * size, half * 0.54);
  on.save();
  on.translate(x, y);
  on.scale(width / 100, width / 100);
  oval(on, "#18182e8c", 0, 1, 60, 9);
  const arch = (colour: string, radius: number) => {
    on.fillStyle = colour;
    on.beginPath();
    on.moveTo(-radius, 0);
    on.lineTo(-radius, -73);
    on.arc(0, -73, radius, Math.PI, 0);
    on.lineTo(radius, 0);
    on.fill();
  };
  arch("#fae0b6", 49);
  arch(DARK_COLOURS[article], 43);
  arch(COLOURS[article], 36);
  on.fillStyle = "#ffffff32";
  on.fillRect(-28, -51, 56, 41);
  disc(on, "#ffde8b", 24, -35, 4);
  on.fillStyle = DARK_COLOURS[article];
  on.fillRect(-48, -95, 96, 38);
  centred(on, article, "800 30px", "#fff", 0, -76);
  on.restore();
}
export function drawCone(on: Canvas, { x, y, size }: Place) {
  const s = 46 * size;
  fillPath(on, "#F97316", [
    [x, y - s],
    [x + s * 0.36, y],
    [x - s * 0.36, y],
  ]);
  on.fillStyle = "#fff";
  on.fillRect(x - s * 0.2, y - s * 0.55, s * 0.4, s * 0.12);
  on.fillStyle = "#1F2937";
  on.fillRect(x - s * 0.45, y - s * 0.06, s * 0.9, s * 0.1);
}
export function drawBottle(on: Canvas, { x, y, size }: Place, time: number) {
  const s = 40 * size;
  on.save();
  on.translate(x, y - s * 0.6 + Math.sin(time * 6) * 3 * size);
  on.fillStyle = "rgba(167,243,208,.9)";
  on.fillRect(-s * 0.16, -s * 0.3, s * 0.32, s * 0.6);
  on.fillRect(-s * 0.07, -s * 0.5, s * 0.14, s * 0.22);
  on.fillStyle = "#065F46";
  on.fillRect(-s * 0.08, -s * 0.56, s * 0.16, s * 0.07);
  on.fillStyle = "rgba(255,255,255,.7)";
  on.fillRect(-s * 0.1, -s * 0.2, s * 0.05, s * 0.35);
  on.restore();
}

const SHADE = "rgba(0,0,0,.35)";
const JACKET = "#F59E0B";
const SKIN = "#E0AC7E";
const HAIR = "#252139";
const TROUSERS = "#1E3A8A";

/** The courier from behind, riding up the street. `lean`: −1 to the left, 1 to the right. */
export function drawRider(on: Canvas, x: number, y: number, size: number, colour: string, time: number, lean: number) {
  const pedal = Math.sin(time * 9);
  on.save();
  on.translate(x, y);
  on.scale(size, size);
  oval(on, "rgba(0,0,0,.3)", 0, 2, 34, 7);
  on.rotate(lean * 0.22);
  // front wheel, back wheel with its tread, mudguard, light
  box(on, "#0B1020", -3 + lean * 7, -52, 6, 34, 3);
  box(on, "#111827", -6, -46, 12, 47, 6);
  for (let i = 0; i < 6; i++) {
    const at = -44 + ((i / 6 + time * 1.7) % 1) * 43;
    strokePath(on, "#4B5563", 1.6, [
      [-5, at - 2],
      [0, at + 1],
      [5, at - 2],
    ]);
  }
  box(on, colour, -8, -52, 16, 18, 6);
  box(on, "#EF4444", -5, -42, 10, 6, 2);
  disc(on, "rgba(239,68,68,.28)", 0, -39, 11);
  on.lineCap = "round";
  on.lineJoin = "round";
  for (const side of [-1, 1]) {
    const foot = -20 + pedal * 9 * side;
    strokePath(on, TROUSERS, 10, [
      [side * 7, -62],
      [side * 15, -45 + pedal * 5 * side],
      [side * 12, foot],
    ]);
    box(on, "#F9FAFB", side * 12 - 6, foot - 1, 12, 7, 3);
    on.fillStyle = "#6B7280";
    on.fillRect(side * 12 - 7, foot + 6, 14, 3);
  }
  oval(on, "#0F172A", 0, -62, 13, 6);
  on.translate(0, Math.sin(time * 18) * 1.2);
  // handlebar, arms, jacket
  strokePath(on, "#1F2937", 5, [
    [-31, -80],
    [31, -80],
  ]);
  for (const side of [-1, 1])
    strokePath(on, "#D97706", 9, [
      [side * 14, -104],
      [side * 26, -93],
      [side * 28, -82],
    ]);
  box(on, JACKET, -18, -112, 36, 52, 12);
  // head and helmet
  on.fillStyle = SKIN;
  on.fillRect(-5, -120, 10, 10);
  disc(on, SKIN, 0, -125, 11);
  disc(on, HAIR, 0, -123, 10.5, 0, Math.PI);
  oval(on, colour, 0, -130, 14, 13, Math.PI, FULL);
  on.fillRect(-14, -131, 28, 5);
  for (const slit of [-5, 0, 5])
    strokePath(on, SHADE, 2, [
      [slit, -141],
      [slit * 1.3, -129],
    ]);
  // the bag; its sticker does not give the article away
  box(on, "rgba(0,0,0,.25)", -23, -109, 48, 46, 7);
  box(on, colour, -24, -111, 48, 45, 7);
  on.strokeStyle = SHADE;
  on.lineWidth = 2;
  on.stroke();
  box(on, "rgba(255,255,255,.22)", -24, -111, 48, 10, 6);
  on.fillStyle = "rgba(255,255,255,.85)";
  on.fillRect(-20, -72, 40, 2.5);
  disc(on, "#fff", 0, -87, 11);
  centred(on, "?", "800 15px", "#111827", 0, -86);
  on.restore();
}

/** The cargo bike from the side, for the garage. */
export function drawBike(on: Canvas, x: number, y: number, size: number, colour: string) {
  on.save();
  on.translate(x, y);
  on.scale(size, size);
  oval(on, "rgba(0,0,0,.28)", 0, 0, 58, 9);
  for (const wheel of [-38, 36]) {
    on.strokeStyle = "#111827";
    on.lineWidth = 6;
    on.beginPath();
    on.arc(wheel, -18, 16, 0, FULL);
    on.stroke();
    for (const angle of [0, 2.1, 4.2])
      strokePath(on, "#9CA3AF", 1.5, [
        [wheel, -18],
        [wheel + Math.cos(angle) * 14, -18 + Math.sin(angle) * 14],
      ]);
  }
  box(on, colour, -58, -70, 56, 44, 6);
  on.strokeStyle = SHADE;
  on.lineWidth = 2;
  on.stroke();
  on.fillStyle = "#C08A4B";
  on.fillRect(-52, -88, 44, 22);
  on.fillStyle = "#8A5A2B";
  on.fillRect(-32, -88, 4, 22);
  const frame = "#374151";
  strokePath(on, frame, 5, [
    [-2, -36],
    [36, -18],
  ]);
  strokePath(on, frame, 5, [
    [8, -36],
    [14, -60],
  ]);
  strokePath(on, frame, 5, [
    [30, -64],
    [36, -18],
  ]);
  strokePath(on, "#111827", 4, [
    [24, -66],
    [38, -66],
  ]);
  on.lineCap = "round";
  strokePath(on, TROUSERS, 7, [
    [12, -62],
    [6, -36],
    [10, -22],
  ]);
  strokePath(on, TROUSERS, 7, [
    [12, -62],
    [14, -38],
    [12, -24],
  ]);
  box(on, JACKET, 4, -98, 22, 38, 8);
  strokePath(on, JACKET, 6, [
    [20, -88],
    [32, -68],
  ]);
  on.fillStyle = "#fff2be";
  on.fillRect(4, -80, 22, 4);
  on.fillStyle = "#232641";
  on.fillRect(2, -22, 16, 6);
  on.fillRect(8, -109, 13, 8);
  disc(on, SKIN, 16, -108, 10);
  on.fillStyle = HAIR;
  on.fillRect(7, -111, 6, 10);
  on.fillRect(21, -106, 2, 2);
  disc(on, colour, 16, -111, 11, Math.PI, FULL);
  on.fillRect(5, -112, 22, 3);
  on.restore();
}
