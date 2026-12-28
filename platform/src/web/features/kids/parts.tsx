import { Volume2 } from "lucide-react";
import { type ComponentProps, type ReactNode, useEffect, useRef } from "react";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import type { Place } from "../lessons/parts";
import { type KidsWord, meaningOf, type StepName, type Unit } from "./kids";
import { KIDS_TEXTS } from "./texts";

/** What every step of a unit gets. */
export interface StepProps {
  unit: Unit;
  keeper: LessonKeeper;
  /** The step is done with this score. */
  onScore: (score: number) => void;
  /** The line under the step. */
  onMessage: (message: ReactNode) => void;
}

export const FOCUS =
  "focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#7dbbf5] focus-visible:outline-solid";
export const HEADING = "m-0 font-kid leading-[1.25] font-extrabold tracking-normal text-kid-ink";

const LOOKS = {
  sun: "border-0 bg-kid-sun text-[#2b2000] shadow-[0_5px_0_var(--color-kid-sunset)] active:shadow-[0_1px_0_var(--color-kid-sunset)]",
  blue: "border-0 bg-kid-blue text-white shadow-[0_5px_0_var(--color-kid-navy)] active:shadow-[0_1px_0_var(--color-kid-navy)]",
  light:
    "border-2 border-solid border-kid-line bg-white text-kid-ink shadow-[0_5px_0_var(--color-kid-line)] active:shadow-[0_1px_0_var(--color-kid-line)]",
};
const SIZES = {
  big: "min-h-[54px] rounded-[18px] px-6 py-2 text-[19px]",
  small: "min-h-[46px] rounded-[14px] px-4 py-1 text-[16px]",
};
interface ButtonLook {
  look?: keyof typeof LOOKS;
  size?: keyof typeof SIZES;
}
export const kidButton = ({ look = "sun", size = "big" }: ButtonLook = {}) =>
  `inline-flex cursor-pointer items-center justify-center gap-2.5 font-kid leading-normal font-extrabold no-underline transition-[transform,box-shadow] duration-75 active:translate-y-1 motion-reduce:transition-none ${FOCUS} ${LOOKS[look]} ${SIZES[size]}`;

/** `to` opens another place of the app. */
export const KidButton = ({
  look,
  size,
  to,
  ...props
}: ButtonLook & { to?: Place } & Omit<ComponentProps<"button">, "className">) => (
  <button
    type="button"
    {...props}
    data-lgo={to && JSON.stringify(to)}
    className={kidButton({ ...(look && { look }), ...(size && { size }) })}
  />
);

export const ListenButton = ({ onClick, look = "sun" }: ButtonLook & { onClick: () => void }) => {
  const texts = useTexts(KIDS_TEXTS);
  return (
    <KidButton size="small" look={look} onClick={onClick}>
      <Volume2 aria-hidden className="size-5" /> {texts.listen}
    </KidButton>
  );
};

/** The big round button that says a word. */
export const EarButton = ({ onClick, calls = false }: { onClick: () => void; calls?: boolean }) => {
  const texts = useTexts(KIDS_TEXTS);
  return (
    <button
      type="button"
      aria-label={texts.listen}
      data-q=""
      onClick={onClick}
      className={`mx-auto grid size-[84px] cursor-pointer place-items-center rounded-full border-0 bg-kid-sun p-0 text-[#2b2000] shadow-[0_6px_0_var(--color-kid-sunset)] active:translate-y-1 active:shadow-[0_2px_0_var(--color-kid-sunset)] ${FOCUS} ${calls ? "animate-beat motion-reduce:animate-none" : ""}`}
    >
      <Volume2 aria-hidden className="size-[42px]" strokeWidth={2.4} />
    </button>
  );
};

/** German text stays left to right in the Arabic interface. */
export const German = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span lang="de" dir="ltr" className={`font-kid ${className}`}>
    {children}
  </span>
);

/** The picture of a word; some have a drawn sign, which needs room around it. */
export const WordPicture = ({ word: [, , , , address] }: { word: KidsWord }) => (
  <img
    src={address}
    alt=""
    width={320}
    height={320}
    loading="lazy"
    className={`block aspect-square h-auto w-full ${address.includes("/e/") ? "bg-kid-sky object-contain p-[15%]" : "object-cover"}`}
  />
);

