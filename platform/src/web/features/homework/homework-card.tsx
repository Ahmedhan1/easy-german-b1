import {
  BookOpen,
  CircleCheck,
  FileText,
  Headphones,
  Lightbulb,
  Lock,
  type LucideIcon,
  MailCheck,
  Mic,
  PenLine,
  Play,
  RotateCcw,
  School,
} from "lucide-react";
import type { ReactNode } from "react";
import type { AppHost } from "../../app/host";
import { appButton } from "../../app/ui";
import { dayAndMonth, shortDay } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { SpeakingFeedback, WritingFeedback } from "../student/feedback";
import { German } from "../student/parts";
import { HandIn } from "./hand-in";
import { distinctHistory, type Homework, type HomeworkStatus, isDone, isWaiting, splitTask } from "./plan";
import { HOMEWORK_TEXTS } from "./texts";

type Texts = (typeof HOMEWORK_TEXTS)["en"];

const SKILL_ICONS: Record<string, LucideIcon> = {
  lesen: BookOpen,
  hoeren: Headphones,
  schreiben: PenLine,
  sprechen: Mic,
  pruefung: FileText,
};
const STATUS_COLORS: Record<HomeworkStatus, string> = {
  open: "bg-[#fff1d6] text-[#8a5700]",
  late: "bg-[#fde7ea] text-danger",
  redo: "bg-[#fde7ea] text-danger",
  submitted: "bg-[#eef0ff] text-[#4b3fb5]",
  reviewed: "bg-[#e3f5ec] text-success",
  done: "bg-[#e3f5ec] text-success",
};

export const StatusChip = ({ status, children }: { status: HomeworkStatus; children: ReactNode }) => (
  <span className={`st ${status} flex-none rounded-full px-2.5 py-0.5 text-[13px] font-bold ${STATUS_COLORS[status]}`}>
    {children}
  </span>
);

/** One line of the page: icon, title, a smaller second line, and what stands at the end. */
export const Line = ({
  icon: Icon,
  title,
  details,
  children,
}: {
  icon: LucideIcon;
  title: ReactNode;
  details: ReactNode;
  children: ReactNode;
}) => (
  <>
    <Icon aria-hidden className="size-6 flex-none text-navy" />
    <span className="min-w-0 flex-[1_1_160px] leading-normal wrap-anywhere">
      <b>{title}</b>
      <small className="block text-[13.6px] text-muted">{details}</small>
    </span>
    {children}
  </>
);
export const lineBox = "flex min-h-[60px] items-center gap-3 px-4 py-3";
export const cardBox = "hw hwr mb-2.5 rounded-2xl border border-solid border-line bg-white p-0";

/** Only one homework is open at a time. */
export function FoldedCard({
  id,
  status,
  open,
  line,
  children,
}: {
  id?: string;
  status: HomeworkStatus;
  open?: boolean;
  line: ReactNode;
  children: ReactNode;
}) {
  return (
    <details
      id={id}
      name="hwr"
      open={open}
      className={`${cardBox} ${status} open:border-gold open:shadow-[0_8px_22px_rgb(30_42_68/.08)]`}
    >
      <summary className={`${lineBox} cursor-pointer list-none`}>{line}</summary>
      <div className="hwb px-4 pb-4">{children}</div>
    </details>
  );
}

export const Fold = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <details className="mt-2">
    <summary className="min-h-9 cursor-pointer text-muted">{title}</summary>
    {children}
  </details>
);

const GermanText = ({ children }: { children: string }) => (
  <div dir="ltr" lang="de" className="text-left font-latin wrap-anywhere whitespace-pre-wrap">
    {children}
  </div>
);

export function TrainerNote({ title, bad, children }: { title: string; bad?: boolean; children: ReactNode }) {
  const Icon = bad ? RotateCcw : School;
  return (
    <div
      className={`aibox mt-3.5 rounded-2xl border-[1.5px] border-solid p-[18px] whitespace-pre-wrap ${
        bad ? "border-[#f5c2c9] bg-[#fff5f6]" : "border-[#bfe6d0] bg-[#f3fbf6]"
      }`}
    >
      <b className={`mb-2 flex items-center gap-2 ${bad ? "text-danger" : "text-success"}`}>
        <Icon aria-hidden className="size-5" /> {title}
      </b>
      {children}
    </div>
  );
}

/** Leads to the marked places in the answer. */
export function CorrectionsLink({ version }: { version: { id: number; notes: number } }) {
  const texts = useTexts(HOMEWORK_TEXTS);
  if (!version.notes) return null;
  return (
    <button type="button" className={appButton("gold")} data-lgo={JSON.stringify(["fix", "sub", String(version.id)])}>
      <PenLine aria-hidden className="size-4" /> {texts.corrections(version.notes)}
    </button>
  );
}

function markText({ mark, lock, required }: Homework, texts: Texts, gate: boolean) {
  if (lock) return { text: lock.r === "prev" ? texts.lessonLocked(lock.t) : texts.weekLocked(lock.w), good: false };
  if (!gate || !mark || !required) return null;
  if (mark.st === "low") return { text: `✓ ${texts.mark.low(mark.g ?? 0)}`, good: true };
  if (mark.st === "redo") return { text: texts.mark.redo, good: false };
  if (mark.st !== "pass") return null;
  const by = mark.by === "ai" ? texts.mark.ai : mark.by === "staff" ? texts.mark.staff : texts.mark.counted;
  return { text: ["✓", mark.g != null && `${mark.g}% ·`, by].filter(Boolean).join(" "), good: true };
}

/** Subjects of the writing tasks in Arabic and English, by lesson. */
export type Subjects = Record<string, [arabic: string, english: string]>;

