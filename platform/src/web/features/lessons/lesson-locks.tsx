import { Lock } from "lucide-react";
import { createContext, type ReactNode, useContext, useEffect, useSyncExternalStore } from "react";
import type { LessonLock, Locks } from "../../frame/locks";
import { useTexts } from "../../lib/language";
import { LOCK_TEXTS, lockReason } from "./lock-texts";
import type { Place } from "./parts";

const noLocks: Locks = {
  at: () => [],
  prepare: () => null,
  changed: () => undefined,
  subscribe: () => () => undefined,
  version: () => 0,
};

/** What is closed at the moment. The app around the lessons knows it; alone they are all open. */
export const LessonLocks = createContext<Locks>(noLocks);

/** Why this place is still closed; the button follows as soon as something opens. */
function useLessonLocks(place: Place): LessonLock[] {
  const locks = useContext(LessonLocks);
  useSyncExternalStore(locks.subscribe, locks.version, locks.version);
  const address = JSON.stringify(place);
  useEffect(() => void locks.prepare(JSON.parse(address)), [locks, address]);
  return locks.at(place);
}

const CLASSES = { plan: "plock", order: "seqlock", course: "clk" };

/** What a closed button carries, in the way its lock came about. */
export function useLockLook(place: Place): { lock: LessonLock | undefined; className: string; title?: string } {
  const locks = useLessonLocks(place);
  const texts = useTexts(LOCK_TEXTS);
  const [lock] = locks;
  return {
    lock,
    className: locks.map(({ by }) => CLASSES[by]).join(" "),
    ...(lock && { title: lockReason(texts, lock) }),
  };
}

/** The sign in front of the words of a closed button. */
export const LockSign = ({ lock }: { lock: LessonLock }) => {
  const texts = useTexts(LOCK_TEXTS);
  return (
    <>
      <Lock aria-hidden className="size-3.5 flex-none" />
      <span className="sr-only">{texts[lock.by].title}</span>
    </>
  );
};

/** The same on a card with a picture. */
export const LockOnPicture = ({ lock }: { lock: LessonLock }) => (
  <span className="absolute inset-s-2.5 top-2.5 z-1 rounded-full bg-white px-2.5 py-2 shadow-[0_2px_8px_rgb(11_18_34/.25)]">
    <LockSign lock={lock} />
  </span>
);

/** With so many lessons of later days in a list, only the first two of them are shown. */
const SHOWN_ANYWAY = 3;
const SHOWN = 2;

/** The cards of a list of lessons. Those of later days are named by their number, so that nobody has to choose between a hundred. */
export function LessonCards<T>({
  lessons,
  placeOf,
  className,
  id,
  children,
}: {
  lessons: T[];
  placeOf: (lesson: T) => Place;
  className: string;
  id?: string;
  children: (lesson: T, index: number) => ReactNode;
}) {
  const locks = useContext(LessonLocks);
  const texts = useTexts(LOCK_TEXTS).plan;
  useSyncExternalStore(locks.subscribe, locks.version, locks.version);
  const later = lessons.filter((lesson) => locks.at(placeOf(lesson))[0]?.by === "plan");
  const left = new Set(later.length > SHOWN_ANYWAY ? later.slice(SHOWN) : []);
  return (
    <div {...(id && { id })} className={`${className} [&>:has(.plock)_img]:opacity-72`}>
      {lessons.map((lesson, index) => !left.has(lesson) && children(lesson, index))}
      {left.size > 0 && <p className="plR col-span-full text-center text-[#4a556e]">{texts.more(left.size)}</p>}
    </div>
  );
}
