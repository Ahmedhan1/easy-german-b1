import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Film,
  HeartHandshake,
  Layers,
  ListChecks,
  type LucideIcon,
  MapPin,
  Mic,
  Plane,
  Star,
  Target,
  UserCheck,
  Users,
} from "lucide-react";
import { buttonClass } from "../../components/button";
import { PhoneCards } from "../../components/phone-cards";
import { SectionHead } from "../../components/section-head";
import { localizedPath, useLanguage, useTexts } from "../../lib/language";
import { useSiteConfig } from "../../lib/site-config";
import { COURSE_LEVELS } from "./packages";
import { HOME_TEXTS } from "./texts";

const wrap = "mx-auto max-w-[1200px] px-[22px]";
const threeColumns = "grid grid-cols-3 gap-5 max-[1020px]:grid-cols-2 max-[640px]:grid-cols-1";
const card = "block min-w-0 rounded-[18px] border border-[#e1e6ef] bg-white p-[26px]";
/** The flat gold button of the home page. */
export const goldButton = (className = "") =>
  buttonClass({ variant: "gold", className: `shadow-[0_3px_0_#c98f00]! ${className}` });

const IconBox = ({ icon: Icon, colour = "bg-gold-soft text-[#8a5e00]" }: { icon: LucideIcon; colour?: string }) => (
  <div className={`mb-4 grid size-[50px] place-items-center rounded-[14px] ${colour}`}>
    <Icon aria-hidden className="size-[26px]" />
  </div>
);
const CardText = ({ title, text }: { title: string; text: string }) => (
  <>
    <h3 className="mb-1.5 text-[19px]/[1.25] font-bold text-balance">{title}</h3>
    <p className="text-[15.5px]/[1.65] text-muted">{text}</p>
  </>
);
const lift = "transition hover:-translate-y-[3px] hover:shadow-menu";

