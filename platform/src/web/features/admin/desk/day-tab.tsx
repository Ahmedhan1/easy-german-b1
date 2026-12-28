import { Trash2 } from "lucide-react";
import { dayAndMonth, shortMoment } from "../../../../shared/cairo";
import { AppButton } from "../../../app/ui";
import { stepIcon } from "../../day/step-icons";
import { SMALL } from "../kit";
import { Block, Line, Muted, NumberTile, NumberTiles, Tag } from "./parts";
import { achievementsOf, addressOf, bookProgressText, type PlanDay, type Task } from "./student";
import type { TabProps } from "./student-page";
import { TaskForm } from "./task-form";

function TaskLine({ task, page }: { task: Task; page: TabProps }) {
  const { id, title, note, by, at, due, done, answer, go, ok } = task;
  const details = [
    `بعتها ${by} ${dayAndMonth(at)}`,
    due && `لحد ${dayAndMonth(`${due}T12:00:00Z`)}`,
    done ? `خلّصها ${shortMoment(done)}` : "لسه ما خلّصهاش",
  ];
  const remove = async () => {
    if (await page.host.ask("تمسح المهمة دي؟ هتختفي من عند الطالب.")) await page.change("task", { del: id });
  };
  return (
    <Line
      data-tk={id}
      sign={done ? "✓" : "…"}
      isDone={Boolean(done)}
      actions={
        <>
          {go && (
            <AppButton variant="soft" data-pl={go} onClick={() => page.see(go)}>
              افتح المكان
            </AppButton>
          )}
          {done && !ok && (
            <AppButton variant="navy" data-ok={id} onClick={() => page.change("task", { ok: id })}>
              شفتها ✓
            </AppButton>
          )}
          <AppButton variant="soft" data-del={id} aria-label="امسح المهمة" onClick={remove}>
            <Trash2 aria-hidden className="size-4" />
          </AppButton>
        </>
      }
    >
      <b>{title}</b>
      {note && (
        <>
          <br />
          {note}
        </>
      )}
      <br />
      <Muted>{details.filter(Boolean).join(" · ")}</Muted>
      {answer && (
        <div
          dir="auto"
          className="dkV mt-2 rounded-[14px] border border-solid border-line px-3.5 py-2.5 whitespace-pre-wrap"
        >
          {answer}
        </div>
      )}
    </Line>
  );
}

function Step({ step, number, page }: { step: PlanDay["day"]["tasks"][number]; number: number; page: TabProps }) {
  const { k, s, t, x, o, ok, giv, pr } = step;
  const Icon = stepIcon(k);
  const address = addressOf(step);
  const progress = pr && !ok ? bookProgressText(pr) : "";
  return (
    <Line
      sign={ok ? "✓" : number}
      isDone={Boolean(ok)}
      actions={
        address && (
          <>
            <AppButton variant="soft" data-pl={address} onClick={() => page.see(address)}>
              افتحها زي ما هو شايفها
            </AppButton>
            <AppButton
              variant="soft"
              data-fw={address}
              data-q={t}
              onClick={() => page.write({ about: { q: t, go: address } })}
            >
              ↪ ابعتهاله مع رسالة
            </AppButton>
          </>
        )
      }
    >
      <Muted>
        <Icon className="me-1 inline size-4 align-[-3px]" />
        {s}
        {o ? " · إضافي" : ""}
      </Muted>
      <br />
      <b>
        <bdi>{t}</bdi>
      </b>
      {x && (
        <>
          <br />
          <Muted>{x}</Muted>
        </>
      )}
      {giv && (
        <>
          <br />
          <Tag tone="good">محسوبة له بقرار: {giv}</Tag>
        </>
      )}
      {progress && (
        <>
          <br />
          <Tag tone="attention">{progress}</Tag>
        </>
      )}
    </Line>
  );
}

function DayBlock({ day: plan, page }: { day: PlanDay; page: TabProps }) {
  const { n, N, pos, fin, day } = plan;
  return (
    <Block>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="m-0">
          اليوم {n} من {N}: {day.title}{" "}
          {n === pos ? <Tag tone="attention">واقف هنا دلوقتي</Tag> : fin ? <Tag tone="good">خلّصه</Tag> : null}
        </h3>
        <span className="flex gap-1.5">
          {n > 1 && (
            <AppButton variant="soft" data-day={n - 1} onClick={() => page.showDay(n - 1)}>
              → اليوم {n - 1}
            </AppButton>
          )}
          {pos > 0 && pos !== n && (
            <AppButton variant="navy" data-day={pos} onClick={() => page.showDay(pos)}>
              يومه الحالي
            </AppButton>
          )}
          {n < N && (
            <AppButton variant="soft" data-day={n + 1} onClick={() => page.showDay(n + 1)}>
              اليوم {n + 1} ←
            </AppButton>
          )}
        </span>
      </div>
      <p className="mt-1 mb-1.5 text-muted">🎯 {day.goal}</p>
      {day.tasks.map((step, place) => (
        <Step key={place} step={step} number={place + 1} page={page} />
      ))}
      <p className={`${SMALL} mt-2.5 mb-0 text-muted`}>
        الطالب شايف نفس الخطوات دي بنفس الترتيب في «يومي». اللي بيخلص من المنصة بيتعلّم ✓ لوحده.
      </p>
    </Block>
  );
}

/** The day of the student, step by step as they see it, and the tasks this trainer gave. */
export function DayTab(page: TabProps) {
  const { student, host, refresh, open } = page;
  const { sum, tasks, day } = student;
  const isNew = ({ done, ok }: Task) => Boolean(done) && !ok;
  const finished = tasks.filter(isNew);
  const others = tasks.filter((task) => !isNew(task)).reverse();
  return (
    <>
      {sum && (
        <Block id="dkSum" title="📊 إنجازه من أول الاشتراك">
          <NumberTiles>
            {achievementsOf(sum).map(({ icon, value, text, to }) => (
              <NumberTile
                key={text}
                data-go={to === "report" ? "steps" : to}
                value={`${icon} ${value}`}
                onClick={() => (to === "hw" ? open("hw") : open("file", to))}
              >
                {text}
              </NumberTile>
            ))}
          </NumberTiles>
          <p className={`${SMALL} mt-2 mb-0 text-muted`}>اضغط على أي رقم تفتح اللي عمله بالتفصيل.</p>
        </Block>
      )}
      {finished.length > 0 && (
        <Block marked title="📌 مهام خلّصها ومستنية تشوفها">
          {finished.map((task) => (
            <TaskLine key={task.id} task={task} page={page} />
          ))}
        </Block>
      )}
      {day ? (
        <DayBlock day={day} page={page} />
      ) : (
        <Block>باقة الطالب ده من غير خطة يومية. استخدم المهام والواجبات.</Block>
      )}
      <Block title="📌 ابعتله مهمة">
        <p className={`${SMALL} m-0 text-muted`}>بتظهرله فوق في «يومي» وفي «واجباتي» لحد ما يخلصها، ويوصلك رده هنا.</p>
        <TaskForm key={tasks.length} host={host} student={student} onSent={refresh} />
        {others.length > 0 && (
          <>
            <h3 className="mt-4 mb-0">المهام اللي بعتها</h3>
            {others.map((task) => (
              <TaskLine key={task.id} task={task} page={page} />
            ))}
          </>
        )}
      </Block>
    </>
  );
}
