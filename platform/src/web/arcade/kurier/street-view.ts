import {
  type Canvas,
  disc,
  drawBottle,
  drawCone,
  drawDoor,
  drawHouses,
  drawLamp,
  drawRider,
  drawTelevisionTower,
  drawText,
  fillPath,
  type Place,
  strokePath,
} from "./drawing";
import { RIDER_AT, type Ride } from "./ride";
import { ARTICLES } from "./words";

const MAX_DENSITY = 2;
const HORIZON = 0.31;
const LANE_LINES = [0.5, 1.5];
const KERBS = [-0.5, 2.5];
const BORDERS = [-0.5, 2.5] as const;
const calm = matchMedia("(prefers-reduced-motion: reduce)");

interface Particle {
  x: number;
  y: number;
  dx: number;
  dy: number;
  life: number;
  colour: string;
}

/** The picture of a ride. */
export class StreetView {
  readonly #on: Canvas;
  readonly #density = Math.min(MAX_DENSITY, devicePixelRatio || 1);
  #width = 0;
  #height = 0;
  #houses: { far: HTMLCanvasElement; near: HTMLCanvasElement } | undefined;
  #particles: Particle[] = [];
  #shake = 0;
  #flash: { colour: string; strength: number } | undefined;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly ride: Ride,
    private readonly look: { sky: [string, string]; bike: string; getReady: string },
  ) {
    const context = canvas.getContext("2d");
    if (!context) throw new Error("no canvas");
    this.#on = context;
    this.resize();
  }
  resize() {
    const { width, height } = this.canvas.getBoundingClientRect();
    this.#width = width;
    this.#height = height;
    this.canvas.width = Math.round(width * this.#density);
    this.canvas.height = Math.round(height * this.#density);
    this.#on.setTransform(this.#density, 0, 0, this.#density, 0, 0);
    const skyline = (isNear: boolean) => drawHouses(width, height * HORIZON, this.#density, this.ride.district, isNear);
    this.#houses = { far: skyline(false), near: skyline(true) };
    this.draw();
  }

  shake(strength: number) {
    if (!calm.matches) this.#shake = strength;
  }
  flash(colour: string, strength = 0.35) {
    this.#flash = { colour, strength };
  }
  burst(lane: number, colour: string) {
    if (calm.matches) return;
    const { x, y } = this.#place(lane, RIDER_AT);
    for (let i = 0; i < 18; i++) {
      const [dx, dy] = [(Math.random() - 0.5) * 260, -Math.random() * 260 - 60];
      this.#particles.push({ x, y: y - 30, dx, dy, life: 0.8, colour });
    }
  }
  step(seconds: number) {
    for (const particle of this.#particles) {
      particle.life -= seconds;
      particle.x += particle.dx * seconds;
      particle.y += particle.dy * seconds;
      particle.dy += 600 * seconds;
    }
    this.#particles = this.#particles.filter(({ life }) => life > 0);
    this.#shake = Math.max(0, this.#shake - seconds * 40);
    if (this.#flash) {
      this.#flash.strength -= seconds * 0.9;
      if (this.#flash.strength <= 0) this.#flash = undefined;
    }
  }

  /** The street narrows towards the horizon. */
  #place(lane: number, z: number): Place {
    const near = z ** 1.7;
    const horizon = this.#height * HORIZON;
    const half = this.#width * 0.08 + this.#width * 0.46 * near;
    return {
      x: this.#width / 2 + (lane - 1) * half * 0.66,
      y: horizon + (this.#height - horizon) * (0.04 + near * 0.96),
      size: 0.18 + 0.82 * near,
      half,
    };
  }
  #line(colour: string, width: number, from: Place, to: Place) {
    strokePath(this.#on, colour, width, [
      [from.x, from.y],
      [to.x, to.y],
    ]);
  }

  draw() {
    const on = this.#on;
    on.save();
    on.clearRect(0, 0, this.#width, this.#height);
    if (this.#shake) on.translate((Math.random() - 0.5) * this.#shake, (Math.random() - 0.5) * this.#shake);
    this.#drawSky();
    this.#drawStreet();
    this.#drawThings();
    for (const { x, y, life, colour } of this.#particles) {
      on.globalAlpha = life;
      on.fillStyle = colour;
      on.fillRect(x, y, 5, 5);
    }
    if (this.#flash) {
      on.globalAlpha = this.#flash.strength * 0.5;
      on.fillStyle = this.#flash.colour;
      on.fillRect(0, 0, this.#width, this.#height);
    }
    on.globalAlpha = 1;
    if (this.ride.countdown > 0) this.#drawCountdown();
    on.restore();
  }
  #drawSky() {
    const on = this.#on;
    const [width, height] = [this.#width, this.#height * HORIZON];
    const [low, high] = this.look.sky;
    on.fillStyle = this.#fade(0, height, [
      [0, high],
      [1, low],
    ]);
    on.fillRect(0, 0, width, height + 2);
    const sun = { x: width * 0.78, y: height * 0.42 };
    disc(on, "rgba(255,255,255,.55)", sun.x, sun.y, height * 0.18);
    const glow = on.createRadialGradient(sun.x, sun.y, 1, sun.x, sun.y, Math.max(1, height * 0.45));
    glow.addColorStop(0, "#fff6b9d9");
    glow.addColorStop(1, "#fff4be00");
    on.fillStyle = glow;
    on.fillRect(0, 0, width, height);
    if (!this.#houses || !width) return;
    const { time, district } = this.ride;
    const layer = (houses: HTMLCanvasElement, speed: number) => {
      const offset = calm.matches ? 0 : (time * speed) % width;
      on.drawImage(houses, -offset, 0, width, height);
      if (offset) on.drawImage(houses, width - offset, 0, width, height);
    };
    layer(this.#houses.far, 4);
    drawTelevisionTower(on, width * (0.24 + 0.085 * district), height);
    layer(this.#houses.near, 9);
  }
  #fade(from: number, to: number, stops: [at: number, colour: string][]) {
    const gradient = this.#on.createLinearGradient(0, from, 0, to);
    for (const [at, colour] of stops) gradient.addColorStop(at, colour);
    return gradient;
  }
  #drawStreet() {
    const on = this.#on;
    const [width, height] = [this.#width, this.#height];
    const horizon = height * HORIZON;
    const { distance, position } = this.ride;
    on.fillStyle = this.#fade(horizon, height, [
      [0, "#3B3F58"],
      [1, "#23263A"],
    ]);
    on.fillRect(0, horizon, width, height - horizon);
    const asphalt = this.#fade(horizon, height, [
      [0, "#9e7b88"],
      [0.24, "#55526e"],
      [1, "#262d43"],
    ]);
    const [left, right] = BORDERS;
    const corners = [this.#place(left, 0), this.#place(right, 0), this.#place(right, 1.12), this.#place(left, 1.12)];
    fillPath(
      on,
      asphalt,
      corners.map(({ x, y }) => [x, y]),
    );
    // two marks show which door the bicycle is going to
    for (const edge of [position - 0.44, position + 0.44])
      this.#line("#ffe19d82", 3, this.#place(edge, 0.12), this.#place(edge, 1.1));
    for (const lane of LANE_LINES)
      for (let i = 0; i < 14; i++) {
        const z = (i / 14 + distance) % 1;
        const from = this.#place(lane, z);
        this.#line("rgba(255,255,255,.55)", 1 + from.size * 4, from, this.#place(lane, z + 0.03));
      }
    for (const side of KERBS)
      for (let i = 0; i < 16; i++) {
        const z = (i / 16 + distance) % 1;
        const from = this.#place(side, z);
        this.#line(i % 2 ? "#d7cbbb" : "#303349", 9 * from.size, from, this.#place(side, z + 0.0625));
        if (i % 4 === 0 && z >= 0.12) drawLamp(on, from, side < 0);
      }
  }
  #drawThings() {
    const on = this.#on;
    const { things, time, lane, position } = this.ride;
    for (const thing of things.toSorted((a, b) => a.z - b.z)) {
      if (thing.kind === "cone") drawCone(on, this.#place(thing.lane, thing.z));
      else if (thing.kind === "bottle") drawBottle(on, this.#place(thing.lane, thing.z), time);
      else if (!thing.isPassed)
        for (const [at, article] of ARTICLES.entries()) drawDoor(on, this.#place(at, thing.z), article);
    }
    const { x, y } = this.#place(position, RIDER_AT);
    const size = Math.max(0.62, Math.min(1.05, this.#width / 520)) * 1.15;
    drawRider(on, x, y, size, this.look.bike, time, Math.max(-1, Math.min(1, lane - position)));
  }
  #drawCountdown() {
    const on = this.#on;
    const [x, y] = [this.#width / 2, this.#height * 0.45];
    const size = Math.min(this.#width, this.#height);
    on.fillStyle = "rgba(11,18,34,.45)";
    on.fillRect(0, 0, this.#width, this.#height);
    const left = Math.ceil(this.ride.countdown - 0.4);
    drawText(on, left > 0 ? String(left) : "Los!", `800 ${Math.round(size * 0.22)}px`, "#fff", x, y);
    drawText(on, this.look.getReady, "600 18px", "#fff", x, y + size * 0.16);
  }
}
