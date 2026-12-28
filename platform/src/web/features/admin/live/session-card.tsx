import { useRef, useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton, appButton, appInput } from "../../../app/ui";
import { German, Pill } from "../../student/parts";
import { cairoTime, SaveButton, SMALL, Summary } from "../kit";
import {
  hasBegun,
  hasRoom,
  isOpen,
  type LiveBooking,
  type LiveSession,
  type LiveSessions,
  recordingTitle,
} from "./live";
import { showRecordBar } from "./record-bar";
import { type KeepLink, record, uploadRecordingFile } from "./recording";

/** Sends something and says what went wrong. */
async function sendTo<T>(host: AdminHost, body: object) {
  const result = await host.send<T>("sessions", body);
  if (!result.ok) host.notify(`✗ ${result.error ?? "معلش، جرّب تاني"}`, false);
  return result;
}
const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));
const Problem = ({ of, children }: { of: number; children: string | undefined }) => (
  <p data-recm={of} role="status" className="m-0 my-1 font-semibold text-[#d7263d]">
    {children}
  </p>
);

function Recording({ session, keepLink }: { session: LiveSession; keepLink: KeepLink }) {
  const [problem, setProblem] = useState<string>();
  const [isStarting, setStarting] = useState(false);
  async function start(target: "drive" | "computer") {
    setProblem(undefined);
    setStarting(true);
    showRecordBar();
    await record(recordingTitle(session), target, keepLink).catch((error) => setProblem(messageOf(error)));
    setStarting(false);
  }
  return (
    <details className={SMALL} data-recbox={session.id}>
      <Summary>⏺ تسجيل الحصة (اختياري)</Summary>
      <p className="my-1.5">
        التسجيل بيتحفظ في <b>Google Drive بتاعك إنت</b>، مش على المنصة. افتح غرفة الحصة الأول، وبعدها اضغط «سجّل»: اختار
        تاب Google Meet وعلّم على «مشاركة صوت علامة التبويب». قول للطلاب في الأول إن الحصة بتتسجّل.
      </p>
      <div className="flex flex-wrap gap-2">
        <AppButton variant="navy" data-rec={session.id} disabled={isStarting} onClick={() => start("drive")}>
          ⏺ سجّل على Google Drive
        </AppButton>
        <AppButton variant="soft" data-recf={session.id} disabled={isStarting} onClick={() => start("computer")}>
          سجّل على الجهاز
        </AppButton>
      </div>
      <Problem of={session.id}>{problem}</Problem>
    </details>
  );
}

const Booking = ({
  booking,
  canAttend,
  onAttended,
}: {
  booking: LiveBooking;
  canAttend: boolean;
  onAttended: () => void;
}) => (
  <div
    className={`flex items-center justify-between gap-2 border-0 border-t border-solid border-[#eef1f6] py-1.5 ${SMALL}`}
  >
    <span>
      {booking.name} <German>{booking.phone}</German>
      {booking.joined && <span className="text-[#17804a]"> · دخل {cairoTime(booking.joined)}</span>}
    </span>
    {booking.attended ? (
      <span className="whitespace-nowrap">✅ حضر</span>
    ) : (
      canAttend && (
        <AppButton variant="soft" data-att={booking.id} onClick={onAttended}>
          حضر ✓
        </AppButton>
      )
    )}
  </div>
);

