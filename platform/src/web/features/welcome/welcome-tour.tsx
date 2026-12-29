import { ArrowLeft, ArrowRight } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AppButton } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { readText, writeText } from "../../lib/storage";
import { GOALS, type Goal, STARTS, type Start, type Stop, WELCOME_TEXTS } from "./texts";
import { welcomeKey } from "./welcome";

export interface Tour {
  account: number;
  name: string;
  /** Opens a view of the app. */
  open: (view: string) => void;
}

/** The first page for each goal; the learning path where the menu of the account does not have it. */
const FIRST_PAGE: Record<Goal, string> = {
  work: "beruf",
  care: "beruf",
  exam: "prep",
  family: "germany",
  study: "learn",
  fun: "learn",
};
const WIDE = 900;
const EDGE = 12;

const menuButton = (view: string) => document.querySelector(`#nav button[data-v="${view}"]`);

/** The button of a view as it is on the screen: on a phone it is in the bar below, or behind "Menu". */
function shownButton(view: string): Element | null {
  const side = menuButton(view);
  const place = side?.getBoundingClientRect();
  const shown =
    side && place?.height && getComputedStyle(side).visibility !== "hidden" && place.bottom <= innerHeight + 1;
  if (shown) return side;
  return document.querySelector(`#bnav [data-bv="${view}"]`) ?? document.querySelector("#bnav [data-menu]") ?? side;
}

const Next = ({ children, ...props }: { children: ReactNode; disabled?: boolean; onClick: () => void }) => {
  const Arrow = useLanguage().language === "ar" ? ArrowLeft : ArrowRight;
  return (
    <AppButton variant="gold" data-tn="" data-wn="" {...props}>
      {children} <Arrow aria-hidden className="size-4" />
    </AppButton>
  );
};
const Back = ({ children, onClick }: { children: ReactNode; onClick: () => void }) => {
  const Arrow = useLanguage().language === "ar" ? ArrowRight : ArrowLeft;
  return (
    <AppButton variant="filled" data-tb="" data-wb="" onClick={onClick}>
      <Arrow aria-hidden className="size-4" /> {children}
    </AppButton>
  );
};

const Choice = ({
  chosen,
  name,
  about,
  ...props
}: {
  chosen: boolean;
  name: string;
  about: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    aria-pressed={chosen}
    {...props}
    className="wo block min-h-11 cursor-pointer rounded-[14px] border-2 border-solid border-[#e5e7eb] bg-white p-3 text-start text-[16px]/[1.6] text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2f6feb] aria-pressed:border-gold aria-pressed:bg-[#fffbea]"
  >
    <b className="block">{name}</b>
    <small className="text-[13.3px] text-muted">{about}</small>
  </button>
);
const CHOICES = "my-3.5 grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-2.5";

/** One stop of the tour: the real button of the menu lights up, and a note next to it says what is there. */
function StopNote({ stop, children }: { stop: Stop; children: ReactNode }) {
  const light = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const button = shownButton(stop.view);
    if (!button || !light.current || !note.current) return;
    button.scrollIntoView({ block: "nearest", inline: "center" });
    button.classList.add("wspot");
    const at = button.getBoundingClientRect();
    Object.assign(light.current.style, {
      left: `${at.left - 2}px`,
      top: `${at.top - 2}px`,
      width: `${at.width + 4}px`,
      height: `${at.height + 4}px`,
    });
    const { offsetWidth: width, offsetHeight: height } = note.current;
    const wide = innerWidth > WIDE;
    const left = wide ? at.right + 14 : at.left;
    const above = Math.max(EDGE, at.top - height - EDGE);
    const below = at.bottom + EDGE;
    const top = wide
      ? Math.max(EDGE, Math.min(innerHeight - height - EDGE, at.top))
      : below + height < innerHeight
        ? below
        : above;
    note.current.style.left = `${Math.max(EDGE, Math.min(innerWidth - width - EDGE, left))}px`;
    note.current.style.top = `${top}px`;
    note.current.querySelector<HTMLElement>("[data-tn]")?.focus();
    return () => button.classList.remove("wspot");
  }, [stop]);
  return (
    <>
      <div
        id="wspot"
        ref={light}
        className="pointer-events-none fixed z-2001 rounded-[10px] shadow-[0_0_0_4px_#f5b700,0_0_0_9999px_rgb(11_18_34/.55)] transition-all duration-150"
      />
      <div
        id="wtip"
        ref={note}
        role="dialog"
        aria-label={stop.name}
        className="fixed z-2002 box-border w-[min(320px,calc(100vw-24px))] rounded-[14px] bg-white p-3.5 shadow-[0_14px_40px_rgb(0_0_0/.35)]"
      >
        {children}
      </div>
    </>
  );
}

