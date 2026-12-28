export interface Certificate {
  id: string;
  level: string;
  name: string;
  score: number;
  issued: string;
  type: string;
  first_name?: string | null;
  last_name?: string | null;
  birth_date?: string | null;
  birth_place?: string | null;
  detail?: {
    points?: Partial<Record<string, number>> | null;
    exam_date?: string;
    place?: string;
    start?: string;
  } | null;
}
/** Who signs: from the settings of the platform. */
export interface Signature {
  img?: string;
  name?: string;
  title?: string;
}

/** German and English. */
export function gradeOf(score: number): readonly [string, string] {
  if (score >= 90) return ["sehr gut", "very good"];
  if (score >= 80) return ["gut", "good"];
  if (score >= 70) return ["befriedigend", "satisfactory"];
  if (score >= 60) return ["ausreichend", "sufficient"];
  return ["nicht bestanden", "not passed"];
}

const PARTS = [
  ["Grammatik", "SPRACHBAUSTEINE · LANGUAGE ELEMENTS"],
  ["Hören", "HÖREN · LISTENING"],
  ["Lesen", "LESEN · READING"],
  ["Schreiben", "SCHREIBEN · WRITING"],
  ["Sprechen", "SPRECHEN · SPEAKING"],
] as const;

const points = (value: number) => (Math.round(value * 100) / 100).toFixed(2).replace(".", ",");

/** The lines of the result: each part out of 25 and the total, or only the score where the parts are not known. */
export function resultOf({ detail, type, score }: Certificate) {
  const reached = detail?.points;
  const isPlacement = type === "placement";
  const total =
    isPlacement && reached
      ? Math.round(Object.values(reached).reduce<number>((sum, value) => sum + (value ?? 0), 0))
      : score;
  const parts = PARTS.flatMap(([part, title]) => {
    const value = reached?.[part];
    return value == null ? [] : [{ title, value: `${points(value)} / 25` }];
  });
  return {
    grade: gradeOf(total),
    parts: reached ? parts : [{ title: "GESAMT · SCORE", value: `${score} %` }],
    total: reached ? `${total} / 100` : undefined,
  };
}

/** Certificates from before the two name fields have only the full name. */
export function namesOf({ name, first_name, last_name }: Certificate) {
  const [first = "", ...others] = name.split(" ");
  return { first: first_name || first, last: last_name || others.join(" ") };
}

export function germanDate(iso: string, month: "2-digit" | "long" = "2-digit") {
  return new Date(iso).toLocaleDateString("de-DE", { day: "2-digit", month, year: "numeric" });
}

/** What somebody can do at a level, in German and English. */
export const ABILITIES: Partial<Record<string, readonly [string, string]>> = {
  A1: [
    "Versteht und verwendet vertraute Alltagsausdrücke und einfache Sätze, kann sich und andere vorstellen.",
    "Understands and uses familiar everyday expressions and basic phrases; can introduce themselves and others.",
  ],
  A2: [
    "Verständigt sich in einfachen, routinemäßigen Situationen des Alltags und der Arbeit.",
    "Communicates in simple, routine everyday and work situations.",
  ],
  B1: [
    "Kommt in vertrauten Situationen in Alltag und Beruf selbstständig zurecht und kann Erfahrungen, Pläne und Meinungen begründen.",
    "Handles familiar situations at work and in daily life independently; can describe experiences and give reasons for plans and opinions.",
  ],
  B2: [
    "Spricht spontan und fließend mit Muttersprachlern und versteht komplexe Texte zu konkreten und abstrakten Themen.",
    "Interacts fluently and spontaneously with native speakers; understands complex texts on concrete and abstract topics.",
  ],
  C1: [
    "Drückt sich fließend und präzise aus und nutzt die Sprache wirksam in Studium und Beruf.",
    "Expresses ideas fluently and precisely; uses the language effectively for study and work.",
  ],
  C2: [
    "Versteht praktisch alles mühelos und drückt sich sehr differenziert aus.",
    "Understands virtually everything with ease and expresses themselves with fine nuance.",
  ],
};
