import { ChevronLeft, ChevronRight, Lock, Volume2 } from "lucide-react";
import { type ComponentProps, type ReactNode, useState } from "react";
import { type AppButtonVariant, appButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { germanRuns } from "./german-runs";
import { LockOnPicture, LockSign, useLockLook } from "./lesson-locks";
import type { LessonKeeper } from "./lessons";
import { LevelNoteCard } from "./level-note";
import { LESSON_TEXTS } from "./texts";

/** A place in the app: view, level, lesson. */
export type Place = (string | null | undefined)[];

/**
 * The classes "btn soft" and so on are what the browser tests know the buttons by.
 */
const lessonButton = (variant: AppButtonVariant) => `btn ${variant} ${appButton(variant)} [&[hidden]]:hidden`;

/** Opens another place of the app, which also marks it as locked when the course has not opened it yet. */
export const GoTo = ({
  to,
  variant = "gold",
  arrow = true,
  children,
  ...props
}: {
  to: Place;
  variant?: AppButtonVariant;
  arrow?: boolean;
} & Omit<ComponentProps<"button">, "className">) => {
  const Arrow = useLanguage().language === "ar" ? ChevronLeft : ChevronRight;
  const { lock, className, title } = useLockLook(to);
  const isLater = lock?.by === "plan";
  return (
    <button
      type="button"
      {...props}
      data-lgo={JSON.stringify(to)}
      className={`${className} ${lessonButton(variant)}`}
      {...(lock && { title })}
    >
      {lock && <LockSign lock={lock} />}
      {isLater ? title : children}
      {arrow && !isLater && <Arrow aria-hidden className="size-4 flex-none" />}
    </button>
  );
};

/** A lesson as a card with a picture; the whole card opens it. */
export function PictureCard({ to, className = "", children }: { to: Place; className?: string; children: ReactNode }) {
  const { lock, className: closed, title } = useLockLook(to);
  return (
    <button
      type="button"
      data-lgo={JSON.stringify(to)}
      className={`card tcard ${closed} relative cursor-pointer overflow-hidden rounded-[14px] border border-solid border-transparent bg-white p-0 text-start text-ink shadow-[0_1px_2px_rgb(16_24_40/.05)] hover:border-[#c6cfdd] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2f6feb] ${className}`}
      {...(lock && { title })}
    >
      {lock && <LockOnPicture lock={lock} />}
      {children}
    </button>
  );
}

/**
 * The way back to the list. While a step of the day is open, there is one way back: to the day. Inside
 * the course to an Ausbildung the way back to the unit stays, because an exercise there is a part of its unit.
 */
export const BackTo = ({ to }: { to: Place }) => {
  const Arrow = useLanguage().language === "ar" ? ChevronRight : ChevronLeft;
  const texts = useTexts(LESSON_TEXTS);
  return (
    <button
      type="button"
      data-lgo={JSON.stringify(to)}
      className={`${lessonButton("soft")} ${to[1] === "weg" ? "" : "in-[#view:has(#stepEnd)]:hidden"}`}
    >
      <Arrow aria-hidden className="size-4 flex-none" /> {texts.back}
    </button>
  );
};

/** The levels to choose from; those outside the subscription are locked. */
export function LevelBar({
  keeper,
  level,
  view,
  all,
}: {
  keeper: LessonKeeper;
  level: string;
  view: string;
  /** The name of the choice "every level", where there is one. */
  all?: string;
}) {
  const texts = useTexts(LESSON_TEXTS).levels;
  const levels = keeper.levels();
  const note = level ? keeper.levelNote(level) : null;
  return (
    <>
      <fieldset className="m-0 mb-3.5 flex flex-wrap items-center gap-1.5 border-0 p-0">
        <legend className="sr-only">{texts.level}</legend>
        {[...(all ? [{ name: "", open: true }] : []), ...levels].map(({ name, open }) =>
          open ? (
            <button
              key={name}
              type="button"
              data-lv={name}
              aria-pressed={name === level}
              className={name === level ? `gold ${appButton("navy")}` : appButton("soft")}
              onClick={() => keeper.chooseLevel(name, view)}
            >
              {name || all}
            </button>
          ) : (
            <button
              key={name}
              type="button"
              disabled
              title={texts.locked}
              className="lvlock inline-flex items-center gap-1 border-0 bg-transparent px-3.5 py-[9px] text-[14px] font-semibold text-muted max-[901px]:min-h-11"
            >
              <Lock aria-hidden className="size-3.5" /> {name} <span className="sr-only">{texts.locked}</span>
            </button>
          ),
        )}
        {levels.some(({ open }) => !open) && (
          <a href="#shop" data-go="shop" className="px-1 text-[14px] text-navy max-[901px]:leading-11">
            {texts.packages}
          </a>
        )}
      </fieldset>
      {note && <LevelNoteCard note={note} />}
    </>
  );
}

/** An explanation: Arabic with German words in it, German or English. */
export const Explanation = ({ text }: { text: string }) =>
  germanRuns(text).map((run, index) =>
    run.german ? (
      <bdi key={index} lang="de" dir="ltr" className="de font-latin">
        {run.text.split(/((?:^|(?<=[\s/(]))[-–][a-zäöüß]+)/).map((piece, part) =>
          /^[-–][a-zäöüß]/.test(piece) ? (
            <span key={part} className="whitespace-nowrap">
              {piece}
            </span>
          ) : (
            piece
          ),
        )}
      </bdi>
    ) : (
      run.text
    ),
  );

export const Say = ({ text, keeper }: { text: string; keeper: LessonKeeper }) => {
  const texts = useTexts(LESSON_TEXTS).grammar;
  return (
    <button
      type="button"
      data-say={text}
      aria-label={`${texts.listen}: ${text}`}
      onClick={() => keeper.say(text, 0.9)}
      className="gsay grid size-10 flex-none cursor-pointer place-items-center rounded-[10px] border-0 bg-[#eef2fa] text-navy hover:bg-[#dfe6f4]"
    >
      <Volume2 aria-hidden className="size-4.5" />
    </button>
  );
};

/** The picture of a lesson. A lesson without one shows none. */
export function Picture({ src, className }: { src: string; className: string }) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return (
    <img
      src={src}
      alt=""
      width={768}
      height={512}
      loading="lazy"
      decoding="async"
      className={`object-cover ${className}`}
      onError={() => setMissing(true)}
    />
  );
}