function useTitle(item: Homework, subjects: Subjects): ReactNode {
  const { language } = useLanguage();
  const texts = useTexts(HOMEWORK_TEXTS);
  const subject = item.ref?.[0] === "write" ? subjects[item.ref[2]] : undefined;
  const own = language !== "de" && subject?.[language === "ar" ? 0 : 1];
  const skill = texts.skills[item.skill as keyof Texts["skills"]];
  return (
    <>
      {skill && `${skill}: `}
      {own ? (
        <span dir="auto">{own}</span>
      ) : (
        <German>{item.title.replace(/^(Schreiben|Sprechen|Lesen|Hören) · /, "")}</German>
      )}
    </>
  );
}

interface HomeworkCardProps {
  item: Homework;
  host: AppHost;
  subjects: Subjects;
  open: boolean;
  gate: boolean;
  receipts: boolean;
  onSent: () => void;
}

export function HomeworkCard({ item, host, subjects, open, gate, receipts, onSent }: HomeworkCardProps) {
  const { language } = useLanguage();
  const texts = useTexts(HOMEWORK_TEXTS);
  const title = useTitle(item, subjects);
  const { submission } = item;
  const waiting = isWaiting(item);
  const done = isDone(item);
  const task = splitTask(item.task);
  const mark = markText(item, texts, gate);
  const history = distinctHistory(item);
  const graded = submission?.status === "reviewed";
  const icon = item.lock
    ? Lock
    : item.status === "redo"
      ? RotateCcw
      : waiting
        ? MailCheck
        : done
          ? CircleCheck
          : (SKILL_ICONS[item.skill] ?? FileText);
  const automatic = submission?.ai && (
    <>
      <WritingFeedback data={submission.ai.writing} />
      <SpeakingFeedback data={submission.ai.speaking} />
    </>
  );

  return (
    <FoldedCard
      id={`a${item.id}`}
      status={item.status}
      open={open}
      line={
        <Line
          icon={icon}
          title={title}
          details={`${texts.week} ${item.week || 1}${done ? "" : ` · ${texts.due}: ${dayAndMonth(item.due, language)}`}`}
        >
          <StatusChip status={item.status}>
            {waiting
              ? `✓ ${texts.arrived}`
              : item.status === "reviewed" && submission?.grade != null
                ? `${submission.grade}/100`
                : texts.status[item.status]}
          </StatusChip>
        </Line>
      }
    >
      {waiting && (
        <p className="mt-0 mb-2.5 font-semibold text-success">
          ✓ {texts.arrived}. {texts.arrivedNote}
        </p>
      )}
      {task.german.trim() && <div className="task whitespace-pre-wrap">{task.german}</div>}
      {task.arabic && language === "ar" && <p className="my-2">{task.arabic}</p>}
      {mark && (
        <p
          className={`hwmark my-2 flex items-center gap-1.5 text-[13.6px] font-semibold ${mark.good ? "text-success" : "text-danger"}`}
        >
          {item.lock && <Lock aria-hidden className="size-4" />} {mark.text}
        </p>
      )}
      {item.ref && (
        <p className="my-2">
          <button type="button" className={appButton("navy")} data-lgo={JSON.stringify(item.ref)}>
            <Play aria-hidden className="size-4" /> {texts.openExercise}
          </button>
        </p>
      )}
      {submission?.status === "redo" && (
        <TrainerNote
          bad
          title={`${texts.revise}${submission.grade != null ? ` · ${texts.grade} ${submission.grade}/100` : ""}`}
        >
          {submission.feedback}
        </TrainerNote>
      )}
      {graded && (
        <TrainerNote title={`${texts.trainerSays} · ${texts.grade} ${submission.grade}/100`}>
          {submission.feedback}
        </TrainerNote>
      )}
      {submission && submission.notes > 0 && (
        <p className="my-2">
          <CorrectionsLink version={submission} />
        </p>
      )}
      {graded && automatic ? <Fold title={texts.automatic}>{automatic}</Fold> : automatic}
      {item.model ? (
        <details className="mdl mt-2">
          <summary className="flex min-h-9 cursor-pointer items-center gap-1.5">
            <Lightbulb aria-hidden className="size-5" /> {texts.model}
          </summary>
          <GermanText>{item.model}</GermanText>
        </details>
      ) : (
        item.has_model && (
          <p className="my-1.5 flex items-center gap-1.5 text-[13.6px] text-muted">
            <Lock aria-hidden className="size-4" /> {texts.modelAfter}
          </p>
        )
      )}
      {history.length > 0 && (
        <Fold title={texts.earlier(history.length)}>
          {history.map((version) => (
            <div key={version.id} className="border-0 border-t border-solid border-line py-1.5">
              <small className="text-[13.6px] text-muted">
                {shortDay(version.created, language)} · {texts.status[version.status] ?? version.status}
                {version.grade != null && ` · ${version.grade}/100`}
              </small>
              {version.text && <GermanText>{version.text}</GermanText>}
              {version.feedback && (
                <div className="text-[13.6px]">
                  <b>{texts.trainerSays}:</b> {version.feedback}
                </div>
              )}
              <CorrectionsLink version={version} />
            </div>
          ))}
        </Fold>
      )}
      {submission && (submission.text || submission.audio_key) && submission.status !== "redo" && (
        <Fold title={texts.yourAnswer}>
          {submission.text && <GermanText>{submission.text}</GermanText>}
          {submission.audio_key && (
            // biome-ignore lint/a11y/useMediaCaption: the student's own voice
            <audio controls preload="none" src={`/api/me/note-audio?src=sub&sid=${submission.id}`} className="w-full" />
          )}
        </Fold>
      )}
      {!item.lock && <HandIn item={item} userId={host.user.id} receipts={receipts} onSent={onSent} />}
    </FoldedCard>
  );
}
