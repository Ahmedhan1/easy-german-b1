import { ChevronLeft, ChevronRight, Lock, Star } from "lucide-react";
import { useState } from "react";
import { AppButton, AppCard, appButton, CardTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import type { LevelNote } from "./lessons";

const TEXTS = {
  ar: {
    level: "هذا المستوى غير متاح في اشتراكك",
    opens: (levels: string) => `اشتراكك يفتح ${levels}. لفتح هذا المستوى اختر باقة تشمله.`,
    trial: "أنت في التجربة المجانية",
    sample:
      "مفتوح لك جزء تجريبي من A1: قاعدتان من قواعد اللغة، وقليل من القراءة والاستماع والكتابة، ٣ فيديوهات وكتاب A1.1. باقي A1 ظاهر لك مغلق 🔒، وهو وكل المستويات الثانية تُفتح بالاشتراك.",
    none: "هذا يُفتح في التجربة المجانية أو بعد الاشتراك.",
    work: "ألمانية المهن والأوسبيلدونج جزء من الباقات المدفوعة.",
    packages: "شاهد الباقات",
    start: "ابدأ التجربة المجانية",
    locked: "مغلق – يُفتح بالاشتراك",
    subscribe: "اشترك وافتح الكل",
    waiting: (n: number) => `دروس أخرى في A1 تنتظرك: ${n}`,
  },
  en: {
    level: "This level is not in your plan",
    opens: (levels: string) => `Your plan opens ${levels}. Choose a package that includes this level to open it.`,
    trial: "You are on the free trial",
    sample:
      "A small taste of A1 is open for you: 2 grammar rules, some reading, listening and writing, 3 videos and book A1.1. The rest of A1 is shown locked 🔒; it and all other levels open with a subscription.",
    none: "This opens with the free trial or a subscription.",
    work: "German for jobs and Ausbildung is part of the paid packages.",
    packages: "See packages",
    start: "Start the free trial",
    locked: "Locked – opens with a subscription",
    subscribe: "Subscribe to open everything",
    waiting: (n: number) => `+${n} more A1 lessons are waiting`,
  },
  de: {
    level: "Dieses Niveau ist nicht in deinem Paket",
    opens: (levels: string) => `Dein Paket öffnet ${levels}. Wähle ein Paket mit diesem Niveau, um es zu öffnen.`,
    trial: "Du testest gerade kostenlos",
    sample:
      "Für dich ist eine kleine A1-Kostprobe offen: 2 Grammatikregeln, etwas Lesen, Hören und Schreiben, 3 Videos und Buch A1.1. Der Rest von A1 ist gesperrt sichtbar 🔒 und öffnet sich wie alle anderen Niveaus mit einem Abo.",
    none: "Das öffnet sich mit dem kostenlosen Test oder einem Abo.",
    work: "Deutsch für Beruf und Ausbildung gehört zu den bezahlten Paketen.",
    packages: "Pakete ansehen",
    start: "Kostenlos testen",
    locked: "Gesperrt – öffnet sich mit einem Abo",
    subscribe: "Abo abschließen und alles öffnen",
    waiting: (n: number) => `+${n} weitere A1-Lektionen warten`,
  },
};

const ToShop = ({ look, children }: { look: "gold" | "soft"; children: string }) => (
  <a href="#shop" data-go="shop" className={appButton(look)}>
    {children}
  </a>
);

/** Why a level or a section is not (completely) open, and the way to open it. */
export function LevelNoteCard({ note }: { note: LevelNote }) {
  const { language } = useLanguage();
  const texts = useTexts(TEXTS);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  if (note.kind === "sample")
    return (
      <AppCard className="mb-3.5 border border-dashed border-gold bg-[#fffbea]">
        <b className="flex items-center gap-1.5">
          <Star aria-hidden className="size-4 flex-none" /> {texts.trial}
        </b>
        <p className="mt-1.5 mb-2 text-[14px] text-muted">{texts.sample}</p>
        <ToShop look="gold">{texts.packages}</ToShop>
      </AppCard>
    );
  const mayTry = note.kind === "none" || (note.kind === "work" && note.mayTry);
  const why = {
    level: note.kind === "level" ? texts.opens(note.open.join(", ")) : "",
    trial: texts.sample,
    none: texts.none,
    work: texts.work,
  }[note.kind];
  async function startTrial() {
    setBusy(true);
    const result = await post("/api/me/trial", {}, language);
    if (result.ok) return location.reload();
    setBusy(false);
    setProblem(result.error || "✗");
  }
  return (
    <AppCard className="lockc mb-3.5 border-2 border-gold bg-[#fffbea]">
      <CardTitle>
        <Lock aria-hidden className="size-4 flex-none" /> {texts.level}
      </CardTitle>
      <p className="text-muted">{why}</p>
      <div className="flex flex-wrap gap-2">
        {mayTry && (
          <AppButton variant="gold" data-trialstart="" disabled={busy} onClick={() => void startTrial()}>
            {texts.start}
          </AppButton>
        )}
        <ToShop look={mayTry ? "soft" : "gold"}>{texts.packages}</ToShop>
      </div>
      {problem && (
        <p role="alert" className="mb-0 font-semibold text-danger">
          {problem}
        </p>
      )}
    </AppCard>
  );
}

/** What a trial does not see: the titles of the other lessons, closed, and the way to open them. */
export function LockedTitles({ titles }: { titles: string[] }) {
  const texts = useTexts(TEXTS);
  const Arrow = useLanguage().language === "ar" ? ChevronLeft : ChevronRight;
  return (
    <AppCard className="paycard mt-3.5 border-2 border-gold bg-linear-to-b from-white to-[#fffbea]">
      <div className="plg flex max-h-40 flex-wrap gap-2 overflow-hidden mask-b-from-55%">
        {titles.slice(0, 12).map((title) => (
          <a
            key={title}
            href="#shop"
            data-go="shop"
            aria-label={texts.locked}
            title={texts.locked}
            className={`paylock border-dashed ${appButton("soft")}`}
          >
            <Lock aria-hidden className="size-3.5 flex-none" />
            <span aria-hidden className="plt pointer-events-none blur-[3.5px] select-none">
              {title}
            </span>
          </a>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <b>{texts.waiting(titles.length)}</b>
        <span className="text-[14px] text-muted">{texts.locked}</span>
        <a href="#shop" data-go="shop" className={`btn ${appButton("gold")}`}>
          {texts.subscribe} <Arrow aria-hidden className="size-4 flex-none" />
        </a>
      </div>
    </AppCard>
  );
}
