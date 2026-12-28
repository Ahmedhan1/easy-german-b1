import { useState } from "react";
import { cairoDay, cairoMoment, dayName, hourOf, shortMoment } from "../../../../shared/cairo";
import type { AdminHost } from "../../../admin/host";
import { AppButton } from "../../../app/ui";
import { onSubmit } from "../../../lib/form";
import { ChoiceField, Field, SMALL } from "../kit";
import { Loaded } from "../loaded";
import { byDay, LENGTH_CHOICES, type Times, USUAL_LENGTH } from "../times";
import { Line, Muted, Nothing } from "./parts";
import type { Booking as Booked, Student } from "./student";

const FIRST_DAYS = 5;
const FIELDS = "grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] items-end gap-x-2.5 gap-y-1";

function FreeTimes({
  times,
  level,
  slot,
  onChoose,
}: {
  times: Times;
  level: string | null;
  slot: number | undefined;
  onChoose: (slot: number | undefined) => void;
}) {
  const [all, showAll] = useState(false);
  const free = times.slots.filter(
    (one) =>
      one.booked < one.capacity &&
      !one.only_user &&
      (!one.level || one.level === level) &&
      Date.parse(one.starts_at) > Date.now(),
  );
  const days = byDay(free);
  if (!days.length)
    return (
      <Nothing>
        {times.host
          ? "مفيش مواعيد فاضية متسجلة. اكتب المعاد اللي اتفقتوا عليه تحت."
          : "الطالب من غير مدرّب، فمفيش مواعيد. اكتب المعاد تحت."}
      </Nothing>
    );
  return (
    <div className="tmS">
      {(all ? days : days.slice(0, FIRST_DAYS)).map(([day, ofDay]) => (
        <div key={day} className="mt-2.5 border-0 border-t border-solid border-line pt-2">
          <b className="mb-1.5 block">{dayName(day)}</b>
          <div className="flex flex-wrap gap-1.5">
            {ofDay.map(({ id, starts_at, capacity, booked }) => {
              const isChosen = id === slot;
              return (
                <button
                  key={id}
                  type="button"
                  data-sl={id}
                  aria-pressed={isChosen}
                  onClick={() => onChoose(isChosen ? undefined : id)}
                  className={`min-h-11 cursor-pointer rounded-xl border border-solid px-3.5 py-1.5 text-[16px] ${isChosen ? "border-navy bg-navy text-white" : "border-[#c9d3e4] bg-white text-ink"}`}
                >
                  {hourOf(starts_at)}
                  {capacity > 1 && ` (${capacity - booked} أماكن)`}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {!all && days.length > FIRST_DAYS && (
        <div className="mt-2">
          <AppButton variant="soft" data-all onClick={() => showAll(true)}>
            أيام أكتر ({days.length - FIRST_DAYS})
          </AppButton>
        </div>
      )}
    </div>
  );
}

function BookingForm({
  host,
  student,
  times,
  onChanged,
}: {
  host: AdminHost;
  student: Student;
  times: Times;
  onChanged: () => void;
}) {
  const [slot, setSlot] = useState<number>();
  const [moving, setMoving] = useState<number>();
  const [busy, setBusy] = useState(false);
  const { used, total, booked } = student.sessions;
  const next = booked
    .filter(({ starts_at }) => Date.parse(starts_at) > Date.now())
    .toSorted((one, other) => one.starts_at.localeCompare(other.starts_at));
  const left = total - used;

  async function send(body: object, done: (at: string) => string) {
    setBusy(true);
    const { ok, at = "", error } = await host.send<{ at?: string }>("book", body);
    setBusy(false);
    if (!ok) return host.notify(`✗ ${error ?? "ما اتحفظش. جرّب تاني."}`, false);
    host.notify(`✓ ${done(at)}`, true);
    onChanged();
  }
  async function cancel({ bid }: Booked) {
    if (await host.ask("تلغي الحصة؟ هترجع لرصيده وهيوصله إشعار."))
      await send({ cancel: bid }, () => "الحصة اتلغت ورجعت لرصيده");
  }
  async function book({ day, time, minutes, title }: Record<string, string>) {
    const own = day && time ? cairoMoment(day, time)?.toISOString() : undefined;
    const chosen = times.slots.find(({ id }) => id === slot);
    if (!own && !chosen) return host.notify("✗ اختار معاد من الفاضيين، أو اكتب يوم وساعة", false);
    const at = own ?? chosen?.starts_at;
    const length = own ? Number(minutes) : chosen?.minutes;
    const place = moving ? { move: moving, at, minutes: length } : own ? { at, minutes: length } : { slot };
    const who = { user: student.user.id, title: title?.trim(), ...(times.host && { host: times.host }) };
    await send(
      { ...who, ...place },
      (moment) => `${moving ? "الحصة اتنقلت" : "اتحجزت"}: ${shortMoment(moment)}، ووصل للطالب إشعار`,
    );
  }
  const choose = (booking: number | undefined) => {
    setMoving(booking);
    setSlot(undefined);
  };
  return (
    <>
      {next.map((booking) => {
        const { bid, starts_at, minutes, title } = booking;
        return (
          <Line
            key={bid}
            actions={
              <>
                <AppButton variant="soft" data-mv={bid} onClick={() => choose(moving === bid ? undefined : bid)}>
                  {moving === bid ? "بتنقلها دلوقتي…" : "انقلها"}
                </AppButton>
                <AppButton variant="soft" data-cn={bid} disabled={busy} onClick={() => cancel(booking)}>
                  الغيها
                </AppButton>
              </>
            }
          >
            <b>{shortMoment(starts_at)}</b>
            <br />
            <Muted>{[`${minutes ?? USUAL_LENGTH} دقيقة`, title].filter(Boolean).join(" · ")}</Muted>
          </Line>
        );
      })}
      {left <= 0 && !moving ? (
        <p className="mt-2 mb-0 text-muted">
          رصيد حصصه خلص ({used} من {total}).
        </p>
      ) : (
        <>
          <h4 className="mt-3 mb-1 flex flex-wrap items-center gap-2">
            {moving ? "المعاد الجديد" : "احجز له حصة"}
            {moving ? (
              <AppButton variant="soft" data-nomv onClick={() => choose(undefined)}>
                سيبها زي ما هي
              </AppButton>
            ) : (
              <span className={`${SMALL} font-normal text-muted`}>فاضله {left}</span>
            )}
          </h4>
          <FreeTimes times={times} level={student.level} slot={slot} onChoose={setSlot} />
          <form onSubmit={onSubmit(book)} className="mt-3">
            <div className={FIELDS}>
              <Field label="أو يوم تاني" type="date" name="day" data-k="d" min={cairoDay(new Date().toISOString())} />
              <Field label="الساعة (القاهرة)" type="time" name="time" data-k="t" />
              <ChoiceField
                label="المدة"
                name="minutes"
                data-k="minutes"
                choices={LENGTH_CHOICES}
                defaultValue={USUAL_LENGTH}
              />
            </div>
            <div className={FIELDS}>
              <Field
                label="موضوع الحصة"
                name="title"
                data-k="title"
                maxLength={120}
                placeholder="مثال: مراجعة Perfekt"
              />
              <div>
                <AppButton variant="gold" type="submit" data-ok disabled={busy}>
                  {moving ? "انقل الحصة" : "احجز وابعت له إشعار"}
                </AppButton>
              </div>
            </div>
          </form>
        </>
      )}
    </>
  );
}

/** The sessions of one student: book, move, cancel. The student hears of each. */
export const Booking = ({ host, student, onChanged }: { host: AdminHost; student: Student; onChanged: () => void }) => (
  <Loaded<Times> host={host} path={`times?user=${student.user.id}`} wait="بيحمّل المواعيد…">
    {(times) => <BookingForm host={host} student={student} times={times} onChanged={onChanged} />}
  </Loaded>
);
