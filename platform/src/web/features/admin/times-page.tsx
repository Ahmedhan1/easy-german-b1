import { type ComponentProps, type ReactNode, useState } from "react";
import { cairoDay, cairoMoment, dayAndHour, dayName, hourName, hourOf } from "../../../shared/cairo";
import type { AdminHost } from "../../admin/host";
import { AppButton } from "../../app/ui";
import { onSubmit } from "../../lib/form";
import { LEVELS } from "./content";
import { ChoiceField, Field, useLoaded } from "./kit";
import { byDay, LENGTH_CHOICES, type Slot, type Times, USUAL_LENGTH, WEEK, WEEKDAYS } from "./times";

/** The trainer an administrator looked at last, also after a visit to a student's page. */
let lastTrainer = 0;
export const timesPath = () => `times${lastTrainer ? `?host=${lastTrainer}` : ""}`;

/** Sends a change; "done" says what came of it. */
type Change = (
  part: object,
  done: (result: { added?: number; booked?: number; kept?: number }) => string,
) => Promise<boolean>;

const Box = ({ title, ...section }: { title?: string } & Omit<ComponentProps<"section">, "className">) => (
  <section {...section} className="tmB mb-3.5 rounded-[18px] border border-solid border-line bg-white p-4">
    {title && <h3 className="mt-0 mb-1.5 text-[17px] font-bold">{title}</h3>}
    {section.children}
  </section>
);
const FIELDS = "grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] items-end gap-x-2.5 gap-y-1";
const Line = ({ name, details, children }: { name: string; details?: string | null; children: ReactNode }) => (
  <div className="tmR flex flex-wrap items-center gap-2.5 border-0 border-t border-solid border-line py-2">
    <div className="min-w-0 flex-[1_1_200px] leading-relaxed">
      <b>{name}</b>
      {details && <small className="block text-[13.6px] text-muted">{details}</small>}
    </div>
    {children}
  </div>
);
const LengthField = () => (
  <ChoiceField label="المدة" name="minutes" data-k="minutes" choices={LENGTH_CHOICES} defaultValue={USUAL_LENGTH} />
);

function NewRule({ host, change }: { host: AdminHost; change: Change }) {
  const [days, setDays] = useState<number[]>([]);
  const add = async ({ hm, minutes, capacity, level }: Record<string, string>) => {
    if (!days.length) return host.notify("✗ اختار يوم واحد على الأقل", false);
    const rule = { dows: days, hm, minutes: Number(minutes), capacity: Number(capacity), level };
    if (await change({ add: rule }, ({ added }) => `اتحفظ، واتفتح ${added} معاد لطلابك`)) setDays([]);
  };
  return (
    <Box id="tmA" title="➕ معاد ثابت كل أسبوع">
      <fieldset className="my-2 flex flex-wrap gap-1.5 border-0 p-0" aria-label="الأيام">
        {WEEK.map((day) => {
          const chosen = days.includes(day);
          return (
            <button
              key={day}
              type="button"
              data-dow={day}
              aria-pressed={chosen}
              onClick={() => setDays(chosen ? days.filter((other) => other !== day) : [...days, day])}
              className={`min-h-11 cursor-pointer rounded-xl border border-solid px-3.5 py-1.5 text-[16px] ${chosen ? "border-navy bg-navy text-white" : "border-[#c9d3e4] bg-white text-ink"}`}
            >
              {WEEKDAYS[day]}
            </button>
          );
        })}
      </fieldset>
      <form onSubmit={onSubmit(add)}>
        <div className={FIELDS}>
          <Field label="الساعة" type="time" name="hm" data-k="hm" defaultValue="19:00" required />
          <LengthField />
          <Field
            label="كام طالب في الحصة"
            type="number"
            min="1"
            max="30"
            name="capacity"
            data-k="capacity"
            defaultValue={1}
          />
          <ChoiceField
            label="المستوى"
            name="level"
            data-k="level"
            choices={[["", "كل المستويات"], ...LEVELS.map((level): [string, string] => [level, level])]}
          />
          <div>
            <AppButton variant="navy" type="submit" data-a="add">
              أضف
            </AppButton>
          </div>
        </div>
      </form>
    </Box>
  );
}

