import { useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton, AppCard, appInput } from "../../../app/ui";
import { onSubmit } from "../../../lib/form";
import { LEVELS } from "../content";
import { ChoiceField, Field, FoldCard, type Note, Notice, noteOf, SMALL, THREE, useLoaded } from "../kit";
import { type LiveSessions, serviceOf, sortSessions, weekly } from "./live";
import { SessionCard } from "./session-card";

function Room({ host, data, onChange }: { host: AdminHost; data: LiveSessions; onChange: () => Promise<void> }) {
  const [note, setNote] = useState<Note>();
  const save = async ({ room = "" }: Record<string, string>) => {
    const result = await host.send("sessions", { room });
    setNote(noteOf(result, "اتحفظ ✓"));
    if (result.ok) await onChange();
  };
  return (
    <AppCard id="roomC">
      <b>{data.me ? "غرفتك الثابتة" : "غرفة الأدمن (للحصص اللي مالهاش ترينر)"}</b>
      <p className={`my-1 text-muted ${SMALL}`}>
        {data.room ? (
          <>محفوظة ✓ {serviceOf(data.room)} – كل حصصك بتستخدمها لوحدها.</>
        ) : (
          <>
            مرة واحدة بس: افتح{" "}
            <a href="https://meet.google.com/landing" target="_blank" rel="noopener">
              Google Meet
            </a>{" "}
            ← «اجتماع جديد» ← «إنشاء اجتماع لاستخدامه لاحقًا»، انسخ اللينك وحطه هنا. Teams و Zoom شغالين برضه.
          </>
        )}
      </p>
      <form className="flex gap-1.5" onSubmit={onSubmit(save)}>
        <input
          id="room"
          name="room"
          aria-label="لينك الغرفة"
          dir="ltr"
          className={`${appInput} font-latin`}
          defaultValue={data.room}
          placeholder="https://meet.google.com/abc-defg-hij"
        />
        <AppButton variant="navy" id="roomS" type="submit">
          حفظ
        </AppButton>
      </form>
      <Notice id="roomM" note={note} />
    </AppCard>
  );
}

const WEEKS: [string, string][] = [
  ["", "الحصة الجاية للطالب = الأسبوع اللي بعده"],
  ...Array.from({ length: 12 }, (_, week): [string, string] => [String(week + 1), `الأسبوع ${week + 1}`]),
];
const FOR: [string, string][] = [
  ["", "كل المستويات"],
  ...LEVELS.map((level): [string, string] => [level, level]),
  ["HIRE", "Train to Hire (لازم الواجب قبل كل حصة)"],
];

function NewSessions({
  host,
  data,
  isFirst,
  onChange,
}: {
  host: AdminHost;
  data: LiveSessions;
  isFirst: boolean;
  onChange: () => Promise<void>;
}) {
  const [note, setNote] = useState<Note>();
  async function add(fields: Record<string, string>) {
    const { day = "", times = "", weeks, level, week, title, capacity, link, minutes, trainer } = fields;
    const { moments, wrong } = weekly(day, times, Number(weeks));
    if (wrong) return setNote({ good: false, text: `✗ الوقت ده مش مظبوط: ${wrong}` });
    if (!moments.length) return setNote({ good: false, text: "اختار اليوم واكتب الوقت، مثلاً 19:00" });
    const result = await host.send<{ added?: number }>("sessions", {
      ...{ starts: moments, level, title, link, capacity: Number(capacity), minutes: Number(minutes) || 45 },
      ...{ week: Number(week) || null, host: Number(trainer) || null },
    });
    setNote(noteOf(result, `اتضاف ${result.added} ✓`));
    if (result.ok) await onChange();
  }
  return (
    <FoldCard id="addC" title="➕ إضافة مواعيد" open={isFirst}>
      <form onSubmit={onSubmit(add)}>
        <div className={THREE}>
          <Field label="أول يوم" type="date" id="gd" name="day" />
          <Field label="الأوقات (بتوقيت القاهرة)" german id="gt" name="times" placeholder="19:00, 21:00" />
          <Field
            label="تكرار أسبوعي (عدد الأسابيع)"
            type="number"
            id="gw"
            name="weeks"
            defaultValue={1}
            min="1"
            max="20"
          />
          <ChoiceField label="المستوى" id="gl" name="level" choices={FOR} />
          {!data.me && (
            <ChoiceField
              label="الترينر"
              id="gh"
              name="trainer"
              choices={[
                ["", "بدون (غرفة الأدمن)"],
                ...data.hosts.map(({ id, name, room }): [string, string] => [
                  String(id),
                  room ? name : `${name} – لسه محفظش غرفته`,
                ]),
              ]}
            />
          )}
          <Field label="عدد الأماكن" type="number" id="gc" name="capacity" defaultValue={6} />
          <Field label="المدة (دقيقة)" type="number" id="gmn" name="minutes" defaultValue={45} min="15" max="180" />
          <Field label="العنوان / الموضوع" id="gti" name="title" placeholder="Speaking Club: Arbeit" />
          <div>
            <ChoiceField label="أسبوع الكورس (اختياري)" id="gwk" name="week" choices={WEEKS} />
            <small className="text-muted">الطالب يقدر يحجز بس لما يخلّص الأسبوع ده كله (80%).</small>
          </div>
          <Field label="لينك خاص (اختياري)" german id="gk" name="link" placeholder="فاضي = غرفة الترينر الثابتة" />
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <AppButton variant="navy" id="ga" type="submit">
            أضف
          </AppButton>
          <Notice id="gm" note={note} />
        </div>
      </form>
    </FoldCard>
  );
}

/** The place of a trainer for live lessons: the room, the times, who came, and what the students get afterwards. */
export function LivePage({ host, start }: { host: AdminHost; start: LiveSessions }) {
  const [data, refresh] = useLoaded(host, "sessions", start);
  const now = Date.now();
  const { coming, past } = sortSessions(data.slots, now);
  const shared = { host, data, now, onChange: refresh };
  return (
    <>
      <h2>🎥 الحصص اللايف</h2>
      <Room host={host} data={data} onChange={refresh} />
      {host.may("sessions") && <NewSessions host={host} data={data} isFirst={!coming.length} onChange={refresh} />}
      <h3 className="mt-[18px]">الجاية ({coming.length})</h3>
      {coming.map((session) => (
        <SessionCard key={session.id} session={session} {...shared} />
      ))}
      {data.more && (
        <p className={`${SMALL} text-muted`}>
          ظاهر أقرب {coming.length} موعد، ومواعيدك إنت الأول. الباقي بيظهر لما ييجي وقته.
        </p>
      )}
      {!coming.length && <p className="text-muted">مفيش مواعيد جاية.</p>}
      {past.length > 0 && <h3 className="mt-[18px]">آخر أسبوعين</h3>}
      {past.map((session) => (
        <SessionCard key={session.id} session={session} isPast {...shared} />
      ))}
    </>
  );
}
