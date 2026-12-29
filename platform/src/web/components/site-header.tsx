import { Globe, Menu, UserCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LANGUAGE_NAMES, LANGUAGES } from "../../shared/languages";
import { localizedPath, useLanguage, useTexts } from "../lib/language";
import { buttonClass } from "./button";

const LINKS = ["/#features", "/#tour", "/#levels", "/#packages", "/test/", "/aussprache/", "/shop/", "/contact"];
const TEXTS = {
  ar: {
    links: ["المميزات", "جولة", "المستويات", "الباقات", "اختبار المستوى", "النطق مجانًا", "كتب PDF", "تواصل"],
    login: "دخول الطلاب",
    trial: "جرّب مجانًا",
  },
  en: {
    links: ["Features", "Tour", "Levels", "Pricing", "Placement test", "Free pronunciation", "PDF books", "Contact"],
    login: "Student login",
    trial: "Try for free",
  },
  de: {
    links: [
      "Vorteile",
      "Rundgang",
      "Niveaus",
      "Preise",
      "Einstufungstest",
      "Aussprache gratis",
      "PDF-Bücher",
      "Kontakt",
    ],
    login: "Login",
    trial: "Gratis testen",
  },
};
const ICON_BUTTON =
  "cursor-pointer items-center justify-center rounded-[10px] bg-soft focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#8fb4ff] max-[901px]:min-h-11 max-[901px]:min-w-11";

function LanguageMenu() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return (
    <div ref={menu} id="langsw" className="relative">
      <button
        type="button"
        aria-label={`${language.toUpperCase()} – Language`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`flex gap-1.5 px-2.5 py-2 text-sm font-semibold max-[351px]:px-[7px] ${ICON_BUTTON}`}
      >
        <Globe aria-hidden className="size-[22px]" />
        <span>{language.toUpperCase()}</span>
      </button>
      {open && (
        <ul className="absolute end-0 top-11 min-w-[150px] rounded-xl border border-line bg-white p-1.5 shadow-menu">
          {LANGUAGES.map((option) => (
            <li key={option}>
              <button
                type="button"
                lang={option}
                data-l={option}
                aria-current={option === language}
                onClick={() => {
                  setLanguage(option);
                  setOpen(false);
                }}
                className="block w-full cursor-pointer rounded-lg px-3 py-2 text-start font-medium hover:bg-soft aria-[current=true]:bg-soft max-[901px]:min-h-11"
              >
                {LANGUAGE_NAMES[option]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** `at` is the address of the page, for the link that leads to it. */
export function SiteHeader({ at = "" }: { at?: string }) {
  const texts = useTexts(TEXTS);
  const { preferred } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/88 backdrop-blur-md backdrop-saturate-140">
      <div className="mx-auto flex h-[70px] max-w-[1200px] items-center gap-3.5 px-[22px] max-[351px]:gap-2 max-[351px]:px-3 min-[1180px]:max-[1501px]:ltr:gap-2">
        <a
          href="/"
          aria-label="dabei Deutsch"
          className="flex min-w-32 flex-[0_1_190px] items-center max-[901px]:min-h-11 max-[351px]:min-w-[104px]"
        >
          <img
            src="/assets/logo.svg"
            alt="dabei Deutsch"
            width="190"
            height="42"
            className="block h-[42px] max-w-full object-contain"
          />
        </a>
        <nav
          id="mainnav"
          className={`ms-3 gap-0.5 min-[1180px]:max-[1501px]:ltr:ms-1 min-[1180px]:max-[1501px]:ltr:gap-0 max-[1141px]:absolute max-[1141px]:inset-x-0 max-[1141px]:top-[70px] max-[1141px]:m-0 max-[1141px]:flex-col max-[1141px]:border-b max-[1141px]:border-line max-[1141px]:bg-white max-[1141px]:px-[18px] max-[1141px]:pt-2.5 max-[1141px]:pb-4 ${open ? "flex" : "flex max-[1141px]:hidden"}`}
        >
          {LINKS.map((href, index) => (
            <a
              key={href}
              href={localizedPath(href, preferred)}
              aria-current={at.startsWith(href) ? "page" : undefined}
              className="rounded-[9px] px-2.5 py-2 text-[15px] font-medium whitespace-nowrap text-muted hover:bg-soft hover:text-ink aria-[current=page]:bg-soft aria-[current=page]:text-ink min-[1180px]:max-[1501px]:ltr:px-1.5 min-[1180px]:max-[1501px]:ltr:text-sm"
            >
              {texts.links[index]}
            </a>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2 max-[351px]:gap-1.5">
          <LanguageMenu />
          <a href="/app/" aria-label={texts.login} className={buttonClass({ variant: "soft", size: "small" })}>
            <UserCheck aria-hidden className="size-[19px]" />
            <span className="max-[641px]:hidden">{texts.login}</span>
          </a>
          <a
            href="/test/"
            className={buttonClass({ variant: "gold", size: "small", className: "max-[1141px]:hidden" })}
          >
            {texts.trial}
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={`hidden p-2 max-[1141px]:flex ${ICON_BUTTON}`}
          >
            <Menu aria-hidden className="size-[22px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
