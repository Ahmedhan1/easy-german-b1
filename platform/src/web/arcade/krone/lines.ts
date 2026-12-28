import type { Language } from "../../../shared/languages";

/** A German sentence and what it means. */
type Line = Record<Language, string>;

/** The word and the example of a place. The place in the list is the number of the recording. */
export const LESSONS: { word: Line; example: Line }[] = [
  {
    word: {
      de: "die Burg",
      ar: "القلعة",
      en: "castle",
    },
    example: {
      de: "Die Burg schützt das Dorf.",
      ar: "القلعة تحمي القرية.",
      en: "The castle protects the village.",
    },
  },
  {
    word: {
      de: "der Baum",
      ar: "الشجرة",
      en: "tree",
    },
    example: {
      de: "Der Baum wächst am Weg.",
      ar: "الشجرة تنمو بجانب الطريق.",
      en: "The tree grows by the path.",
    },
  },
  {
    word: {
      de: "der Stein",
      ar: "الحجر",
      en: "stone",
    },
    example: {
      de: "Ich brauche einen Stein.",
      ar: "أحتاج حجرًا.",
      en: "I need a stone.",
    },
  },
  {
    word: {
      de: "das Feuer",
      ar: "النار",
      en: "fire",
    },
    example: {
      de: "Das Feuer wärmt uns.",
      ar: "النار تدفئنا.",
      en: "The fire keeps us warm.",
    },
  },
  {
    word: {
      de: "das Wasser",
      ar: "الماء",
      en: "water",
    },
    example: {
      de: "Das Wasser ist klar.",
      ar: "الماء صافٍ.",
      en: "The water is clear.",
    },
  },
  {
    word: {
      de: "das Holz",
      ar: "الخشب",
      en: "wood",
    },
    example: {
      de: "Wir sammeln Holz.",
      ar: "نجمع الخشب.",
      en: "We collect wood.",
    },
  },
  {
    word: {
      de: "das Schwert",
      ar: "السيف",
      en: "sword",
    },
    example: {
      de: "Mein Schwert ist scharf.",
      ar: "سيفي حاد.",
      en: "My sword is sharp.",
    },
  },
  {
    word: {
      de: "der Drache",
      ar: "التنين",
      en: "dragon",
    },
    example: {
      de: "Ich fliege auf einem Drachen.",
      ar: "أطير على ظهر تنين.",
      en: "I ride a dragon.",
    },
  },
  {
    word: {
      de: "der Bauernhof",
      ar: "المزرعة",
      en: "farm",
    },
    example: {
      de: "Hier ist unser Bauernhof.",
      ar: "هنا مزرعتنا.",
      en: "Here is our farm.",
    },
  },
  {
    word: {
      de: "der Turm",
      ar: "البرج",
      en: "tower",
    },
    example: {
      de: "Der Turm steht am Tor.",
      ar: "البرج عند البوابة.",
      en: "The tower stands at the gate.",
    },
  },
  {
    word: {
      de: "die Mauer",
      ar: "السور",
      en: "wall",
    },
    example: {
      de: "Die Mauer ist hoch.",
      ar: "السور مرتفع.",
      en: "The wall is high.",
    },
  },
  {
    word: {
      de: "die Schmiede",
      ar: "الحدادة",
      en: "forge",
    },
    example: {
      de: "In der Schmiede ist es heiß.",
      ar: "الجو حار في ورشة الحدادة.",
      en: "It is hot in the forge.",
    },
  },
  {
    word: {
      de: "das Sägewerk",
      ar: "المنشرة",
      en: "sawmill",
    },
    example: {
      de: "Wir bringen Holz zum Sägewerk.",
      ar: "نأخذ الخشب للمنشرة.",
      en: "We take wood to the sawmill.",
    },
  },
  {
    word: {
      de: "der Steinbruch",
      ar: "المحجر",
      en: "quarry",
    },
    example: {
      de: "Im Steinbruch arbeiten drei Leute.",
      ar: "يعمل في المحجر ثلاثة أشخاص.",
      en: "Three people work in the quarry.",
    },
  },
  {
    word: {
      de: "die Karte",
      ar: "الخريطة",
      en: "map",
    },
    example: {
      de: "Lina zeigt mir die Karte.",
      ar: "لينا تريني الخريطة.",
      en: "Lina shows me the map.",
    },
  },
  {
    word: {
      de: "der Ritter",
      ar: "الفارس",
      en: "knight",
    },
    example: {
      de: "Der Ritter bewacht die Burg.",
      ar: "الفارس يحرس القلعة.",
      en: "The knight guards the castle.",
    },
  },
  {
    word: {
      de: "die Reise",
      ar: "الرحلة",
      en: "journey",
    },
    example: {
      de: "Unsere Reise beginnt hier.",
      ar: "رحلتنا تبدأ هنا.",
      en: "Our journey starts here.",
    },
  },
  {
    word: {
      de: "der Flügel",
      ar: "الجناح",
      en: "wing",
    },
    example: {
      de: "Der Drache breitet seine Flügel aus.",
      ar: "يفرد التنين جناحيه.",
      en: "The dragon spreads its wings.",
    },
  },
  {
    word: {
      de: "das Dorf",
      ar: "القرية",
      en: "village",
    },
    example: {
      de: "Wir bauen das Dorf wieder auf.",
      ar: "نعيد بناء القرية.",
      en: "We rebuild the village.",
    },
  },
  {
    word: {
      de: "die Schmiede",
      ar: "الحدادة",
      en: "forge",
    },
    example: {
      de: "Das Feuer brennt in der Schmiede.",
      ar: "النار مشتعلة في ورشة الحدادة.",
      en: "The fire burns in the forge.",
    },
  },
  {
    word: {
      de: "das Eis",
      ar: "الجليد",
      en: "ice",
    },
    example: {
      de: "Unter dem Eis schläft ein Drache.",
      ar: "ينام تنين تحت الجليد.",
      en: "A dragon sleeps beneath the ice.",
    },
  },
  {
    word: {
      de: "der Hafen",
      ar: "المرفأ",
      en: "harbour",
    },
    example: {
      de: "Am Hafen verkaufen wir Fisch.",
      ar: "نبيع السمك عند المرفأ.",
      en: "We sell fish at the harbour.",
    },
  },
];
/** The dragon asks for these in the saga, one after the other. */
export const ORDERS: Line[] = [
  {
    de: "Hol Holz im Westen.",
    ar: "اجمع الخشب من بوابة الغرب.",
    en: "Gather timber at the western gate.",
  },
  {
    de: "Baue einen Bauernhof.",
    ar: "ابنِ مزرعة لإطعام النازحين.",
    en: "Build a farm to feed the refugees.",
  },
  {
    de: "Verkaufe drei Säcke Getreide.",
    ar: "بِع ٣ أكياس حبوب لتجهيز القافلة.",
    en: "Sell three sacks of grain to fund our caravan.",
  },
  {
    de: "Baue einen Hafen am Fluss.",
    ar: "ابنِ مرفأ عند الجسر الغربي.",
    en: "Build a harbour on the western bridge.",
  },
  {
    de: "Befreie den Wald von den Räubern.",
    ar: "حرر الغابة من قطّاع الطريق.",
    en: "Free the forest from bandits.",
  },
  {
    de: "Baue das Dorf wieder auf.",
    ar: "أعد بناء القرية لتجد بيضة تنين الغابة.",
    en: "Rebuild the village to find the forest egg.",
  },
  {
    de: "Reite auf dem grünen Drachen.",
    ar: "اركب التنين الأخضر.",
    en: "Ride the green dragon.",
  },
  {
    de: "Verteidige deine Burg.",
    ar: "احمِ قلعتك من الغزاة. ابنِ أبراجًا قبل الغارة.",
    en: "Defend your keep. Build towers before calling a raid.",
  },
  {
    de: "Erobere die Festung im Osten.",
    ar: "استردّ حصن الشرق من حراس الرماد.",
    en: "Take the eastern fort from the Ash Guard.",
  },
  {
    de: "Entzünde das Feuer der Schmiede.",
    ar: "أعد بناء حصن الشرق لإشعال نار الحدادة.",
    en: "Rebuild the eastern fort to relight the forge.",
  },
  {
    de: "Befreie die Eisstadt im Norden.",
    ar: "حرر مدينة الجليد في الشمال.",
    en: "Free the ice city in the north.",
  },
  {
    de: "Wecke den Eisdrachen.",
    ar: "أعِد بناء مدينة الجليد وأيقظ تنينها.",
    en: "Restore the ice city and awaken its dragon.",
  },
  {
    de: "Verbinde alle vier Städte.",
    ar: "طوّر المرفأ والممالك الثلاث للمستوى التاني لتوحيد طرق التجارة.",
    en: "Upgrade the port and all three realms to tier two to unite the trade routes.",
  },
];
/** Heard during a siege. Each is answered by doing it; nothing is lost when it is not. */
export const CALLS = { attack: 0, climb: 1, land: 2 };
export const CALL_LINES: Line[] = [
  {
    de: "Greif an!",
    ar: "هاجم",
    en: "Attack",
  },
  {
    de: "Steig auf!",
    ar: "ارتفع بالتنين",
    en: "Climb",
  },
  {
    de: "Lande jetzt!",
    ar: "اهبط الآن",
    en: "Land now",
  },
];
/** The orders in the duel with Voltar. Directions: 0 left, 1 right, 2 up, 3 down. */
export const CRIES: (Line & { path: number[] })[] = [
  {
    de: "Flieg nach links!",
    ar: "طير شمال",
    en: "Fly left",
    path: [0],
  },
  {
    de: "Weich nach rechts aus!",
    ar: "انحرف يمين",
    en: "Dodge right",
    path: [1],
  },
  {
    de: "Steig höher!",
    ar: "اطلع فوق",
    en: "Climb higher",
    path: [2],
  },
  {
    de: "Tauch nach unten!",
    ar: "انزل تحت",
    en: "Dive down",
    path: [3],
  },
  {
    de: "Links, dann nach oben!",
    ar: "شمال ثم فوق",
    en: "Left then up",
    path: [0, 2],
  },
  {
    de: "Rechts, dann nach unten!",
    ar: "يمين ثم تحت",
    en: "Right then down",
    path: [1, 3],
  },
  {
    de: "Nach oben, dann nach rechts!",
    ar: "فوق ثم يمين",
    en: "Up then right",
    path: [2, 1],
  },
  {
    de: "Nach unten, dann nach links!",
    ar: "تحت ثم شمال",
    en: "Down then left",
    path: [3, 0],
  },
];
/** Six for each island. */
export const JOURNEYS: Line[] = [
  {
    de: "Lande auf der grünen Insel.",
    ar: "اهبط على الجزيرة الخضراء.",
    en: "Land on the green island.",
  },
  {
    de: "Baue zwei Häuser.",
    ar: "ابنِ منزلين.",
    en: "Build two houses.",
  },
  {
    de: "Lege einen Garten neben einem Haus an.",
    ar: "ازرع بستانًا ملاصقًا لمنزل.",
    en: "Plant a garden beside a house.",
  },
  {
    de: "Flieg zuerst nach Westen, dann nach Norden und zuletzt nach Osten.",
    ar: "حلّق للغرب ثم الشمال ثم الشرق.",
    en: "Fly west, north, then east.",
  },
  {
    de: "Baue eine Mühle neben dem Garten.",
    ar: "ابنِ طاحونة بجوار البستان.",
    en: "Put a mill beside the garden.",
  },
  {
    de: "Verbinde die Mühle und den Markt mit einer Straße.",
    ar: "صِل الطاحونة بالسوق بطريق.",
    en: "Connect the mill to a market by road.",
  },
  {
    de: "Lande an der Küste aus Asche.",
    ar: "اهبط على ساحل الرماد.",
    en: "Land on Ash Coast.",
  },
  {
    de: "Errichte zwei Türme.",
    ar: "شيّد برجين.",
    en: "Raise two towers.",
  },
  {
    de: "Baue einen Leuchtturm neben einem Turm.",
    ar: "ابنِ منارة بجوار برج.",
    en: "Place a beacon beside a tower.",
  },
  {
    de: "Flieg nach Osten, dann nach Westen und schließlich nach Norden.",
    ar: "حلّق للشرق ثم الغرب ثم الشمال.",
    en: "Fly east, west, then north.",
  },
  {
    de: "Baue einen Markt neben einem Haus.",
    ar: "ابنِ سوقًا بجوار منزل.",
    en: "Build a market beside a house.",
  },
  {
    de: "Verbinde den Turm und den Markt mit einer Straße.",
    ar: "صِل البرج بالسوق بطريق.",
    en: "Link a tower and the market by road.",
  },
  {
    de: "Lande auf der Kristallinsel.",
    ar: "اهبط على جزيرة البلّور.",
    en: "Land on Crystal Island.",
  },
  {
    de: "Baue drei Brunnen.",
    ar: "ابنِ ثلاث نوافير.",
    en: "Build three fountains.",
  },
  {
    de: "Baue einen Turm neben einem Brunnen.",
    ar: "ابنِ برجًا بجانب نافورة.",
    en: "Build a tower next to a fountain.",
  },
  {
    de: "Flieg nach Norden, nach Osten und dann nach Westen.",
    ar: "حلّق للشمال ثم الشرق ثم الغرب.",
    en: "Fly north, east, then west.",
  },
  {
    de: "Baue ein Haus neben dem Leuchtturm.",
    ar: "ابنِ منزلًا ملاصقًا للمنارة.",
    en: "Place a house beside a beacon.",
  },
  {
    de: "Verbinde den Brunnen und das Haus mit einer Straße.",
    ar: "صِل النافورة بالمنزل بطريق.",
    en: "Connect a fountain and a house by road.",
  },
  {
    de: "Lande auf der Insel der Händler.",
    ar: "اهبط على جزيرة التجّار.",
    en: "Land on the traders’ island.",
  },
  {
    de: "Baue zwei Märkte.",
    ar: "ابنِ سوقين.",
    en: "Build two markets.",
  },
  {
    de: "Baue einen Brunnen neben einem Markt.",
    ar: "ابنِ نافورة بجانب سوق.",
    en: "Build a fountain beside a market.",
  },
  {
    de: "Flieg nach Westen, nach Osten und zuletzt nach Norden.",
    ar: "حلّق للغرب ثم الشرق ثم الشمال.",
    en: "Fly west, east, then north.",
  },
  {
    de: "Lege einen Garten neben dem Leuchtturm an.",
    ar: "ازرع بستانًا بجوار منارة.",
    en: "Plant a garden by the beacon.",
  },
  {
    de: "Verbinde den Markt und den Leuchtturm mit einer Straße.",
    ar: "صِل السوق بالمنارة بطريق.",
    en: "Connect a market to the beacon by road.",
  },
];

/** The recordings are numbered through all lists (10_platform/tools/arcade_voices.py). */
const ORDERS_FROM = LESSONS.length;
const CALLS_FROM = ORDERS_FROM + ORDERS.length;
const CRIES_FROM = CALLS_FROM + CALL_LINES.length;
const JOURNEYS_FROM = CRIES_FROM + CRIES.length;
export const recordingOf = {
  lesson: (index: number) => index,
  order: (index: number) => ORDERS_FROM + index,
  call: (index: number) => CALLS_FROM + index,
  cry: (index: number) => CRIES_FROM + index,
  journey: (index: number) => JOURNEYS_FROM + index,
};
/** What Lina, Bruno and Astra say. */
export const ERRAND_LINES = ["Bring mir Holz und Stein.", "Wir brauchen Feuer und Wasser.", "Finde alle vier Tore."];
