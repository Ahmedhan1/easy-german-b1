import type { Language } from "../../../shared/languages";

interface KurierTexts {
  title: string;
  intro: string;
  back: string;
  play: string;
  locked: string;
  words: string;
  listen: string;
  start: string;
  how: string;
  rules: string[];
  score: string;
  hearts: string;
  pause: string;
  resume: string;
  quit: string;
  sound: string;
  music: string;
  translation: string;
  right: string;
  wrong: string;
  delivered: string;
  failed: string;
  tryAgain: string;
  retry: string;
  map: string;
  nextDistrict: string;
  accuracy: string;
  bestCombo: string;
  bottles: string;
  review: string;
  stars: string;
  left: string;
  ready: string;
  noMistakes: string;
  garage: string;
  garageText: string;
  buy: string;
  use: string;
  inUse: string;
  total: string;
  forPlans: string;
  forPlansText: string;
  newBest: string;
}

export const KURIER_TEXTS: Record<Language, KurierTexts> = {
  ar: {
    title: "كيتس كورير",
    intro: "أوصل الطرد إلى الباب الصحيح: der أزرق، die أحمر، das أخضر.",
    back: "الألعاب",
    play: "العب",
    locked: "مغلق: أنهِ الحي السابق أولًا",
    words: "كلمات الحي",
    listen: "اسمع",
    start: "لنبدأ",
    how: "كيف تلعب؟",
    rules: [
      "اسحب أو اضغط يمينًا ويسارًا، أو اضغط der / die / das في الأسفل.",
      "اختر المسار ذا اللون الصحيح قبل أن تصل إلى الباب.",
      "اجمع زجاجات الاسترجاع (Pfand) وابتعد عن الأقماع.",
    ],
    score: "النقط",
    hearts: "القلوب",
    pause: "إيقاف",
    resume: "أكمل",
    quit: "خروج للخريطة",
    sound: "الصوت",
    music: "الموسيقى",
    translation: "الترجمة",
    right: "صحيح!",
    wrong: "الصح:",
    delivered: "الحي اتوصّل!",
    failed: "تلفت الطرود",
    tryAgain: "انتهت القلوب. حاول مرة أخرى، والكلمات تبقى معك.",
    retry: "حاول مرة أخرى",
    map: "الخريطة",
    nextDistrict: "الحي التالي",
    accuracy: "الدقة",
    bestCombo: "أحسن كومبو",
    bottles: "زجاجات",
    review: "راجع هذه الكلمات",
    stars: "نجوم",
    left: "باقي",
    ready: "استعد…",
    noMistakes: "بلا أي خطأ! أحسنت.",
    garage: "الجراج",
    garageText: "اشتري لون جديد للعجلة بالإزايز.",
    buy: "اشتري",
    use: "استخدم",
    inUse: "مستخدمة",
    total: "إزايزك",
    forPlans: "الألعاب متاحة للمشتركين.",
    forPlansText: "اشترك في باقة فيها الألعاب وابدأ اللعب فورًا.",
    newBest: "رقم قياسي جديد!",
  },
  en: {
    title: "Kiez Courier",
    intro: "Deliver each parcel to the right door: der blue, die red, das green.",
    back: "Games",
    play: "Play",
    locked: "Locked: deliver the district before",
    words: "Words of the district",
    listen: "Listen",
    start: "Let's go",
    how: "How to play",
    rules: [
      "Swipe or tap left and right, or tap der / die / das below.",
      "Ride to the door with the right colour before you reach it.",
      "Collect deposit bottles (Pfand) and avoid the cones.",
    ],
    score: "Score",
    hearts: "Hearts",
    pause: "Pause",
    resume: "Resume",
    quit: "Back to the map",
    sound: "Sound",
    music: "Music",
    translation: "Translation",
    right: "Right!",
    wrong: "Correct:",
    delivered: "District delivered!",
    failed: "Parcels damaged",
    tryAgain: "No hearts left. Try again – the words stay with you.",
    retry: "Try again",
    map: "Map",
    nextDistrict: "Next district",
    accuracy: "Accuracy",
    bestCombo: "Best combo",
    bottles: "Bottles",
    review: "Review these words",
    stars: "stars",
    left: "left",
    ready: "Get ready…",
    noMistakes: "Not a single mistake. Well done!",
    garage: "Garage",
    garageText: "Buy a new colour for your bike with bottles.",
    buy: "Buy",
    use: "Use",
    inUse: "In use",
    total: "Your bottles",
    forPlans: "The games are for subscribers.",
    forPlansText: "Choose a package with games and start playing at once.",
    newBest: "New best score!",
  },
  de: {
    title: "Kiez-Kurier",
    intro: "Bring jedes Paket zur richtigen Tür: der blau, die rot, das grün.",
    back: "Spiele",
    play: "Spielen",
    locked: "Gesperrt: liefere erst den Kiez davor",
    words: "Wörter im Kiez",
    listen: "Anhören",
    start: "Los geht's",
    how: "So geht's",
    rules: [
      "Wische oder tippe links und rechts, oder tippe unten auf der / die / das.",
      "Fahr zur Tür mit der richtigen Farbe, bevor du sie erreichst.",
      "Sammle Pfandflaschen und weiche den Hütchen aus.",
    ],
    score: "Punkte",
    hearts: "Herzen",
    pause: "Pause",
    resume: "Weiter",
    quit: "Zur Karte",
    sound: "Ton",
    music: "Musik",
    translation: "Übersetzung",
    right: "Richtig!",
    wrong: "Richtig wäre:",
    delivered: "Kiez beliefert!",
    failed: "Pakete kaputt",
    tryAgain: "Keine Herzen mehr. Nochmal – die Wörter bleiben dir.",
    retry: "Nochmal",
    map: "Karte",
    nextDistrict: "Nächster Kiez",
    accuracy: "Treffer",
    bestCombo: "Beste Combo",
    bottles: "Flaschen",
    review: "Diese Wörter wiederholen",
    stars: "Sterne",
    left: "übrig",
    ready: "Achtung…",
    noMistakes: "Kein einziger Fehler. Super!",
    garage: "Garage",
    garageText: "Kauf eine neue Farbe für dein Rad – mit Pfandflaschen.",
    buy: "Kaufen",
    use: "Nehmen",
    inUse: "Aktiv",
    total: "Deine Flaschen",
    forPlans: "Die Spiele sind für alle mit Abo.",
    forPlansText: "Wähl ein Paket mit Spielen und spiel sofort los.",
    newBest: "Neuer Rekord!",
  },
};
