import { Lock, Play } from "lucide-react";
import { useState } from "react";
import type { AppHost } from "../../app/host";
import { useLanguage, useTexts } from "../../lib/language";
import { ParentLinkCard } from "../student/parents";
import {
  isOlder,
  isOpen,
  type KidsLevel,
  type KidsProgress,
  keepAge,
  loadUnits,
  starsOf,
  stepsOf,
  type UnitOutline,
} from "./kids";
import { BOX, FOCUS, German, HEADING, KidButton, kidButton, SIDE_BY_SIDE, Tip } from "./parts";
import { KIDS_TEXTS } from "./texts";
import { LockedUnit, UnitPage } from "./unit-page";

interface LoadedCourse {
  units: UnitOutline[];
  /** The package is there: every unit is open, and the books can be printed. */
  all: boolean;
}
export async function loadKids({ access, lessons }: AppHost): Promise<LoadedCourse> {
  const all = !!(access.all || access.sec?.includes("kids"));
  const units = await loadUnits(all);
  await lessons.ready();
  return { units, all };
}

function Stars({ count }: { count: number }) {
  const texts = useTexts(KIDS_TEXTS);
  return (
    <span
      role="img"
      aria-label={`${count} / 3 ${texts.stars}`}
      className="st block pt-1 pb-3 text-[20px] tracking-[3px]"
    >
      {[1, 2, 3].map((number) => (
        <span key={number} className={number <= count ? "" : "opacity-[.32] grayscale"}>
          ⭐
        </span>
      ))}
    </span>
  );
}

function UnitCard({
  unit,
  stars,
  current,
  locked,
}: {
  unit: UnitOutline;
  stars: number;
  current: boolean;
  locked: boolean;
}) {
  const texts = useTexts(KIDS_TEXTS);
  const { language } = useLanguage();
  return (
    <button
      type="button"
      data-lgo={JSON.stringify(["kids", unit.id])}
      className={`kq-u relative flex cursor-pointer flex-col overflow-hidden rounded-[26px] border-0 bg-white p-0 text-center font-kid text-[18px] text-kid-ink transition-transform duration-150 hover:-translate-y-1 motion-reduce:transition-none ${FOCUS} ${current ? "shadow-[0_0_0_5px_var(--color-kid-sun),0_10px_0_var(--color-kid-sunset)]" : "shadow-[0_6px_0_var(--color-kid-line)]"}`}
    >
      <img
        src={unit.img}
        alt=""
        width={400}
        height={300}
        loading="lazy"
        className={`block aspect-4/3 h-auto w-full bg-kid-sky object-cover ${locked ? "saturate-[.45]" : ""}`}
      />
      <span className="absolute start-2.5 top-2.5 grid h-10 min-w-10 place-items-center rounded-[14px] bg-white px-2 text-[20px] font-extrabold text-kid-blue shadow-[0_3px_0_#0002]">
        {locked ? <Lock role="img" aria-label={texts.locked} className="size-5" /> : unit.n}
      </span>
      <German className="px-2.5 pt-3 text-[20px] leading-[1.2] font-extrabold wrap-anywhere max-[760px]:text-[18px]">
        {unit.t.de}
      </German>
      <small className="px-2.5 text-[16px] text-kid-slate">
        {language === "de" ? `${texts.unit} ${unit.n}` : unit.t[language]}
      </small>
      <Stars count={stars} />
    </button>
  );
}

function AgeChoice({ older, onChange }: { older: boolean; onChange: (older: boolean) => void }) {
  const texts = useTexts(KIDS_TEXTS);
  return (
    <fieldset
      id="kdAge"
      className="m-0 inline-flex gap-1 rounded-[16px] border-2 border-solid border-kid-line bg-white p-1"
    >
      <legend className="sr-only">{texts.age}</legend>
      {[false, true].map((choice) => (
        <button
          key={String(choice)}
          type="button"
          data-age={choice ? "b" : "s"}
          aria-pressed={older === choice}
          onClick={() => onChange(choice)}
          className={`min-h-11 cursor-pointer rounded-xl border-0 px-4 py-1 font-kid text-[16px] font-bold ${FOCUS} ${older === choice ? "bg-kid-blue text-white" : "bg-transparent text-kid-ink"}`}
        >
          {choice ? texts.older : texts.young}
        </button>
      ))}
    </fieldset>
  );
}

const CHIP = "rounded-full px-3.5 py-1 text-[16px] font-bold";

function Welcome({
  name,
  unit,
  begun,
  stars,
  finished,
  count,
  days,
}: {
  name: string;
  /** The first unit that is not finished. */
  unit: UnitOutline;
  begun: boolean;
  stars: number;
  finished: number;
  count: number;
  days: number;
}) {
  const texts = useTexts(KIDS_TEXTS);
  return (
    <section className="kd-hero mb-[26px] grid max-w-none grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] overflow-hidden rounded-[32px] bg-white p-0 shadow-[0_6px_0_var(--color-kid-line)] max-[760px]:grid-cols-1">
      <img
        src={unit.img}
        alt=""
        width={800}
        height={600}
        className="block h-full min-h-[270px] w-full object-cover max-[760px]:aspect-16/10 max-[760px]:h-auto max-[760px]:min-h-0"
      />
      <div className="flex flex-col items-start justify-center gap-3 p-[26px] max-[760px]:p-4.5">
        <h2 className={`text-[clamp(24px,3.4vw,34px)] ${HEADING}`}>{texts.welcome(name)}</h2>
        <div className="flex flex-wrap gap-2">
          <span className={`bg-[#fff3cc] text-[#6b4b00] ${CHIP}`}>
            ⭐ {stars} {texts.stars}
          </span>
          <span className={`bg-kid-sky text-kid-navy ${CHIP}`}>
            🏁{" "}
            <bdi dir="ltr">
              {finished} / {count}
            </bdi>
          </span>
          {days > 0 && <span className={`bg-kid-sky text-kid-navy ${CHIP}`}>🔥 {texts.days(days)}</span>}
        </div>
        <h3 className={`text-[24px] ${HEADING}`}>
          <German>{unit.t.de}</German>
        </h3>
        <KidButton to={["kids", unit.id]}>
          <Play aria-hidden className="size-5 fill-current rtl:-scale-x-100" /> {begun ? texts.goOn : texts.start}
        </KidButton>
      </div>
    </section>
  );
}