export function SessionCard({
  host,
  data,
  session,
  isPast = false,
  now,
  onChange,
}: {
  host: AdminHost;
  data: LiveSessions;
  session: LiveSession;
  isPast?: boolean;
  now: number;
  onChange: () => Promise<void>;
}) {
  const { id } = session;
  const students = data.bookings.filter((booking) => booking.slot_id === id);
  const isLive = !isPast && isOpen(session, now);
  const [link, setLink] = useState(session.link ?? "");
  const [note, setNote] = useState(session.note ?? "");
  const [address, setAddress] = useState(session.rec_url ?? "");
  const [problem, setProblem] = useState<string>();
  // a recording may end long after this page was left; the note goes with it as it was written last
  const written = useRef(note);
  written.current = note;
  const keepLink: KeepLink = async (recorded) => {
    const result = await host.send("sessions", { after: id, note: written.current, rec_url: recorded });
    if (!result.ok) throw new Error(result.error ?? "التسجيل محفوظ عندك بس اللينك متسجلش هنا");
    setAddress(recorded);
  };
  async function change(body: object) {
    if ((await sendTo(host, body)).ok) await onChange();
  }
  async function enter() {
    // opened with the click, or the browser holds it back
    const tab = window.open("", "_blank");
    const result = await sendTo<{ link?: string }>(host, { open: id });
    if (!result.ok || !result.link) return tab?.close();
    if (!tab) return location.assign(result.link);
    tab.opener = null;
    tab.location.href = result.link;
  }
  async function cancel() {
    if (await host.ask(`تلغي الحصة؟ ${session.booked} طالب هيوصلهم رسالة والحصة ترجع لرصيدهم.`))
      await change({ cancel: id });
  }
  return (
    <div
      data-slot={id}
      className={`pkE mb-3 rounded-2xl border-solid bg-white p-4 ${isLive ? "border-2 border-[#2fbf71]" : "border border-line"}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex flex-wrap items-center gap-1.5">
          <b>
            {cairoTime(session.starts_at)} · {session.title || "حصة محادثة"}
          </b>
          {session.week && <Pill>أسبوع {session.week}</Pill>}
          {session.level && (
            <Pill>
              <German>{session.level}</German>
            </Pill>
          )}
          {session.host_name && <Pill>{session.host_name}</Pill>}
        </span>
        <span className={SMALL}>
          <bdi>
            {session.booked}/{session.capacity}
          </bdi>{" "}
          حجزوا
        </span>
      </div>
      {!isPast && !hasRoom(session, data) && (
        <p className={`my-1.5 text-[#a33] ${SMALL}`}>الحصة دي مالهاش غرفة لسه – احفظ غرفتك فوق أو حط لينك هنا.</p>
      )}
      {!isPast && (
        <>
          <div className="my-2.5 flex flex-wrap gap-2">
            <AppButton variant={isLive ? "gold" : "navy"} data-open={id} onClick={enter}>
              {isLive ? "🟢 ابدأ الحصة" : "افتح الغرفة (تجربة)"}
            </AppButton>
            {host.may("sessions") &&
              (session.booked ? (
                <AppButton variant="soft" data-can={id} onClick={cancel}>
                  إلغاء الحصة
                </AppButton>
              ) : (
                <AppButton variant="soft" data-gdel={id} onClick={() => change({ delete: id })}>
                  حذف
                </AppButton>
              ))}
          </div>
          {isLive && <Recording session={session} keepLink={keepLink} />}
          <details className={SMALL}>
            <Summary>لينك مختلف للحصة دي بس</Summary>
            <div className="my-1.5 flex gap-1.5">
              <input
                data-lk={id}
                aria-label="لينك الحصة"
                dir="ltr"
                className={`${appInput} font-latin`}
                placeholder="https://meet.google.com/..."
                value={link}
                onChange={({ target }) => setLink(target.value)}
              />
              <SaveButton
                key={link}
                variant="soft"
                data-lks={id}
                onSave={async () => (await sendTo(host, { update: id, link })).ok}
              >
                حفظ
              </SaveButton>
            </div>
          </details>
        </>
      )}
      {students.map((booking) => (
        <Booking
          key={booking.id}
          booking={booking}
          canAttend={isOpen(session, now)}
          onAttended={() => change({ attend: booking.id })}
        />
      ))}
      {hasBegun(session, now) && students.length > 0 && (
        <details className={SMALL} open={isPast && !session.note}>
          <Summary>ملاحظات للطلاب بعد الحصة {session.note && "✓"}</Summary>
          <textarea
            data-nt={id}
            rows={3}
            aria-label="ملاحظات للطلاب بعد الحصة"
            className={appInput}
            placeholder="الكلمات الجديدة، الأخطاء المتكررة، المطلوب للمرة الجاية…"
            value={note}
            onChange={({ target }) => setNote(target.value)}
          />
          <input
            data-rc={id}
            aria-label="لينك التسجيل"
            dir="ltr"
            className={`${appInput} mt-1.5 font-latin`}
            placeholder="لينك التسجيل لو موجود (اختياري)"
            value={address}
            onChange={({ target }) => setAddress(target.value)}
          />
          <div className="mt-1.5 flex flex-wrap gap-2">
            <SaveButton
              key={note + address}
              data-nts={id}
              onSave={async () => (await sendTo(host, { after: id, note, rec_url: address })).ok}
            >
              حفظ وإظهارها للطلاب
            </SaveButton>
            <label className={`relative ${appButton("soft")}`}>
              ⬆️ ارفع ملف تسجيل على Drive بتاعك
              <input
                type="file"
                accept="video/*,audio/*"
                data-recu={id}
                className="absolute size-px opacity-0"
                onChange={async ({ target }) => {
                  const file = target.files?.[0];
                  target.value = "";
                  if (!file) return;
                  setProblem(undefined);
                  showRecordBar();
                  await uploadRecordingFile(file, keepLink).catch((error) => setProblem(messageOf(error)));
                }}
              />
            </label>
          </div>
          <Problem of={id}>{problem}</Problem>
        </details>
      )}
    </div>
  );
}
