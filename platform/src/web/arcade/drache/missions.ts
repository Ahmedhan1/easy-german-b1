export interface Mission {
  call: string;
  answer: string;
  ar: string;
  en: string;
  wrong?: string[];
}
/** The calls of the three realms. The place in the list is the number of the recording (10_platform/tools/arcade_voices.py). */
export const MISSIONS: Mission[][] = [
  [
    {
      call: "Finde den Mond.",
      answer: "☾",
      ar: "القمر",
      en: "moon",
    },
    {
      call: "Finde die Sonne.",
      answer: "☀",
      ar: "الشمس",
      en: "sun",
    },
    {
      call: "Finde den Stern.",
      answer: "★",
      ar: "النجمة",
      en: "star",
    },
    {
      call: "Finde das Herz.",
      answer: "♥",
      ar: "القلب",
      en: "heart",
    },
    {
      call: "Finde den Blitz.",
      answer: "ϟ",
      ar: "البرق",
      en: "lightning",
    },
    {
      call: "Finde die Blume.",
      answer: "✿",
      ar: "الزهرة",
      en: "flower",
    },
    {
      call: "Finde die Schneeflocke.",
      answer: "❄",
      ar: "ندفة الثلج",
      en: "snowflake",
    },
    {
      call: "Finde die Krone.",
      answer: "♛",
      ar: "التاج",
      en: "crown",
    },
  ],
  [
    {
      call: "Ich habe Durst.",
      answer: "Wasser",
      ar: "أنا عطشان",
      en: "I'm thirsty",
    },
    {
      call: "Ich friere.",
      answer: "Jacke",
      ar: "أشعر بالبرد",
      en: "I'm cold",
    },
    {
      call: "Ich will lesen.",
      answer: "Buch",
      ar: "أريد القراءة",
      en: "I want to read",
    },
    {
      call: "Ich will schreiben.",
      answer: "Stift",
      ar: "أريد الكتابة",
      en: "I want to write",
    },
    {
      call: "Ich habe Hunger.",
      answer: "Brot",
      ar: "أنا جائع",
      en: "I'm hungry",
    },
    {
      call: "Ich möchte schlafen.",
      answer: "Bett",
      ar: "أريد النوم",
      en: "I want to sleep",
    },
    {
      call: "Es regnet.",
      answer: "Schirm",
      ar: "تمطر",
      en: "It's raining",
    },
    {
      call: "Ich muss bezahlen.",
      answer: "Geld",
      ar: "عليّ الدفع",
      en: "I need to pay",
    },
  ],
  [
    {
      call: "Ich sehe … Drachen.",
      answer: "einen",
      ar: "أرى تنينًا",
      en: "I see a dragon",
      wrong: ["eine", "ein"],
    },
    {
      call: "Wir fliegen mit … Wind.",
      answer: "dem",
      ar: "نطير مع الريح",
      en: "We fly with the wind",
      wrong: ["den", "der"],
    },
    {
      call: "Du … schneller als ich.",
      answer: "bist",
      ar: "أنت أسرع مني",
      en: "You're faster than me",
      wrong: ["bin", "sind"],
    },
    {
      call: "Er sucht … Insel.",
      answer: "eine",
      ar: "يبحث عن جزيرة",
      en: "He's looking for an island",
      wrong: ["ein", "einen"],
    },
    {
      call: "Ich helfe … Kind.",
      answer: "dem",
      ar: "أساعد الطفل",
      en: "I help the child",
      wrong: ["das", "den"],
    },
    {
      call: "Wir … gewonnen.",
      answer: "haben",
      ar: "لقد فزنا",
      en: "We won",
      wrong: ["sind", "hat"],
    },
    {
      call: "Sie … nach Hause geflogen.",
      answer: "ist",
      ar: "طارت إلى المنزل",
      en: "She flew home",
      wrong: ["hat", "warst"],
    },
    {
      call: "Ich fliege, weil ich … .",
      answer: "frei bin",
      ar: "أطير لأنني حر",
      en: "I fly because I'm free",
      wrong: ["bin frei", "frei bist"],
    },
  ],
];