/** The endings of the books for Arabic, English and German. */
const EDITIONS = ["", "-en", "-de"];
const LEVELS: KidsLevel[] = ["A1", "A2"];

function PrintedBooks() {
  const texts = useTexts(KIDS_TEXTS);
  return (
    <section className={BOX}>
      <header className="mb-4.5 flex items-center gap-3.5">
        <img
          src="/learn/img/kids/e/1f4da.webp"
          alt=""
          width={56}
          height={56}
          className="size-14 flex-none rounded-[18px] bg-kid-sky p-[9px]"
        />
        <h3 className={`text-[23px] ${HEADING}`}>{texts.books}</h3>
      </header>
      <div className={SIDE_BY_SIDE}>
        {EDITIONS.map((edition, number) => (
          <Tip key={edition} title={texts.editions[number]}>
            <p className="mt-1 mb-0 flex gap-2.5">
              {LEVELS.map((level) => (
                <a
                  key={level}
                  href={`/learn/lv/paid/kids-${level.toLowerCase()}${edition}.pdf`}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${texts.editions[number]} ${level}`}
                  className={kidButton({ look: "light", size: "small" })}
                >
                  {level}
                </a>
              ))}
            </p>
          </Tip>
        ))}
      </div>
    </section>
  );
}

function UnitMap({
  units,
  all,
  host,
  progress,
}: LoadedCourse & {
  host: AppHost;
  progress: KidsProgress;
}) {
  const texts = useTexts(KIDS_TEXTS);
  const [older, setOlder] = useState(isOlder);
  const stars = units.map((unit) => starsOf(progress[unit.id], stepsOf(unit, progress[unit.id], older)));
  const current = units.find(({ id }) => !progress[id]?.done) ?? units[0];
  if (!current) return null;
  return (
    <>
      <Welcome
        name={(host.user.name ?? "").split(" ")[0] ?? ""}
        unit={current}
        begun={Object.keys(progress[current.id]?.st ?? {}).length > 0}
        stars={stars.reduce((sum, count) => sum + count, 0)}
        finished={units.filter(({ id }) => progress[id]?.done).length}
        count={units.length}
        days={host.lessons.dayStreak()}
      />
      {LEVELS.map((level, place) => (
        <div key={level} className="mb-[26px]">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
            <h3 className={`text-[24px] ${HEADING}`}>{texts.levels[level]}</h3>
            {place === 0 && (
              <AgeChoice
                older={older}
                onChange={(choice) => {
                  keepAge(choice);
                  setOlder(choice);
                }}
              />
            )}
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(215px,1fr))] gap-5 max-[760px]:grid-cols-2 max-[760px]:gap-3.5">
            {units.map(
              (unit, number) =>
                unit.lv === level && (
                  <UnitCard
                    key={unit.id}
                    unit={unit}
                    stars={stars[number] ?? 0}
                    current={unit === current}
                    locked={!all && number > 0}
                  />
                ),
            )}
          </div>
        </div>
      ))}
      {all ? (
        <PrintedBooks />
      ) : (
        <section className={`text-center ${BOX}`}>
          <p className="mt-0">{texts.lockedAbout}</p>
          <KidButton data-go="shop">{texts.packages}</KidButton>
        </section>
      )}
      <div className="[&>.card]:rounded-[30px] [&>.card]:border-0 [&>.card]:p-6 [&>.card]:shadow-[0_6px_0_var(--color-kid-line)]">
        <ParentLinkCard />
      </div>
    </>
  );
}

/** The kids' course: the map of its units, or one page of a unit. */
export function KidsPage({
  host,
  loaded,
  place: [id, name, video],
}: {
  host: AppHost;
  loaded: LoadedCourse;
  place: (string | undefined)[];
}) {
  const { units } = loaded;
  const keeper = host.lessons;
  const unit = units.find((one) => one.id === id);
  return (
    // the class "kq" tells the rules of the app that this page has a look of its own
    <div className="kq mx-auto max-w-[1000px] font-kid text-[18px] leading-normal text-kid-ink">
      {!unit && <UnitMap {...loaded} host={host} progress={keeper.kidsProgress()} />}
      {unit && !isOpen(unit) && <LockedUnit unit={unit} />}
      {unit && isOpen(unit) && (
        <UnitPage
          keeper={keeper}
          unit={unit}
          next={units[unit.n]}
          place={name}
          video={video === undefined ? undefined : Number(video)}
        />
      )}
    </div>
  );
}