const FEATURE_ICONS: LucideIcon[] = [
  Film,
  BookOpen,
  Bot,
  UserCheck,
  Users,
  Mic,
  ListChecks,
  Target,
  Award,
  Layers,
  BriefcaseBusiness,
  Plane,
];
export function Features() {
  const texts = useTexts(HOME_TEXTS);
  return (
    <section id="features" className="py-24">
      <div className={wrap}>
        <SectionHead {...texts.features} />
        <div className={threeColumns}>
          {texts.featureList.map((feature, index) => (
            <div key={feature.title} className={`${card} ${lift}`}>
              <IconBox icon={FEATURE_ICONS[index] ?? Star} />
              <CardText {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const LEVEL_COLOURS = [
  "bg-[linear-gradient(160deg,#2f7a27,#0e3909)]",
  "bg-[linear-gradient(160deg,#2160a8,#0b2545)]",
  "bg-[linear-gradient(160deg,#6a44a6,#2e1a4d)]",
  "bg-[linear-gradient(160deg,#a63232,#3e0d10)]",
  "border-[1.5px] border-dashed border-white/25 bg-[repeating-linear-gradient(135deg,#2a3350_0_12px,#252d47_12px_24px)]",
];
/** Books of each level; C1 has its lessons on the platform only. */
const BOOKS = [5, 6, 7, 5, 0];
export function Levels() {
  const texts = useTexts(HOME_TEXTS);
  const { language } = useLanguage();
  return (
    <section id="levels" className="py-24">
      <div className={wrap}>
        <SectionHead {...texts.levels} />
        <div className="grid grid-cols-5 gap-3.5 max-[1020px]:grid-cols-2 max-[560px]:grid-cols-1">
          {texts.levelList.map(({ name, text }, index) => (
            <a
              key={name}
              href={localizedPath(`/courses/${COURSE_LEVELS[index]?.toLowerCase()}/`, language)}
              className={`flex min-h-[230px] flex-col rounded-[20px] p-[22px] text-white ${LEVEL_COLOURS[index]}`}
            >
              <span className="mb-2 font-latin text-[46px]/none font-black">{COURSE_LEVELS[index]}</span>
              <b>{name}</b>
              <p className="mt-2 mb-auto text-[14.5px] opacity-88">{text}</p>
              <small className="mt-3 text-[14.45px] font-semibold opacity-85">
                {BOOKS[index] ? `${BOOKS[index]} ${texts.books} · ${texts.more} →` : `${texts.availableNow} →`}
              </small>
            </a>
          ))}
        </div>
        <ol className="mt-14 grid grid-cols-4 gap-5 max-[1020px]:grid-cols-2 max-[640px]:grid-cols-1">
          {texts.steps.map(({ title, text }, index) => (
            <li key={title}>
              <span
                aria-hidden
                className="mb-3.5 grid size-11 place-items-center rounded-[14px] bg-navy font-latin text-[19px] font-extrabold text-gold"
              >
                {index + 1}
              </span>
              <h3 className="mb-[0.5em] text-[19px]/[1.25] font-bold">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function KidsCourse() {
  const { kids: texts } = useTexts(HOME_TEXTS);
  const { language } = useLanguage();
  return (
    <section id="kids" className="pb-24">
      <div className={wrap}>
        <div
          id="kidsBox"
          className="flex flex-wrap items-center gap-[26px] rounded-[20px] border border-line bg-[linear-gradient(135deg,#e8f4ff,#fff8e1)] p-[26px] shadow-card"
        >
          <div className="min-w-[min(260px,100%)] flex-[1_1_260px]">
            <h2 className="mb-[0.5em] text-[clamp(28px,3.4vw,42px)]/[1.25] font-bold text-balance">{texts.title}</h2>
            <p className="mb-[1em] max-w-[720px] text-[18.5px] text-muted">{texts.text}</p>
            <div className="flex flex-wrap gap-2.5">
              <a href="/account/?as=parent#register" className={goldButton()}>
                {texts.account}
              </a>
              <a href={localizedPath("/german-for-kids/", language)} className={buttonClass({ variant: "soft" })}>
                {texts.course}
              </a>
            </div>
          </div>
          <div dir="ltr" className="flex gap-3.5">
            {[1, 2].map((part) => (
              <img
                key={part}
                src={`/learn/img/books/kids-a${part}.webp`}
                alt={`Deutsch für Kinder ${part}`}
                width="150"
                height="212"
                loading="lazy"
                className="h-auto min-w-0 flex-[0_1_150px] rounded-[10px] shadow-menu"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const GOALS: [LucideIcon, string][] = [
  [BriefcaseBusiness, "/german-for-work/"],
  [Target, "/goethe-telc/"],
  [HeartHandshake, "/courses/a1/"],
  [MapPin, "/german-online-egypt/"],
  [Star, "/german-for-kids/"],
];
export function ForWhom() {
  const texts = useTexts(HOME_TEXTS);
  const { language } = useLanguage();
  return (
    <section id="who" className="bg-soft py-24">
      <div className={wrap}>
        <SectionHead {...texts.who} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
          {GOALS.map(([icon, path], index) => (
            <a key={path} href={localizedPath(path, language)} className={`${card} ${lift}`}>
              <IconBox icon={icon} />
              {texts.whoList[index] && <CardText {...texts.whoList[index]} />}
              <span className="text-sm font-bold text-danger">
                {texts.more} <ArrowRight aria-hidden className="inline size-[22px] rtl:-scale-x-100" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JobsAndTravel() {
  const { localize } = useLanguage();
  const { config } = useSiteConfig();
  const sections = [
    [BriefcaseBusiness, config?.jobs],
    [Plane, config?.travel],
  ] as const;
  return (
    <section id="extra" className="py-24">
      <div className={`${wrap} grid grid-cols-2 gap-5 max-[640px]:grid-cols-1`}>
        {sections.map(
          ([icon, content], index) =>
            content && (
              <div key={localize(content.title)} className={`${card} ${lift}`}>
                <IconBox icon={icon} colour={index ? "bg-[#eef0ff] text-[#4b3fb5]" : undefined} />
                <CardText title={localize(content.title)} text={localize(content.text)} />
              </div>
            ),
        )}
      </div>
    </section>
  );
}

export function Voices() {
  const texts = useTexts(HOME_TEXTS);
  const { localize } = useLanguage();
  const voices = useSiteConfig().config?.testimonials;
  if (!voices?.length) return null;
  return (
    <section id="voices" className="pb-24">
      <div className={wrap}>
        <SectionHead title={texts.voices} />
        <div className={threeColumns}>
          {voices.map(({ name, text, meta }) => (
            <figure key={name + localize(text)} className={card}>
              <blockquote className="mb-[1em]">“{localize(text)}”</blockquote>
              <figcaption>
                <b>{name}</b> <span className="text-muted">{localize(meta)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  const { faq: texts } = useTexts(HOME_TEXTS);
  const { localize } = useLanguage();
  const { config } = useSiteConfig();
  return (
    <section id="faq" className="pb-24">
      <div className="mx-auto max-w-[860px] px-[22px]">
        <SectionHead {...texts} />
        <div id="faqList">
          {config?.faqs?.map(({ q, a }) => (
            <details
              key={localize(q)}
              className="group mb-2.5 rounded-[14px] border border-line bg-white px-[22px] py-[18px]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold max-[900px]:min-h-11">
                {localize(q)}
                <span aria-hidden className="text-[22px]/none text-muted">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">–</span>
                </span>
              </summary>
              <p className="mt-2.5 text-muted">{localize(a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const GUIDES = [
  "/guide/german-level-for-germany/",
  "/guide/how-long-to-learn-german/",
  "/german-for-nursing/",
  "/ausbildung-germany/",
  "/german-family-reunion/",
  "/learn-german-from-zero/",
  "/grammar/",
  "/exam/",
  "/guide/german-questions/",
];
export function Guides() {
  const texts = useTexts(HOME_TEXTS);
  const { language } = useLanguage();
  return (
    <section id="guides" className="pb-24">
      <div className={wrap}>
        <SectionHead title={texts.guides} />
        <div className={threeColumns}>
          {GUIDES.map((path, index) => (
            <a key={path} href={localizedPath(path, language)} className={`${card} font-semibold shadow-card`}>
              {texts.guideList[index]}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { contact: texts } = useTexts(HOME_TEXTS);
  return (
    <section
      id="contact"
      className="bg-deep bg-[radial-gradient(600px_300px_at_90%_0,rgb(242_183_5/0.15),transparent_60%)] py-24 text-white"
    >
      <div className={wrap}>
        <SectionHead dark title={texts.title} lead={texts.lead} />
        <PhoneCards dark />
        <div className="mt-[30px] text-center">
          <a href="/contact" className={goldButton()}>
            {texts.button}
          </a>
        </div>
      </div>
    </section>
  );
}
