import { CalendarDays, CircleCheck, FilePen, Mail, Pin, RotateCcw } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, appInput } from "../../app/ui";
import { post } from "../../lib/api";
import { dayAndMonth, weekdayAndDay } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { German } from "../student/parts";
import type { DayPlan, TrainerTask } from "./day";
import { DAY_TEXTS } from "./texts";

const Wish = ({ children, action }: { children: ReactNode; action?: ReactNode }) => (
  <li className="r flex flex-wrap items-center gap-2.5 border-0 border-t border-solid border-line py-2 first:border-t-0">
    <div className="min-w-0 flex-[1_1_200px] leading-[1.6] wrap-anywhere">{children}</div>
    {action}
  </li>
);
const Title = ({ icon: Icon, children }: { icon: typeof Mail; children: ReactNode }) => (
  <b className="flex items-start gap-1.5 text-[16px] font-semibold">
    <Icon aria-hidden className="mt-1 size-4 flex-none" />
    <span>{children}</span>
  </b>
);

/** A task the trainer has written; the student may answer when it is done. */
function Task({ task, host }: { task: TrainerTask; host: AppHost }) {
  const texts = useTexts(DAY_TEXTS);
  const { language } = useLanguage();
  const [state, setState] = useState<"open" | "answering" | "sending" | "sent">("open");
  const answer = useRef<HTMLTextAreaElement>(null);
  const isAnswering = state === "answering" || state === "sending";
  useEffect(() => {
    if (state === "answering") answer.current?.focus();
  }, [state]);
  if (state === "sent")
    return (
      <Wish>
        <span role="status" className="text-success">
          <Title icon={CircleCheck}>{texts.sent}</Title>
        </span>
      </Wish>
    );
  const send = async () => {
    if (!isAnswering) return setState("answering");
    setState("sending");
    const body = { id: task.id, done: true, answer: answer.current?.value ?? "" };
    const { ok } = await post("/api/me/task", body, language);
    setState(ok ? "sent" : "answering");
  };
  const { go, note, by, due } = task;
  const details = [
    by && `${texts.from} ${by}`,
    due && `${texts.due} ${dayAndMonth(`${due}T12:00:00`, language)}`,
  ].filter(Boolean);
  return (
    <Wish
      action={
        <>
          {go && (
            <AppButton variant="navy" data-tg={go} onClick={() => host.openPlace(go)}>
              {texts.open}
            </AppButton>
          )}
          <AppButton
            variant={isAnswering ? "gold" : "soft"}
            data-done={task.id}
            disabled={state === "sending"}
            onClick={() => void send()}
          >
            {isAnswering ? texts.send : texts.done}
          </AppButton>
        </>
      }
    >
      <Title icon={FilePen}>{task.title}</Title>
      {note && <span className="block whitespace-pre-wrap">{note}</span>}
      <small className="block text-[13.6px] text-muted">{details.join(" · ")}</small>
      {isAnswering && (
        <textarea
          ref={answer}
          rows={3}
          placeholder={texts.answer}
          aria-label={texts.answer}
          className={`${appInput} mt-2`}
        />
      )}
    </Wish>
  );
}

/** What waits besides the steps of the day: a later start of the subscription, messages, corrections, tasks. */
export function TrainerWishes({ plan, host }: { plan: DayPlan; host: AppHost }) {
  const texts = useTexts(DAY_TEXTS);
  const { language } = useLanguage();
  const tasks = plan.tasks.filter(({ done }) => !done);
  const { redo } = plan.hw;
  const starts = host.subscriptionStart;
  return (
    <>
      {starts && Date.parse(starts) > Date.now() && (
        <section id="tdEarly" className="mt-0 mb-5 flex gap-1.5 pt-1 text-[15px] leading-[1.8]">
          <CalendarDays aria-hidden className="mt-1 size-5 flex-none" />
          <span>
            {texts.startsOn}
            <b className="text-[#7a4f00]">{weekdayAndDay(starts, language)}</b>
            {texts.startsOnText}
          </span>
        </section>
      )}
      {(tasks.length > 0 || redo.length > 0 || host.unread > 0) && (
        <section id="tdNeed" className="mb-3 rounded-[14px] bg-white px-4 py-3 shadow-[0_1px_2px_rgb(16_24_40/.05)]">
          <h3 className="m-0 flex items-center gap-1.5 text-[14px] font-semibold text-[#7a5200]">
            <Pin aria-hidden className="size-4" /> {texts.need}
          </h3>
          <ul className="m-0 list-none p-0">
            {host.unread > 0 && (
              <Wish
                action={
                  <AppButton variant="navy" data-go="msgs">
                    {texts.read}
                  </AppButton>
                }
              >
                <Title icon={Mail}>{texts.unread(host.unread)}</Title>
              </Wish>
            )}
            {redo.map(({ id, t: title, to, hire }) => (
              <Wish
                key={`${id}/${to}`}
                action={
                  <AppButton
                    variant="gold"
                    onClick={() => host.openPlace(to || (hire ? "#hire" : `#hw/${id}`))}
                    {...(to && { "data-tg": to })}
                  >
                    {texts.correct}
                  </AppButton>
                }
              >
                <Title icon={RotateCcw}>{texts.redo}</Title>
                <German>{title}</German>
              </Wish>
            ))}
            {tasks.map((task) => (
              <Task key={task.id} task={task} host={host} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