function Rules({ host, rules, change }: { host: AdminHost; rules: Times["rules"]; change: Change }) {
  const remove = async (id: number) => {
    if (await host.ask("تمسح المعاد الثابت؟ المواعيد الفاضية منه هتتشال، والمحجوزة هتفضل."))
      await change({ del: id }, ({ kept }) => `اتمسح${kept ? `، وفي ${kept} حصة محجوزة منه لسه موجودة` : ""}`);
  };
  return (
    <Box id="tmL" title={`المواعيد الثابتة (${rules.length})`}>
      {rules.map(({ id, dow, hm, minutes, capacity, level }) => (
        <Line
          key={id}
          name={`كل ${WEEKDAYS[dow]} الساعة ${hourName(hm)}`}
          details={[`${minutes} دقيقة`, capacity === 1 ? "طالب واحد" : `${capacity} طلاب`, level]
            .filter(Boolean)
            .join(" · ")}
        >
          <AppButton variant="soft" data-del={id} onClick={() => remove(id)}>
            امسح
          </AppButton>
        </Line>
      ))}
      {!rules.length && <p className="m-0 text-muted">لسه مفيش. أضف أول معاد من فوق.</p>}
    </Box>
  );
}

function DaysOff({ off, today, change }: { off: Times["off"]; today: string; change: Change }) {
  const add = async ({ from = "", to, note }: Record<string, string>) => {
    await change(
      { off: { from, to: to || from, note } },
      ({ booked }) => `اتحفظت الإجازة${booked ? `. في ${booked} حصة محجوزة في الأيام دي: انقلها من صفحة الطالب` : ""}`,
    );
  };
  return (
    <Box id="tmO" title="🌴 إجازة أو أيام مش متاح فيها">
      <form key={off.length} onSubmit={onSubmit(add)}>
        <div className={FIELDS}>
          <Field label="من يوم" type="date" name="from" data-k="from" min={today} />
          <Field label="لحد يوم" type="date" name="to" data-k="to" min={today} />
          <Field label="السبب (ليك إنت)" name="note" data-k="note" maxLength={200} />
          <div>
            <AppButton variant="navy" type="submit" data-a="off">
              احفظ الإجازة
            </AppButton>
          </div>
        </div>
      </form>
      <div className="mt-2.5">
        {off.map(({ id, from_day, to_day, note }) => (
          <Line
            key={id}
            name={to_day === from_day ? dayName(from_day) : `${dayName(from_day)} ← ${dayName(to_day)}`}
            details={note}
          >
            <AppButton
              variant="soft"
              data-undo={id}
              onClick={() => change({ undo: id }, () => "الإجازة اتلغت والمواعيد رجعت")}
            >
              الغي الإجازة
            </AppButton>
          </Line>
        ))}
      </div>
    </Box>
  );
}

function OneTime({ host, today, change }: { host: AdminHost; today: string; change: Change }) {
  const add = async ({ day = "", time = "", minutes }: Record<string, string>) => {
    if (!day) return host.notify("✗ اختار اليوم", false);
    const at = cairoMoment(day, time)?.toISOString();
    await change({ once: { at, minutes: Number(minutes) } }, () => "اتضاف");
  };
  return (
    <Box id="tmN" title="➕ معاد لمرة واحدة">
      <form onSubmit={onSubmit(add)}>
        <div className={FIELDS}>
          <Field label="اليوم" type="date" name="day" data-k="d" min={today} />
          <Field label="الساعة" type="time" name="time" data-k="t" defaultValue="19:00" required />
          <LengthField />
          <div>
            <AppButton variant="navy" type="submit" data-a="once">
              أضف
            </AppButton>
          </div>
        </div>
      </form>
    </Box>
  );
}

