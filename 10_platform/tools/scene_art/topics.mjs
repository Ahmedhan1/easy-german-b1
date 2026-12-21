// Pictures of the other learning topics (grammar, reading texts, writing tasks, job German, video shelves), in the same
// drawn style as the Speaking and Listening scenes: the situation of the topic, its people and, for grammar, one model
// sentence of the lesson in a speech bubble. Same file names as before (public/learn/img/gen/<id>.webp).
import * as A from "./art.mjs";
import { PLACES as P0, goods } from "./places.mjs";
const { person, look, svg, rect, text, sign, windowP, plant, shelf, desk, laptop, cup, bag, suitcase, cloud, sun, tree, indoor, outdoor, screen, bars, counter, clock, crate, GY } = A;

// ---------------- small things ----------------
const say = (x, y, t, tail = -1, c = "#1B2A4A") => A.bubble(x, y, text(x, y + 7, t, { size: 19, fill: c, weight: 800 }), { w: Math.max(84, t.length * 11 + 34), h: 50, tail });
const env = (x, y, c = "#FFFFFF") => rect(x - 34, y - 22, 68, 44, c, 5, 'stroke="#1B2A4A" stroke-width="3"') + `<path d="M${x - 34} ${y - 22} L${x} ${y + 4} L${x + 34} ${y - 22}" stroke="#1B2A4A" stroke-width="3" fill="none"/>`;
const badge = (x, y, inner, c = "#F5B700") => `<circle cx="${x}" cy="${y}" r="34" fill="${c}"/>` + inner;
const mail = (x, y) => `<circle cx="${x}" cy="${y}" r="38" fill="#2F6FDE"/>` + rect(x - 22, y - 15, 44, 30, "#FFFFFF", 4) + `<path d="M${x - 22} ${y - 15} L${x} ${y + 3} L${x + 22} ${y - 15}" stroke="#2F6FDE" stroke-width="3" fill="none"/>`;
const phoneP = (x, y, c = "#1F2633") => rect(x - 22, y - 40, 44, 80, c, 9) + rect(x - 16, y - 32, 32, 58, "#9FD3F0", 3);
const card = (x, y, w, h, lines = 3, c = "#FFFFFF") => rect(x, y, w, h, c, 6, 'stroke="#C9CED8" stroke-width="3"') + Array.from({ length: lines }, (_, i) => `<path d="M${x + 16} ${y + 24 + i * 20} h${w - 40 - (i % 2) * 30}" stroke="#9AA6BC" stroke-width="5" stroke-linecap="round"/>`).join("");
const box = (x, y, w = 60, h = 46, c = "#C98F5A") => rect(x, y, w, h, c, 3) + `<path d="M${x} ${y + 12} h${w} M${x + w / 2} ${y} v12" stroke="#9C6B3E" stroke-width="3"/>`;
const bed = (x, y, name) => { const L = look(name); return rect(x - 150, y - 20, 300, 60, "#E3EAF2", 10) + rect(x - 160, y - 80, 18, 140, "#9AA6BC", 6) + rect(x + 142, y - 50, 18, 110, "#9AA6BC", 6) +
  rect(x - 140, y - 46, 70, 30, "#FFFFFF", 12) + `<circle cx="${x - 106}" cy="${y - 52}" r="24" fill="${L.skin}"/>` + `<path d="M${x - 130} ${y - 62} q24 -26 48 0" fill="${L.hc}"/>` + rect(x - 86, y - 40, 230, 40, "#7FB8AE", 14); };
const turbine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0 L-3 -170 H3 L5 0 Z" fill="#FFFFFF"/><g transform="translate(0 -170)" fill="#FFFFFF"><path d="M0 0 L-6 -80 L6 -80 Z"/><path d="M0 0 L-6 -80 L6 -80 Z" transform="rotate(120)"/><path d="M0 0 L-6 -80 L6 -80 Z" transform="rotate(240)"/><circle r="7" fill="#C9CED8"/></g></g>`;
const xmas = (x, y) => `<path d="M${x} ${y - 190} L${x - 70} ${y - 40} H${x + 70} Z" fill="#2E7D4F"/><path d="M${x} ${y - 230} L${x - 50} ${y - 110} H${x + 50} Z" fill="#3B9460"/>` + rect(x - 12, y - 40, 24, 40, "#8C6A4F") +
  [[-30, -80, "#E2483D"], [24, -70, "#F5B700"], [-8, -140, "#2F6FDE"], [30, -120, "#E2483D"], [-36, -60, "#F5B700"]].map(([dx, dy, c]) => `<circle cx="${x + dx}" cy="${y + dy}" r="7" fill="${c}"/>`).join("") + `<path d="M${x} ${y - 252} l7 14 h-14 z" fill="#F5B700"/>`;
const balloon = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="28" fill="${c}"/><path d="M${x} ${y + 28} q6 30 -4 60" stroke="#7D8696" stroke-width="2" fill="none"/>`;
const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="3"/><path d="M${x - 6} ${y - 4} l6 -5 l6 5 l-2 7 h-8 z" fill="#1B2A4A"/>`;
const bike = (x, y, c = "#E2574C") => `<g stroke="#1B2A4A" stroke-width="5" fill="none"><circle cx="${x - 40}" cy="${y}" r="26"/><circle cx="${x + 40}" cy="${y}" r="26"/></g><path d="M${x - 40} ${y} L${x - 8} ${y - 44} H${x + 26} L${x + 40} ${y} M${x - 8} ${y - 44} L${x + 6} ${y} L${x + 26} ${y - 44} M${x - 14} ${y - 54} h18 M${x + 22} ${y - 56} h14" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const car = (x, y, c = "#2F6FDE") => `<path d="M${x - 120} ${y} v-34 q0 -14 14 -18 l40 -8 l30 -30 h80 l36 32 l30 6 q14 4 14 18 v34 z" fill="${c}"/><path d="M${x - 50} ${y - 60} l24 -24 h56 v24 z M${x + 40} ${y - 60} v-24 h18 l26 24 z" fill="#BFE3F5"/><circle cx="${x - 70}" cy="${y}" r="20" fill="#2A2E38"/><circle cx="${x + 76}" cy="${y}" r="20" fill="#2A2E38"/><circle cx="${x - 70}" cy="${y}" r="8" fill="#C9CED8"/><circle cx="${x + 76}" cy="${y}" r="8" fill="#C9CED8"/>`;
const scanner = (x, gy) => rect(x + 40, gy - 190, 30, 18, "#2A2E38", 4) + rect(x + 46, gy - 186, 18, 8, "#E2483D", 2);
const tray = (x, y) => rect(x - 40, y, 80, 8, "#9AA6BC", 3) + [-22, 0, 22].map((d, i) => `<circle cx="${x + d}" cy="${y - 8}" r="9" fill="${["#E2483D", "#F5B700", "#7CB342"][i]}"/>`).join("");
const books = (x, y, n = 5) => Array.from({ length: n }, (_, i) => rect(x + i * 16, y - 40 - (i % 3) * 6, 14, 40 + (i % 3) * 6, goods[i % goods.length], 2)).join("");
const heart = (x, y, c = "#E2574C") => `<path d="M${x} ${y + 14} l-18 -18 a10 10 0 0 1 18 -14 a10 10 0 0 1 18 14 z" fill="${c}"/>`;
const thermo = (x, y) => rect(x - 7, y - 50, 14, 50, "#FFFFFF", 7, 'stroke="#1B2A4A" stroke-width="3"') + `<circle cx="${x}" cy="${y + 4}" r="11" fill="#E2483D"/>` + rect(x - 3, y - 30, 6, 30, "#E2483D", 3);
const cal = (x, y, day = "Fr") => rect(x - 40, y - 34, 80, 72, "#FFFFFF", 6, 'stroke="#1B2A4A" stroke-width="3"') + rect(x - 40, y - 34, 80, 20, "#E2574C", 5) + text(x, y + 26, day, { size: 28 });
const clockS = (x, y) => clock(x, y, 28);

