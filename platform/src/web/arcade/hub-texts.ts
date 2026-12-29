import type { Language } from "../../shared/languages";
import type { SessionTexts } from "./session";

interface HubTexts extends SessionTexts {
  title: string;
  intro: string;
  skip: string;
  back: string;
  closed: string;
  closedText: string;
  stories: string;
  actionGames: string;
  staff: string;
  staffOff: string;
  staffOnly: string;
  staffAll: string;
  sessions: string;
  mission: string;
  missionText: (n: number, goal: number) => string;
  missionGo: string;
  plan: string;
  trial: string;
  trialText: string;
  trialGo: string;
  trialOn: (time: string) => string;
  trialUsed: string;
  forSubscribers: string;
  plans: string;
  expired: string;
  soon: string;
  play: string;
  goOn: string;
  again: string;
  done: string;
  more60: string;
  starMail: string;
  error: string;
  retry: string;
}

export const HUB_TEXTS: Record<Language, HubTexts> = {
  ar: {
    title: "ألعاب بالألماني",
    intro: "تتعلّم الألمانية وأنت تلعب، ومكانك محفوظ دائمًا.",
    skip: "إلى المحتوى",
    back: "المنصة",
    closed: "الألعاب غير متاحة بعد.",
    closedText: "ستُفتح قريبًا للمشتركين.",
    stories: "قصص تفاعلية",
    actionGames: "ألعاب حركة",
    staff: "معاينة الفريق",
    staffOff: "الألعاب مغلقة للطلاب حاليًا. تراها لأنك من الفريق. يمكنك فتحها من لوحة الإدارة ← نصوص وإعدادات الموقع.",
    staffOnly: "الألعاب مفتوحة للفريق فقط، ولا يراها الطلاب بعد.",
    staffAll: "الألعاب مفتوحة للمشتركين. هذا عرض الفريق.",
    sessions: "جلسات اليوم",
    mission: "مهمة اليوم",
    missionText: (n, goal) => `${n} من ${goal} أنشطة تعلّم`,
    missionGo: "أكمل مهمة اليوم",
    missionFirst: "أنهِ مهمة التعلّم اليومية أولًا، ثم تُفتح الألعاب.",
    plan: "باقتك",
    trial: "جرّب مجانًا 24 ساعة",
    trialText: "العب الفصل الأول من «آخر 60 ثانية» مجانًا لمدة 24 ساعة.",
    trialGo: "ابدأ التجربة",
    trialOn: (time) => `التجربة جارية – بقي ${time}`,
    trialUsed: "استُخدمت التجربة المجانية من قبل.",
    forSubscribers: "الألعاب متاحة للمشتركين.",
    plans: "شاهد الباقات",
    expired: "اشتراكك انتهى. جدّده لتعود إلى الألعاب.",
    limit: "انتهت جلسات اليوم. عد غدًا!",
    soon: "قريبًا",
    play: "العب",
    goOn: "أكمل من مكانك",
    again: "العب مرة أخرى",
    done: "تم اللعب",
    more60: "الفصول 2–35",
    starMail: "بريد النجوم · ٦ رحلات وتحدي يومي",
    uses: (left, daily) => `ستستخدم جلسة واحدة (بقي ${left} من ${daily} اليوم). هل نبدأ؟`,
    yes: "ابدأ",
    no: "لا",
    error: "حدثت مشكلة، حاول مرة أخرى.",
    retry: "حاول مرة أخرى",
  },
  en: {
    title: "Games in German",
    intro: "Interactive stories: learn German while you play. Every session saves your place.",
    skip: "Skip to the content",
    back: "Platform",
    closed: "The arcade is not open yet.",
    closedText: "It opens for subscribers soon.",
    stories: "Interactive stories",
    actionGames: "Action games",
    staff: "Team preview",
    staffOff:
      "The arcade is closed to students right now. You see it because you are staff. Open it in the admin area → Site texts and settings.",
    staffOnly: "The arcade is open to staff only; students cannot see it yet.",
    staffAll: "The arcade is open to subscribers. This is the staff view (no session limits).",
    sessions: "Sessions today",
    mission: "Today's mission",
    missionText: (n, goal) => `${n} of ${goal} learning activities`,
    missionGo: "Finish today's mission",
    missionFirst: "Finish today's learning mission first, then the games open.",
    plan: "Your plan",
    trial: "Try it free for 24 hours",
    trialText: "Play chapter 1 of «The Last 60 Seconds» once, for 24 hours.",
    trialGo: "Start the trial",
    trialOn: (time) => `Trial running – ${time} left`,
    trialUsed: "The free trial has already been used.",
    forSubscribers: "The games are for subscribers.",
    plans: "See plans",
    expired: "Your subscription has ended. Renew to play again.",
    limit: "No sessions left today. Come back tomorrow!",
    soon: "Coming soon",
    play: "Play",
    goOn: "Continue",
    again: "Play again",
    done: "Played",
    more60: "Chapters 2–35",
    starMail: "Star mail · 6 flights and a daily challenge",
    uses: (left, daily) => `This uses one session (${left} of ${daily} left today). Start?`,
    yes: "Start",
    no: "Not now",
    error: "Something went wrong, please try again.",
    retry: "Try again",
  },
  de: {
    title: "Spiele auf Deutsch",
    intro: "Interaktive Geschichten: Deutsch lernen beim Spielen. Jede Sitzung speichert deinen Stand.",
    skip: "Zum Inhalt",
    back: "Plattform",
    closed: "Die Arcade ist noch nicht geöffnet.",
    closedText: "Bald für alle mit Abo.",
    stories: "Interaktive Geschichten",
    actionGames: "Actionspiele",
    staff: "Team-Vorschau",
    staffOff:
      "Die Arcade ist für Lernende gerade geschlossen. Du siehst sie, weil du zum Team gehörst. Öffnen: Verwaltung → Texte und Einstellungen.",
    staffOnly: "Die Arcade ist nur für das Team offen; Lernende sehen sie noch nicht.",
    staffAll: "Die Arcade ist für alle mit Abo offen. Das ist die Team-Ansicht (ohne Sitzungslimit).",
    sessions: "Sitzungen heute",
    mission: "Heutige Mission",
    missionText: (n, goal) => `${n} von ${goal} Lernaktivitäten`,
    missionGo: "Mission erledigen",
    missionFirst: "Erledige zuerst deine heutige Lernmission, dann sind die Spiele offen.",
    plan: "Dein Paket",
    trial: "24 Stunden gratis testen",
    trialText: "Spiele Kapitel 1 von «Die letzten 60 Sekunden» einmal, 24 Stunden lang.",
    trialGo: "Test starten",
    trialOn: (time) => `Test läuft – noch ${time}`,
    trialUsed: "Der Gratis-Test wurde schon genutzt.",
    forSubscribers: "Die Spiele sind Teil des Abos.",
    plans: "Pakete ansehen",
    expired: "Dein Abo ist abgelaufen. Verlängere, um weiterzuspielen.",
    limit: "Für heute keine Sitzungen mehr. Bis morgen!",
    soon: "Bald",
    play: "Spielen",
    goOn: "Weiterspielen",
    again: "Nochmal",
    done: "Gespielt",
    more60: "Kapitel 2–35",
    starMail: "6 Flüge und eine Tagesmission",
    uses: (left, daily) => `Das kostet eine Sitzung (noch ${left} von ${daily} heute). Starten?`,
    yes: "Los",
    no: "Später",
    error: "Etwas ist schiefgelaufen, bitte nochmal.",
    retry: "Nochmal versuchen",
  },
};
