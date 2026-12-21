// Dabei Deutsch scene art: original, owned flat illustrations for learning scenes (no external assets, no models).
// One art direction for every scene: a recurring, diverse cast (see CAST), soft walls, a navy/gold accent, faces and
// the action inside the middle band of the picture (cards crop 3:2 to 2:1), German signs only where they teach a word.
export const W = 768, H = 512, GY = 478;   // canvas and default ground line
const SK = ["#F6D7C3", "#EDB98F", "#D19A6F", "#A86E47", "#7A4B2C", "#5A3520"];
const HAIR = { black: "#1F1A17", brown: "#5B3A24", chestnut: "#8A4B2A", blond: "#D9B26A", red: "#B5522B", grey: "#B9B6B0", white: "#E6E3DD" };
const TOPS = ["#2F6FDE", "#E2574C", "#2BA37A", "#7B5CD6", "#F0A830", "#1B2A4A", "#3BA3C7", "#C2457A", "#5E8C3A", "#8C6A4F"];
const BOTTOMS = ["#27324D", "#3D4A63", "#5A4A3F", "#2E3B2E", "#4A4E57"];
const dark = (c, f = 0.82) => "#" + c.slice(1).match(/../g).map((h) => Math.round(parseInt(h, 16) * f).toString(16).padStart(2, "0")).join("");
const hash = (s) => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

// ---- the cast: named characters keep their look in every scene; other roles get a stable look from their name -----
const F = (o) => ({ g: "f", ...o }), M = (o) => ({ g: "m", ...o });
export const CAST = {
  Leila: F({ skin: 2, hijab: "#8E2F4F", top: "#F0A830" }), Nadia: F({ skin: 2, hijab: "#2F6F6A", top: "#7B5CD6" }),
  Fatima: F({ skin: 3, hijab: "#1B2A4A", top: "#3BA3C7" }), Amira: F({ skin: 2, hijab: "#C2457A", top: "#2BA37A" }),
  Aylin: F({ skin: 2, hair: "long", hc: "black", top: "#E2574C" }), Sofia: F({ skin: 1, hair: "long", hc: "brown", top: "#2BA37A" }),
  Lena: F({ skin: 0, hair: "bob", hc: "red", top: "#2BA37A" }), Lisa: F({ skin: 0, hair: "long", hc: "blond", top: "#C2457A" }),
  Sara: F({ skin: 1, hair: "curly", hc: "brown", top: "#3BA3C7" }), Mia: F({ skin: 0, hair: "bun", hc: "chestnut", top: "#F0A830" }),
  Anna: F({ skin: 0, hair: "bun", hc: "blond", top: "#2F6FDE" }), Julia: F({ skin: 0, hair: "long", hc: "chestnut", top: "#E2574C" }),
  Sabine: F({ skin: 0, hair: "bob", hc: "blond", top: "#7B5CD6" }), Petra: F({ skin: 0, hair: "bob", hc: "grey", top: "#2F6FDE", glasses: 1 }),
  Nora: F({ skin: 1, hair: "bun", hc: "brown", top: "#3BA3C7" }),
  Karim: M({ skin: 3, hair: "short", hc: "black", beard: 1, top: "#2BA37A" }), Ahmad: M({ skin: 3, hair: "curly", hc: "black", top: "#2F6FDE" }),
  Omar: M({ skin: 3, hair: "short", hc: "black", beard: 1, top: "#3BA3C7" }), Hassan: M({ skin: 4, hair: "short", hc: "black", beard: 1, top: "#F0A830" }),
  Ali: M({ skin: 3, hair: "short", hc: "black", top: "#E2574C" }), Amir: M({ skin: 2, hair: "curly", hc: "black", top: "#7B5CD6" }),
  Yusuf: M({ skin: 3, hair: "short", hc: "black", beard: 1, top: "#5E8C3A" }), Murat: M({ skin: 2, hair: "short", hc: "black", mus: 1, top: "#1B2A4A" }),
  Tom: M({ skin: 0, hair: "short", hc: "blond", top: "#E2574C" }), Tim: M({ skin: 0, hair: "short", hc: "brown", top: "#F0A830" }),
  Jonas: M({ skin: 0, hair: "short", hc: "blond", glasses: 1, top: "#1B2A4A" }), Daniel: M({ skin: 1, hair: "short", hc: "brown", top: "#5E8C3A" }),
  Markus: M({ skin: 0, hair: "bald", hc: "brown", beard: 1, top: "#3D4A63" }), Felix: M({ skin: 0, hair: "short", hc: "red", top: "#2BA37A" }),
  Marco: M({ skin: 1, hair: "curly", hc: "brown", top: "#E2574C" }), Jan: M({ skin: 0, hair: "short", hc: "chestnut", beard: 1, top: "#5E8C3A" }),
};
const FEMALE_WORDS = /^(Frau|Professorin|Mutter)|in$|^(Kundin|Touristin)$|(Sprecherin|Leiterin|Referentin|Vorgesetzte|Kommentatorin|Moderatorin|Journalistin|Reporterin|redakteurin)$/;
const ARAB = /Nasser|Haddad|Barzani|Bakr|Mansour|Rahimi|Abadi|Karim|Ahmad|Omar|Hassan|Ali\b|Yusuf|Amir/;
export function look(name, opts = {}) {
  const base = CAST[name] ? { ...CAST[name] } : {};
  const h = hash(name);
  const g = base.g || opts.g || (FEMALE_WORDS.test(name) || /^Dr\. Berg$/.test(name) ? "f" : "m");
  let skin = base.skin ?? (ARAB.test(name) ? 2 + (h % 2) : /Okafor|Mensah/.test(name) ? 5 : /Nguyen|Tran/.test(name) ? 1 : /Demir|Yilmaz|Ortiz|Rossi|Petrov|Ivanov/.test(name) ? 1 + (h % 2) : h % 3);
  const older = /^(Frau|Herr) (Weber|Schulz|Hoffmann|Krüger|Brandt|Lehmann|Schäfer)|Professor|Dr\.|Museums|Stadtführer/.test(name) && h % 3 !== 0;
  const hc = base.hc || (older ? (h % 2 ? "grey" : "white") : skin >= 2 ? "black" : ["brown", "blond", "chestnut", "black", "red"][h % 5]);
  const hair = base.hair || (g === "f" ? ["long", "bob", "bun", "curly"][(h >>> 3) % 4] : older && h % 2 ? "bald" : ["short", "short", "curly"][(h >>> 3) % 3]);
  return { name, g, skin: SK[skin], hair, hc: HAIR[hc] || hc, hijab: base.hijab || null, top: base.top || TOPS[(h >>> 5) % TOPS.length],
    bottom: BOTTOMS[(h >>> 7) % BOTTOMS.length], beard: base.beard ?? (!CAST[name] && g === "m" && (h >>> 9) % 4 === 0), mus: base.mus ?? (!CAST[name] && g === "m" && (h >>> 11) % 7 === 0),
    glasses: base.glasses ?? (!CAST[name] && (h >>> 13) % 6 === 0), skirt: g === "f" && (h >>> 15) % 3 === 0, ...opts };
}

