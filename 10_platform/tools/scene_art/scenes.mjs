// Which picture each Speaking unit and Listening item gets. People are the speakers of the dialogue (their names come
// from the unit's «who»), placed where the conversation happens; phone calls are split in two places, announcements show
// the loudspeaker, radio items the studio. Picture-description units («bild») are drawn to match their model text.
import * as A from "./art.mjs";
import { PLACES as P } from "./places.mjs";
const { person, look, bubble, qmark, dots, svg, rect, text, speaker, phoneIcon, bag, suitcase, cup, waves, GY } = A;

const who = (item, i) => Object.values(item.who || {})[i] || ["Frau", "Mann"][i] || "Mann";
const ico = {
  q: (x, y) => bubble(x, y, qmark(x, y)),
  dots: (x, y, t = -1) => bubble(x, y, dots(x, y), { tail: t }),
  hi: (x, y, t = -1) => bubble(x, y, A.text(x, y + 9, "Hallo!", { size: 22 }), { w: 104, tail: t }),
  word: (x, y, w, t = -1) => bubble(x, y, A.text(x, y + 8, w, { size: 20 }), { w: Math.max(80, w.length * 12 + 30), tail: t }),
  heart: (x, y, t = -1) => bubble(x, y, `<path d="M${x} ${y + 12} l-16 -16 a9 9 0 0 1 16 -12 a9 9 0 0 1 16 12 z" fill="#E2574C"/>`, { tail: t }),
  bang: (x, y, t = -1) => bubble(x, y, A.text(x, y + 12, "!", { size: 36, fill: "#E2483D", weight: 900 }), { tail: t }),
  cal: (x, y, t = -1) => bubble(x, y, rect(x - 18, y - 16, 36, 32, "#FFFFFF", 4, 'stroke="#1B2A4A" stroke-width="3"') + rect(x - 18, y - 16, 36, 9, "#E2574C", 3) + `<circle cx="${x - 7}" cy="${y + 5}" r="3" fill="#1B2A4A"/><circle cx="${x + 5}" cy="${y + 5}" r="3" fill="#F5B700"/>`, { tail: t }),
  euro: (x, y, t = -1) => bubble(x, y, A.text(x, y + 10, "€", { size: 30, fill: "#2BA37A", weight: 900 }), { tail: t }),
  plus: (x, y, t = -1) => bubble(x, y, A.text(x, y + 10, "+", { size: 34, fill: "#2BA37A", weight: 900 }), { tail: t }),
  minus: (x, y, t = -1) => bubble(x, y, A.text(x, y + 10, "–", { size: 34, fill: "#E2483D", weight: 900 }), { tail: t }),
};

// two people talking in one place: the first speaks (left), the second listens (right)
function talk(place, item, { a = who(item, 0), b = who(item, 1), ax = 230, bx = 560, bub = "dots", bub2 = null, poseA = "talk", poseB = "rest", optA = {}, optB = {}, extra = "", side = false } = {}) {
  const pl = typeof place === "string" ? P[place]() : place;
  return svg(pl.back + person(ax, look(a), { pose: poseA, facing: 1, ...optA }) + person(bx, look(b), { pose: poseB, facing: -1, ...optB }) + pl.front + extra +
    (bub ? (side ? ico[bub](ax - 82, 150, 1) : ico[bub](ax + 30, 108, -1)) : "") + (bub2 ? (side ? ico[bub2](bx + 82, 150, -1) : ico[bub2](bx - 30, 108, 1)) : ""));
}
// a phone call: two places, split by a white diagonal
function call(placeA, placeB, item, { a = who(item, 0), b = who(item, 1), optA = {}, optB = {}, bub = "dots" } = {}) {
  const pa = typeof placeA === "string" ? P[placeA]() : placeA, pb = typeof placeB === "string" ? P[placeB]() : placeB;
  return svg(`<defs><clipPath id="cl"><path d="M0 0 H414 L354 512 H0 Z"/></clipPath><clipPath id="cr"><path d="M414 0 H768 V512 H354 Z"/></clipPath></defs>` +
    `<g clip-path="url(#cl)"><g transform="translate(-120 0)">${pa.back}${person(330, look(a), { pose: "phone", facing: 1, ...optA })}${pa.front}</g></g>` +
    `<g clip-path="url(#cr)"><g transform="translate(150 0)">${pb.back}${person(430, look(b), { pose: "phone", facing: -1, ...optB })}${pb.front}</g></g>` +
    `<path d="M414 0 L354 512" stroke="#FFFFFF" stroke-width="12"/>` + `<circle cx="384" cy="256" r="34" fill="#F5B700"/>` + phoneIcon(384, 256) + (bub ? ico[bub](285, 128, -1) : ""));
}
// an announcement: the place, a few travellers, a big loudspeaker
function announce(place, people = ["Lena", "Omar", "Frau Weber"], extra = "") {
  const pl = P[place](); let o = pl.back;
  people.forEach((n, i) => { o += person(170 + i * 220, look(n), { pose: i === 1 ? "rest" : "hold", facing: i % 2 ? -1 : 1, s: 0.78, prop: i === 0 ? (x, gy) => bag(x + 50, gy - 60, "#F5B700") : i === 2 ? (x, gy) => suitcase(x - 60, gy, "#2F6FDE") : null }); });
  return svg(o + pl.front + extra + `<circle cx="384" cy="120" r="58" fill="#FFFFFF" opacity=".92" filter="url(#sh)"/>` + speaker(370, 120, 1));
}
// one speaker: radio/podcast/talk
function solo(place, name, { pose = "talk", x = 384, opt = {}, bub = "dots", extra = "" } = {}) {
  const pl = typeof place === "string" ? P[place]() : place;
  return svg(pl.back + person(x, look(name), { pose, facing: x < 384 ? 1 : -1, ...opt }) + pl.front + extra + (bub ? ico[bub](x + 70, 100, -1) : ""));
}
const radio = (name, extra = "") => solo("radio", name, { pose: "rest", opt: { headset: 1, mouth: "open" }, bub: null, extra: waves(470, 290, 1) + extra });

