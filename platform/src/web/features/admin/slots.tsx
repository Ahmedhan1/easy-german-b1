import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appButton } from "../../app/ui";
import { onSubmit } from "../../lib/form";
import { whatsappLink } from "../../lib/whatsapp";
import { German } from "../student/parts";
import { cairoMoment } from "./cairo";
import { Cell, cairoTime, Field, type Note, Notice, noteOf, Table, TableRow, TWO, useLoaded } from "./kit";

export interface Slots {
  slots: { id: number; starts_at: string; booked: unknown }[];
  bookings: { starts_at: string; name: string; phone: string; note: string | null }[];
}

export function SlotsPage({ host, start }: { host: AdminHost; start: Slots }) {
  const [{ slots, bookings }, refresh] = useLoaded(host, "slots", start);
  const [note, setNote] = useState<Note>();
  const add = async ({ day = "", times = "", minutes }: Record<string, string>) => {
    const wanted = times.split(/[,،\s]+/).filter(Boolean);
    const moments = wanted.map((time) => cairoMoment(day, time));
    const wrong = wanted.find((_, place) => !moments[place]);
    if (!day || !wanted.length || wrong)
      return setNote({
        good: false,
        text: wrong && day ? `✗ الوقت ده مش مظبوط: ${wrong}` : "✗ اختار اليوم واكتب الأوقات",
      });
    const result = await host.send<{ added?: number }>("slots", {
      starts: moments.map((moment) => moment?.toISOString()),
      minutes: Number(minutes),
    });
    setNote(noteOf(result, `اتضاف ${result.added} ✓`));
    if (result.ok) await refresh();
  };
  return (
    <>
      <h2>مواعيد مكالمات التعارف</h2>
      <AppCard>
        <form onSubmit={onSubmit(add)}>
          <b>إضافة مواعيد</b>
          <div className={TWO}>
            <Field label="اليوم" type="date" id="day" name="day" />
            <Field
              label="الأوقات (بتوقيت القاهرة، افصل بفاصلة)"
              german
              id="times"
              name="times"
              placeholder="10:00, 10:30, 18:00"
            />
          </div>
          <Field
            label="مدة المكالمة (دقيقة)"
            type="number"
            id="mins"
            name="minutes"
            defaultValue={20}
            className="max-w-30"
          />
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <AppButton variant="navy" id="add" type="submit">
              أضف
            </AppButton>
            <Notice id="am" note={note} />
          </div>
        </form>
      </AppCard>
      <h3 className="mt-5">المواعيد</h3>
      <Table head={["الميعاد", "الحالة", ""]} empty="مفيش مواعيد.">
        {slots.map(({ id, starts_at, booked }) => (
          <TableRow key={id}>
            <Cell label="الميعاد">{cairoTime(starts_at)}</Cell>
            <Cell label="الحالة">{booked ? <b>محجوز</b> : "متاح"}</Cell>
            <Cell>
              {!booked && (
                <AppButton
                  variant="soft"
                  data-del={id}
                  onClick={async () => {
                    await host.send("slots", { delete: id });
                    await refresh();
                  }}
                >
                  حذف
                </AppButton>
              )}
            </Cell>
          </TableRow>
        ))}
      </Table>
      <h3 className="mt-5">الحجوزات</h3>
      <Table head={["الميعاد", "الاسم", "الرقم", "ملاحظة"]} empty="مفيش حجوزات.">
        {bookings.map(({ starts_at, name, phone, note }) => (
          <TableRow key={starts_at + phone}>
            <Cell label="الميعاد">{cairoTime(starts_at)}</Cell>
            <Cell label="الاسم">{name}</Cell>
            <Cell label="الرقم">
              <German>{phone}</German>{" "}
              <a
                className={appButton("whatsapp")}
                target="_blank"
                rel="noopener"
                href={whatsappLink(
                  phone,
                  `أهلاً ${name}، بنأكد ميعاد مكالمتك مع dabei Deutsch: ${cairoTime(starts_at)}`,
                )}
              >
                تأكيد
              </a>
            </Cell>
            <Cell label="ملاحظة">{note}</Cell>
          </TableRow>
        ))}
      </Table>
    </>
  );
}