/** The welcome of a new account: why German, where the student stands, and a short tour of the menu. */
export function WelcomeTour({ tour, onClose }: { tour: Tour; onClose: () => void }) {
  const texts = useTexts(WELCOME_TEXTS);
  const goalKey = `dd_goal_u${tour.account}`;
  const [goal, setGoal] = useState(() => GOALS.find((name) => name === readText(() => localStorage, goalKey)));
  const [start, setStart] = useState<Start>();
  /** 1 and 2 are the questions, 3 the tour. */
  const [step, setStep] = useState(1);
  const [at, setAt] = useState(0);
  const [menu] = useState(() => {
    const withDay = Boolean(document.querySelector("#nav .ngd"));
    return { withDay, stops: (withDay ? texts.dayStops : texts.stops).filter(({ view }) => menuButton(view)) };
  });
  const box = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    writeText(() => localStorage, welcomeKey(tour.account), "1");
    if (goal) writeText(() => localStorage, goalKey, goal);
    onClose();
  }, [goal, goalKey, onClose, tour.account]);
  // before the window is drawn: whoever sees it can close it
  useLayoutEffect(() => {
    const onKey = ({ key }: KeyboardEvent) => key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);
  // the keyboard and the screen reader go into the window, and to its start at every step
  useEffect(() => {
    if (step < 3) box.current?.focus();
  }, [step]);

  const end = () => {
    close();
    const first = goal && FIRST_PAGE[goal];
    tour.open(menu.withDay ? "home" : start !== "beg" && first && menuButton(first) ? first : "learn");
  };
  const showMenu = () => {
    if (start === "test") {
      close();
      location.href = "/test/";
    } else if (menu.stops.length) {
      setAt(0);
      setStep(3);
    } else {
      end();
    }
  };

  const stop = menu.stops[at];
  if (step === 3 && stop) {
    const last = at === menu.stops.length - 1;
    return (
      <StopNote stop={stop}>
        <div className="text-[13.6px] text-muted">
          {texts.tour} · {texts.step(at + 1, menu.stops.length)}
        </div>
        <h3 className="my-1.5">{stop.name}</h3>
        <p className="mt-0 mb-2.5">{stop.about}</p>
        <div className="flex justify-between gap-2">
          {at > 0 ? (
            <Back onClick={() => setAt(at - 1)}>{texts.back}</Back>
          ) : (
            <AppButton variant="filled" data-ts="" onClick={close}>
              {texts.skip}
            </AppButton>
          )}
          <Next onClick={last ? end : () => setAt(at + 1)}>{last ? texts.finish : texts.next}</Next>
        </div>
      </StopNote>
    );
  }

  return (
    <div
      id="welc"
      role="dialog"
      aria-modal="true"
      aria-label={step === 1 ? texts.why : texts.where}
      className="fixed inset-0 z-2000 grid place-items-center bg-[#0b1222]/62 p-3.5"
    >
      <div
        ref={box}
        tabIndex={-1}
        className="wbox box-border max-h-[92vh] w-full max-w-[640px] overflow-auto rounded-[18px] bg-white p-[22px] shadow-[0_20px_60px_rgb(0_0_0/.35)] outline-none"
      >
        <div className="flex items-center justify-between text-[13.6px] text-muted">
          <span>
            {[1, 2, 3].map((dot) => (
              <i
                key={dot}
                className={`mx-[3px] inline-block size-2 rounded-full ${dot <= step ? "bg-gold" : "bg-[#e5e7eb]"}`}
              />
            ))}{" "}
            {texts.step(step, 3)}
          </span>
          <AppButton variant="filled" data-wskip="" onClick={close}>
            {texts.skip}
          </AppButton>
        </div>
        {step === 1 ? (
          <>
            <h2 className="mt-2.5 mb-1">{texts.welcome(tour.name)}</h2>
            <h3 className="my-1.5">{texts.why}</h3>
            <p className="m-0 text-muted">{texts.whyHint}</p>
            <div className={CHOICES}>
              {GOALS.map((name) => {
                const { icon, name: title, about } = texts.goals[name];
                return (
                  <Choice
                    key={name}
                    data-wg={name}
                    chosen={goal === name}
                    name={`${icon} ${title}`}
                    about={about}
                    onClick={() => setGoal(name)}
                  />
                );
              })}
            </div>
            <div className="mt-2.5 flex justify-end">
              <Next disabled={!goal} onClick={() => setStep(2)}>
                {texts.next}
              </Next>
            </div>
          </>
        ) : (
          <>
            <h3 className="mt-3 mb-1">{texts.where}</h3>
            <div className={CHOICES}>
              {STARTS.map((name) => (
                <Choice
                  key={name}
                  data-wl={name}
                  chosen={start === name}
                  {...texts.starts[name]}
                  onClick={() => setStart(name)}
                />
              ))}
            </div>
            <div className="rounded-[14px] bg-[#f8fafc] p-5">
              <b>{texts.plan}</b>
              <ol className="mt-1.5 mb-0 ps-5">
                {texts.plans[goal ?? "fun"].map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <Back onClick={() => setStep(1)}>{texts.back}</Back>
              <Next disabled={!start} onClick={showMenu}>
                {texts.next}
              </Next>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