// ---------------- places that the dialogues did not need ----------------
const board = (l1, l2 = "der · die · das") => { const c = P0.classroom(""); const sz = Math.min(42, Math.floor(740 / Math.max(10, l1.length)));
  return { back: c.back.replace(/<text[^>]*>der · die · das<\/text>/, "") + text(385, 108, l1, { size: sz, fill: "#FFFFFF", weight: 700 }) + text(385, 148, l2, { size: 22, fill: "#CFE8D8", weight: 600 }), front: c.front }; };
const P = {
  ...P0,
  warehouse: () => ({ back: indoor("#E9ECEF", "#B5B9BF", 360) + sign(290, 24, 190, 48, "Lager", "#F0A830", "#1B2A4A", 28) +
      [20, 560].map((x) => rect(x, 70, 190, 290, "#4A5160", 4) + [0, 1, 2].map((r) => rect(x + 8, 150 + r * 96, 174, 8, "#F0A830") + [0, 1, 2].map((c) => box(x + 14 + c * 58, 104 + r * 96, 50, 44, ["#C98F5A", "#D9A86C", "#B98458"][(r + c) % 3])).join("")).join("")).join(""),
    front: "" }),
  ward: (patient = "Frau Weber") => ({ back: indoor("#EEF5FA", "#CFDCE6", 350) + windowP(40, 60, 170, 170) + sign(560, 40, 170, 46, "Station 3", "#2BA37A", "#FFFFFF", 22) + rect(640, 120, 8, 200, "#9AA6BC") + rect(620, 120, 48, 60, "#DDEFF7", 8, 'stroke="#9AA6BC" stroke-width="3"'),
    front: bed(250, 420, patient) }),
  beach: () => ({ back: outdoor("#9FD3F0", "#F1DDB0", 330) + sun(660, 70) + cloud(200, 70) + rect(0, 250, 768, 80, "#3BA3C7") + `<path d="M0 270 q40 -12 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#FFFFFF" stroke-width="4" fill="none"/>` +
      `<path d="M580 330 v-150" stroke="#8C6A4F" stroke-width="6"/><path d="M490 190 q90 -70 180 0 z" fill="#E2574C"/>` + rect(600, 390, 120, 40, "#2F6FDE", 8), front: "" }),
  library: () => ({ back: indoor("#F4EFE6", "#BFA588") + sign(270, 24, 230, 48, "Bibliothek", "#5B3A24", "#FFF4E0", 26) + [20, 560].map((x) => rect(x, 80, 190, 280, "#8C6A4F", 4) + [0, 1, 2, 3].map((r) => books(x + 10, 140 + r * 64, 10)).join("")).join(""),
    front: desk(250, 400, 270, "#A57C5A") + rect(300, 386, 70, 14, "#FFFFFF", 3) + books(420, 400, 4) }),
  windfarm: () => ({ back: outdoor("#BFE3F5", "#9CCB7F", 380) + cloud(140, 70) + cloud(520, 60, 0.8) + turbine(120, 380, 1.1) + turbine(330, 360, 0.8) + turbine(620, 380, 1.2) + rect(420, 300, 200, 70, "#1B2A4A", 4) + [0, 1, 2, 3].map((i) => rect(428 + i * 48, 308, 40, 54, "#3B6FB6", 2)).join(""), front: "" }),
  concert: () => ({ back: indoor("#1F2440", "#2A2E4A", 330) + [120, 300, 470, 650].map((x, i) => `<path d="M${x} 0 L${x - 70} 330 H${x + 70} Z" fill="${["#F5B700", "#7B5CD6", "#2BA37A", "#E2574C"][i]}" opacity=".22"/>`).join("") + rect(150, 230, 470, 20, "#4A5160") +
      `<circle cx="384" cy="190" r="22" fill="#F2C9A0"/>` + rect(364, 210, 40, 40, "#E2574C", 8) + [60, 130, 200, 270, 500, 570, 640, 710].map((x, i) => `<circle cx="${x}" cy="${300 + (i % 2) * 10}" r="20" fill="#11152A"/>`).join(""), front: "" }),
  field: () => ({ back: outdoor("#BFE3F5", "#6DB56D", 330) + cloud(600, 60) + `<path d="M520 330 v-120 h200 v120" stroke="#FFFFFF" stroke-width="8" fill="none"/><path d="M528 214 h186 v116" stroke="#E6ECF3" stroke-width="2" fill="none"/>` + `<path d="M0 420 h768" stroke="#FFFFFF" stroke-width="4" opacity=".7"/>` + sign(40, 40, 230, 48, "TSV Blau-Weiß", "#2F6FDE", "#FFFFFF", 22), front: "" }),
  bank: () => ({ back: indoor("#EEF1F5", "#C7CCD4") + sign(290, 30, 190, 50, "Bank", "#1B2A4A", "#F5B700", 30) + rect(40, 100, 150, 220, "#2A2E38", 10) + rect(58, 122, 114, 70, "#9FD3F0", 4) + rect(70, 220, 90, 14, "#4A5160", 4) + windowP(560, 80, 170, 160),
    front: counter(390, 380, 340, 100, "#9AA6BC", "#C9D1DE") + laptop(640, 380) }),
  study: (wall = "#FBF7F0") => ({ back: indoor(wall, "#D9C4A9") + windowP(470, 50, 200, 180) + rect(70, 70, 120, 90, "#F5B700", 6) + rect(78, 78, 104, 74, "#7FB8AE", 4) + plant(700, 360, 0.9) + shelf(240, 90, 170, 2, goods), front: desk(160, 390, 450, "#A57C5A") + laptop(430, 390) + cup(560, 390) }),
};