export const SCENES = {
  // ---------------- Listening A1–B2 (listening.json) ----------------
  "h-a1-cafe": (it) => talk("cafe", it, { ax: 570, bx: 230, a: "Kellnerin", b: "Karim", poseA: "rest", poseB: "talk", bub: null, bub2: null, optA: { apron: "#5B3A24", facing: -1 }, optB: { facing: 1 }, extra: ico.word(290, 108, "Einen Kaffee, bitte.", -1) }),
  "h-a1-kurs": (it) => talk(P.classroom("Hallo!"), it, { a: "Lena", b: "Karim", bub: "hi", bub2: "hi", poseB: "wave", side: true }),
  "h-a1-weg": (it) => talk(P.street("Post"), it, { a: "Omar", b: "Passantin", ax: 200, bx: 560, bub: "q", poseB: "point", optB: { facing: -1 } }),
  "h-a2-arzt": (it) => call("praxis", "home", it, { a: "Arzthelferin", b: "Herr Nasser", bub: "cal" }),
  "h-a2-wochenende": (it) => talk("park", it, { a: "Sara", b: "Tim", bub: "cal", bub2: "plus" }),
  "h-a2-umtausch": (it) => talk("shop_clothes", it, { a: "Kunde", b: "Verkäuferin", ax: 220, bx: 560, bub: "bang", optA: { prop: (x, gy) => `<path d="M${x + 6} ${gy - 170} l-16 20 v60 h40 v-60 z" fill="#2BA37A"/>` } }),
  "h-b1-wohnung": (it) => talk("flat_empty", it, { a: "Herr Haddad", b: "Vermieterin", bub: "q", poseB: "point" }),
  "h-b1-schicht": (it) => talk("hospital", it, { a: "Omar", b: "Teamleiterin", bub: "cal", optA: { coat: 1 }, optB: { coat: 1, prop: (x, gy) => rect(x - 50, gy - 175, 30, 40, "#FFFFFF", 3, 'stroke="#9AA6BC" stroke-width="3"') } }),
  "h-b1-durchsage": () => announce("station", ["Nadia", "Jonas", "Herr Okafor"]),
  "h-b2-homeoffice": () => svg(P.radio().back + person(250, look("Moderatorin"), { pose: "rest", facing: 1, headset: 1, mouth: "open" }) + person(520, look("Dr. Brenner"), { pose: "talk", facing: -1, headset: 1 }) + P.radio().front + ico.dots(560, 100, 1) + A.laptop(650, 372)),
  "h-b2-beschwerde": (it) => call("callcenter", "home", it, { a: "Kundenservice", b: "Herr Mansour", optA: { headset: 1, pose: "rest" }, bub: "bang" }),
  "h-b2-ehrenamt": () => solo(P.stage(`<path d="M520 230 l-60 -60 a24 24 0 0 1 60 -30 a24 24 0 0 1 60 30 z" fill="#E2574C"/>`), "Sprecherin", { x: 250, pose: "present" }),
  "l-a1-friseur": (it) => call("home", "hairdresser", it, { a: "Herr Nowak", b: "Friseurin", bub: "cal" }),
  "l-a1-supermarkt": () => announce("supermarket", ["Amira", "Tom", "Frau Weber"]),
  "l-a1-markt": () => market(),
  "l-a1-kennenlernen": (it) => talk(P.classroom("Hallo!"), it, { a: "Sofia", b: "Amir", bub: "hi", bub2: "hi", poseB: "wave", side: true }),
  "l-a1-praxis": (it) => call("home", "praxis", it, { a: "Herr Ali", b: "Arzthelferin", bub: "cal" }),
  "l-a1-bahnhof": () => announce("station", ["Lisa", "Yusuf", "Herr Weber"]),
  "l-a1-hotel": (it) => talk("hotel", it, { a: "Gast", b: "Rezeptionistin", ax: 230, bx: 560, bub: "q", optA: { prop: (x, gy) => suitcase(x - 70, gy, "#E2574C") } }),
  "l-a1-besichtigung": (it) => talk("flat_empty", it, { a: "Herr Barzani", b: "Vermieterin", bub: "q", poseB: "point" }),
  "l-a1-meintag": () => solo("kitchen", "Anna", { x: 300, extra: A.clock(600, 120, 30) + cup(470, 372) }),
  "l-a1-kleidung": (it) => talk("shop_clothes", it, { a: "Kundin", b: "Verkäuferin", ax: 220, bx: 560, bub: "q" }),
  "l-a1-pizza": (it) => call("home", P.restaurant("Pizzeria"), it, { a: "Frau Klein", b: "Pizzeria", optB: { apron: "#E2574C" }, bub: "dots" }),
  "l-a1-bus": (it) => talk(busStop(), it, { a: "Frau", b: "Mann", bub: "q" }),
  "l-a1-amt": (it) => talk("amt", it, { a: "Herr Okafor", b: "Beamtin", ax: 230, bx: 560, bub: "dots", optA: { prop: (x, gy) => rect(x + 52, gy - 200, 34, 44, "#FFFFFF", 3, 'stroke="#9AA6BC" stroke-width="3"') } }),
  "l-a1-hobbys": (it) => talk("park", it, { a: "Lisa", b: "Jonas", bub: "heart", bub2: "q", extra: `<circle cx="384" cy="440" r="20" fill="#FFFFFF" stroke="#1B2A4A" stroke-width="3"/><path d="M370 432 l14 -8 l14 8 l-4 16 h-20 z" fill="#1B2A4A"/>` }),
  "l-a1-mailbox": () => svg(P.home().back + person(384, look("Tim"), { pose: "phone", facing: 1 }) + P.home().front + bubble(500, 110, rect(476, 98, 48, 26, "#FFFFFF", 4, 'stroke="#1B2A4A" stroke-width="3"') + `<circle cx="492" cy="111" r="6" fill="none" stroke="#1B2A4A" stroke-width="3"/><circle cx="508" cy="111" r="6" fill="none" stroke="#1B2A4A" stroke-width="3"/>`, { tail: -1 }) + waves(430, 210, 1)),
  "l-a1-baeckerei": (it) => talk("bakery", it, { a: "Kunde", b: "Verkäuferin", ax: 230, bx: 560, bub: null, optB: { apron: "#FFFFFF" }, extra: ico.word(280, 108, "Ein Brot, bitte.", -1) }),
  "l-a1-wochenende": (it) => talk(weatherWindow(), it, { a: "Sara", b: "Yusuf", bub: "cal", bub2: "q" }),
  "l-a2-reklamation": (it) => talk("electro", it, { a: "Kunde", b: "Verkäuferin", ax: 230, bx: 560, bub: "bang" }),
  "l-a2-jobcenter": (it) => talk(P.office("Agentur für Arbeit"), it, { a: "Herr Haddad", b: "Beraterin", ax: 230, bx: 560, bub: "dots", optA: { pose: "talk" } }),
  "l-a2-flughafen": () => announce("airport", ["Fatima", "Daniel", "Frau Krüger"]),
  "l-a2-elternabend": (it) => talk("school", it, { a: "Herr Rahimi", b: "Frau Weber", ax: 180, bx: 600, bub: "q" }),
  "l-a2-apotheke": (it) => talk("pharmacy", it, { a: "Kunde", b: "Apothekerin", ax: 230, bx: 560, bub: "dots", optB: { coat: 1 } }),
  "l-a2-radio-wetter": () => radio("Sprecher", bubble(600, 110, A.sun(585, 108).replace(/r="30"/, 'r="16"') + A.cloud(610, 122, 0.4), { w: 90, tail: -1 })),
  "l-a2-umzug": (it) => call(P.flat_empty(), "home", it, { a: "Lena", b: "Murat", optA: { prop: (x, gy) => rect(x - 110, gy - 70, 70, 60, "#C98F5A", 4) }, bub: "q" }),
  "l-a2-restaurant": (it) => talk("restaurant", it, { a: "Gast", b: "Kellner", ax: 220, bx: 560, bub: "bang", optB: { apron: "#1B2A4A" } }),
  "l-a2-fitness": (it) => talk("gym", it, { a: "Herr Demir", b: "Mitarbeiterin", ax: 220, bx: 480, bub: "euro" }),
  "l-a2-reise": () => solo("mountains", "Julia", { x: 300, extra: "", opt: { prop: (x, gy) => `<rect x="${x - 70}" y="${gy - 200}" width="30" height="90" rx="10" fill="#E2574C"/>` } }),
  "l-a2-handyvertrag": (it) => talk("phoneshop", it, { a: "Kunde", b: "Verkäuferin", ax: 230, bx: 560, bub: "euro" }),
  "l-a2-erstehilfe": (it) => call("playground", P.callcenter(), it, { a: "Mutter", b: "Notruf", optB: { headset: 1, pose: "rest" }, bub: "bang" }),
  "l-a2-praktikum": () => svg(P.kita().back + person(250, look("Reporterin"), { pose: "mic", facing: 1 }) + person(510, look("Ahmad"), { pose: "talk", facing: -1 }) + ico.dots(550, 108, 1)),
  "l-a2-kurswahl": (it) => talk("vhs", it, { a: "Herr Tran", b: "Beraterin", ax: 230, bx: 560, bub: "q" }),
  "l-a2-paket": (it) => call("home", P.callcenter(), it, { a: "Herr Yilmaz", b: "Kundenservice", optA: { prop: (x, gy) => rect(x - 120, gy - 60, 64, 50, "#C98F5A", 4) + `<path d="M${x - 120} ${gy - 44} h64" stroke="#E7B98A" stroke-width="6"/>` }, optB: { headset: 1, pose: "rest" }, bub: "q" }),
  "l-a2-nachbarschaft": (it) => talk("stairwell", it, { a: "Frau Schulz", b: "Herr Bakr", ax: 230, bx: 560, bub: "bang", poseB: "shrug" }),
  "l-a2-podcast-essen": () => solo("podcast", "Marco", { x: 260, opt: { headset: 1 }, extra: bubble(560, 110, `<ellipse cx="560" cy="118" rx="26" ry="8" fill="#C9CED8"/><path d="M538 116 q22 -30 44 0 z" fill="#E2574C"/>`, { tail: -1, w: 90 }) }),
  "l-b1-vorstellung": (it) => talk(P.hotel(), it, { a: "Frau Krüger", b: "Herr Mensah", ax: 230, bx: 560, bub: "q", optA: { prop: (x, gy) => rect(x + 40, gy - 200, 36, 46, "#FFFFFF", 3, 'stroke="#9AA6BC" stroke-width="3"') } }),
  "l-b1-wohnungsamt": (it) => call("home", P.office("Hausverwaltung"), it, { a: "Frau Hoffmann", b: "Hausverwaltung", optA: { prop: (x, gy) => rect(x - 130, gy - 140, 60, 110, "#E8EEF5", 6, 'stroke="#9AA6BC" stroke-width="3"') + `<path d="M${x - 120} ${gy - 120} v80 M${x - 100} ${gy - 120} v80 M${x - 80} ${gy - 120} v80" stroke="#9AA6BC" stroke-width="4"/>` + A.text(x - 100, gy - 150, "❄", { size: 26, fill: "#3BA3C7" }) }, bub: "bang" }),
  "l-b1-uni-sprechstunde": (it) => talk(P.office("Sprechstunde"), it, { a: "Student", b: "Professorin Lang", ax: 230, bx: 560, bub: "q" }),
  "l-b1-krankenhaus": (it) => talk("hospital", it, { a: "Ärztin", b: "Herr Petrov", bub: "dots", optA: { coat: 1 }, optB: { prop: (x, gy) => bag(x + 60, gy - 40, "#2F6FDE") } }),
  "l-b1-nachrichten": () => radio("Sprecher", bubble(600, 110, A.text(600, 120, "News", { size: 22, fill: "#E2483D" }), { w: 96, tail: -1 })),
  "l-b1-ausbildung-pflege": () => svg(P.hospital().back + person(250, look("Moderatorin"), { pose: "mic", facing: 1 }) + person(510, look("Fatima"), { pose: "talk", facing: -1, coat: 1 }) + ico.dots(550, 108, 1)),
  "l-b1-teambesprechung": () => { const m = P.meeting(); return svg(m.back + person(170, look("Kollegin"), { pose: "rest", facing: 1 }) + person(384, look("Chefin"), { pose: "talk", facing: 1 }) + person(600, look("Kollege"), { pose: "rest", facing: -1 }) + m.front + ico.cal(430, 100, -1)); },
  "l-b1-versicherung": (it) => call(waterDamage(), P.callcenter(), it, { a: "Herr Rossi", b: "Versicherung", optB: { headset: 1, pose: "rest" }, bub: "bang" }),
  "l-b1-podcast-ehrenamt": () => solo(foodBank(), "Jan", { x: 300, pose: "talk", bub: "heart" }),
  "l-b1-elterngespraech": (it) => talk("kitchen", it, { a: "Nora", b: "Felix", bub: "bang", poseB: "shrug", extra: `<rect x="350" y="340" width="70" height="40" rx="6" fill="#9AA6BC"/><path d="M360 340 v-20 M410 340 v-20" stroke="#9AA6BC" stroke-width="5"/>` }),
  "l-b1-bahn-durchsage": () => { const t = P.train(); return svg(t.back + person(200, look("Leila"), { pose: "rest", facing: 1, s: 0.82 }) + person(560, look("Herr Okafor"), { pose: "shrug", facing: -1, s: 0.82 }) + `<circle cx="384" cy="150" r="58" fill="#FFFFFF" opacity=".92" filter="url(#sh)"/>` + speaker(370, 150, 1)); },
  "l-b1-beratung-schulden": (it) => talk(P.office("Schuldnerberatung"), it, { a: "Herr Ortiz", b: "Beraterin", ax: 230, bx: 560, bub: "euro" }),
  "l-b1-werkstatt": (it) => talk("garage", it, { a: "Mechaniker", b: "Frau Lehmann", ax: 140, bx: 640, bub: "dots", optA: { apron: "#2F6FDE" } }),
  "l-b1-vortrag-schlaf": () => solo(P.stage(`<path d="M560 110 a50 50 0 1 0 50 70 a40 40 0 0 1 -50 -70 z" fill="#F5B700"/><text x="470" y="210" font-family="Inter" font-size="38" font-weight="800" fill="#2F6FDE">Z z z</text>`), "Dr. Berg", { x: 250, pose: "present", opt: { coat: 1 }, bub: null }),
  "l-b1-anmeldung-kita": (it) => call("home", "kita", it, { a: "Herr Nguyen", b: "Kita-Leiterin", bub: "q" }),
  "l-b1-reklamation-online": (it) => call(wrongParcel(), P.callcenter(), it, { a: "Frau Becker", b: "Kundenservice", optB: { headset: 1, pose: "rest" }, bub: "bang" }),
  "l-b1-stadtfuehrung": () => { const c = P.city(); return svg(c.back + person(220, look("Stadtführer"), { pose: "point", facing: 1, prop: (x, gy) => `<path d="M${x - 46} ${gy - 124} V${gy - 330}" stroke="#4A5160" stroke-width="4"/><path d="M${x - 46} ${gy - 330} h44 v30 h-44 z" fill="#F5B700"/>` }) + person(520, look("Amira"), { pose: "rest", facing: -1, s: 0.85 }) + person(640, look("Tom"), { pose: "hold", facing: -1, s: 0.85 }) + c.front); },
  "l-b2-homeoffice": () => svg(P.radio().back + person(250, look("Moderatorin"), { pose: "rest", facing: 1, headset: 1, mouth: "open" }) + person(520, look("Arbeitspsychologe"), { pose: "talk", facing: -1, headset: 1 }) + P.radio().front + ico.plus(560, 100, 1) + ico.minus(320, 150, -1)),
  "l-b2-nachrichten-wirtschaft": () => radio("Sprecher", bubble(600, 110, A.bars(570, 86, 60, 44), { w: 96, tail: -1 })),
  "l-b2-diskussion-auto": () => { const c = P.city(); return svg(c.back + person(150, look("Stadträtin"), { pose: "talk", facing: 1, s: 0.9 }) + person(384, look("Moderator"), { pose: "mic", facing: 1, s: 0.9 }) + person(618, look("Einzelhändler"), { pose: "talk", facing: -1, s: 0.9 }) + ico.plus(190, 110, -1) + ico.minus(580, 110, 1) + `<g transform="translate(384 430)"><circle r="34" fill="#FFFFFF" stroke="#E2483D" stroke-width="8"/><path d="M-20 6 h40 v-10 l-8 -12 h-24 l-8 12 z" fill="#1B2A4A"/><path d="M-24 24 L24 -24" stroke="#E2483D" stroke-width="7"/></g>`); },
  "l-b2-vorlesung": () => solo(P.stage(`<text x="530" y="140" text-anchor="middle" font-family="Inter" font-size="36" font-weight="800" fill="#1B2A4A">L1 → L2</text><path d="M420 200 q110 -60 220 0" stroke="#2F6FDE" stroke-width="6" fill="none"/>`), "Professor", { x: 240, pose: "present", bub: null }),
  "l-b2-reklamation-hotel": (it) => call(P.hotel(), P.office("Reiseveranstalter"), it, { a: "Frau Schäfer", b: "Reiseveranstalter", bub: "euro" }),
  "l-b2-ausbildung-it": () => svg(P.office("IT").back + person(250, look("Journalistin"), { pose: "mic", facing: 1 }) + person(510, look("Herr Abadi"), { pose: "talk", facing: -1 }) + P.office("IT").front + ico.word(560, 100, "</>", 1)),
  "l-b2-arztgespraech": (it) => talk("praxis", it, { a: "Ärztin", b: "Herr Jung", ax: 230, bx: 560, bub: "dots", optA: { coat: 1 } }),
  "l-b2-kommentar-schule": () => radio("Kommentatorin", bubble(600, 110, rect(578, 94, 44, 30, "#1B2A4A", 4) + rect(583, 99, 34, 20, "#9FD3F0", 2), { w: 90, tail: -1 })),
  "l-b2-betriebsrat": (it) => talk(P.office("Betriebsrat"), it, { a: "Herr Lindner", b: "Betriebsrätin", ax: 230, bx: 560, bub: "q" }),
  "l-b2-durchsage-messe": () => announce("fair", ["Aylin", "Markus", "Herr Mensah"]),
  "l-b2-wohnungsmarkt": () => { const c = P.city(); return svg(c.back + person(160, look("Reporterin"), { pose: "mic", facing: 1, s: 0.9 }) + person(390, look("Stadtforscher"), { pose: "talk", facing: -1, s: 0.9 }) + person(610, look("Mieterin"), { pose: "rest", facing: -1, s: 0.9 }) + rect(540, 300, 140, 48, "#FFFFFF", 6) + A.text(610, 332, "Wohnung gesucht", { size: 15 })); },
  "l-b2-mitarbeitergespraech": (it) => talk("office", it, { a: "Abteilungsleiterin", b: "Herr Stein", ax: 230, bx: 560, bub: "plus" }),
  "l-b2-podcast-migration": () => solo("podcast", "Karim", { x: 260, opt: { headset: 1 }, extra: bubble(570, 110, A.text(556, 120, "ع", { size: 30, fill: "#2BA37A" }) + A.text(588, 120, "D", { size: 28, fill: "#2F6FDE" }), { w: 96, tail: -1 }) }),
  "l-b2-verhandlung": (it) => call("office", P.garage(), it, { a: "Einkäuferin", b: "Lieferant", bub: "euro" }),
  "l-b2-fuehrung-museum": () => { const m = P.museum(); return svg(m.back + person(200, look("Museumsführerin"), { pose: "point", facing: 1 }) + person(520, look("Hassan"), { pose: "rest", facing: -1, s: 0.86 }) + person(650, look("Sofia"), { pose: "rest", facing: -1, s: 0.86 })); },
  "l-b2-forschung-radio": () => radio("Wissenschaftsredakteurin", bubble(600, 110, `<path d="M590 94 h20 v10 l12 26 h-44 l12 -26 z" fill="#9FD3F0" stroke="#1B2A4A" stroke-width="3"/><circle cx="596" cy="124" r="3" fill="#E2574C"/><circle cx="606" cy="118" r="2.5" fill="#2F6FDE"/>`, { w: 90, tail: -1 })),
  "l-b2-pflege-angehoerige": (it) => talk(P.office("Pflegeberatung"), it, { a: "Herr Ivanov", b: "Pflegeberaterin", ax: 230, bx: 560, bub: "q" }),

  // ---------------- Speaking units without a photo (speaking.json) ----------------
  "s-a1-vorstellen": () => solo(P.classroom("Ich heiße …"), "Leila", { x: 200, pose: "wave", bub: null, extra: ico.hi(94, 215, 1), opt: { prop: (x, gy) => rect(x - 22, gy - 210, 44, 22, "#FFFFFF", 4) + A.text(x, gy - 194, "Leila", { size: 13 }) } }),
  "s-a1-fragen": (it) => talk("bakery", it, { a: "Frau", b: "Mann", ax: 230, bx: 560, bub: "q", bub2: "euro" }),
  "s-a1-bitten": (it) => talk(P.classroom("Bitte!"), it, { a: "Kursteilnehmerin", b: "Lehrer", bub: null, poseB: "rest", extra: ico.word(200, 140, "Langsamer, bitte!", 1) }),
  "s-a1-termin": (it) => talk("praxis", it, { a: "Patient", b: "Praxis", ax: 230, bx: 560, bub: "cal" }),
  "s-a1-familie": () => solo(familyWall(), "Ahmad", { x: 230, pose: "point", bub: "heart" }),
  "s-a1-wochenende": (it) => talk("park", it, { a: "Mia", b: "Tom", bub: "cal", bub2: "plus" }),
  "s-a2-erlebnis": () => solo("mountains", "Nadia", { x: 300, bub: "heart" }),
  "s-a2-planen": (it) => talk(P.office("Party"), it, { a: "Sabine", b: "Murat", bub: "cal", bub2: "plus" }),
  "s-a2-wohnung": (it) => talk("stairwell", it, { a: "Mieterin", b: "Hausmeister", ax: 230, bx: 560, bub: "bang", optB: { apron: "#2F6FDE" } }),
  "s-a2-meinung-sport": (it) => talk("gym", it, { a: "Lisa", b: "Jonas", ax: 220, bx: 520, bub: "plus", bub2: "minus" }),
  "s-a2-wegbeschreibung": (it) => talk(P.street("Bahnhof", "#2F6FDE", "#FFFFFF"), it, { a: "Touristin", b: "Passant", ax: 200, bx: 560, bub: "q", poseB: "point", optA: { prop: (x, gy) => suitcase(x - 66, gy, "#E2574C") } }),
  "s-a2-beschwerde": (it) => talk("restaurant", it, { a: "Gast", b: "Kellner", ax: 220, bx: 560, bub: "bang", optB: { apron: "#1B2A4A" } }),
  "s-b1-vortrag": () => solo(P.stage(), "Referent", { x: 240, pose: "present", bub: null }),
  "s-b1-planen": (it) => talk("meeting", it, { a: "Petra", b: "Ali", bub: "cal", bub2: "plus" }),
  "s-b1-diskussion": (it) => talk(P.classroom("Pro / Contra"), it, { a: "Sofia", b: "Daniel", bub: "plus", bub2: "minus", poseB: "talk", side: true }),
  "s-b1-beschwerde": (it) => call("home", P.office("Hausverwaltung"), it, { a: "Mieterin", b: "Verwaltung", bub: "bang" }),
  "s-b1-erfahrung": () => solo("airport", "Hassan", { x: 170, bub: "heart", opt: { prop: (x, gy) => suitcase(x + 70, gy, "#2BA37A") } }),
  "s-b1-telefon": (it) => call("home", "vhs", it, { a: "Anrufer", b: "VHS", bub: "q" }),
  "s-b2-vortrag": () => solo(P.stage(), "Referentin", { x: 240, pose: "present", bub: null }),
  "s-b2-diskussion": (it) => talk("meeting", it, { a: "Frau Brandt", b: "Herr Yilmaz", bub: "plus", bub2: "minus", poseB: "talk" }),
  "s-b2-verhandlung": (it) => talk("office", it, { a: "Mitarbeiter", b: "Vorgesetzte", ax: 230, bx: 560, bub: "euro" }),
  "s-b2-stellungnahme": () => solo(P.office("Büro 4.0"), "Sprecher", { x: 300, bub: "dots", extra: `<g transform="translate(560 250)"><rect x="-40" y="-60" width="80" height="70" rx="14" fill="#9AA6BC"/><circle cx="-16" cy="-28" r="9" fill="#F5B700"/><circle cx="16" cy="-28" r="9" fill="#F5B700"/><path d="M0 -60 v-20" stroke="#9AA6BC" stroke-width="5"/><circle cy="-84" r="7" fill="#E2574C"/></g>` }),
  "s-b2-beschwerde": (it) => talk("meeting", it, { a: "Aylin", b: "Markus", bub: "bang", bub2: "dots", poseB: "shrug" }),
  "s-b2-zusammenfassen": () => solo(P.stage(`<rect x="380" y="70" width="300" height="20" rx="4" fill="#9AA6BC"/><rect x="380" y="110" width="260" height="20" rx="4" fill="#9AA6BC"/><rect x="380" y="150" width="280" height="20" rx="4" fill="#9AA6BC"/><rect x="380" y="200" width="160" height="26" rx="4" fill="#F5B700"/>`), "Sprecherin", { x: 240, pose: "present", bub: null }),
};