function NextSlots({ host, slots, change }: { host: AdminHost; slots: Slot[]; change: Change }) {
  return (
    <Box id="tmS" title="المواعيد الجاية">
      {byDay(slots).map(([day, ofDay]) => (
        <div key={day} className="mt-2.5 border-0 border-t border-solid border-line pt-2">
          <b className="mb-1.5 block">{dayName(day)}</b>
          <div className="t flex flex-wrap gap-1.5">
            {ofDay.map(({ id, starts_at, booked, who }) => (
              <span
                key={id}
                className={`inline-flex min-h-11 flex-wrap items-center gap-2 rounded-xl border border-solid px-2.5 py-1.5 ${booked ? "border-[#e9cd74] bg-[#fff1c4]" : "border-[#c9d3e4] bg-white"}`}
              >
                <b>{hourOf(starts_at)}</b>
                {who.map(({ user, name }) => (
                  <AppButton key={user} variant="soft" data-st={user} onClick={() => host.open("student", user, "ses")}>
                    {name}
                  </AppButton>
                ))}
                {!who.length && "فاضي"}
                {!booked && (
                  <button
                    type="button"
                    data-skip={id}
                    aria-label={`شيل معاد ${dayAndHour(starts_at)}`}
                    onClick={() => change({ skip: id }, () => "المعاد اتشال")}
                    className="min-h-8 min-w-8 cursor-pointer border-0 bg-transparent text-[16px] text-[#a3172e]"
                  >
                    ✕
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>
      ))}
      {!slots.length && <p className="m-0 text-muted">مفيش مواعيد جاية.</p>}
    </Box>
  );
}

/** The hours a trainer works. The times of the next four weeks are opened from them by the server. */
export function TimesPage({ host, start }: { host: AdminHost; start: Times }) {
  const [times, refresh] = useLoaded(host, timesPath(), start);
  const { hosts, host: trainer, room, rules, off, slots } = times;
  const today = cairoDay(new Date().toISOString());
  const change: Change = async (part, done) => {
    const result = await host.send<Parameters<typeof done>[0]>("times", { ...part, host: trainer });
    if (!result.ok) {
      host.notify(`✗ ${result.error ?? "ما اتحفظش. جرّب تاني."}`, false);
      return false;
    }
    host.notify(`✓ ${done(result)}`, true);
    await refresh();
    return true;
  };
  return (
    <>
      <h2>🗓️ {hosts.length ? "مواعيد المدرّبين" : "مواعيدي"}</h2>
      <p className="text-muted">
        اكتب الأيام والساعات اللي بتشتغل فيها كل أسبوع، والمواعيد بتتفتح لطلابك لوحدها 4 أسابيع قدام. كل الساعات بتوقيت
        القاهرة، والطالب بيشوفها بتوقيت بلده.
      </p>
      {hosts.length > 0 && (
        <Box>
          <ChoiceField
            label="المدرّب"
            id="tmH"
            choices={[["", "اختار المدرّب"], ...hosts.map(({ id, name }): [string, string] => [String(id), name])]}
            value={trainer || ""}
            onChange={({ target }) => {
              lastTrainer = Number(target.value);
              void refresh(timesPath());
            }}
          />
        </Box>
      )}
      {trainer > 0 && (
        <div key={trainer}>
          {!room && (
            <div className="mb-3.5 rounded-[18px] border border-solid border-[#e9cd74] bg-[#fffbeb] p-4">
              ⚠️ لسه مفيش رابط غرفة محفوظ. احفظ رابط Google Meet مرة واحدة من «الحصص اللايف» عشان الطالب يعرف يدخل.
            </div>
          )}
          <NewRule host={host} change={change} />
          <Rules host={host} rules={rules} change={change} />
          <DaysOff off={off} today={today} change={change} />
          <OneTime host={host} today={today} change={change} />
          <NextSlots host={host} slots={slots} change={change} />
        </div>
      )}
    </>
  );
}