export type CardState = "right" | "wrong" | undefined;
export const cardLook = (state?: CardState) => {
  const look =
    state === "right"
      ? "hit border-kid-leaf bg-[#eaf7ef] shadow-[0_5px_0_#a9d9bd]"
      : state === "wrong"
        ? "bad border-kid-red bg-[#fdecec] shadow-[0_5px_0_var(--color-kid-line)] animate-shake motion-reduce:animate-none"
        : "border-kid-line bg-white shadow-[0_5px_0_var(--color-kid-line)]";
  return `flex min-w-0 cursor-pointer flex-col items-center overflow-hidden rounded-[22px] border-3 border-solid p-0 font-kid text-[16px] text-kid-ink transition-transform duration-100 hover:-translate-y-0.5 active:translate-y-[3px] motion-reduce:transition-none ${FOCUS} ${look}`;
};

/** Pictures to choose from; the name of a picture for a screen reader is its meaning, not the German word that is asked. */
export function PictureChoice({
  choices,
  right,
  mark,
  stateOf,
  onChoose,
}: {
  choices: KidsWord[];
  right: KidsWord;
  /** The name of the attribute with which the tests find the right one. */
  mark: "data-k" | "data-a";
  stateOf: (word: KidsWord) => CardState;
  onChoose: (word: KidsWord) => void;
}) {
  const { language } = useLanguage();
  return choices.map((word) => (
    <button
      key={word[0]}
      type="button"
      {...{ [mark]: word === right ? 1 : 0 }}
      aria-label={meaningOf(word, language) || word[0]}
      className={cardLook(stateOf(word))}
      onClick={() => onChoose(word)}
    >
      <WordPicture word={word} />
    </button>
  ));
}

export const Bar = ({ done, all }: { done: number; all: number }) => (
  <div aria-hidden className="mb-4.5 h-3.5 overflow-hidden rounded-[9px] bg-kid-line">
    <div
      className="h-full rounded-[9px] bg-kid-leaf transition-[width] duration-300 motion-reduce:transition-none"
      style={{ width: `${(done / all) * 100}%` }}
    />
  </div>
);

export const Right = ({ children }: { children: ReactNode }) => <span className="ok text-kid-leaf">{children}</span>;

export const ScenePicture = ({
  src,
  height = 640,
  className = "",
}: {
  src: string;
  height?: number;
  className?: string;
}) => (
  <img
    src={src}
    alt=""
    width={800}
    height={height}
    loading="lazy"
    className={`block h-auto w-full rounded-[22px] bg-kid-sky ${className}`}
  />
);

export const TWO = "grid grid-cols-[minmax(0,340px)_minmax(0,1fr)] items-center gap-[22px] max-[760px]:grid-cols-1";
export const SIDE_BY_SIDE = "grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4.5";

export const Tip = ({
  title,
  tone = "blue",
  children,
}: {
  title: ReactNode;
  tone?: "sun" | "blue";
  children: ReactNode;
}) => (
  <div className={`rounded-[22px] px-5 py-4 ${tone === "sun" ? "bg-[#fff8e1]" : "bg-kid-sky"}`}>
    <b>{title}</b>
    {children}
  </div>
);

const ICONS: Record<StepName | "play" | "write" | "talk", string> = {
  words: "1f5bc",
  listen: "1f442",
  memory: "1f9e9",
  build: "1f9f1",
  spell: "270f",
  story: "1f4d6",
  quiz: "2753",
  read: "1f4d6",
  speak: "1f3a4",
  riddle: "1f50e",
  video: "1f3ac",
  mission: "1f3e0",
  play: "1f3b2",
  write: "270f",
  talk: "1f3a4",
};
export const Icon = ({ name, className }: { name: keyof typeof ICONS; className: string }) => (
  <img src={`/learn/img/kids/e/${ICONS[name]}.webp`} alt="" width={56} height={56} className={className} />
);

export const BOX =
  "mt-0 mb-6 max-w-none rounded-[30px] bg-white p-6 shadow-[0_6px_0_var(--color-kid-line)] max-[760px]:rounded-[26px] max-[760px]:px-3.5 max-[760px]:py-4";

/** Runs something a moment later, unless the child has left the page. */
export function useLater() {
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const running = timers.current;
    return () => running.forEach(clearTimeout);
  }, []);
  return (milliseconds: number, work: () => void) => {
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      work();
    }, milliseconds);
    timers.current.add(timer);
  };
}
