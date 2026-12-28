import { MessageCircle, Trash2 } from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton } from "../../app/ui";
import { cutText, minuteAndSecond, type Tone } from "../notes/notes";
import { German } from "../student/parts";
import { SMALL } from "./kit";
import { NoteForm, type WorkId } from "./note-form";
import { type AnsweredQuestion, type Place, placeInText, type StaffNote } from "./work-place";

const HIGHLIGHT_TIME = 1800;
const TONES: Record<Tone, string> = {
  heading: "font-bold text-[#23408e]",
  right: "text-[#0a6b35]",
  wrong: "text-[#b42318]",
};

/** The letter under the finger, in the two ways browsers know. */
function letterAt({ clientX, clientY }: MouseEvent): [Node, number] | undefined {
  if ("caretPositionFromPoint" in document) {
    const place = document.caretPositionFromPoint(clientX, clientY);
    return place ? [place.offsetNode, place.offset] : undefined;
  }
  const range = (document as Document).caretRangeFromPoint(clientX, clientY);
  return range ? [range.startContainer, range.startOffset] : undefined;
}
function lengthUntil(box: Node, node: Node, offset: number) {
  const range = document.createRange();
  range.selectNodeContents(box);
  range.setEnd(node, offset);
  return range.toString().length;
}
/** What was marked in the text, or else the word that was tapped. */
function chosenPlace(box: HTMLElement, text: string, event: MouseEvent): Place | undefined {
  const selection = getSelection();
  if (selection?.rangeCount && !selection.isCollapsed) {
    const range = selection.getRangeAt(0);
    if (box.contains(range.commonAncestorContainer)) {
      const from = lengthUntil(box, range.startContainer, range.startOffset);
      return placeInText(text, from, from + range.toString().length);
    }
  }
  const [node, offset] = letterAt(event) ?? [];
  if (!node || !box.contains(node)) return;
  return placeInText(text, lengthUntil(box, node, offset ?? 0));
}

/** The numbers of the places are not part of the text: what is marked must fit what the student wrote. */
function StudentText({
  text,
  notes,
  onChoose,
  onOpen,
}: {
  text: string;
  notes: StaffNote[];
  onChoose: (place: Place) => void;
  onOpen: (id: number) => void;
}) {
  const choose = (event: MouseEvent<HTMLElement>) => {
    const mark = (event.target as HTMLElement).closest<HTMLElement>("[data-ntm]");
    if (mark) return onOpen(Number(mark.dataset.ntm));
    const place = chosenPlace(event.currentTarget, text, event);
    if (place) onChoose(place);
  };
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: a word is chosen by pointing at it; the button for a general comment works with every device
    <div
      lang="de"
      dir="ltr"
      title="اضغط على الكلمة أو ظلّل الجملة عشان تعلّق عليها"
      onClick={choose}
      className="ntT cursor-text rounded-xl border border-solid border-line bg-[#f7f9fd] px-3 py-2.5 text-left leading-[1.9] wrap-anywhere whitespace-pre-wrap hover:border-[#9db0d8]"
    >
      {cutText(text, notes).map(({ at, text: piece, tone, note }) =>
        note ? (
          <mark
            key={at}
            data-n={notes.findIndex(({ id }) => id === note.id) + 1}
            data-ntm={note.id}
            className="cursor-pointer rounded-[3px] border-0 border-b-2 border-solid border-[#d93651] bg-[#ffe1e4] text-inherit after:mx-0.5 after:rounded-full after:bg-[#b42318] after:px-1.5 after:py-px after:align-super after:font-latin after:text-[11px]/none after:font-bold after:text-white after:content-[attr(data-n)]"
          >
            {piece}
          </mark>
        ) : (
          <span key={at} className={tone && TONES[tone]}>
            {piece}
          </span>
        ),
      )}
    </div>
  );
}

function PlaceName({ note }: { note: StaffNote }) {
  if (note.part === "a")
    return (
      <>
        ⏱ من الثانية <bdi>{minuteAndSecond(note.a)}</bdi> في التسجيل
      </>
    );
  if (note.part === "q")
    return (
      <>
        السؤال {note.a + 1}: <German>{note.quote}</German>
      </>
    );
  if (note.part === "t") return <German className="r text-[#b42318] line-through">{note.quote}</German>;
  return "تعليق عام";
}

function NoteBox({
  note,
  number,
  isActive,
  onDelete,
}: {
  note: StaffNote;
  number: number;
  isActive: boolean;
  onDelete: () => void;
}) {
  return (
    <div
      data-nti={note.id}
      className={`ntN rounded-xl border border-s-4 border-solid border-line border-s-[#d93651] bg-white px-3 py-2 text-[14px] leading-[1.8] ${isActive ? "on ring-3 ring-[#ffd9de]" : ""}`}
    >
      <div className="flex justify-between gap-2">
        <span className="min-w-0 wrap-anywhere">
          <b>{number}.</b> <PlaceName note={note} />
          {note.fix && (
            <>
              {" "}
              ← <German className="g font-bold text-[#0a7a3d]">{note.fix}</German>
            </>
          )}
        </span>
        <AppButton variant="soft" data-ntd={note.id} aria-label="احذف التعليق" onClick={onDelete}>
          <Trash2 aria-hidden className="size-4" />
        </AppButton>
      </div>
      {note.body && <div className="whitespace-pre-wrap">{note.body}</div>}
      {note.voice && (
        // biome-ignore lint/a11y/useMediaCaption: the trainer's own words, recorded for one student
        <audio controls preload="none" src={`/api/admin/note-audio?id=${note.id}`} className="h-9.5 w-full" />
      )}
      <small className="text-[13px] text-muted">
        {note.done ? "✅ الطالب ضغط «فهمت»" : note.seen ? "👁 الطالب شافه" : "وصل للطالب، لسه ما فتحوش"}
      </small>
    </div>
  );
}

