/** Exercises without a picture of their own borrow one of the same level. */
const BORROWED: Record<string, string> = {
  "a1-und-aber-denn": "s-a1-wochenende",
  "a1-war-hatte": "l-a1-wochenende",
  "a1-welcher-dieser": "l-a1-kleidung",
  "a1-wo-dativ": "l-a1-besichtigung",
  "a2-deshalb-trotzdem": "s-a2-meinung-sport",
  "a2-adjektive-ein": "a2-kleidung",
  "a2-indirekte-fragen": "h-a1-weg",
  "a2-relativsaetze": "h-a2-umtausch",
  "a1-komposita": "l-a1-besichtigung",
  "a2-hin-her": "l-a2-umzug",
  "b1-zweiteilig": "b1-w2",
  "b1-wortfamilien": "l-b1-vorstellung",
  "a2-indefinit": "l-a2-nachbarschaft",
  "b1-indem-sodass": "l-b1-werkstatt",
  "b1-adjektive-praep": "b1-verein",
  "b2-futur2": "c1-w5",
  "b2-zustandspassiv": "b-lo-eingang",
  "b2-adversativ": "l-b2-homeoffice",
  "b2-praep-grund": "b2-energiewende",
  "b2-satzstellung": "l-b2-ausbildung-it",
};

export const lessonPicture = (id: string) => `/learn/img/gen/${BORROWED[id] ?? id}.webp`;
