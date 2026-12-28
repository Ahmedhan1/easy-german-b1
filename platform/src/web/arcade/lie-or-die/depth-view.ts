import { FRAGMENT_SHADER, VERTEX_SHADER } from "./depth-shader";
import type { Camera, Shot } from "./stage";

/** Sideways shift, height and zoom. */
interface View {
  x: number;
  y: number;
  z: number;
}
const PATHS: Record<Exclude<Camera, "orbit">, [View, View]> = {
  push: [
    { x: 0, y: 0, z: 1.06 },
    { x: 0.012, y: -0.006, z: 1.17 },
  ],
  pull: [
    { x: 0.008, y: 0.004, z: 1.2 },
    { x: 0, y: 0, z: 1.07 },
  ],
  left: [
    { x: 0.03, y: 0, z: 1.12 },
    { x: -0.03, y: 0, z: 1.12 },
  ],
  right: [
    { x: -0.03, y: 0, z: 1.12 },
    { x: 0.03, y: 0, z: 1.12 },
  ],
  rise: [
    { x: 0, y: 0.026, z: 1.1 },
    { x: 0, y: -0.022, z: 1.13 },
  ],
  still: [
    { x: 0, y: 0, z: 1.08 },
    { x: 0, y: 0, z: 1.09 },
  ],
};

/** Strengths from 0 to 1; `pulse`: the picture beats at `tempo` beats a minute. */
interface Atmosphere {
  flicker: number;
  night: number;
  rain: number;
  dust: number;
  shake: number;
  pulse: number;
  tempo: number;
}
const CLEAR: Atmosphere = { flicker: 0, night: 0, rain: 0, dust: 0, shake: 0, pulse: 0, tempo: 84 };

export function atmosphereOf({ fx = "" }: Pick<Shot, "fx">): Partial<Atmosphere> {
  const names = fx.split(",").filter((name) => name in CLEAR);
  return Object.fromEntries(names.map((name) => [name, name === "night" ? 0.6 : 1]));
}

interface Picture {
  colours: WebGLTexture;
  depth: WebGLTexture;
}
interface Move {
  camera: Camera;
  startedAt: number;
  duration: number;
}

const MAX_PICTURES = 24;
const MIN_MOVE_MS = 3000;
const NUMBERS = ["mixv", "t", "asp", "grain", "flick", "night", "rain", "dust", "shake"] as const;
const NAMES = ["A", "DA", "B", "DB", "cA", "cB", ...NUMBERS] as const;

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const between = (from: number, to: number, part: number) => from + (to - from) * part;

function loadImage(address: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`${address} could not be loaded`));
    image.src = address;
  });
}

