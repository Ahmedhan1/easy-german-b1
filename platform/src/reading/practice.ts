import type { Database } from "../db/client";
import { readingArticles } from "../db/schema";
import { today } from "../shared/values";
import { PRACTICE, practicePhoto } from "./article";
import { piecesOf } from "./word-analysis";

/** A small text for a day without an article: invented, and never shown as news. */
const PLACES = [
  ["Bibliothek", "مكتبة", "library", "Bücher tauschen", "ein Buch", "einen Tauschtag"],
  ["Schule", "مدرسة", "school", "Deutsch üben", "einen Stift", "einen Sprachkurs"],
  ["Werkstatt", "ورشة", "workshop", "Fahrräder reparieren", "ein Fahrrad", "einen Reparaturkurs"],
  ["Musikschule", "مدرسة موسيقى", "music school", "zusammen singen", "Wasser", "eine Chorprobe"],
  ["Sporthalle", "صالة رياضية", "sports hall", "Tischtennis spielen", "Sportschuhe", "ein Turnier"],
  ["Galerie", "معرض فني", "gallery", "Bilder malen", "Papier", "einen Malkurs"],
  ["Küche", "مطبخ", "kitchen", "Suppe kochen", "Gemüse", "einen Kochkurs"],
] as const;
const DAY_MS = 86_400_000;
const OPENS = 9;
const OPENING_HOURS = 9;

export async function addPracticeText(db: Database): Promise<void> {
  const day = Math.floor(Date.now() / DAY_MS);
  const [place, ar, en, activity, bring, event] = PLACES[day % PLACES.length] ?? PLACES[0];
  const hour = OPENS + (Math.floor(day / PLACES.length) % OPENING_HOURS);
  const texts = [
    `Die ${place} öffnet heute um ${hour} Uhr. Das Team organisiert ${event}. Dort kann man ${activity}.`,
    `Der Eintritt ist frei. Bitte bringen Sie ${bring} mit. Um ${hour + 2} Uhr ist Schluss.`,
  ];
  const questions: [question: string, right: string, ...wrong: string[]][] = [
    ["Wann geht es los?", `${hour} Uhr`, `${hour + 2} Uhr`, `${hour + 1} Uhr`],
    ["Was soll man mitbringen?", bring, "Geld", "einen Ausweis"],
    ["Wie lange dauert die Veranstaltung?", "Zwei Stunden", "Eine Stunde", "Drei Stunden"],
  ];
  const quiz = questions.map(([q, right, ...wrong], index) => {
    const a = (day + index) % 3;
    return { q, o: wrong.toSpliced(a, 0, right), a };
  });
  const words = [
    { l: place, g: "die", ar, en },
    { l: "Eintritt", g: "der", ar: "دخول", en: "admission" },
    { l: "frei", ar: "مجاني", en: "free" },
    { l: "heute", ar: "اليوم", en: "today" },
    { l: "Schluss", g: "der", ar: "النهاية", en: "end" },
  ];
  const paras = texts.map((text) =>
    piecesOf(text).map((piece) => {
      const at = words.findIndex(({ l }) => l === piece);
      return at < 0 ? piece : [piece, at];
    }),
  );
  const midnight = `${today()}T00:00:00.000Z`;
  await db
    .insert(readingArticles)
    .values({
      // one row a day, whoever adds it
      ...{ id: -day, lv: "A1", cat: "Übung", title: `Heute in der ${place}`, summary: texts[0] },
      ...{ paras: JSON.stringify(paras), words: JSON.stringify(words), quiz: JSON.stringify(quiz) },
      ...{ src: JSON.stringify({ name: "Dabei Deutsch · Übung" }), img: practicePhoto(day), minutes: 1 },
      ...{ status: "published", publishedAt: midnight, created: midnight, by: PRACTICE },
    })
    .onConflictDoNothing();
}