// ---- picture-description pictures: drawn to match the recorded model text -----------------------------------------
export const BILD = {
  // «Es gibt viele Stände mit Obst und Gemüse. Links verkauft ein Mann Tomaten und Paprika. In der Mitte stehen viele Leute. Das Wetter ist schön.»
  markt: () => market(true),
  // «In der Mitte steht ein großes Sofa. Davor steht ein kleiner Tisch. Das Zimmer ist hell und hat ein großes Fenster. Die Wände sind weiß.»
  wohnung: () => svg(P.livingroom().back),
  // «Im Vordergrund ist ein Flur … hier arbeiten Ärzte und Pflegekräfte. Alles ist sehr sauber und hell.»
  klinik: () => svg(P.hospital().back + person(300, look("Ärztin"), { pose: "hold", facing: 1, coat: 1, s: 0.78, gy: 440, prop: (x, gy) => rect(x - 18, gy - 175, 36, 44, "#FFFFFF", 3, 'stroke="#9AA6BC" stroke-width="3"') }) + person(470, look("Omar"), { pose: "talk", facing: -1, s: 0.78, gy: 440, coat: 1 })),
  // «Das Bild zeigt eine Pflegekraft und eine ältere Person … beim Aufstehen hilft oder Medikamente bringt.»
  pflege: () => { const h = P.home(); return svg(h.back + `<path d="M470 470 v-110 q0 -20 20 -20 h90 q20 0 20 20 v110" fill="#C98F5A"/><rect x="460" y="380" width="150" height="34" rx="12" fill="#E7B98A"/>` + rect(150, 390, 110, 12, "#8C6A4F", 4) + rect(160, 402, 10, 76, "#6B4A33") + rect(240, 402, 10, 76, "#6B4A33") + `<rect x="180" y="366" width="20" height="24" rx="4" fill="#FFFFFF" stroke="#2BA37A" stroke-width="3"/>` + cup(225, 390) +
    person(330, look("Fatima"), { pose: "hold", facing: 1, coat: 0, apron: null }) + person(450, look("Frau Weber", { hair: "bun", hc: "#E6E3DD", skin: "#F6D7C3" }), { pose: "rest", facing: -1, mouth: "smile", prop: (x, gy) => `<path d="M${x + 50} ${gy - 120} V${gy}" stroke="#6B4A33" stroke-width="7" stroke-linecap="round"/><path d="M${x + 50} ${gy - 120} q0 -16 -16 -16" stroke="#6B4A33" stroke-width="7" fill="none" stroke-linecap="round"/>` }) + h.front); },
  // «Das Foto zeigt ein Universitätsgebäude, vermutlich in einer traditionsreichen Stadt.»
  uni: () => svg(P.university().back + person(250, look("Sara"), { pose: "talk", facing: 1, s: 0.6, gy: 470, prop: (x, gy) => bag(x - 50, gy - 60, "#2F6FDE") }) + person(330, look("Amir"), { pose: "rest", facing: -1, s: 0.6, gy: 470 }) + person(560, look("Jonas"), { pose: "hold", facing: -1, s: 0.6, gy: 470 })),
};