const Questions = ({ questions, onChoose }: { questions: AnsweredQuestion[]; onChoose: (place: Place) => void }) => (
  <ol className="fwQ m-0 list-none p-0">
    {questions.map(([question, answer, isRight, right], a) => (
      <li key={a} className="border-0 border-b border-dashed border-line py-2">
        <span className="ntQ float-end">
          <AppButton
            variant="soft"
            data-ntq={a}
            title="علّق على السؤال ده"
            aria-label={`علّق على السؤال ${a + 1}`}
            onClick={() => onChoose({ part: "q", a, b: 0, quote: question })}
          >
            <MessageCircle aria-hidden className="size-4" />
          </AppButton>
        </span>
        <b dir="ltr" lang="de">
          {a + 1}. {question}
        </b>
        <br />
        <span className={isRight ? "g text-[#0a7a3d]" : "r text-[#b42318]"}>
          {isRight ? "✅" : "❌"} إجابته: <German>{answer || "لم يجب"}</German>
        </span>
        {!isRight && (
          <>
            <br />
            <span className="g text-[#0a7a3d]">
              الصحيح: <German>{right}</German>
            </span>
          </>
        )}
      </li>
    ))}
  </ol>
);

/** A piece of work of a student, with comments on exact places; the notice of the student opens this place. */
export function WorkNotes({
  host,
  work,
  questions,
  text,
  audio,
  notes: start,
}: {
  host: AdminHost;
  work: WorkId;
  questions?: AnsweredQuestion[] | undefined;
  text?: string | undefined;
  /** The address of the recording. */
  audio?: string | undefined;
  notes: StaffNote[] | undefined;
}) {
  const [notes, setNotes] = useState(start ?? []);
  const [place, setPlace] = useState<Place>();
  const [active, setActive] = useState<number>();
  const box = useRef<HTMLDivElement>(null);
  const recording = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    if (active === undefined) return;
    box.current?.querySelector(`[data-nti="${active}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const timer = setTimeout(setActive, HIGHLIGHT_TIME, undefined);
    return () => clearTimeout(timer);
  }, [active]);

  function atThisSecond() {
    recording.current?.pause();
    setPlace({ part: "a", a: recording.current?.currentTime ?? 0, b: 0, quote: "" });
  }
  async function remove({ id }: StaffNote) {
    if (!(await host.ask("تمسح التعليق ده؟ هيختفي من عند الطالب كمان."))) return;
    const result = await host.send("notes", { del: id });
    if (result.ok) setNotes((all) => all.filter((other) => other.id !== id));
    else if (result.error) host.notify(`✗ ${result.error}`, false);
  }
  return (
    <div ref={box} data-ntw={`${work.user}/${work.src}/${work.id}`}>
      {questions && <Questions questions={questions} onChoose={setPlace} />}
      {text && <StudentText text={text} notes={notes} onChoose={setPlace} onOpen={setActive} />}
      {audio && (
        // biome-ignore lint/a11y/useMediaCaption: the student's own recording
        <audio ref={recording} controls preload="none" src={audio} className="ntA mt-1.5 w-full" />
      )}
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
        {text && (
          <span className={`${SMALL} inline-flex items-center gap-1.5 text-muted`}>
            <MessageCircle aria-hidden className="size-4 flex-none" /> اضغط على الكلمة الغلط (أو ظلّل الجملة) وعلّق عليها
          </span>
        )}
        {audio && (
          <AppButton variant="soft" data-nta onClick={atThisSecond}>
            <MessageCircle aria-hidden className="size-4" /> علّق على الثانية دي من التسجيل
          </AppButton>
        )}
        <AppButton variant="soft" data-ntg onClick={() => setPlace({ part: "w", a: 0, b: 0, quote: "" })}>
          <MessageCircle aria-hidden className="size-4" /> تعليق عام
        </AppButton>
      </div>
      {place && (
        <NoteForm
          key={`${place.part}${place.a}-${place.b}`}
          host={host}
          work={work}
          place={place}
          onCancel={() => setPlace(undefined)}
          onSent={(note) => {
            setNotes((all) => [...all, note]);
            setPlace(undefined);
          }}
        />
      )}
      {notes.length > 0 && (
        <div className="ntL mt-2 grid gap-2">
          {notes.map((note, index) => (
            <NoteBox
              key={note.id}
              note={note}
              number={index + 1}
              isActive={active === note.id}
              onDelete={() => void remove(note)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
