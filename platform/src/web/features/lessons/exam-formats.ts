import type { Language } from "../../../shared/languages";

type Everywhere = Record<Language, string>;

interface ExamFormat {
  name: string;
  levels: string[];
  /** Who needs it. */
  use: Everywhere;
  parts: [name: string, minutes: number][];
  /** How it is marked, and from when on it is passed. */
  marks: Everywhere;
  /** open: the document itself was read; seen: only its extract in a search result. */
  state: "open" | "seen";
  source: string;
  address: string;
}

/** The day the formats were compared with the documents of the examination boards. */
export const CHECKED = "2027-01-02";

const GOETHE_MODULES: Everywhere = {
  ar: "كل مهارة امتحان مستقل من 100 نقطة، وتنجح من 60. يمكنك أن تعيد المهارة التي لم تنجح فيها فقط.",
  en: "Each module has 100 points and is passed from 60. You can repeat only the module you have not passed.",
  de: "Jedes Modul hat 100 Punkte, bestanden ab 60. Du kannst nur das Modul wiederholen, das dir fehlt.",
};
const TESTDAF: Omit<ExamFormat, "levels"> = {
  name: "TestDaF (digital)",
  use: {
    ar: "لدخول الجامعة في ألمانيا. النتيجة TDN 3 أو 4 أو 5، وكثير من الجامعات تطلب TDN 4 في كل الأجزاء. اسأل جامعتك.",
    en: "For university in Germany. The result is TDN 3, 4 or 5; many universities ask for TDN 4 in every part. Ask yours.",
    de: "Für das Studium in Deutschland. Das Ergebnis ist TDN 3, 4 oder 5; viele Hochschulen verlangen TDN 4 in allen Teilen. Frag deine.",
  },
  parts: [
    ["Lesen", 55],
    ["Hören", 40],
    ["Schreiben", 60],
    ["Sprechen", 35],
  ],
  marks: {
    ar: "لا يوجد نجاح أو رسوب واحد: كل جزء له مستوى TDN خاص. الأوقات تقريبية، والكلام يُسجَّل أمام الكمبيوتر في 7 مهام.",
    en: "There is no single pass or fail: each part has its own TDN level. The times are approximate; speaking is recorded at the computer in 7 tasks.",
    de: "Es gibt kein einzelnes «bestanden»: Jeder Teil hat seine eigene TDN-Stufe. Die Zeiten sind ungefähr; beim Sprechen nimmst du 7 Aufgaben am Computer auf.",
  },
  state: "seen",
  source: "Universität Passau: Der digitale TestDaF",
  address:
    "https://www.sprachenzentrum.uni-passau.de/fileadmin/dokumente/einrichtungen/sprachenzentrum/Der-digitale-TestDaF.pdf",
};