// ---------------- compositions ----------------
// up to three people in one place; bubble on person `by` (index)
function scene(place, names, { poses = [], opts = [], bub = null, by = 0, extra = "", xs = null, s = null } = {}) {
  const pl = typeof place === "string" ? P[place]() : place, n = names.length;
  const X = xs || (n === 1 ? [384] : n === 2 ? [230, 540] : [160, 384, 608]), sc = s || (n === 3 ? 0.9 : 1);
  let o = pl.back;
  names.forEach((nm, i) => { o += person(X[i], look(nm), { pose: poses[i] || (i === by && bub ? "talk" : "rest"), facing: n === 1 ? 1 : X[i] < 384 ? 1 : X[i] > 384 ? -1 : (i ? -1 : 1), s: sc, ...(opts[i] || {}) }); });
  o += pl.front + extra;
  if (bub) { const x = X[by], left = x < 384; o += say(Math.max(110, Math.min(658, x + (left ? 70 : -70))), 96, bub, left ? -1 : 1); }
  return svg(o);
}
// writing task: one person writing at a desk at home; the topic as a symbol in a round badge, an envelope
const wrap = (t, n = 30) => { const w = t.split(" "), out = [""]; for (const x of w) { if ((out[out.length - 1] + " " + x).trim().length > n) out.push(x); else out[out.length - 1] = (out[out.length - 1] + " " + x).trim(); } return out; };
const write = (name, badgeInner, { bub = "", badgeC = "#F5B700", extra = "" } = {}) => {
  // the email on a big screen: To / Subject lines, the first sentence of the answer, the rest as lines
  const sx = 300, sy = 44, sw = 430, sh = 290, lines = wrap(bub, 30);
  const mailUI = rect(sx + 8, sy + 8, sw - 16, 40, "#2F6FDE", 4) + text(sx + 24, sy + 36, "Neue E-Mail", { size: 20, fill: "#FFFFFF", anchor: "start" }) +
    text(sx + 24, sy + 78, "An:", { size: 17, fill: "#7D8696", anchor: "start", weight: 700 }) + `<path d="M${sx + 70} ${sy + 72} h${sw - 110}" stroke="#C9CED8" stroke-width="3"/>` +
    text(sx + 24, sy + 108, "Betreff:", { size: 17, fill: "#7D8696", anchor: "start", weight: 700 }) + `<path d="M${sx + 100} ${sy + 102} h${sw - 140}" stroke="#C9CED8" stroke-width="3"/>` +
    lines.map((l, k) => text(sx + 24, sy + 150 + k * 28, l, { size: 20, anchor: "start" })).join("") +
    [0, 1, 2].map((k) => `<path d="M${sx + 24} ${sy + 160 + lines.length * 28 + k * 24} h${sw - 80 - k * 60}" stroke="#C9CED8" stroke-width="6" stroke-linecap="round"/>`).join("");
  return svg(indoor("#FBF7F0", "#D9C4A9") + plant(740, 360, 0.7) + rect(sx + sw / 2 - 16, sy + sh, 32, 50, "#3E4452") +
    screen(sx, sy, sw, sh, mailUI) + person(170, look(name), { pose: "present", facing: 1 }) + desk(250, 384, 500, "#A57C5A") + rect(440, 370, 170, 14, "#3E4452", 4) + cup(680, 384) +
    badge(84, 84, badgeInner, badgeC) + extra);
};
const ic = { // symbols for the writing badges (centred on x, y)
  sick: (x, y) => thermo(x, y + 18), party: (x, y) => balloon(x - 10, y - 4, "#E2574C") + balloon(x + 12, y + 2, "#2F6FDE"), course: (x, y) => text(x, y + 10, "ABC", { size: 22, fill: "#1B2A4A" }),
  house: (x, y) => `<path d="M${x - 20} ${y + 16} v-20 l20 -16 l20 16 v20 z" fill="#FFFFFF"/>`, ball: (x, y) => ball(x, y), film: (x, y) => rect(x - 18, y - 14, 36, 28, "#1B2A4A", 4) + `<path d="M${x - 5} ${y - 7} l12 7 l-12 7 z" fill="#FFFFFF"/>`,
  key: (x, y) => `<circle cx="${x - 8}" cy="${y}" r="9" fill="none" stroke="#1B2A4A" stroke-width="5"/><path d="M${x} ${y} h18 m-6 0 v8" stroke="#1B2A4A" stroke-width="5"/>`, ship: (x, y) => `<path d="M${x - 20} ${y + 2} h40 l-8 12 h-24 z" fill="#1B2A4A"/><path d="M${x} ${y} v-22 l14 16 z" fill="#FFFFFF"/>`,
  cal: (x, y) => rect(x - 16, y - 14, 32, 30, "#FFFFFF", 4) + rect(x - 16, y - 14, 32, 9, "#E2574C", 3), bus: (x, y) => rect(x - 20, y - 14, 40, 28, "#FFFFFF", 6) + rect(x - 14, y - 9, 28, 10, "#9FD3F0", 2),
  heat: (x, y) => [-12, 0, 12].map((d) => rect(x + d - 4, y - 16, 8, 32, "#FFFFFF", 4)).join(""), city: (x, y) => rect(x - 18, y - 6, 12, 22, "#FFFFFF") + rect(x - 4, y - 18, 12, 34, "#FFFFFF") + rect(x + 10, y - 2, 10, 18, "#FFFFFF"),
  gift: (x, y) => rect(x - 16, y - 10, 32, 26, "#FFFFFF", 3) + `<path d="M${x} ${y - 10} v26 M${x - 16} ${y} h32" stroke="#E2574C" stroke-width="5"/>`, bag: (x, y) => bag(x, y + 18, "#FFFFFF"),
  job: (x, y) => rect(x - 18, y - 10, 36, 26, "#FFFFFF", 4) + `<path d="M${x - 7} ${y - 10} v-6 h14 v6" stroke="#FFFFFF" stroke-width="4" fill="none"/>`, train: (x, y) => rect(x - 18, y - 16, 36, 30, "#FFFFFF", 8) + rect(x - 12, y - 10, 24, 10, "#9FD3F0", 2),
  cake: (x, y) => rect(x - 18, y - 4, 36, 20, "#FFFFFF", 3) + `<path d="M${x} ${y - 4} v-12" stroke="#FFFFFF" stroke-width="3"/><circle cx="${x}" cy="${y - 18}" r="3" fill="#E2574C"/>`, heart: (x, y) => heart(x, y - 4, "#FFFFFF"),
  music: (x, y) => `<path d="M${x - 6} ${y + 10} v-26 l18 -4 v24" stroke="#FFFFFF" stroke-width="5" fill="none"/><circle cx="${x - 10}" cy="${y + 10}" r="6" fill="#FFFFFF"/><circle cx="${x + 8}" cy="${y + 6}" r="6" fill="#FFFFFF"/>`,
  phone: (x, y) => rect(x - 10, y - 18, 20, 36, "#FFFFFF", 4), forum: (x, y) => rect(x - 20, y - 14, 30, 20, "#FFFFFF", 4) + rect(x - 6, y - 2, 28, 18, "#FFFFFF", 4, 'stroke="#2F6FDE" stroke-width="2"'),
  home: (x, y) => rect(x - 18, y - 12, 36, 24, "#FFFFFF", 4) + rect(x - 6, y + 12, 12, 6, "#FFFFFF"), wash: (x, y) => rect(x - 16, y - 16, 32, 32, "#FFFFFF", 4) + `<circle cx="${x}" cy="${y + 2}" r="9" fill="#9FD3F0"/>`,
  people: (x, y) => [-12, 12].map((d) => `<circle cx="${x + d}" cy="${y - 6}" r="7" fill="#FFFFFF"/><path d="M${x + d - 11} ${y + 16} q11 -18 22 0 z" fill="#FFFFFF"/>`).join(""), euro: (x, y) => text(x, y + 10, "€", { size: 30, fill: "#FFFFFF", weight: 900 }),
  book: (x, y) => rect(x - 18, y - 14, 17, 28, "#FFFFFF", 2) + rect(x + 1, y - 14, 17, 28, "#FFFFFF", 2), truck: (x, y) => rect(x - 20, y - 12, 26, 20, "#FFFFFF", 3) + rect(x + 6, y - 4, 14, 12, "#FFFFFF", 3),
  clock: (x, y) => `<circle cx="${x}" cy="${y}" r="15" fill="#FFFFFF"/><path d="M${x} ${y} v-9 M${x} ${y} h7" stroke="#1B2A4A" stroke-width="3"/>`,
};
const W = (name, i, o = {}) => write(name, ic[i](84, 84), o);