// ---- helper scenes ----------------------------------------------------------------------------------------------
function market(desc = false) {
  const m = P.market();
  // the man selling tomatoes and peppers on the left, many shoppers in the middle
  let o = m.back + person(120, look("Herr Yilmaz"), { pose: "talk", facing: 1, apron: "#2BA37A", s: 0.92 }) + person(660, look("Verkäuferin"), { pose: "rest", facing: -1, apron: "#E2574C", s: 0.88 });
  const crowd = desc ? [["Lena", 290, 0.72, 1], ["Omar", 360, 0.78, -1], ["Amira", 430, 0.74, 1], ["Tom", 500, 0.7, -1], ["Frau Weber", 330, 0.66, -1], ["Yusuf", 460, 0.64, 1]] : [["Karim", 330, 0.9, -1], ["Lisa", 440, 0.84, -1]];
  for (const [n, x, s, f] of crowd.sort((a, b) => a[2] - b[2])) o += person(x, look(n), { pose: f > 0 ? "hold" : "rest", facing: f, s, prop: (px, gy) => bag(px + 44 * f, gy - 50, ["#F5B700", "#2F6FDE", "#E2574C"][Math.round(x) % 3]) });
  return svg(o + m.front + (desc ? "" : ico.word(170, 108, "Ein Kilo, bitte!", -1)));
}
function busStop() { const s = P.street("Bus", "#2BA37A", "#FFFFFF"); return { back: s.back + `<rect x="640" y="220" width="8" height="160" fill="#4A5160"/><circle cx="644" cy="210" r="26" fill="#F5D547" stroke="#2BA37A" stroke-width="5"/>` + A.text(644, 221, "H", { size: 28, fill: "#2BA37A", weight: 900 }), front: "" }; }
function weatherWindow() { const h = P.home(); return { back: h.back + A.cloud(380, 120, 0.7) + `<path d="M360 150 l-8 16 M380 150 l-8 16 M400 150 l-8 16" stroke="#3BA3C7" stroke-width="4" stroke-linecap="round"/>`, front: "" }; }
function waterDamage() { const k = P.kitchen(); return { back: k.back + `<path d="M120 0 V60" stroke="#3BA3C7" stroke-width="6"/>` + [0, 1, 2].map((i) => `<path d="M${110 + i * 12} ${80 + i * 22} q4 8 0 12 q-4 -4 0 -12" fill="#3BA3C7"/>`).join("") + `<ellipse cx="140" cy="440" rx="90" ry="16" fill="#9FD3F0" opacity=".8"/>`, front: "" }; }
function wrongParcel() { const h = P.home(); return { back: h.back + rect(80, 380, 90, 70, "#C98F5A", 4) + `<path d="M80 400 h90" stroke="#E7B98A" stroke-width="8"/>` + A.text(125, 372, "?", { size: 40, fill: "#E2483D", weight: 900 }), front: "" }; }
function foodBank() { const s = P.supermarket(); return { back: A.indoor("#F3F6F2", "#D0D6CE", 370) + A.sign(250, 30, 270, 50, "Tafel", "#2BA37A", "#FFFFFF", 28) + A.shelf(40, 100, 220, 3, ["#F0A830", "#E2574C", "#7CB342", "#F7D046"]), front: A.counter(420, 380, 300, 100, "#8C6A4F", "#C98F5A") + [460, 520, 580, 640].map((x, i) => `<path d="M${x} 368 h44 l-4 -36 h-36 z" fill="${["#F5B700", "#2BA37A", "#E2574C", "#2F6FDE"][i]}"/>`).join("") }; }
function familyWall() { const h = P.home(); return { back: h.back + [[420, 90, "#F0A830"], [560, 70, "#2F6FDE"], [490, 200, "#2BA37A"], [630, 190, "#C2457A"]].map(([x, y, c]) => rect(x, y, 110, 90, "#FFFFFF", 6, 'stroke="#C98F5A" stroke-width="6"') + `<circle cx="${x + 40}" cy="${y + 42}" r="14" fill="${A.CAST.Karim ? "#D19A6F" : c}"/><circle cx="${x + 72}" cy="${y + 46}" r="12" fill="#EDB98F"/><path d="M${x + 22} ${y + 86} q18 -26 36 0 M${x + 56} ${y + 86} q16 -22 32 0" fill="${c}"/>`).join(""), front: "" }; }
