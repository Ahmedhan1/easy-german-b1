import { ArrowLeft, Check, GraduationCap, Headphones, Mic, Play, Pointer } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, CardTitle, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { weekdayAndTime } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { splitTask } from "../homework/plan";
import { German, Pill } from "../student/parts";
import {
  cutText,
  minuteAndSecond,
  type Note,
  type Piece,
  type Tone,
  type Work,
  type WorkKind,
  workAddress,
  wrongAndRight,
} from "./notes";
import { WORK_ICONS } from "./notices-page";
import { NOTES_TEXTS } from "./texts";

const HIGHLIGHT_TIME = 2500;
const QUOTE_LENGTH = 80;

export async function loadWork(host: AppHost, kind: string, id: string): Promise<Work | undefined> {
  const address = workAddress(kind, id);
  for (const notice of host.notices.list()) if (!notice.seen && notice.go === address) host.notices.seen(notice);
  const work = await host.loadFresh<Work | { ok: false }>(
    `/api/me/notes?src=${encodeURIComponent(kind)}&id=${encodeURIComponent(id)}`,
  );
  return work.ok ? work : undefined;
}

const TONES: Record<Tone, string> = {
  heading: "font-bold text-[#23408e]",
  right: "text-[#0a6b35]",
  wrong: "text-[#b42318]",
};

/** The text of the student; a coloured place leads to its correction. */
function MarkedText({
  pieces,
  numberOf,
  address,
  onOpen,
}: {
  pieces: Piece[];
  numberOf: (note: Note) => number;
  address: string;
  onOpen: (note: Note) => void;
}) {
  return (
    <div id="fxT" lang="de" dir="ltr" className="font-latin text-[17px]/[2.1] wrap-anywhere whitespace-pre-wrap">
      {pieces.map(({ at, text, tone, note }) =>
        note ? (
          <mark
            key={at}
            data-m={note.id}
            className={`rounded-sm border-0 border-b-3 border-solid px-[3px] py-0.5 text-ink ${note.done ? "border-[#2e9e5b] bg-[#e3f6ea]" : "border-[#d93651] bg-[#ffe1e4]"}`}
          >
            <a
              href={address}
              onClick={(event) => {
                event.preventDefault();
                onOpen(note);
              }}
              className="text-ink no-underline"
            >
              {text}
              <sup
                className={`mx-0.5 rounded-full px-1.5 py-0.5 text-[12px]/none font-bold text-white ${note.done ? "bg-[#1f7a45]" : "bg-[#d93651]"}`}
              >
                {numberOf(note)}
              </sup>
            </a>
          </mark>
        ) : (
          <span key={at} className={tone && TONES[tone]}>
            {text}
          </span>
        ),
      )}
    </div>
  );
}

const Side = ({ label, look, children }: { label: string; look: string; children: ReactNode }) => (
  <div className={`min-w-0 rounded-xl px-3 py-2 wrap-anywhere ${look}`}>
    <small className="mb-0.5 block font-bold">{label}</small>
    {children}
  </div>
);