export const EXAM_FORMATS: ExamFormat[] = [
  {
    name: "Goethe-Zertifikat A1: Start Deutsch 1",
    levels: ["A1"],
    use: {
      ar: "أشهر شهادة لتأشيرة لمّ الشمل مع الزوج أو الزوجة، ومقبولة أيضًا لتأشيرة Au-pair.",
      en: "The best-known certificate for a visa to join your husband or wife, and accepted for au pairs too.",
      de: "Das bekannteste Zertifikat für das Visum zum Ehegattennachzug; es gilt auch für Au-pairs.",
    },
    parts: [
      ["Hören", 20],
      ["Lesen", 25],
      ["Schreiben", 20],
      ["Sprechen", 15],
    ],
    marks: {
      ar: "من 100 نقطة: 75 للتحريري و25 للشفهي. تنجح من 60 نقطة إذا شاركت في كل الأجزاء.",
      en: "100 points: 75 for the written part and 25 for speaking. You pass from 60 points if you took every part.",
      de: "100 Punkte: 75 schriftlich, 25 mündlich. Bestanden ab 60 Punkten, wenn du an allen Teilen teilgenommen hast.",
    },
    state: "seen",
    source: "Goethe-Institut: Goethe-Zertifikat A1",
    address: "https://www.goethe.de/de/spr/kup/prf/prf/gzsd1.html",
  },
  {
    name: "Goethe-Zertifikat A2",
    levels: ["A2"],
    use: {
      ar: "لإثبات مستوى A2، مثلًا عند بعض أصحاب العمل أو لنقاط بطاقة الفرص.",
      en: "Proof of level A2, for example for some employers or for points of the Opportunity Card.",
      de: "Nachweis für A2, zum Beispiel für manche Arbeitgeber oder für Punkte bei der Chancenkarte.",
    },
    parts: [
      ["Lesen", 30],
      ["Hören", 30],
      ["Schreiben", 30],
      ["Sprechen", 15],
    ],
    marks: {
      ar: "من 100 نقطة وتنجح من 60. هل يوجد أيضًا حد أدنى للتحريري وللشفهي؟ لم نستطع تأكيد ذلك، فاسأل مركز الامتحان.",
      en: "100 points, passed from 60. Whether there is also a minimum for the written and the spoken part we could not confirm: ask the exam centre.",
      de: "100 Punkte, bestanden ab 60. Ob es zusätzlich eine Mindestzahl für den schriftlichen und den mündlichen Teil gibt, konnten wir nicht bestätigen: Frag das Prüfungszentrum.",
    },
    state: "seen",
    source: "Goethe-Institut: Prüfungsübersicht",
    address: "https://www.goethe.de/resources/files/pdf216/pruefungsuebersicht_ohne-gebuehren-v1.pdf",
  },
  {
    name: "Deutsch-Test für Zuwanderer (DTZ)",
    levels: ["A2", "B1"],
    use: {
      ar: "امتحان نهاية دورة الاندماج داخل ألمانيا. لا يُقدَّم عادةً في الخارج.",
      en: "The final exam of the integration course inside Germany. It is not normally offered abroad.",
      de: "Die Abschlussprüfung des Integrationskurses in Deutschland. Im Ausland wird sie normalerweise nicht angeboten.",
    },
    parts: [
      ["Hören", 25],
      ["Lesen", 45],
      ["Schreiben", 30],
      ["Sprechen", 16],
    ],
    marks: {
      ar: "النتيجة A2 أو B1. في الاستماع والقراءة معًا 45 سؤالًا: من 20 مستوى A2، ومن 33 مستوى B1. تحصل على B1 إذا كان الكلام B1 ومعه الكتابة أو الاستماع والقراءة B1، والباقي A2 على الأقل.",
      en: "The result is A2 or B1. Listening and reading together have 45 questions: A2 from 20, B1 from 33. You get B1 overall with B1 in speaking and in writing or listening/reading, and at least A2 in the rest.",
      de: "Das Ergebnis ist A2 oder B1. Hören und Lesen haben zusammen 45 Aufgaben: ab 20 A2, ab 33 B1. Gesamt B1 bekommst du mit B1 im Sprechen und in Schreiben oder Hören/Lesen; der Rest muss mindestens A2 sein.",
    },
    state: "seen",
    source: "BAMF: Handbuch zum DTZ",
    address:
      "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Integrationskurse/Kurstraeger/Modellsaetze/dtz-handbuch_pdf.pdf?__blob=publicationFile&v=8",
  },
  {
    name: "Goethe-/ÖSD-Zertifikat B1",
    levels: ["B1"],
    use: {
      ar: "امتحان واحد طوّره معهد جوته وÖSD معًا. الأشهر للـ Ausbildung والتأشيرة والجنسية.",
      en: "One exam developed together by the Goethe-Institut and ÖSD. The usual one for an Ausbildung, a visa and citizenship.",
      de: "Eine gemeinsame Prüfung von Goethe-Institut und ÖSD. Die übliche für Ausbildung, Visum und Einbürgerung.",
    },
    parts: [
      ["Lesen", 65],
      ["Hören", 40],
      ["Schreiben", 60],
      ["Sprechen", 15],
    ],
    marks: GOETHE_MODULES,
    state: "seen",
    source: "ÖSD: Durchführungsbestimmungen Zertifikat B1",
    address: "https://www.osd.at/wp-content/uploads/2023/09/ZB1-Durchfuhrungsbestimmungen_10_2023.pdf",
  },
  {
    name: "telc Deutsch B1",
    levels: ["B1"],
    use: {
      ar: "بديل لشهادة جوته B1. فيه جزء قواعد مستقل (Sprachbausteine). تأكّد أن سفارتك أو شركتك تقبله.",
      en: "An alternative to the Goethe B1 with a grammar part of its own (Sprachbausteine). Check that your embassy or company accepts it.",
      de: "Eine Alternative zu Goethe B1 mit eigenem Grammatikteil (Sprachbausteine). Prüfe, ob deine Botschaft oder dein Betrieb sie annimmt.",
    },
    parts: [
      ["Lesen + Sprachbausteine", 90],
      ["Hören", 30],
      ["Schreiben", 30],
      ["Sprechen", 15],
    ],
    marks: {
      ar: "من 300 نقطة: 225 للتحريري و75 للشفهي، وقبل الكلام 20 دقيقة تحضير. المعروف أن النجاح من 60 ٪ في كل من الجزأين؛ أكّد ذلك في مركز الامتحان.",
      en: "300 points: 225 written, 75 spoken, with 20 minutes to prepare before speaking. The pass mark is known as 60 % in each of the two parts; have the exam centre confirm it.",
      de: "300 Punkte: 225 schriftlich, 75 mündlich, vor dem Sprechen 20 Minuten Vorbereitung. Als Bestehensgrenze gelten 60 % in jedem der beiden Teile; lass dir das vom Prüfungszentrum bestätigen.",
    },
    state: "open",
    source: "telc: Zertifikat Deutsch / telc Deutsch B1",
    address: "https://www.telc.net/sprachpruefungen/deutsch/zertifikat-deutsch-telc-deutsch-b1/",
  },
  {
    name: "Goethe-Zertifikat B2",
    levels: ["B2"],
    use: {
      ar: "للعمل والمهن الصحية وبعض الدراسات والمعاهد.",
      en: "For work, health occupations and some studies and colleges.",
      de: "Für den Beruf, für Gesundheitsberufe und für manche Studiengänge und Schulen.",
    },
    parts: [
      ["Lesen", 65],
      ["Hören", 40],
      ["Schreiben", 75],
      ["Sprechen", 15],
    ],
    marks: GOETHE_MODULES,
    state: "seen",
    source: "Goethe-Institut Kairo: Goethe-Zertifikat B2",
    address: "https://www.goethe.de/ins/eg/de/sta/kai/prf/gzb2/wi9.html",
  },
  {
    name: "telc Deutsch B2",
    levels: ["B2"],
    use: {
      ar: "بديل لشهادة جوته B2 مع جزء قواعد مستقل. للتمريض توجد نسخة خاصة: telc Deutsch B1·B2 Pflege.",
      en: "An alternative to the Goethe B2 with its own grammar part. Nursing has a version of its own: telc Deutsch B1·B2 Pflege.",
      de: "Eine Alternative zu Goethe B2 mit eigenem Grammatikteil. Für die Pflege gibt es eine eigene Prüfung: telc Deutsch B1·B2 Pflege.",
    },
    parts: [
      ["Lesen + Sprachbausteine", 90],
      ["Hören", 20],
      ["Schreiben", 30],
      ["Sprechen", 15],
    ],
    marks: {
      ar: "الكلام مع زميل بعد 20 دقيقة تحضير. المعروف أن النجاح من 60 ٪ في التحريري و60 ٪ في الشفهي؛ أكّد ذلك في مركز الامتحان.",
      en: "Speaking is with a partner after 20 minutes of preparation. The pass mark is known as 60 % in the written and 60 % in the spoken part; have the exam centre confirm it.",
      de: "Gesprochen wird zu zweit nach 20 Minuten Vorbereitung. Als Bestehensgrenze gelten 60 % schriftlich und 60 % mündlich; lass dir das vom Prüfungszentrum bestätigen.",
    },
    state: "open",
    source: "telc: telc Deutsch B2, Handbuch",
    address: "https://www.telc.net/sprachpruefungen/deutsch/telc-deutsch-b2/",
  },
  { ...TESTDAF, levels: ["B2", "C1"] },
  {
    name: "ÖSD Zertifikat B2",
    levels: ["B2"],
    use: {
      ar: "شهادة نمساوية مقبولة في كثير من الأماكن. اسأل الجهة التي ستقدّم لها.",
      en: "An Austrian certificate accepted in many places. Ask the office you will hand it to.",
      de: "Ein österreichisches Zertifikat, das an vielen Stellen gilt. Frag die Stelle, bei der du es abgibst.",
    },
    parts: [
      ["Lesen", 90],
      ["Hören", 30],
      ["Schreiben", 90],
      ["Sprechen", 15],
    ],
    marks: {
      ar: "التحريري والشفهي جزآن يمكن أداؤهما معًا أو منفصلين. هذه الأوقات من نسخة 2019، فراجع الشروط الحالية قبل التسجيل.",
      en: "The written and the spoken part can be taken together or separately. These times are from the 2019 rules: check the current ones before you register.",
      de: "Schriftlicher und mündlicher Teil sind zusammen oder einzeln möglich. Die Zeiten stammen aus der Fassung von 2019: Prüfe vor der Anmeldung die aktuelle.",
    },
    state: "seen",
    source: "ÖSD: Durchführungsbestimmungen Zertifikat B2 (2019)",
    address: "https://osd.at/wp-content/uploads/2019/04/zb2-durchfuehrungsbestimmungen.pdf",
  },
  {
    name: "Goethe-Zertifikat C1",
    levels: ["C1"],
    use: {
      ar: "للوظائف العليا ولبعض الجامعات.",
      en: "For demanding jobs and for some universities.",
      de: "Für anspruchsvolle Berufe und für manche Hochschulen.",
    },
    parts: [
      ["Lesen", 65],
      ["Hören", 40],
      ["Schreiben", 75],
      ["Sprechen", 20],
    ],
    marks: GOETHE_MODULES,
    state: "seen",
    source: "Goethe-Institut Kairo: Goethe-Zertifikat C1",
    address: "https://www.goethe.de/ins/eg/de/sta/kai/prf/gzc1/w24.html",
  },
  {
    name: "telc Deutsch C1 Hochschule",
    levels: ["C1"],
    use: {
      ar: "لإثبات اللغة عند دخول الجامعة. في التحريري موضوعان تختار واحدًا منهما.",
      en: "Language proof for university. In the writing part you choose one of two topics.",
      de: "Sprachnachweis für die Hochschule. Beim Schreiben wählst du eines von zwei Themen.",
    },
    parts: [
      ["Lesen + Sprachbausteine", 90],
      ["Hören", 40],
      ["Schreiben", 70],
      ["Sprechen", 16],
    ],
    marks: {
      ar: "من 214 نقطة. تنجح من 60 ٪ في المجموع، و60 ٪ في التحريري، و60 ٪ في الشفهي. قبل الكلام 20 دقيقة تحضير.",
      en: "214 points. You pass from 60 % overall, and 60 % in both the written and the spoken part. There are 20 minutes to prepare before speaking.",
      de: "214 Punkte. Bestanden ab 60 % insgesamt und je 60 % schriftlich und mündlich. Vor dem Sprechen hast du 20 Minuten Vorbereitung.",
    },
    state: "open",
    source: "telc: telc Deutsch C1 Hochschule, Handbuch",
    address: "https://www.telc.net/sprachpruefungen/deutsch/telc-deutsch-c1-hochschule/",
  },
  {
    name: "ÖSD Zertifikat C1",
    levels: ["C1"],
    use: {
      ar: "شهادة نمساوية مقبولة في كثير من الجامعات. اسأل جامعتك أولًا.",
      en: "An Austrian certificate accepted by many universities. Ask yours first.",
      de: "Ein österreichisches Zertifikat, das viele Hochschulen annehmen. Frag deine zuerst.",
    },
    parts: [
      ["Lesen", 90],
      ["Hören", 40],
      ["Schreiben", 90],
      ["Sprechen", 20],
    ],
    marks: {
      ar: "من 100 نقطة: 70 للتحريري (تنجح من 42 مع حد أدنى في كل جزء) و30 للشفهي (تنجح من 18).",
      en: "100 points: 70 written (passed from 42, with a minimum in every part) and 30 spoken (passed from 18).",
      de: "100 Punkte: 70 schriftlich (bestanden ab 42, mit Mindestpunkten in jedem Teil) und 30 mündlich (bestanden ab 18).",
    },
    state: "seen",
    source: "ÖSD: Durchführungsbestimmungen Zertifikat C1",
    address: "https://osd.at/wp-content/uploads/2023/09/ZC1-Durchfuhrungsbestimmungen_10_2023.pdf",
  },
];
