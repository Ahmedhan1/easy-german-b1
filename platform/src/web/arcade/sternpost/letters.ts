import type { Language } from "../../../shared/languages";

interface Letter {
  /** The sentence with "…" where the answer goes. */
  gap: string;
  answer: string;
  /** Two forms that do not fit. */
  wrong: [string, string];
  meaning: { ar: string; en: string };
}
export interface Port {
  level: string;
  name: Record<Language, string>;
  rule: string;
  letters: Letter[];
}

/** Six ports with one piece of grammar each. */
export const PORTS: Port[] = [
  {
    level: "A1",
    name: { ar: "ميناء الشمس", en: "Sun Harbour", de: "Sonnenhafen" },
    rule: "sein · bin / bist / ist / sind / seid",
    letters: [
      {
        gap: "Ich … am Hafen.",
        answer: "bin",
        wrong: ["ist", "sind"],
        meaning: { ar: "أنا في الميناء.", en: "I am at the harbour." },
      },
      { gap: "Wo … du?", answer: "bist", wrong: ["bin", "seid"], meaning: { ar: "أين أنت؟", en: "Where are you?" } },
      {
        gap: "Wir … bereit.",
        answer: "sind",
        wrong: ["seid", "ist"],
        meaning: { ar: "نحن جاهزون.", en: "We are ready." },
      },
      {
        gap: "Ihr … zu früh.",
        answer: "seid",
        wrong: ["sind", "bist"],
        meaning: { ar: "أنتم هنا مبكرًا جدًا.", en: "You are all too early." },
      },
      {
        gap: "Das Paket … schwer.",
        answer: "ist",
        wrong: ["sind", "bin"],
        meaning: { ar: "الطرد ثقيل.", en: "The parcel is heavy." },
      },
      {
        gap: "Die Briefe … hier.",
        answer: "sind",
        wrong: ["ist", "seid"],
        meaning: { ar: "الخطابات هنا.", en: "The letters are here." },
      },
    ],
  },
  {
    level: "A1",
    name: { ar: "سوق السحاب", en: "Cloud Market", de: "Wolkenmarkt" },
    rule: "Akkusativ · der → einen / die → eine / das → ein",
    letters: [
      {
        gap: "Ich kaufe … Apfel.",
        answer: "einen",
        wrong: ["ein", "eine"],
        meaning: { ar: "أشتري تفاحة.", en: "I buy an apple." },
      },
      {
        gap: "Wir brauchen … Karte.",
        answer: "eine",
        wrong: ["ein", "einen"],
        meaning: { ar: "نحتاج إلى خريطة.", en: "We need a map." },
      },
      {
        gap: "Er sucht … Hotel.",
        answer: "ein",
        wrong: ["eine", "einen"],
        meaning: { ar: "يبحث عن فندق.", en: "He is looking for a hotel." },
      },
      {
        gap: "Sie bestellt … Tee.",
        answer: "einen",
        wrong: ["eine", "ein"],
        meaning: { ar: "تطلب شايًا.", en: "She orders a tea." },
      },
      {
        gap: "Ich nehme … Tasche.",
        answer: "eine",
        wrong: ["einen", "ein"],
        meaning: { ar: "سآخذ حقيبة.", en: "I will take a bag." },
      },
      {
        gap: "Kaufst du … Brot?",
        answer: "ein",
        wrong: ["eine", "einen"],
        meaning: { ar: "هل تشتري رغيف خبز؟", en: "Are you buying a loaf of bread?" },
      },
    ],
  },
  {
    level: "A2",
    name: { ar: "طاحونة الرياح", en: "Windmill", de: "Windmühle" },
    rule: "Dativ · mit / bei / von / aus / zu / nach",
    letters: [
      {
        gap: "Ich fahre mit … Zug.",
        answer: "dem",
        wrong: ["den", "der"],
        meaning: { ar: "أسافر بالقطار.", en: "I travel by train." },
      },
      {
        gap: "Sie wohnt bei … Tante.",
        answer: "ihrer",
        wrong: ["ihre", "ihrem"],
        meaning: { ar: "تسكن عند عمتها.", en: "She lives with her aunt." },
      },
      {
        gap: "Wir kommen aus … Stadt.",
        answer: "der",
        wrong: ["die", "dem"],
        meaning: { ar: "نحن قادمون من المدينة.", en: "We come from the city." },
      },
      {
        gap: "Das ist ein Brief von … Bruder.",
        answer: "meinem",
        wrong: ["meinen", "mein"],
        meaning: { ar: "هذه رسالة من أخي.", en: "This is a letter from my brother." },
      },
      {
        gap: "Nach … Essen fliegen wir.",
        answer: "dem",
        wrong: ["das", "den"],
        meaning: { ar: "سنطير بعد الأكل.", en: "We fly after the meal." },
      },
      {
        gap: "Ich gehe zu … Freunden.",
        answer: "meinen",
        wrong: ["meinem", "meine"],
        meaning: { ar: "أنا ذاهب إلى أصدقائي.", en: "I am going to see my friends." },
      },
    ],
  },
  {
    level: "A2",
    name: { ar: "جزيرة الغروب", en: "Afterglow", de: "Abendrot" },
    rule: "Perfekt · haben / sein + Partizip II",
    letters: [
      {
        gap: "Wir … gestern gelandet.",
        answer: "sind",
        wrong: ["haben", "seid"],
        meaning: { ar: "هبطنا أمس.", en: "We landed yesterday." },
      },
      {
        gap: "Du … den Brief gelesen.",
        answer: "hast",
        wrong: ["bist", "hat"],
        meaning: { ar: "قرأت الرسالة.", en: "You read the letter." },
      },
      {
        gap: "Ich … spät aufgestanden.",
        answer: "bin",
        wrong: ["habe", "ist"],
        meaning: { ar: "استيقظت متأخرًا.", en: "I got up late." },
      },
      {
        gap: "Ihr … gut geschlafen.",
        answer: "habt",
        wrong: ["seid", "haben"],
        meaning: { ar: "نمتم جيدًا.", en: "You all slept well." },
      },
      {
        gap: "Der Zug … schon abgefahren.",
        answer: "ist",
        wrong: ["hat", "sind"],
        meaning: { ar: "غادر القطار بالفعل.", en: "The train has already left." },
      },
      {
        gap: "Mia … den Schlüssel gefunden.",
        answer: "hat",
        wrong: ["ist", "haben"],
        meaning: { ar: "وجدت ميا المفتاح.", en: "Mia found the key." },
      },
    ],
  },
  {
    level: "B1",
    name: { ar: "مرصد القمر", en: "Moon Observatory", de: "Mondwarte" },
    rule: "Nebensatz · weil / dass / obwohl / wenn → … Verb",
    letters: [
      {
        gap: "Wir warten, weil ….",
        answer: "es regnet",
        wrong: ["regnet es", "es regnen"],
        meaning: { ar: "ننتظر لأنها تمطر.", en: "We wait because it is raining." },
      },
      {
        gap: "Ich hoffe, dass ….",
        answer: "du kommst",
        wrong: ["kommst du", "du kommen"],
        meaning: { ar: "آمل أن تأتي.", en: "I hope you come." },
      },
      {
        gap: "Sie fliegt, obwohl ….",
        answer: "es stürmt",
        wrong: ["stürmt es", "es stürmen"],
        meaning: { ar: "تطير رغم العاصفة.", en: "She flies despite the storm." },
      },
      {
        gap: "Sag mir, wann ….",
        answer: "er ankommt",
        wrong: ["kommt er an", "er kommt an"],
        meaning: { ar: "أخبرني متى يصل.", en: "Tell me when he arrives." },
      },
      {
        gap: "Ruf an, wenn ….",
        answer: "du Zeit hast",
        wrong: ["hast du Zeit", "du hast Zeit"],
        meaning: { ar: "اتصل عندما يكون لديك وقت.", en: "Call when you have time." },
      },
      {
        gap: "Ich weiß, dass ….",
        answer: "sie müde ist",
        wrong: ["ist sie müde", "sie ist müde"],
        meaning: { ar: "أعرف أنها متعبة.", en: "I know she is tired." },
      },
    ],
  },
  {
    level: "B2",
    name: { ar: "بوابة النجوم", en: "Star Gate", de: "Sternentor" },
    rule: "Konjunktiv II · hätte / wäre / würde + Infinitiv",
    letters: [
      {
        gap: "Wenn ich Zeit …, käme ich mit.",
        answer: "hätte",
        wrong: ["habe", "hatte"],
        meaning: { ar: "لو كان لدي وقت لرافقتكم.", en: "If I had time, I would join you." },
      },
      {
        gap: "Wir … gern länger geblieben.",
        answer: "wären",
        wrong: ["hätten", "würden"],
        meaning: { ar: "كنا نود البقاء مدة أطول.", en: "We would have liked to stay longer." },
      },
      {
        gap: "Ohne dich … ich es nie geschafft.",
        answer: "hätte",
        wrong: ["wäre", "würde"],
        meaning: { ar: "لولاك لما نجحت.", en: "Without you I would never have managed it." },
      },
      {
        gap: "An deiner Stelle … ich warten.",
        answer: "würde",
        wrong: ["wäre", "hätte"],
        meaning: { ar: "لو كنت مكانك لانتظرت.", en: "In your place I would wait." },
      },
      {
        gap: "Wenn wir früher gestartet …, hätten wir es geschafft.",
        answer: "wären",
        wrong: ["hätten", "würden"],
        meaning: { ar: "لو انطلقنا أبكر لنجحنا.", en: "Had we left earlier, we would have made it." },
      },
      {
        gap: "Fast … ich den Zug verpasst.",
        answer: "hätte",
        wrong: ["wäre", "würde"],
        meaning: { ar: "كدت أن أفوّت القطار.", en: "I almost missed the train." },
      },
    ],
  },
];
