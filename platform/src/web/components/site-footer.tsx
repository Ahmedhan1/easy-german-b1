import type { ReactNode } from "react";
import { localizedPath, useLanguage, useTexts } from "../lib/language";
import { type Phone, useSiteConfig } from "../lib/site-config";
import { questionText, whatsappLink } from "../lib/whatsapp";

const TEXTS = {
  ar: {
    tagline: "تعلّم ألماني مع ترينرز يتابعونك حتى تصل.",
    platform: "المنصة",
    learn: "تعلّم مجانًا",
    sales: "المبيعات والاشتراك",
    trainer: "الترينر",
    support: "الدعم الفني",
    help: "مساعدة",
    follow: "تابعنا",
    contact: "تواصل",
    privacy: "الخصوصية",
    rights: "كل الحقوق محفوظة",
    platformLinks: ["المميزات", "الباقات", "اختبار المستوى", "النطق مجانًا", "كتب PDF", "المستويات"],
    learnLinks: [
      "قواعد الألماني",
      "امتحانات جوته",
      "نص جديد كل يوم",
      "أسئلة وأجوبة",
      "مقارنة الكورسات",
      "ألماني أونلاين في مصر",
      "السعودية والإمارات",
      "عن المنصة",
    ],
  },
  en: {
    tagline: "Learn German with trainers who follow you – until you make it.",
    platform: "Platform",
    learn: "Learn for free",
    sales: "Sales & subscriptions",
    trainer: "Trainer",
    support: "Technical support",
    help: "Help",
    follow: "Follow us",
    contact: "Contact",
    privacy: "Privacy",
    rights: "All rights reserved",
    platformLinks: ["Features", "Pricing", "Placement test", "Free pronunciation", "PDF books", "Levels"],
    learnLinks: [
      "German grammar",
      "Goethe exams",
      "A new text every day",
      "Questions and answers",
      "Courses compared",
      "Online in Egypt",
      "Saudi Arabia and UAE",
      "About us",
    ],
  },
  de: {
    tagline: "Deutsch lernen mit Trainern, die dich begleiten – bis du es schaffst.",
    platform: "Plattform",
    learn: "Kostenlos lernen",
    sales: "Vertrieb & Buchung",
    trainer: "Trainer",
    support: "Technischer Support",
    help: "Hilfe",
    follow: "Folge uns",
    contact: "Kontakt",
    privacy: "Datenschutz",
    rights: "Alle Rechte vorbehalten",
    platformLinks: ["Vorteile", "Preise", "Einstufungstest", "Aussprache gratis", "PDF-Bücher", "Niveaus"],
    learnLinks: [
      "Grammatik",
      "Goethe-Prüfungen",
      "Jeden Tag ein Text",
      "Fragen und Antworten",
      "Kurse im Vergleich",
      "Online in Ägypten",
      "Saudi-Arabien und VAE",
      "Über uns",
    ],
  },
};
const PLATFORM_LINKS = ["/#features", "/#packages", "/test/", "/aussprache/", "/shop/", "/#levels"];
const COURSE_LINKS = [
  ["/courses/a1/", "Deutsch A1"],
  ["/courses/a2/", "Deutsch A2"],
  ["/courses/b1/", "Deutsch B1"],
  ["/courses/b2/", "Deutsch B2"],
  ["/courses/c1/", "Deutsch C1"],
  ["/german-for-kids/", "Deutsch für Kinder"],
  ["/goethe-telc/", "Goethe · telc · ÖSD"],
  ["/german-for-work/", "Ziel Deutschland"],
  ["/train-to-hire/", "Train to Hire · Call Center"],
] as const;
const LEARN_LINKS = [
  "/grammar/",
  "/exam/",
  "/magazin/",
  "/guide/german-questions/",
  "/guide/german-courses-for-arabic-speakers/",
  "/german-online-egypt/",
  "/german-online-gulf/",
  "/about/",
];
/** Only links to these sites are shown, whatever the settings contain. */
const SOCIAL = [
  ["facebook", "Facebook", /^https:\/\/(www\.|m\.)?(facebook|fb)\.com\//],
  ["instagram", "Instagram", /^https:\/\/(www\.)?instagram\.com\//],
  ["tiktok", "TikTok", /^https:\/\/(www\.)?tiktok\.com\/@/],
  ["youtube", "YouTube", /^https:\/\/(www\.)?youtube\.com\//],
] as const;
const LINK = "block py-[3px] hover:text-white";

const Heading = ({ children }: { children: ReactNode }) => (
  <p className="mb-3 text-[15px] font-bold text-white not-first:mt-3.5">{children}</p>
);

function Phones({ phones, message }: { phones: Phone[] | undefined; message: string }) {
  return phones?.map(({ number, whatsapp }) => (
    <a
      key={number}
      href={whatsapp ? whatsappLink(number, message) : `tel:${number}`}
      target="_blank"
      rel="noopener"
      dir="ltr"
      className="block py-[3px] font-latin hover:text-white max-[900px]:flex max-[900px]:min-h-11 max-[900px]:items-center rtl:text-end"
    >
      {number}
    </a>
  ));
}

const WhatsAppMark = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className="size-[30px] max-[640px]:size-6"
  >
    <path d="m3 21 1.65-3.8a9 9 0 1 1 3.4 2.9z" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

export function SiteFooter() {
  const texts = useTexts(TEXTS);
  const { language, localize } = useLanguage();
  const { config } = useSiteConfig();
  if (!config) return null;
  const { phones = {}, links = {} } = config;
  const message = questionText(localize(config.wa_ask), language);
  const social = SOCIAL.filter(([key, , allowed]) => allowed.test(links[key] ?? ""));
  const sales = phones.sales?.find((phone) => phone.whatsapp) ?? phones.sales?.[0];
  const list = (paths: readonly string[], labels: readonly string[]) =>
    paths.map((path, index) => (
      <a key={path} href={localizedPath(path, language)} className={LINK}>
        {labels[index]}
      </a>
    ));
  return (
    <>
      <footer className="bg-footer pt-14 pb-7 text-[14.5px] text-on-footer">
        <div className="mx-auto max-w-[1200px] px-[22px]">
          <div className="grid grid-cols-[1.5fr_repeat(4,1fr)] gap-7 max-[800px]:grid-cols-2">
            <div>
              <img src="/assets/logo-dark.svg" alt="dabei Deutsch" className="mb-3 h-10" />
              <p className="my-4">{texts.tagline}</p>
            </div>
            <div>
              <Heading>{texts.platform}</Heading>
              {list(PLATFORM_LINKS, texts.platformLinks)}
              {list(
                COURSE_LINKS.map(([path]) => path),
                COURSE_LINKS.map(([, label]) => label),
              )}
            </div>
            <div>
              <Heading>{texts.learn}</Heading>
              {list(LEARN_LINKS, texts.learnLinks)}
            </div>
            <div>
              <Heading>{texts.sales}</Heading>
              <Phones phones={phones.sales} message={message} />
              <Heading>{texts.trainer}</Heading>
              <Phones phones={phones.trainer} message={message} />
            </div>
            <div>
              <Heading>{texts.support}</Heading>
              <Phones phones={phones.support} message={message} />
              <Heading>{texts.help}</Heading>
              <a href="/contact" className={LINK}>
                {texts.contact}
              </a>
              <a href="/privacy" className={LINK}>
                {texts.privacy}
              </a>
              {social.length > 0 && <Heading>{texts.follow}</Heading>}
              {social.map(([key, name]) => (
                <a key={key} href={links[key]} target="_blank" rel="noopener me" className={`font-latin ${LINK}`}>
                  {name}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-between gap-2.5 border-t border-white/8 pt-5">
            <span suppressHydrationWarning>
              © {new Date().getFullYear()} dabei Deutsch · {texts.rights}
            </span>
            <span dir="ltr" className="font-latin">
              Ich bin dabei.
            </span>
          </div>
        </div>
      </footer>
      {sales && (
        <a
          href={whatsappLink(sales.number, message)}
          target="_blank"
          rel="noopener"
          aria-label="WhatsApp"
          className="fixed end-5 bottom-5 z-60 grid size-[58px] place-items-center rounded-full bg-whatsapp text-white shadow-fab max-[640px]:end-3.5 max-[640px]:bottom-3.5 max-[640px]:size-[46px] max-[640px]:in-[body:has(input:focus)]:hidden"
        >
          <WhatsAppMark />
        </a>
      )}
    </>
  );
}