// ---- a person, front view; facing 1 = looks right, -1 = looks left. Pose decides the arms. -------------------------
export function person(x, L, { pose = "rest", facing = 1, s = 1, gy = GY, coat = 0, apron = null, headset = 0, prop = null, mouth = null } = {}) {
  const o = [], f = facing, sk = L.skin, top = L.top, sl = dark(top, 0.9);
  const Y = (v) => gy - v;                                       // heights above the ground
  o.push(`<ellipse cx="${x}" cy="${gy}" rx="48" ry="9" fill="#000" opacity=".12"/>`);
  // legs and shoes
  if (L.skirt) o.push(`<path d="M${x - 34} ${Y(122)} L${x + 34} ${Y(122)} L${x + 40} ${Y(62)} L${x - 40} ${Y(62)} Z" fill="${L.bottom}"/>`,
    `<rect x="${x - 20}" y="${Y(64)}" width="14" height="58" rx="6" fill="${dark(sk, 0.78)}"/><rect x="${x + 6}" y="${Y(64)}" width="14" height="58" rx="6" fill="${dark(sk, 0.78)}"/>`);
  else o.push(`<rect x="${x - 25}" y="${Y(128)}" width="23" height="122" rx="10" fill="${L.bottom}"/><rect x="${x + 2}" y="${Y(128)}" width="23" height="122" rx="10" fill="${L.bottom}"/>`);
  o.push(`<ellipse cx="${x - 15 + 4 * f}" cy="${gy - 5}" rx="17" ry="8" fill="#2A2A2E"/><ellipse cx="${x + 15 + 4 * f}" cy="${gy - 5}" rx="17" ry="8" fill="#2A2A2E"/>`);
  // hijab drape behind the shoulders
  if (L.hijab) o.push(`<path d="M${x - 44} ${Y(205)} Q${x} ${Y(180)} ${x + 44} ${Y(205)} L${x + 34} ${Y(255)} L${x - 34} ${Y(255)} Z" fill="${dark(L.hijab, 0.9)}"/>`);
  // long hair behind
  if (!L.hijab && (L.hair === "long" || (L.hair === "curly" && L.g === "f"))) o.push(`<path d="M${x - 31} ${Y(262)} Q${x - 36} ${Y(205)} ${x - 26} ${Y(196)} L${x + 26} ${Y(196)} Q${x + 36} ${Y(205)} ${x + 31} ${Y(262)} Z" fill="${L.hc}"/>`);
  if (!L.hijab && L.hair === "bob") o.push(`<path d="M${x - 32} ${Y(266)} Q${x - 34} ${Y(226)} ${x - 22} ${Y(222)} L${x + 22} ${Y(222)} Q${x + 34} ${Y(226)} ${x + 32} ${Y(266)} Z" fill="${L.hc}"/>`);
  // torso
  o.push(`<path d="M${x - 39} ${Y(118)} L${x - 41} ${Y(196)} Q${x - 40} ${Y(224)} ${x - 14} ${Y(228)} L${x + 14} ${Y(228)} Q${x + 40} ${Y(224)} ${x + 41} ${Y(196)} L${x + 39} ${Y(118)} Z" fill="${top}"/>`);
  if (coat) o.push(`<path d="M${x - 42} ${Y(92)} L${x - 43} ${Y(196)} Q${x - 42} ${Y(225)} ${x - 14} ${Y(229)} L${x} ${Y(186)} L${x + 14} ${Y(229)} Q${x + 42} ${Y(225)} ${x + 43} ${Y(196)} L${x + 42} ${Y(92)} Z" fill="#F7F9FC" stroke="#D8DEE8" stroke-width="2"/>`,
    `<path d="M${x - 16} ${Y(222)} Q${x - 22} ${Y(165)} ${x - 6} ${Y(158)}" stroke="#3B4A66" stroke-width="3" fill="none"/><circle cx="${x - 6}" cy="${Y(156)}" r="5" fill="#3B4A66"/>`);
  else o.push(`<path d="M${x - 11} ${Y(228)} L${x} ${Y(212)} L${x + 11} ${Y(228)}" fill="${dark(top, 0.75)}"/>`);
  if (apron) o.push(`<rect x="${x - 30}" y="${Y(190)}" width="60" height="96" rx="8" fill="${apron}"/><path d="M${x - 22} ${Y(190)} L${x - 14} ${Y(226)} M${x + 22} ${Y(190)} L${x + 14} ${Y(226)}" stroke="${apron}" stroke-width="5"/>`);
  // neck and head
  o.push(`<rect x="${x - 9}" y="${Y(246)}" width="18" height="22" rx="6" fill="${dark(sk, 0.86)}"/>`);
  if (L.hijab) o.push(`<ellipse cx="${x}" cy="${Y(262)}" rx="37" ry="42" fill="${L.hijab}"/><path d="M${x - 36} ${Y(250)} Q${x} ${Y(200)} ${x + 36} ${Y(250)} L${x + 30} ${Y(226)} Q${x} ${Y(212)} ${x - 30} ${Y(226)} Z" fill="${L.hijab}"/>`);
  else o.push(`<circle cx="${x - 27}" cy="${Y(262)}" r="6" fill="${dark(sk, 0.9)}"/><circle cx="${x + 27}" cy="${Y(262)}" r="6" fill="${dark(sk, 0.9)}"/>`);
  o.push(`<ellipse cx="${x}" cy="${Y(264)}" rx="${L.hijab ? 24 : 27}" ry="${L.hijab ? 28 : 30}" fill="${sk}"/>`);
  // hair on top
  const hc = L.hc;
  if (!L.hijab) {
    if (L.hair === "short") o.push(`<path d="M${x - 28} ${Y(266)} Q${x - 30} ${Y(300)} ${x} ${Y(300)} Q${x + 30} ${Y(300)} ${x + 28} ${Y(266)} Q${x + 20} ${Y(284)} ${x - 4 * f} ${Y(282)} Q${x - 20} ${Y(282)} ${x - 28} ${Y(266)} Z" fill="${hc}"/>`);
    if (L.hair === "curly") for (const [dx, dy, r] of [[-22, 280, 11], [-10, 292, 12], [6, 294, 12], [20, 284, 11], [27, 270, 8], [-27, 268, 8]]) o.push(`<circle cx="${x + dx}" cy="${Y(dy)}" r="${r}" fill="${hc}"/>`);
    if (L.hair === "long" || L.hair === "bob") o.push(`<path d="M${x - 29} ${Y(262)} Q${x - 30} ${Y(299)} ${x} ${Y(300)} Q${x + 30} ${Y(299)} ${x + 29} ${Y(262)} Q${x + 10 * f} ${Y(282)} ${x - 18 * f} ${Y(278)} Q${x - 26} ${Y(272)} ${x - 29} ${Y(262)} Z" fill="${hc}"/>`);
    if (L.hair === "bun") o.push(`<circle cx="${x}" cy="${Y(302)}" r="13" fill="${hc}"/><path d="M${x - 28} ${Y(264)} Q${x - 30} ${Y(298)} ${x} ${Y(298)} Q${x + 30} ${Y(298)} ${x + 28} ${Y(264)} Q${x} ${Y(282)} ${x - 28} ${Y(264)} Z" fill="${hc}"/>`);
    if (L.hair === "bald") o.push(`<path d="M${x - 29} ${Y(258)} Q${x - 30} ${Y(276)} ${x - 22} ${Y(280)} L${x - 22} ${Y(262)} Z M${x + 29} ${Y(258)} Q${x + 30} ${Y(276)} ${x + 22} ${Y(280)} L${x + 22} ${Y(262)} Z" fill="${hc}"/>`);
  }
  // face
  const ex = 3 * f, ey = Y(266);
  o.push(`<ellipse cx="${x - 10 + ex}" cy="${ey}" rx="3.2" ry="3.8" fill="#2A2320"/><ellipse cx="${x + 10 + ex}" cy="${ey}" rx="3.2" ry="3.8" fill="#2A2320"/>`,
    `<path d="M${x - 15 + ex} ${ey - 9} q5 -3 10 0 M${x + 5 + ex} ${ey - 9} q5 -3 10 0" stroke="${L.hijab ? "#3A2A22" : dark(hc === "#E6E3DD" ? "#9A968F" : hc, 0.9)}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    `<circle cx="${x - 16}" cy="${ey + 10}" r="5" fill="#E8826A" opacity=".25"/><circle cx="${x + 16}" cy="${ey + 10}" r="5" fill="#E8826A" opacity=".25"/>`);
  if (L.glasses) o.push(`<g stroke="#2A2A2E" stroke-width="2" fill="none"><circle cx="${x - 10 + ex}" cy="${ey}" r="8"/><circle cx="${x + 10 + ex}" cy="${ey}" r="8"/><path d="M${x - 2 + ex} ${ey} h4"/></g>`);
  if (L.beard) o.push(`<path d="M${x - 24} ${Y(262)} Q${x - 22} ${Y(232)} ${x} ${Y(233)} Q${x + 22} ${Y(232)} ${x + 24} ${Y(262)} Q${x + 14} ${Y(248)} ${x} ${Y(250)} Q${x - 14} ${Y(248)} ${x - 24} ${Y(262)} Z" fill="${hc}" opacity=".9"/>`);
  if (L.mus || L.beard) o.push(`<path d="M${x - 9 + ex} ${Y(252)} q9 -5 18 0" stroke="${hc}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  const m = mouth || (pose === "talk" || pose === "present" || pose === "phone" ? "open" : "smile");
  o.push(m === "open" ? `<ellipse cx="${x + ex}" cy="${Y(248)}" rx="6" ry="4.5" fill="#8A2E2E"/>` : m === "flat" ? `<path d="M${x - 6 + ex} ${Y(248)} h12" stroke="#7A3B2E" stroke-width="2.6" stroke-linecap="round"/>` : `<path d="M${x - 8 + ex} ${Y(250)} q8 7 16 0" stroke="#7A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>`);
  if (headset) o.push(`<path d="M${x - 30} ${Y(262)} Q${x - 30} ${Y(306)} ${x} ${Y(306)} Q${x + 30} ${Y(306)} ${x + 30} ${Y(262)}" stroke="#2A2A2E" stroke-width="5" fill="none"/><rect x="${x - 36}" y="${Y(274)}" width="10" height="20" rx="4" fill="#2A2A2E"/><path d="M${x - 31} ${Y(256)} Q${x - 26} ${Y(240)} ${x - 8} ${Y(244)}" stroke="#2A2A2E" stroke-width="3" fill="none"/>`);
  // arms: [shoulder, elbow, hand] for the near (facing) arm and the far arm
  const sh = (d) => [x + 34 * d, Y(212)];
  const arm = (d, el, ha) => { const [sx, sy] = sh(d); return `<path d="M${sx} ${sy} L${el[0]} ${el[1]} L${ha[0]} ${ha[1]}" stroke="${coat ? "#F1F4F9" : sl}" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${ha[0]}" cy="${ha[1]}" r="9" fill="${sk}"/>`; };
  const down = (d) => arm(d, [x + 44 * d, Y(166)], [x + 46 * d, Y(124)]);
  const P = {
    rest: () => down(-1) + down(1),
    talk: () => down(-f) + arm(f, [x + 52 * f, Y(160)], [x + 70 * f, Y(196)]),
    wave: () => down(-f) + arm(f, [x + 62 * f, Y(240)], [x + 68 * f, Y(290)]),
    phone: () => down(-f) + arm(f, [x + 50 * f, Y(176)], [x + 25 * f, Y(258)]) + `<rect x="${x + 21 * f - 7}" y="${Y(284)}" width="14" height="30" rx="4" fill="#1F2633" transform="rotate(${-12 * f} ${x + 21 * f} ${Y(268)})"/>`,
    point: () => down(-f) + arm(f, [x + 66 * f, Y(214)], [x + 104 * f, Y(226)]),
    present: () => down(-f) + arm(f, [x + 60 * f, Y(232)], [x + 84 * f, Y(274)]),
    hold: () => arm(-1, [x - 46, Y(166)], [x - 14, Y(150)]) + arm(1, [x + 46, Y(166)], [x + 14, Y(150)]),
    shrug: () => arm(-1, [x - 56, Y(170)], [x - 70, Y(200)]) + arm(1, [x + 56, Y(170)], [x + 70, Y(200)]),
    mic: () => down(-f) + arm(f, [x + 50 * f, Y(168)], [x + 46 * f, Y(220)]) + `<rect x="${x + 42 * f - 5}" y="${Y(234)}" width="10" height="26" rx="4" fill="#2A2A2E"/><circle cx="${x + 42 * f}" cy="${Y(240)}" r="9" fill="#3E4452"/>`,
  };
  o.push((P[pose] || P.rest)());
  if (prop) o.push(prop(x, gy, f));
  return `<g${s !== 1 ? ` transform="translate(${x * (1 - s)} ${gy * (1 - s)}) scale(${s})"` : ""}>${o.join("")}</g>`;
}

// ---- props -----------------------------------------------------------------------------------------------------
export const rect = (x, y, w, h, fill, rx = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
export const text = (x, y, t, { size = 22, fill = "#1B2A4A", weight = 800, anchor = "middle" } = {}) =>
  `<text x="${x}" y="${y}" font-family="Inter, Arial, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(t)}</text>`;
export const sign = (x, y, w, h, t, bg = "#1B2A4A", fg = "#FFFFFF", size = 22) => rect(x, y, w, h, bg, 8) + text(x + w / 2, y + h / 2 + size * 0.36, t, { size, fill: fg });
export const windowP = (x, y, w, h, sky = "#CFE8F7") => rect(x, y, w, h, "#FFFFFF", 6) + rect(x + 7, y + 7, w - 14, h - 14, sky, 3) + `<path d="M${x + w / 2} ${y + 7} V${y + h - 7} M${x + 7} ${y + h / 2} H${x + w - 7}" stroke="#FFFFFF" stroke-width="6"/>` + `<path d="M${x + 14} ${y + h - 16} l${w / 3} -${h / 3}" stroke="#FFFFFF" stroke-width="5" opacity=".5"/>`;
export const plant = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -40 Q-30 -70 -26 -100 Q-6 -78 0 -40 Q4 -90 22 -110 Q30 -76 0 -40 Q26 -62 40 -64 Q30 -40 0 -40" fill="#4E9A5B"/><path d="M-18 -42 h36 l-6 42 h-24 z" fill="#C9784B"/></g>`;
export const clock = (x, y, r = 22) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#1B2A4A" stroke-width="4"/><path d="M${x} ${y} V${y - r * 0.6} M${x} ${y} L${x + r * 0.45} ${y + r * 0.2}" stroke="#1B2A4A" stroke-width="3.5" stroke-linecap="round"/>`;
export const counter = (x, y, w, h = 120, c = "#C98F5A", top = "#E7B98A") => rect(x, y, w, h, c, 6) + rect(x - 8, y - 12, w + 16, 16, top, 5) + rect(x + 14, y + 18, w - 28, h - 36, dark(c, 0.92), 6);
export const desk = (x, y, w, c = "#8C6A4F") => rect(x, y, w, 14, c, 4) + rect(x + 10, y + 14, 10, GY - y - 14, dark(c, 0.8)) + rect(x + w - 20, y + 14, 10, GY - y - 14, dark(c, 0.8));
export const laptop = (x, y, f = 1) => `<path d="M${x - 30} ${y} h60 l-6 -40 h-48 z" fill="#3E4452"/>` + rect(x - 34, y - 3, 68, 6, "#2A2E38", 3) + rect(x - 20, y - 34, 40, 26, "#9FD3F0", 2);
export const shelf = (x, y, w, rows, colors) => { let o = rect(x, y, w, rows * 62 + 10, "#B98458", 6); for (let r = 0; r < rows; r++) { o += rect(x + 6, y + 8 + r * 62, w - 12, 52, "#F3E6D6", 3); for (let i = 0, cx = x + 12; cx < x + w - 26; i++) { const bw = 16 + ((i * 7 + r * 5) % 12), bh = 26 + ((i * 11 + r) % 20); o += rect(cx, y + 60 + r * 62 - bh, bw, bh, colors[(i + r) % colors.length], 3); cx += bw + 5; } } return o; };
export const bubble = (x, y, content, { w = 76, h = 56, tail = -1, fill = "#FFFFFF" } = {}) =>
  `<g filter="url(#sh)"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="18" fill="${fill}"/><path d="M${x + 10 * tail} ${y + h / 2 - 2} l${14 * tail} 18 l${6 * -tail} -18 z" fill="${fill}"/></g>${content}`;
export const qmark = (x, y, c = "#2F6FDE") => text(x, y + 12, "?", { size: 36, fill: c, weight: 900 });
export const dots = (x, y) => [-14, 0, 14].map((d) => `<circle cx="${x + d}" cy="${y}" r="5" fill="#1B2A4A"/>`).join("");
export const waves = (x, y, f = 1, c = "#F5B700") => [18, 34, 50].map((r, i) => `<path d="M${x + r * 0.5 * f} ${y - r} A${r} ${r} 0 0 ${f > 0 ? 1 : 0} ${x + r * 0.5 * f} ${y + r}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round" opacity="${1 - i * 0.22}"/>`).join("");
export const speaker = (x, y, f = 1) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><rect x="-26" y="-18" width="22" height="36" rx="4" fill="#1B2A4A"/><path d="M-6 -18 L22 -40 V40 L-6 18 Z" fill="#1B2A4A"/></g>` + waves(x + 30 * f, y, f);
export const phoneIcon = (x, y) => rect(x - 11, y - 18, 22, 36, "#1F2633", 5) + rect(x - 7, y - 13, 14, 24, "#9FD3F0", 2);
export const crate = (x, y, w, fruit) => { let o = rect(x, y, w, 40, "#B07A45", 4); for (let i = 0; i < Math.floor(w / 18); i++) o += `<circle cx="${x + 10 + i * 18}" cy="${y - 2 - (i % 2) * 6}" r="11" fill="${fruit[i % fruit.length]}"/>`; return o; };
export const awning = (x, y, w, c1 = "#E2574C", c2 = "#FFFFFF") => { let o = ""; const n = Math.round(w / 34); for (let i = 0; i < n; i++) o += `<path d="M${x + i * w / n} ${y} h${w / n} v30 q-${w / n / 2} 16 -${w / n} 0 z" fill="${i % 2 ? c2 : c1}"/>`; return o; };
export const screen = (x, y, w, h, inner = "") => rect(x, y, w, h, "#1B2A4A", 8) + rect(x + 8, y + 8, w - 16, h - 16, "#EAF2FF", 4) + inner;
export const bars = (x, y, w, h) => [0.45, 0.7, 0.55, 0.9].map((v, i) => rect(x + i * (w / 4) + 6, y + h - h * v, w / 4 - 12, h * v, i === 3 ? "#F5B700" : "#2F6FDE", 3)).join("");
export const cup = (x, y) => `<path d="M${x - 10} ${y - 20} h20 l-3 20 h-14 z" fill="#FFFFFF" stroke="#C9CED8" stroke-width="2"/><path d="M${x - 4} ${y - 28} q4 -6 0 -12 M${x + 4} ${y - 28} q4 -6 0 -12" stroke="#B8BDC7" stroke-width="2" fill="none"/>`;
export const bag = (x, y, c = "#F5B700") => `<path d="M${x - 16} ${y} h32 l-4 -40 h-24 z" fill="${c}"/><path d="M${x - 8} ${y - 40} q8 -14 16 0" stroke="${dark(c, 0.7)}" stroke-width="3" fill="none"/>`;
export const suitcase = (x, y, c = "#2F6FDE") => rect(x - 20, y - 56, 40, 56, c, 6) + `<path d="M${x - 8} ${y - 56} v-10 h16 v10" stroke="#2A2E38" stroke-width="4" fill="none"/>` + `<circle cx="${x - 12}" cy="${y + 3}" r="4" fill="#2A2E38"/><circle cx="${x + 12}" cy="${y + 3}" r="4" fill="#2A2E38"/>`;
export const flip = (x, y, inner = "") => rect(x, y, 150, 120, "#FFFFFF", 6, 'stroke="#C9CED8" stroke-width="3"') + `<path d="M${x + 20} ${y + 120} l-14 ${GY - y - 120} M${x + 130} ${y + 120} l14 ${GY - y - 120}" stroke="#7D8696" stroke-width="5"/>` + inner;
export const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-70" width="16" height="70" fill="#8C6A4F"/><circle cx="0" cy="-100" r="44" fill="#5DAA63"/><circle cx="-26" cy="-80" r="28" fill="#4E9A5B"/><circle cx="26" cy="-82" r="30" fill="#6BB872"/></g>`;
export const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#FFFFFF"><ellipse cx="0" cy="0" rx="40" ry="20"/><ellipse cx="-30" cy="6" rx="26" ry="16"/><ellipse cx="30" cy="6" rx="28" ry="16"/></g>`;
export const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="30" fill="#FFD23F"/>` + Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return `<path d="M${x + 40 * Math.cos(a)} ${y + 40 * Math.sin(a)} L${x + 52 * Math.cos(a)} ${y + 52 * Math.sin(a)}" stroke="#FFD23F" stroke-width="6" stroke-linecap="round"/>`; }).join("");
export const building = (x, y, w, h, c, rows = 3, cols = 3, wc = "#FFFFFF") => { let o = rect(x, y, w, h, c, 4) + `<path d="M${x - 6} ${y} h${w + 12} l-10 -18 h${-w + 8} z" fill="${dark(c, 0.8)}"/>`; for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) o += rect(x + 14 + k * ((w - 28) / cols), y + 18 + r * ((h - 40) / rows), (w - 28) / cols - 12, (h - 40) / rows - 16, wc, 3, 'opacity=".9"'); return o; };

// ---- backgrounds: wall + floor (indoor) or sky + street (outdoor) ----------------------------------------------------
export const indoor = (wall = "#F3EDE4", floor = "#D9C4A9", base = 360) => rect(0, 0, W, base, wall) + rect(0, base, W, H - base, floor) + rect(0, base - 6, W, 10, dark(wall, 0.9));
export const outdoor = (sky = "#BFE3F5", ground = "#D7D2CB", base = 380) => `<rect width="${W}" height="${base}" fill="url(#sky)"/>` + rect(0, base, W, H - base, ground) + rect(0, base, W, 14, dark(ground, 0.9));
export const svg = (body, { sky = "#BFE3F5" } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky}"/><stop offset="1" stop-color="#EAF6FC"/></linearGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".18"/></filter></defs>${body}</svg>`;