export const TOPICS = {
  // ---------------- grammar A1 ----------------
  "a1-akkusativ": () => scene("market", ["Karim", "Sabine"], { bub: "Ich kaufe einen Apfel.", opts: [{ prop: (x, gy) => bag(x + 50, gy - 60, "#F5B700") }, {}] }),
  "a1-artikel": () => scene(board("die Wohnung", "der Tisch · das Kind"), ["Lena", "Ahmad"], { poses: ["present", "talk"] }),
  "a1-dativ": () => scene("station", ["Omar", "Julia"], { bub: "Ich fahre mit dem Zug.", opts: [{ prop: (x, gy) => suitcase(x - 60, gy, "#2F6FDE") }, {}] }),
  "a1-modalverben": () => scene(board("Ich kann Deutsch sprechen.", "können · müssen · wollen"), ["Leila", "Tom"], { poses: ["present", "rest"] }),
  "a1-negation": () => scene("street", ["Ali", "Mia"], { bub: "Ich habe kein Auto.", extra: bike(620, 470, "#2BA37A") }),
  "a1-perfekt": () => scene("station", ["Sara", "Yusuf"], { bub: "Ich bin nach Berlin gefahren.", opts: [{ prop: (x, gy) => suitcase(x - 60, gy, "#E2574C") }, {}] }),
  "a1-praesens": () => scene("cafe", ["Aylin", "Jonas"], { bub: "Du wohnst in Berlin?", by: 1, xs: [220, 560] }),
  "a1-satzbau": () => scene("city", ["Hassan", "Anna"], { bub: "Heute gehe ich ins Kino." }),
  "a1-sein-haben": () => scene("park", ["Amira", "Felix"], { bub: "Ich bin 25 Jahre alt." }),
  "a1-trennbar": () => scene(P.home(), ["Nadia"], { bub: "Ich stehe um sieben auf.", extra: clock(600, 130, 40) }),
  // ---------------- grammar A2 ----------------
  "a2-adjektive": () => scene(P.livingroom(), ["Sofia", "Amir"], { bub: "der neue Tisch", by: 0 }),
  "a2-komparation": () => scene("park", ["Karim", "Tim"], { bub: "Er ist größer als ich.", by: 1, opts: [{ s: 0.92 }, { s: 1.06 }] }),
  "a2-konjunktiv2": () => scene("cafe", ["Fatima", "Kellner"], { bub: "Ich hätte gern einen Tee.", xs: [220, 560], opts: [{}, { apron: "#5B3A24" }] }),
  "a2-nebensaetze": () => scene(P.home(), ["Ahmad", "Lisa"], { bub: "…, weil ich müde bin." }),
  "a2-perfekt": () => scene(P.livingroom(), ["Leila", "Frau Schulz"], { bub: "Ich habe Oma besucht.", opts: [{}, { s: 0.95 }] }),
  "a2-praeteritum": () => scene(P.praxis(), ["Omar", "Arzthelferin"], { bub: "Ich war gestern krank.", opts: [{}, { coat: 1 }] }),
  "a2-reflexiv": () => scene("street", ["Sara", "Nora"], { bub: "Wir treffen uns um acht.", poses: ["wave", "talk"] }),
  "a2-wechselpraep": () => scene(P.school(), ["Ali"], { bub: "Ich gehe in die Schule.", opts: [{ prop: (x, gy) => bag(x - 50, gy - 70, "#2F6FDE") }] }),
  // ---------------- grammar B1 ----------------
  "b1-genitiv": () => svg(P.garage().back + car(560, 440, "#5E8C3A") + person(170, look("Murat"), { pose: "point", facing: 1 }) + person(330, look("Mechaniker"), { pose: "rest", facing: -1, apron: "#1B2A4A" }) + say(250, 96, "das Auto meines Vaters", -1)),
  "b1-indirekte-fragen": () => scene("street", ["Amira", "Herr Krüger"], { bub: "Wissen Sie, wo der Bahnhof ist?", poses: ["talk", "point"] }),
  "b1-konjunktiv2": () => scene(P.home(), ["Hassan", "Julia"], { bub: "Wenn ich das gewusst hätte…", poses: ["shrug", "rest"] }),
  "b1-konnektoren": () => scene(P.home(), ["Nadia"], { bub: "Ich bin krank, deshalb bleibe ich zu Hause.", extra: thermo(620, 300) }),
  "b1-n-deklination": () => scene("office", ["Karim", "Kunde"], { bub: "Ich spreche mit dem Kunden." }),
  "b1-passiv": () => svg(P.garage().back + car(560, 440, "#2F6FDE") + person(170, look("Mechanikerin"), { pose: "talk", facing: 1, apron: "#1B2A4A" }) + person(330, look("Herr Nasser"), { pose: "rest", facing: -1 }) + say(250, 96, "Das Auto wird repariert.", -1)),
  "b1-relativsaetze": () => scene("city", ["Lisa", "Yusuf"], { bub: "Der Mann, den ich gesehen habe…", poses: ["point", "rest"] }),
  "b1-verben-praep": () => scene("station", ["Leila", "Daniel"], { bub: "Ich warte auf dich!", poses: ["wave", "rest"] }),
  // ---------------- grammar B2 ----------------
  "b2-funktionsverbgefuege": () => scene("meeting", ["Frau Hoffmann", "Amir", "Sabine"], { bub: "Wir treffen eine Entscheidung.", by: 0 }),
  "b2-indirekte-rede": () => scene("radio", ["Reporterin"], { bub: "Er sagt, er sei krank.", opts: [{ headset: 1 }], xs: [540] }),
  "b2-konnektoren": () => scene("library", ["Fatima"], { bub: "Je mehr ich lerne, desto mehr verstehe ich." }),
  "b2-modal-vermutung": () => scene("office", ["Jonas", "Aylin"], { bub: "Er muss krank gewesen sein.", by: 1 }),
  "b2-nominalisierung": () => scene(P.stage(bars(360, 70, 340, 170)), ["Referentin"], { bub: "wegen des Anstiegs der Preise", poses: ["present"], xs: [200] }),
  "b2-passiv": () => scene(P.flat_empty(), ["Ali", "Hausmeister"], { bub: "Das Fenster lässt sich nicht öffnen." }),
  // ---------------- reading A1–B2 ----------------
  "a1-beruf": () => scene(board("Was sind Sie von Beruf?", "Ich bin Koch. · Ich bin Ärztin."), ["Karim", "Lena", "Hassan"], { opts: [{ apron: "#FFFFFF" }, {}, {}] }),
  "a1-familie": () => scene(P.livingroom(), ["Leila", "Karim", "Ahmad"], { opts: [{}, {}, { s: 0.7 }], s: 1, xs: [220, 540, 384] }),
  "a1-feste": () => scene(P.livingroom(), ["Sara", "Tom", "Amira"], { extra: balloon(120, 90, "#E2574C") + balloon(170, 110, "#F5B700") + balloon(650, 100, "#2F6FDE") }),
  "a1-handy": () => scene(P.home(), ["Ali"], { poses: ["phone"], bub: "Mein Handy ist neu!", xs: [260], extra: phoneP(560, 250) }),
  "a1-nachricht": () => scene(P.home(), ["Nadia"], { poses: ["phone"], xs: [260], extra: phoneP(560, 250) + say(560, 150, "Hallo Tom! Kommst du?", 1) }),
  "a1-wetter": () => svg(outdoor("#9CC3E6", "#9CCB7F", 380) + cloud(200, 80, 1.3) + cloud(560, 60) + `<g stroke="#2F6FDE" stroke-width="4">${[160, 200, 240, 520, 560, 600].map((x, i) => `<path d="M${x} ${120 + (i % 2) * 10} l-8 22"/>`).join("")}</g>` + sun(680, 70) +
      person(250, look("Omar"), { pose: "rest", facing: 1 }) + `<path d="M180 230 q70 -80 140 0 z" fill="#2F6FDE"/><path d="M250 230 v40" stroke="#1B2A4A" stroke-width="4"/>` + person(540, look("Mia"), { pose: "talk", facing: -1 }) + say(470, 96, "Heute regnet es!", 1)),
  "a2-bank": () => scene("bank", ["Hassan", "Bankberaterin"], { bub: "Ich möchte ein Konto eröffnen." }),
  "a2-fahrrad": () => svg(P.street("Radweg", "#2BA37A", "#FFFFFF").back + bike(250, 440, "#E2574C") + person(250, look("Sara"), { pose: "rest", facing: 1, s: 0.8, gy: 410 }) + bike(560, 440, "#2F6FDE") + person(560, look("Felix"), { pose: "rest", facing: -1, s: 0.8, gy: 410 }) + P.street().front),
  "a2-freunde": () => scene("park", ["Aylin", "Lisa"], { poses: ["talk", "talk"], extra: heart(384, 200) }),
  "a2-kleidung": () => scene("shop_clothes", ["Karim", "Verkäuferin"], { bub: "Eine Jacke für den Winter?", by: 1 }),
  "a2-minijob": () => scene("cafe", ["Amira", "Gast"], { xs: [560, 220], opts: [{ apron: "#5B3A24", prop: (x, gy) => tray(x - 60, gy - 160) }, {}], bub: "Was darf es sein?" }),
  "a2-online": () => scene(P.study(), ["Daniel"], { extra: box(560, 420, 90, 58) + `<path d="M604 420 v-12" stroke="#9C6B3E" stroke-width="4"/>`, poses: ["present"], xs: [250] }),
  "a2-sport": () => scene("gym", ["Yusuf", "Sabine"], { poses: ["hold", "talk"], bub: "Fit bleiben!", by: 1 }),
  "a2-urlaub": () => scene("beach", ["Leila", "Omar"], { poses: ["wave", "rest"] }),
  "a2-weihnachten": () => scene(P.livingroom(), ["Fatima", "Frau Brandt"], { extra: xmas(110, 470), xs: [330, 560], bub: "Frohe Weihnachten!", by: 1 }),
  "b1-bewerbung": () => scene("office", ["Personalchefin", "Ahmad"], { bub: "Erzählen Sie von sich.", opts: [{}, {}] }),
  "b1-kinderhandy": () => scene(P.livingroom(), ["Nadia", "Sohn"], { opts: [{}, { s: 0.7, pose: "phone" }], bub: "Ab wann ein Smartphone?" }),
  "b1-klima": () => svg(P.street("Bio-Markt", "#2BA37A", "#FFFFFF").back + bike(560, 450, "#2BA37A") + person(250, look("Lena"), { pose: "hold", facing: 1, prop: (x, gy) => bag(x + 54, gy - 60, "#7CB342") }) + person(560, look("Karim"), { pose: "rest", facing: -1, s: 0.8, gy: 420 }) + P.street().front + say(330, 96, "Weniger Plastik!", -1)),
  "b1-konflikt": () => scene("meeting", ["Herr Lehmann", "Aylin", "Hassan"], { bub: "So geht das nicht!", by: 0, poses: ["talk", "shrug", "rest"] }),
  "b1-lebensmittel": () => scene("kitchen", ["Sofia", "Amir"], { bub: "Zu gut für die Tonne!", extra: crate(320, 430, 130, ["#E2483D", "#7CB342", "#F5A623"]) }),
  "b1-verein": () => scene("field", ["Murat", "Jan", "Ali"], { extra: ball(470, 462), poses: ["wave", "rest", "talk"] }),
  "b2-dialekte": () => scene("city", ["Herr Weber", "Lisa", "Omar"], { bub: "Moin! · Servus! · Grüß Gott!", by: 1, poses: ["wave", "talk", "wave"] }),
  "b2-ehrenamt-gesellschaft": () => scene("kita", ["Nora", "Karim", "Frau Krüger"], { bub: "Wir helfen mit.", by: 1, opts: [{}, { prop: (x, gy) => box(x + 30, gy - 170, 70, 50) }, {}] }),
  "b2-energiewende": () => scene("windfarm", ["Ingenieurin"], { xs: [190], poses: ["point"], opts: [{ facing: 1 }] }),
  "b2-feedback": () => scene("office", ["Teamleiterin", "Ali"], { bub: "Gute Arbeit, aber…" }),
  "b2-generationen": () => scene(P.livingroom(), ["Herr Schäfer", "Sara"], { poses: ["talk", "rest"], bub: "Erzähl mal!", by: 1, extra: cup(384, 420) }),
  // ---------------- writing tasks ----------------
  "a1-w1": () => W("Karim", "sick", { bub: "Liebe Frau Klein, ich bin krank." }),
  "a1-w2": () => W("Leila", "party", { badgeC: "#E2574C", bub: "Lieber Tom, alles Gute!" }),
  "a1-w3": () => W("Omar", "course", { bub: "Ich möchte einen Abendkurs." }),
  "a1-w4": () => W("Nadia", "house", { badgeC: "#2BA37A", bub: "Liebe Anna, ich habe eine neue Wohnung!" }),
  "a1-w5": () => W("Ali", "ball", { badgeC: "#2F6FDE", bub: "Ich möchte Mitglied werden." }),
  "a1-w6": () => W("Sara", "film", { badgeC: "#7B5CD6", bub: "Liebe Maria, gehen wir ins Kino?" }),
  "a1-w7": () => W("Hassan", "key", { badgeC: "#F0A830", bub: "Liebe Nachbarn, ich bin neu hier." }),
  "a1-w8": () => W("Amira", "ship", { badgeC: "#3BA3C7", bub: "Lieber Paul, Grüße aus Hamburg!" }),
  "a1-w9": () => W("Yusuf", "cal", { badgeC: "#E2574C", bub: "Ich möchte den Termin ändern." }),
  "a1-w10": () => W("Fatima", "people", { badgeC: "#2BA37A", bub: "Sehr geehrter Herr Lang," }),
  "a2-w1": () => W("Lisa", "bus", { badgeC: "#F0A830", bub: "Liebe Julia, mein Bus hat Verspätung." }),
  "a2-w2": () => W("Ahmad", "heat", { badgeC: "#E2574C", bub: "Die Heizung funktioniert nicht." }),
  "a2-w3": () => W("Aylin", "city", { badgeC: "#2F6FDE", bub: "Lieber Paul, am Wochenende war ich…" }),
  "a2-w4": () => W("Karim", "gift", { badgeC: "#7B5CD6", bub: "Lieber Herr Braun, leider kann ich nicht." }),
  "a2-w5": () => W("Sofia", "sick", { bub: "Liebe Petra, ich bin krank." }),
  "a2-w6": () => W("Omar", "bus", { badgeC: "#2BA37A", bub: "Liebe Frau Möller, zum Ausflug…" }),
  "a2-w7": () => W("Leila", "bag", { badgeC: "#C2457A", bub: "Die Jacke ist zu klein." }),
  "a2-w8": () => W("Amir", "job", { badgeC: "#2F6FDE", bub: "Liebe Sara, mein neuer Job ist…" }),
  "a2-w9": () => W("Nadia", "key", { badgeC: "#2BA37A", bub: "Sehr geehrte Frau Schulz," }),
  "a2-w10": () => W("Hassan", "sick", { bub: "Mein Kind ist krank." }),
  "b1-w1": () => W("Amira", "city", { badgeC: "#3BA3C7", bub: "Lieber Max, ich wohne jetzt in…" }),
  "b1-w2": () => W("Tim", "phone", { badgeC: "#7B5CD6", bub: "Handy in der Schule? Meine Meinung:" }),
  "b1-w3": () => W("Ali", "cal", { badgeC: "#E2574C", bub: "Liebe Frau Becker, am Freitag…" }),
  "b1-w4": () => W("Leila", "course", { bub: "Ich interessiere mich für den Kurs." }),
  "b1-w5": () => W("Murat", "music", { badgeC: "#7B5CD6", bub: "Lieber Lukas, das Konzert war super!" }),
  "b1-w6": () => W("Sara", "home", { badgeC: "#2BA37A", bub: "Sollen Kinder im Haushalt helfen?" }),
  "b1-w7": () => W("Karim", "train", { badgeC: "#E2574C", bub: "Mein Zug hatte drei Stunden Verspätung." }),
  "b1-w8": () => W("Fatima", "cake", { badgeC: "#F0A830", bub: "Lieber Herr Vogel, leider…" }),
  "b1-w9": () => W("Yusuf", "heart", { badgeC: "#E2574C", bub: "Ich möchte ehrenamtlich helfen." }),
  "b1-w10": () => W("Aylin", "forum", { badgeC: "#2F6FDE", bub: "Online lernen oder im Kursraum?" }),
  "b2-w1": () => W("Jonas", "home", { badgeC: "#2F6FDE", bub: "Homeoffice: Vor- und Nachteile" }),
  "b2-w2": () => W("Nadia", "people", { badgeC: "#7B5CD6", bub: "Ich kann leider nicht präsentieren." }),
  "b2-w3": () => W("Hassan", "wash", { badgeC: "#3BA3C7", bub: "Ich beschwere mich über die Lieferung." }),
  "b2-w4": () => W("Amir", "forum", { badgeC: "#2BA37A", bub: "Deutsch schon vor der Einreise?" }),
  "b2-w5": () => W("Lisa", "bus", { badgeC: "#2BA37A", bub: "Autos raus aus der Innenstadt?" }),
  "b2-w6": () => W("Omar", "truck", { badgeC: "#F0A830", bub: "Bewerbung: Teamleitung Lager" }),
  "b2-w7": () => W("Sofia", "people", { badgeC: "#E2574C", bub: "Das Seminar war schlecht organisiert." }),
  "b2-w8": () => W("Ali", "book", { badgeC: "#5B3A24", bub: "Die Bibliothek muss offen bleiben!" }),
  "b2-w9": () => W("Leila", "clock", { badgeC: "#2F6FDE", bub: "Ich möchte meine Arbeitszeit reduzieren." }),
  "b2-w10": () => W("Karim", "euro", { badgeC: "#E2483D", bub: "Die Mieterhöhung ist nicht gerechtfertigt." }),
  // ---------------- job German: fields (bf-) and their scenes (b-) ----------------
  "bf-bewerbung": () => scene("office", ["Personalchef", "Leila"], { bub: "Willkommen zum Gespräch!" }),
  "bf-handel": () => scene("shop_clothes", ["Ahmad", "Kundin"], { bub: "Kann ich Ihnen helfen?", opts: [{ apron: "#C2457A" }, {}] }),
  "bf-hotel": () => scene("hotel", ["Gast", "Amira"], { xs: [230, 560], bub: "Herzlich willkommen!", by: 1, opts: [{ prop: (x, gy) => suitcase(x - 60, gy, "#2F6FDE") }, {}] }),
  "bf-it": () => scene("meeting", ["Karim", "Julia", "Amir"], { extra: screen(300, 60, 170, 110, `<path d="M320 90 h60 M320 110 h100 M320 130 h80" stroke="#2BA37A" stroke-width="6"/>`) }),
  "bf-kfz": () => svg(P.garage().back + car(420, 430, "#2F6FDE") + person(180, look("Yusuf"), { pose: "point", facing: 1, apron: "#1B2A4A" }) + say(290, 96, "Die Bremsen sind neu.", -1)),
  "bf-koch": () => scene("kitchen", ["Hassan", "Köchin"], { opts: [{ apron: "#FFFFFF" }, { apron: "#FFFFFF" }], bub: "Mise en place!" }),
  "bf-logistik": () => scene("warehouse", ["Ali", "Lagerleiterin"], { opts: [{ prop: scanner, apron: "#F0A830" }, { apron: "#F0A830" }], extra: box(330, 432) + box(340, 386, 50, 46) }),
  "bf-mfa": () => scene("praxis", ["Nadia", "Patient"], { opts: [{ coat: 1 }, {}], bub: "Ihre Versichertenkarte, bitte." }),
  "bf-pflege": () => scene(P.ward("Herr Schulz"), ["Fatima"], { opts: [{ coat: 1 }], xs: [560], bub: "Guten Morgen, Herr Schulz!" }),
  "b-bw-anruf": () => svg(P.home().back + person(250, look("Omar"), { pose: "phone", facing: 1 }) + say(340, 96, "Gibt es noch freie Plätze?", -1) + badge(620, 240, ic.job(620, 240), "#2F6FDE")),
  "b-bw-gespraech": () => scene("office", ["Frau Hoffmann", "Ahmad"], { bub: "Warum möchten Sie bei uns arbeiten?" }),
  "b-ha-beratung": () => scene(P.shop_clothes(), ["Verkäufer", "Sara"], { bub: "Welche Größe haben Sie?", opts: [{ apron: "#C2457A" }, {}], extra: rect(330, 440, 40, 22, "#5B3A24", 8) + rect(380, 440, 40, 22, "#5B3A24", 8) }),
  "b-ha-umtausch": () => scene("electro", ["Kunde", "Leila"], { xs: [230, 560], bub: "Ich möchte das umtauschen.", opts: [{ prop: (x, gy) => bag(x + 50, gy - 60, "#2F6FDE") }, { apron: "#2F6FDE" }] }),
  "b-ho-beschwerde": () => scene("hotel", ["Herr Krüger", "Karim"], { bub: "Die Dusche ist kaputt!", poses: ["talk", "rest"] }),
  "b-ho-checkin": () => scene("hotel", ["Touristin", "Amira"], { bub: "Ich habe ein Zimmer reserviert.", opts: [{ prop: (x, gy) => suitcase(x - 60, gy, "#E2574C") }, {}] }),
  "b-ho-fruehstueck": () => scene(P.restaurant("Frühstück"), ["Gast", "Yusuf"], { bub: "Ist das Brot glutenfrei?", opts: [{}, { apron: "#FFFFFF", prop: (x, gy) => tray(x - 60, gy - 160) }] }),
  "b-it-standup": () => scene("meeting", ["Jonas", "Aylin", "Amir"], { bub: "Gestern habe ich…", by: 1 }),
  "b-it-support": () => svg(P.callcenter().back + person(250, look("Karim"), { pose: "rest", facing: 1, headset: 1, mouth: "open" }) + P.callcenter().front + say(340, 96, "Haben Sie neu gestartet?", -1) + badge(640, 280, rect(626, 262, 28, 22, "#FFFFFF", 3) + rect(634, 286, 12, 6, "#FFFFFF"), "#2F6FDE")),
  "b-kfz-annahme": () => svg(P.garage().back + car(520, 430, "#E2574C") + person(170, look("Herr Nasser"), { pose: "talk", facing: 1 }) + person(330, look("Murat"), { pose: "hold", facing: -1, apron: "#1B2A4A" }) + say(250, 96, "Die Bremse quietscht.", -1)),
  "b-kfz-anruf": () => svg(P.garage().back + car(530, 430, "#2BA37A") + person(240, look("Ali"), { pose: "phone", facing: 1, apron: "#1B2A4A" }) + say(330, 96, "Ihr Auto ist fertig!", -1)),
  "b-ko-allergie": () => scene("kitchen", ["Kellnerin", "Hassan"], { bub: "Der Gast hat eine Nussallergie!", opts: [{ apron: "#5B3A24" }, { apron: "#FFFFFF" }], extra: badge(384, 250, text(384, 262, "!", { size: 36, fill: "#FFFFFF", weight: 900 }), "#E2483D") }),
  "b-ko-misenplace": () => scene("kitchen", ["Omar", "Köchin"], { opts: [{ apron: "#FFFFFF" }, { apron: "#FFFFFF" }], bub: "Zwiebeln schneiden, bitte!", by: 1, extra: crate(330, 430, 110, ["#F5A623", "#7CB342", "#E2483D"]) }),
  "b-lo-eingang": () => scene("warehouse", ["Ahmad", "Fahrer"], { bub: "Es fehlen zwei Paletten.", opts: [{ apron: "#F0A830" }, {}], extra: box(330, 432) + box(350, 386, 50, 46) + box(400, 432, 50, 46) }),
  "b-lo-kommission": () => scene("warehouse", ["Leila"], { opts: [{ apron: "#F0A830", prop: scanner, pose: "hold" }], xs: [384], extra: box(470, 432) }),
  "b-mfa-blut": () => scene("praxis", ["Amira", "Herr Weber"], { opts: [{ coat: 1 }, {}], bub: "Haben Sie heute gegessen?" }),
  "b-mfa-rezept": () => scene("praxis", ["Patientin", "Nadia"], { xs: [230, 560], opts: [{}, { coat: 1 }], bub: "Hier ist Ihr Rezept.", by: 1, extra: card(330, 300, 90, 70, 2) }),
  "b-mfa-termin": () => svg(P.praxis().back + person(250, look("Fatima"), { pose: "phone", facing: 1, coat: 1 }) + P.praxis().front + say(340, 96, "Passt Ihnen Dienstag um neun?", -1) + cal(620, 260, "Di")),
  "b-pf-aufnahme": () => scene(P.ward("Frau Lehmann"), ["Sara"], { opts: [{ coat: 1 }], xs: [560], bub: "Haben Sie Allergien?" }),
  "b-pf-pflege": () => scene(P.ward("Herr Brandt"), ["Yusuf"], { opts: [{ coat: 1 }], xs: [560], bub: "Ich helfe Ihnen beim Waschen." }),
  "b-pf-schmerz": () => scene(P.ward("Frau Krüger"), ["Leila"], { opts: [{ coat: 1 }], xs: [560], bub: "Wie stark sind die Schmerzen?" }),
  "b-pf-sturz": () => svg(P.ward("Frau Lehmann").back + P.ward("Frau Lehmann").front + person(430, look("Herr Schäfer"), { pose: "hold", facing: 1, s: 0.95 }) + person(580, look("Karim"), { pose: "hold", facing: -1, coat: 1 }) + say(500, 96, "Haben Sie sich verletzt?", 1) + badge(700, 250, text(700, 262, "!", { size: 36, fill: "#FFFFFF", weight: 900 }), "#E2483D")),
  "b-pf-telefon": () => svg(P.hospital().back + person(250, look("Nadia"), { pose: "phone", facing: 1, coat: 1 }) + say(340, 96, "Ihrer Mutter geht es besser.", -1) + heart(620, 260)),
  "b-pf-uebergabe": () => scene("hospital", ["Amira", "Jan", "Sabine"], { opts: [{ coat: 1 }, { coat: 1 }, { coat: 1 }], bub: "Zimmer 4 hatte Fieber.", by: 0, extra: card(420, 300, 90, 70, 2) }),
  "b-pf-visite": () => scene(P.ward("Herr Weber"), ["Dr. Berg", "Fatima"], { opts: [{ coat: 1 }, { coat: 1 }], xs: [480, 640], s: 0.9, bub: "Der Blutdruck ist gut." }),
  "b-pf-vital": () => scene(P.ward("Frau Schulz"), ["Omar"], { opts: [{ coat: 1 }], xs: [560], bub: "Ich messe jetzt den Blutdruck.", extra: thermo(470, 300) }),
  // ---------------- video shelves (w-) ----------------
  "w-course": () => scene(board("Deutschkurs", "Hören · Sprechen · Lesen"), ["Lena", "Karim", "Amira"], { poses: ["present", "rest", "rest"], s: 0.9 }),
  "w-kids": () => scene("playground", ["Mia", "Kind", "Ali"], { opts: [{}, { s: 0.65 }, {}], poses: ["wave", "rest", "rest"], s: 1 }),
  "w-news": () => svg(P.radio().back + screen(400, 60, 300, 180, rect(420, 80, 260, 140, "#2F6FDE", 3) + text(550, 160, "Nachrichten", { size: 26, fill: "#FFFFFF" })) + person(240, look("Moderatorin"), { pose: "talk", facing: 1 }) + P.radio().front),
  "w-podcast": () => scene("podcast", ["Jonas", "Leila"], { opts: [{ headset: 1 }, { headset: 1 }], poses: ["talk", "rest"] }),
  "w-series": () => svg(P.livingroom().back + screen(250, 60, 270, 160, rect(270, 80, 230, 120, "#7B5CD6", 3) + `<path d="M370 115 l40 25 l-40 25 z" fill="#FFFFFF"/>`) + person(200, look("Nadia"), { pose: "rest", facing: 1, s: 0.9 }) + person(560, look("Tom"), { pose: "rest", facing: -1, s: 0.9 }) + cup(384, 430)),
};