interface NoteCardProps {
  note: Note;
  number: number;
  work: Work;
  isActive: boolean;
  isBusy: boolean;
  onListen: (second: number) => void;
  onDone: () => void;
  onAsk: (quote: string) => void;
}
function NoteCard({ note, number, work, isActive, isBusy, onListen, onDone, onAsk }: NoteCardProps) {
  const texts = useTexts(NOTES_TEXTS);
  const { question, isRight, wrong, right } = wrongAndRight(note, work.q);
  const look = note.done ? "k border-s-[#2e9e5b] bg-[#fafefb]" : "border-s-[#d93651] bg-white";
  return (
    <article
      id={`fx${note.id}`}
      className={`fxN mt-3 scroll-mt-[90px] rounded-2xl border border-s-5 border-solid border-line px-4 py-3.5 ${look} ${isActive ? "on ring-4 ring-[#ffd2d9]" : ""}`}
    >
      <h4 className="mt-0 mb-2 text-[15px] font-bold">
        {number}.{" "}
        {note.part === "a" ? (
          <>
            <Mic aria-hidden className="inline size-4" /> {texts.recording} · {minuteAndSecond(note.a)}
          </>
        ) : question === undefined ? (
          note.part !== "t" && texts.wholeWork
        ) : (
          <>
            {texts.question(note.a + 1)}: <German>{question}</German>
          </>
        )}
      </h4>
      {(wrong || right) && (
        <div className="grid grid-cols-2 gap-2 max-[521px]:grid-cols-1">
          {wrong && (
            <Side label={isRight ? texts.yourAnswer : texts.wrong} look="r bg-[#fff1f3]">
              <German
                className={`block text-[17px] font-semibold ${isRight ? "" : "line-through decoration-[#d93651]"}`}
              >
                {wrong}
              </German>
            </Side>
          )}
          {right && (
            <Side label={texts.right} look="g bg-[#edfaf2]">
              <German className="block text-[17px] font-semibold">{right}</German>
            </Side>
          )}
        </div>
      )}
      {note.body && (
        <p className="mt-2.5 mb-0 whitespace-pre-wrap">
          <b>{texts.why}:</b> <bdi>{note.body}</bdi>
        </p>
      )}
      {note.voice && (
        <>
          <p className="mt-2.5 mb-0 flex items-center gap-1.5 text-[14px] font-bold">
            <Headphones aria-hidden className="size-4" /> {texts.voice}
          </p>
          {/* biome-ignore lint/a11y/useMediaCaption: the trainer's own words, recorded for one student */}
          <audio controls preload="metadata" src={`/api/me/note-audio?id=${note.id}`} className="mt-2 w-full" />
        </>
      )}
      <div className="mt-2.5 flex flex-wrap gap-2">
        {note.part === "a" && (
          <AppButton variant="soft" data-at={note.a} onClick={() => onListen(note.a)}>
            <Play aria-hidden className="size-4" /> {texts.hear(minuteAndSecond(note.a))}
          </AppButton>
        )}
        <AppButton variant={note.done ? "soft" : "gold"} data-ok={note.id} disabled={isBusy} onClick={onDone}>
          {note.done ? (
            texts.undo
          ) : (
            <>
              <Check aria-hidden className="size-4" /> {texts.understood}
            </>
          )}
        </AppButton>
        <AppButton
          variant="soft"
          data-ask
          onClick={() => onAsk((wrong || right || note.body || work.title).slice(0, QUOTE_LENGTH))}
        >
          {texts.ask}
        </AppButton>
      </div>
    </article>
  );
}

function BackToNotices() {
  const texts = useTexts(NOTES_TEXTS);
  return (
    <p className="mt-0 mb-1.5">
      <AppButton variant="soft" data-go="alerts">
        <ArrowLeft aria-hidden className="size-4 rtl:rotate-180" /> {texts.back}
      </AppButton>
    </p>
  );
}

/** Where to go on: hand in again, the place in the book, or the exercise. */
function NextSteps({ work, host }: { work: Work; host: AppHost }) {
  const texts = useTexts(NOTES_TEXTS);
  const [section, ...place] = work.go ?? [];
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {work.asg && work.status === "redo" && (
        <AppButton variant="navy" data-asg={work.asg} onClick={() => host.openPlace(`#hw/${work.asg}`)}>
          {texts.again}
        </AppButton>
      )}
      {work.book ? (
        <a href={work.book} className={appButton("navy")}>
          {texts.openBook}
        </a>
      ) : (
        section &&
        host.hasSection(section) && (
          <AppButton variant="soft" data-lgo={JSON.stringify([section, place[0], place[1]])}>
            <Play aria-hidden className="size-4" /> {texts.open}
          </AppButton>
        )
      )}
    </div>
  );
}

function TaskText({ task }: { task: string }) {
  const { german, arabic } = splitTask(task);
  const { language } = useLanguage();
  return (
    <div dir="ltr" className="font-latin text-left text-[14px] whitespace-pre-wrap">
      {language === "ar" && arabic ? `${german} / ${arabic}` : german}
    </div>
  );
}

