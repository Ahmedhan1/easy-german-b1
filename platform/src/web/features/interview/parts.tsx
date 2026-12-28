import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  Headset,
  type LucideIcon,
  Plane,
  Video,
  Volume2,
} from "lucide-react";
import type { ReactNode } from "react";
import { appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import type { LessonKeeper } from "../lessons/lessons";
import type { Track, Translated } from "./interview";
import { translated } from "./interview";
import { INTERVIEW_TEXTS } from "./texts";

const ICONS: Record<string, LucideIcon> = {
  headset: Headset,
  briefcase: BriefcaseBusiness,
  plane: Plane,
  school: GraduationCap,
};
export function TrackIcon({ icon }: Pick<Track, "icon">) {
  const Icon = ICONS[icon] ?? Video;
  return <Icon aria-hidden className="inline size-[1.1em] flex-none align-[-.15em]" />;
}

export const useTranslated = () => {
  const { language } = useLanguage();
  return (text: Translated) => translated(text, language);
};

/** Leads to the list, an interview or a guide. */
export function Way({
  to,
  look,
  back = false,
  children,
}: {
  to?: string;
  look: "gold" | "soft";
  back?: boolean;
  children: ReactNode;
}) {
  const { language } = useLanguage();
  const Arrow = (language === "ar") === back ? ArrowRight : ArrowLeft;
  const place = JSON.stringify(["interview", ...(to ? [to] : [])]);
  return (
    <button type="button" data-lgo={place} data-ivgo={place} className={appButton(look)}>
      {back && <Arrow aria-hidden className="size-4" />}
      {children}
      {!back && look === "gold" && <Arrow aria-hidden className="size-4" />}
    </button>
  );
}
export const BackToList = () => (
  <Way look="soft" back>
    {useTexts(INTERVIEW_TEXTS).back}
  </Way>
);

/** Says a German sentence; without children the button is only a sign. */
export function SayButton({
  keeper,
  text,
  voice = "N",
  rate = 1,
  className = "",
  children,
}: {
  keeper: LessonKeeper;
  text: string;
  voice?: string;
  rate?: number;
  /** A name for the browser tests, or print:hidden. */
  className?: string;
  children?: ReactNode;
}) {
  const { listen } = useTexts(INTERVIEW_TEXTS);
  return (
    <button
      type="button"
      data-ivsay={text}
      aria-label={children ? undefined : `${listen}: ${text}`}
      onClick={() => keeper.sayParts([[voice, text]], rate)}
      className={`${appButton("soft")} ${className}`}
    >
      <Volume2 aria-hidden className="size-4" />
      {children}
    </button>
  );
}

/** Something to tick, with a text that may be long. */
export function Tick({
  id,
  item,
  checked,
  onChange,
  children,
}: {
  id?: string;
  /** The name of an entry of a guide. */
  item?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 py-1.5">
      <input
        type="checkbox"
        id={id}
        data-ivck={item}
        checked={checked}
        onChange={({ target }) => onChange(target.checked)}
        className="mt-0.5 size-5 flex-none"
      />
      <span>{children}</span>
    </label>
  );
}

export const TWO_COLUMNS = "grid g2 grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-3.5 *:min-w-0";
export const SMALL = "text-[14px] text-muted";
