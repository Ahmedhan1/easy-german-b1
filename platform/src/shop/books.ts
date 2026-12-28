import type { Localized } from "../shared/languages";
import type { Level } from "../shared/levels";

/** band, code, title, chapters */
const ROWS: [number, string, string, number][] = [
  [1, "A1.1", "Erste Schritte", 12],
  [2, "A1.2", "Alltag & Verben", 12],
  [3, "A1.3", "Essen, Haus & Leute", 9],
  [4, "A1.4", "Unterwegs", 10],
  [5, "A1.5", "Fälle & Präpositionen", 10],
  [6, "A2.1", "Menschen & Alltag", 26],
  [7, "A2.2", "Verben, Orte & Gesundheit", 26],
  [8, "A2.3", "Zuhause, Freizeit & Gesundheit", 23],
  [9, "A2.4", "Unterwegs & im Alltag", 28],
  [10, "A2.5", "Leben in Deutschland", 28],
  [11, "A2.6", "Grammatik, Aussprache & Kultur", 35],
  [21, "B1.1", "Leben, Lernen und Alltag", 20],
  [22, "B1.2", "Stadt, Land, Leute", 26],
  [23, "B1.3", "Meinungen & Gewohnheiten", 37],
  [24, "B1.4", "Sprache im Alltag", 39],
  [25, "B1.5", "Beziehungen & Werte", 25],
  [26, "B1.6", "Unterwegs in Deutschland", 19],
  [27, "B1.7", "Deutsch wie es wirklich ist", 24],
  [12, "B2.1", "Arbeit, Geld & Glück", 19],
  [13, "B2.2", "Gesellschaft & Meinungen", 18],
  [14, "B2.3", "Freiheit, Gefühle & Partikeln", 16],
  [15, "B2.4", "Kultur, Österreich & Schweiz", 18],
  [16, "B2.5", "Leben, Liebe & Aussprache", 17],
];

export const BOOKS = ROWS.map(([band, code, title, ch]) => ({ band, code, title, ch, level: code.slice(0, 2) }));
export type Book = (typeof BOOKS)[number];
export const bookOf = (band: number): Book | undefined => BOOKS.find((book) => book.band === band);

/** The course books of other publishers, by their number on the books site. */
export const PUBLISHER_BOOKS: Record<number, { code: string; level: Level; title: string }> = {
  101: { code: "NW-A1", level: "A1", title: "Netzwerk neu A1 · Kursbuch" },
  102: { code: "NWU-A1", level: "A1", title: "Netzwerk neu A1 · Übungsbuch" },
  103: { code: "FIT-A1", level: "A1", title: "Fit fürs Goethe-Zertifikat A1" },
  104: { code: "NW-A2", level: "A2", title: "Netzwerk neu A2 · Kursbuch" },
  105: { code: "NWU-A2", level: "A2", title: "Netzwerk neu A2 · Übungsbuch" },
  106: { code: "PT-A2", level: "A2", title: "Prüfungstraining Goethe-Zertifikat A2" },
  107: { code: "SP-B1", level: "B1", title: "Spektrum Deutsch B1+" },
  108: { code: "ZB1", level: "B1", title: "Zertifikat B1 neu · 15 Übungsprüfungen" },
  109: { code: "MIB-P", level: "B1", title: "Menschen im Beruf · Pflege B1" },
  110: { code: "SP-B2", level: "B2", title: "Spektrum Deutsch B2" },
};

const bandsOf = (level: string) => BOOKS.filter((book) => book.level === level).map((book) => book.band);

export interface SavedBundle {
  id: string;
  bands: number[];
  price: number;
  old?: number | null;
  active?: boolean;
  best?: boolean;
  name: Localized;
}

export const DEFAULT_BUNDLES: SavedBundle[] = [
  {
    id: "A1",
    bands: bandsOf("A1"),
    price: 299,
    old: 425,
    name: { ar: "باقة A1 كاملة (5 كتب)", en: "Full A1 bundle (5 books)", de: "A1-Paket (5 Bücher)" },
  },
  {
    id: "A2",
    bands: bandsOf("A2"),
    price: 349,
    old: 510,
    name: { ar: "باقة A2 كاملة (6 كتب)", en: "Full A2 bundle (6 books)", de: "A2-Paket (6 Bücher)" },
  },
  {
    id: "B1",
    bands: bandsOf("B1"),
    price: 399,
    old: 595,
    name: { ar: "باقة B1 كاملة (7 كتب)", en: "Full B1 bundle (7 books)", de: "B1-Paket (7 Bücher)" },
  },
  {
    id: "B2",
    bands: bandsOf("B2"),
    price: 299,
    old: 425,
    name: { ar: "باقة B2 كاملة (5 كتب)", en: "Full B2 bundle (5 books)", de: "B2-Paket (5 Bücher)" },
  },
  {
    id: "ALL",
    bands: BOOKS.map((book) => book.band),
    price: 999,
    old: 1955,
    best: true,
    name: {
      ar: "المكتبة كاملة: 23 كتاب من A1 إلى B2",
      en: "The whole library: 23 books, A1 to B2",
      de: "Die ganze Bibliothek: 23 Bücher, A1 bis B2",
    },
  },
];