/** One piece of work with the comments of the trainer on the exact place: a word, a second of the recording, a question. */
export function CorrectionPage({
  host,
  kind,
  id,
  work,
}: {
  host: AppHost;
  kind: string;
  id: string;
  work: Work | undefined;
}) {
  const texts = useTexts(NOTES_TEXTS);
  const { language } = useLanguage();
  const [notes, setNotes] = useState(work?.notes ?? []);
  const [active, setActive] = useState<number>();
  const [busy, setBusy] = useState<number>();
  const [failed, setFailed] = useState(false);
  const recording = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(setActive, HIGHLIGHT_TIME, undefined);
    return () => clearTimeout(timer);
  }, [active]);

  if (!work)
    return (
      <>
        <BackToNotices />
        <ViewTitle>{texts.yourWork}</ViewTitle>
        <AppCard>{texts.gone}</AppCard>
      </>
    );

  const address = workAddress(kind, id);
  const jump = (note: Note) => {
    setActive(note.id);
    document.getElementById(`fx${note.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const listen = (second: number) => {
    const audio = recording.current;
    if (!audio) return;
    const start = () => {
      audio.currentTime = Math.max(0, second - 1);
      void audio.play().catch(() => undefined);
    };
    if (audio.readyState > 0) return start();
    audio.addEventListener("loadedmetadata", start, { once: true });
    audio.load();
  };
  const toggleDone = async (note: Note) => {
    const off = Boolean(note.done);
    setBusy(note.id);
    const { ok } = await post("/api/me/notes", { done: note.id, off }, language);
    setBusy(undefined);
    setFailed(!ok);
    if (!ok) return;
    const next = notes.map((other) =>
      other.id === note.id ? { ...other, done: off ? null : new Date().toISOString() } : other,
    );
    setNotes(next);
    const open = next.find(({ done }) => !done);
    if (!off && open) jump(open);
  };

  const Icon = WORK_ICONS[kind as WorkKind];
  return (
    <>
      <BackToNotices />
      <ViewTitle>
        <span className="inline-flex items-center gap-2">
          {Icon && <Icon aria-hidden className="size-6 flex-none" />}
          <bdi lang={work.title ? "de" : undefined}>{work.title || texts.yourWork}</bdi>
        </span>
      </ViewTitle>
      <AppCard>
        <div className="flex flex-wrap items-center gap-2">
          {work.at && <small className="text-[13.6px] text-muted">{weekdayAndTime(work.at, language)}</small>}
          {work.grade != null && (
            <Pill>
              {texts.grade} {work.grade}/100
            </Pill>
          )}
        </div>
        {work.task && (
          <details className="my-1.5">
            <summary className="cursor-pointer text-[14px] text-muted">{texts.task}</summary>
            <TaskText task={work.task} />
          </details>
        )}
        {work.text && (
          <>
            <h3 className="mt-2 mb-1 text-[17px] font-bold">{texts.yourWork}</h3>
            {notes.some(({ part }) => part === "t") && (
              <p className="mt-0 flex items-center gap-1.5 text-[14px] text-muted">
                <Pointer aria-hidden className="size-4 flex-none" /> {texts.tap}
              </p>
            )}
            <MarkedText
              pieces={cutText(work.text, notes)}
              numberOf={(note) => notes.indexOf(note) + 1}
              address={address}
              onOpen={jump}
            />
          </>
        )}
        {work.audio && (
          <>
            <h3 className="mt-2.5 mb-1 flex items-center gap-1.5 text-[17px] font-bold">
              <Mic aria-hidden className="size-5" /> {texts.recording}
            </h3>
            {/* biome-ignore lint/a11y/useMediaCaption: the student's own recording */}
            <audio
              id="fxA"
              ref={recording}
              controls
              preload="metadata"
              src={`/api/me/note-audio?src=${encodeURIComponent(kind)}&sid=${encodeURIComponent(id)}`}
              className="mt-2 w-full"
            />
          </>
        )}
      </AppCard>
      {work.feedback && (
        <section className="mt-3 rounded-[14px] border border-solid border-[#bfe6d0] bg-[#f3fbf6] p-4">
          <div className="text-success">
            <CardTitle>
              <GraduationCap aria-hidden className="size-5" /> {texts.trainerSays}
            </CardTitle>
          </div>
          <div className="whitespace-pre-wrap">
            <bdi>{work.feedback}</bdi>
          </div>
        </section>
      )}
      <p role="status" className={`my-0 font-semibold text-danger ${failed ? "py-2" : ""}`}>
        {failed && texts.failed}
      </p>
      {notes.map((note, index) => (
        <NoteCard
          key={note.id}
          note={note}
          number={index + 1}
          work={work}
          isActive={active === note.id}
          isBusy={busy === note.id}
          onListen={listen}
          onDone={() => void toggleDone(note)}
          onAsk={(quote) => host.ask({ q: quote, go: address })}
        />
      ))}
      {notes.length === 0 && !work.feedback && (
        <AppCard className="mt-3">{work.status === "submitted" ? texts.notMarked : texts.noNotes}</AppCard>
      )}
      <NextSteps work={work} host={host} />
    </>
  );
}