function startWebGl(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return undefined;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return undefined;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const uniforms = Object.fromEntries(NAMES.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<
    (typeof NAMES)[number],
    WebGLUniformLocation | null
  >;
  for (const [i, name] of (["A", "DA", "B", "DB"] as const).entries()) gl.uniform1i(uniforms[name], i);
  return { gl, uniforms };
}

/**
 * Shows the pictures of a stage with depth: near things move more than distant ones. Without WebGL the same picture
 * moves flat (`.lcss`).
 */
export class DepthView {
  readonly #canvas = document.createElement("canvas");
  readonly #flat = document.createElement("div");
  readonly #webgl: ReturnType<typeof startWebGl>;
  readonly #pictures = new Map<string, Promise<Picture | undefined>>();
  readonly #end = new AbortController();
  readonly #openedAt = performance.now();
  #current: Picture | undefined;
  #before: Picture | undefined;
  #changedAt = 0;
  #move: Move | undefined;
  #view: View = { x: 0, y: 0, z: 1.1 };
  #viewBefore = this.#view;
  #tilt = { x: 0, y: 0 };
  #atmosphere = CLEAR;
  #frame = 0;

  constructor(
    host: HTMLElement,
    private readonly folder: string,
    private readonly hasEffects: () => boolean,
  ) {
    this.#canvas.className = "lgl";
    this.#flat.className = "lcss";
    for (const element of [this.#canvas, this.#flat]) element.ariaHidden = "true";
    host.append(this.#canvas, this.#flat);
    this.#webgl = startWebGl(this.#canvas);
    host.classList.toggle("nogl", !this.#webgl);
    const onMove = ({ clientX, clientY }: PointerEvent) => {
      const { left, top, width, height } = host.getBoundingClientRect();
      this.#tilt = { x: ((clientX - left) / width - 0.5) * 2, y: ((clientY - top) / height - 0.5) * 2 };
    };
    host.addEventListener("pointermove", onMove, { signal: this.#end.signal });
    if (this.#webgl) this.#frame = requestAnimationFrame(this.#draw);
  }

  load(name: string): Promise<Picture | undefined> {
    const known = this.#pictures.get(name);
    if (known) return known;
    const picture = this.#load(name);
    this.#pictures.set(name, picture);
    const [oldest] = this.#pictures;
    if (oldest && this.#pictures.size > MAX_PICTURES) {
      this.#pictures.delete(oldest[0]);
      void oldest[1].then(
        (old) => this.#forget(old),
        () => undefined,
      );
    }
    return picture;
  }

  async show(name: string, camera: Camera, duration: number, atmosphere: Partial<Atmosphere> = {}) {
    let picture: Picture | undefined;
    try {
      picture = await this.load(name);
    } catch {
      return; // the picture before stays
    }
    if (this.#end.signal.aborted) return;
    this.#atmosphere = { ...CLEAR, ...atmosphere };
    this.#move = { camera, startedAt: performance.now(), duration: Math.max(MIN_MOVE_MS, duration) };
    if (!this.#webgl) {
      this.#flat.style.backgroundImage = `url('${this.#address(name)}')`;
      this.#flat.className = `lcss cam-${camera}`;
      this.#flat.style.animationDuration = `${this.#move.duration}ms`;
      return;
    }
    this.#before = this.#current;
    this.#current = picture;
    this.#viewBefore = this.#view;
    this.#changedAt = this.#before ? performance.now() : 0;
  }
  change(atmosphere: Partial<Atmosphere>) {
    this.#atmosphere = { ...this.#atmosphere, ...atmosphere };
  }
  close() {
    this.#end.abort();
    cancelAnimationFrame(this.#frame);
    this.#webgl?.gl.getExtension("WEBGL_lose_context")?.loseContext();
    this.#canvas.remove();
    this.#flat.remove();
  }

  #address(name: string) {
    return `${this.folder}${name}.webp`;
  }
  async #load(name: string): Promise<Picture | undefined> {
    const [colours, depth] = await Promise.all([
      loadImage(this.#address(name)),
      this.#webgl && loadImage(this.#address(`${name}_d`)).catch(() => undefined),
    ]);
    if (!this.#webgl) return undefined;
    return { colours: this.#texture(colours), depth: this.#texture(depth ?? colours) };
  }
  #texture(image: HTMLImageElement): WebGLTexture {
    if (!this.#webgl) throw new Error("no WebGL");
    const { gl } = this.#webgl;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    return texture;
  }
  #forget(picture: Picture | undefined) {
    if (!picture || picture === this.#current || picture === this.#before) return;
    this.#webgl?.gl.deleteTexture(picture.colours);
    this.#webgl?.gl.deleteTexture(picture.depth);
  }

  #viewAt(now: number): View {
    if (!this.#move) return this.#view;
    const { camera, startedAt, duration } = this.#move;
    const part = easeInOut(Math.min(1, (now - startedAt) / duration));
    const strength = this.hasEffects() ? 1 : 0.25;
    if (camera === "orbit") {
      const angle = part * Math.PI * 1.2;
      return { x: Math.cos(angle) * 0.026 * strength, y: Math.sin(angle) * 0.014 * strength, z: 1.12 };
    }
    const [from, to] = PATHS[camera] ?? PATHS.still;
    return {
      x: between(from.x, to.x, part) * strength,
      y: between(from.y, to.y, part) * strength,
      z: 1 + (between(from.z, to.z, part) - 1) * (this.hasEffects() ? 1 : 0.5),
    };
  }
  #pulse(seconds: number): number {
    const { pulse, tempo } = this.#atmosphere;
    if (!pulse || !this.hasEffects()) return 0;
    return Math.max(0, Math.sin((seconds * Math.PI * 2 * tempo) / 60)) ** 16 * 0.012;
  }

  readonly #draw = (now: number) => {
    this.#frame = requestAnimationFrame(this.#draw);
    if (!this.#webgl || !this.#current || document.hidden) return;
    const { gl, uniforms } = this.#webgl;
    const canvas = this.#canvas;
    const density = Math.min(2, devicePixelRatio || 1);
    const width = Math.round(canvas.clientWidth * density);
    const height = Math.round(canvas.clientHeight * density);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    const seconds = (now - this.#openedAt) / 1000;
    const hasEffects = this.hasEffects();
    const tilt = hasEffects ? 1 : 0.25;
    this.#view = this.#viewAt(now);
    const { x, y, z } = this.#view;
    const before = this.#before ?? this.#current;
    for (const [i, texture] of [this.#current.colours, this.#current.depth, before.colours, before.depth].entries()) {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, texture);
    }
    gl.uniform3f(
      uniforms.cA,
      x + this.#tilt.x * 0.02 * tilt,
      y + this.#tilt.y * 0.014 * tilt,
      z + this.#pulse(seconds),
    );
    gl.uniform3f(uniforms.cB, this.#viewBefore.x, this.#viewBefore.y, this.#viewBefore.z);
    const { flicker, night, rain, dust, shake } = this.#atmosphere;
    const ifEffects = (strength: number) => (hasEffects ? strength : 0);
    const numbers: Record<(typeof NUMBERS)[number], number> = {
      // by time, not by frames: a slow device ends the change at the same moment
      mixv: this.#changedAt ? Math.min(1, (now - this.#changedAt) / (reducedMotion.matches ? 300 : 1100)) : 1,
      t: seconds,
      asp: width / height,
      grain: hasEffects ? 0.06 : 0.025,
      flick: ifEffects(flicker),
      night,
      rain: ifEffects(rain),
      dust: ifEffects(dust),
      shake: ifEffects(shake),
    };
    for (const name of NUMBERS) gl.uniform1f(uniforms[name], numbers[name]);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}
