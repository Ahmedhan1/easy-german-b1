import type { GameId } from "./server-types";
import type { Translated } from "./story";

/** The stories, played on this page. */
export const STORIES: { id: GameId; title: Translated; text: Translated; skill: Translated }[] = [
  {
    id: "last60",
    title: { ar: "آخر 60 ثانية", en: "The Last 60 Seconds", de: "Die letzten 60 Sekunden" },
    text: {
      ar: "لغز في محطة قطار ليلًا. اسمع واقرأ وقرّر قبل أن ينتهي الوقت.",
      en: "A mystery at a night-time station. Listen, read and decide before time runs out.",
      de: "Ein Rätsel im nächtlichen Bahnhof. Hör zu, lies und entscheide, bevor die Zeit abläuft.",
    },
    skill: { ar: "الاستماع واتخاذ القرار", en: "Listening & decisions", de: "Hören und entscheiden" },
  },
  {
    id: "lieordie",
    title: { ar: "كذب أم صدق؟", en: "Lie or Die", de: "Lüge oder Wahrheit" },
    text: {
      ar: "7 قضايا و35 مرحلة: ابحث عن الأدلة بالضوء، واستجوب الشهود، واكشف من يكذب ومن أخطأ.",
      en: "7 cases, 35 stages: search for evidence with a torch, question witnesses and find out who lies and who is just wrong.",
      de: "7 Fälle, 35 Etappen: Such Beweise mit der Taschenlampe, befrag Zeugen und finde heraus, wer lügt und wer sich nur irrt.",
    },
    skill: { ar: "تحليل الشهادات", en: "Evaluating testimony", de: "Aussagen prüfen" },
  },
  {
    id: "germanlife",
    title: { ar: "ابنِ حياتك في ألمانيا", en: "Build Your German Life", de: "Dein Leben in Deutschland" },
    text: {
      ar: "35 حلقة: سكن وعمل وأوراق رسمية، وكل قرار بالألمانية يغيّر قصتك.",
      en: "Flat, job, paperwork – real decisions in German.",
      de: "Wohnung, Job, Behörden – echte Entscheidungen auf Deutsch.",
    },
    skill: { ar: "محادثات الحياة اليومية", en: "Everyday conversations", de: "Alltagsgespräche" },
  },
];
export const FIRST_CHAPTER = { id: "c1", title: { ar: "آخر قطار", en: "The Last Train", de: "Der letzte Zug" } };

/** The action games have pages of their own. */
export const ACTION_GAMES: { address: string; picture: string; name: string; text: Translated; skill: Translated }[] = [
  {
    address: "/arcade/krone/",
    picture: "/arcade/art/krone.webp",
    name: "Drachenreich",
    text: {
      ar: "عالم مفتوح: ابنِ مملكتك، وحلّق على تنينك، ونفّذ المهام بالألمانية.",
      en: "An open world: build your realm, fly your dragon and follow orders in German.",
      de: "Offene Welt: Baue dein Reich, flieg auf deinem Drachen und erfülle Aufträge auf Deutsch.",
    },
    skill: { ar: "70 جملة مسموعة", en: "70 spoken lines", de: "70 gesprochene Sätze" },
  },
  {
    address: "/arcade/drache/",
    picture: "/arcade/art/drache.webp",
    name: "Drachenflug",
    text: {
      ar: "18 مهمة طيران: اسمع النداء واختر البوابة الصحيحة قبل العاصفة.",
      en: "18 flight missions: hear the call and pick the right gate before the storm.",
      de: "18 Flugmissionen: Hör den Ruf und wähle das richtige Tor vor dem Sturm.",
    },
    skill: { ar: "الاستماع والقواعد", en: "Listening and grammar", de: "Hören und Grammatik" },
  },
  {
    address: "/arcade/kurier/",
    picture: "/arcade/art/kurier.webp",
    name: "Kiez-Kurier",
    text: {
      ar: "قُد الدراجة في شوارع برلين وأوصل كل طرد إلى باب der أو die أو das.",
      en: "Ride through Berlin and deliver every parcel to the der, die or das door.",
      de: "Fahr durch Berlin und bring jedes Paket zur Tür der, die oder das.",
    },
    skill: { ar: "6 أحياء · 72 كلمة", en: "6 districts · 72 words", de: "6 Viertel · 72 Wörter" },
  },
  {
    address: "/arcade/sternpost/",
    picture: "/arcade/sternpost/sky.webp",
    name: "Sternpost",
    text: {
      ar: "قُد المنطاد بين النجوم، واختر الكلمة التي تكمل الجملة الألمانية.",
      en: "Steer the airship through the stars and pick the word that completes the German sentence.",
      de: "Steuere das Luftschiff durch die Sterne und wähle das Wort, das den Satz ergänzt.",
    },
    skill: { ar: "قواعد A1 إلى B2", en: "Grammar A1 to B2", de: "Grammatik A1 bis B2" },
  },
];
