import { Mic, NotebookText } from "lucide-react";
import { useState } from "react";
import { canRecord, usePageRecorder } from "../../app/kept-recorder";
import { AppButton } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { countWords } from "../lessons/check-writing";
import { GoTo, Say } from "../lessons/parts";
import { StopMark } from "../lessons/practice-parts";
import { PRACTICE_TEXTS } from "../lessons/texts-practice";
import { German } from "../student/parts";
import { ANSWER_FIELD, GERMAN, Hint, type PageProps, Part, PartTitle } from "./parts";
import { BOOK_TEXTS } from "./texts";

const read = (key: string) => {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
};
const write = (key: string, text: string) => {
  try {
    localStorage.setItem(key, text);
  } catch {
    // a browser without storage: the text stays on the page
  }
};

/** A text of the student: kept in this browser while writing, and in the student's file when it is sent. */
function OwnText({
  id,
  label,
  draft,
  rows,
  onSend,
}: {
  id: string;
  label: string;
  draft: string;
  rows: number;
  onSend: (text: string) => void;
}) {
  const texts = useTexts(BOOK_TEXTS).speak;
  const practice = useTexts(PRACTICE_TEXTS);
  const [text, setText] = useState(() => read(draft));
  const [message, setMessage] = useState("");
  function send() {
    if (countWords(text) < 5) return setMessage(texts.tooShort);
    onSend(text.trim());
    setMessage(texts.kept);
  }
  return (
    <>
      <textarea
        id={id}
        rows={rows}
        lang="de"
        spellCheck={false}
        aria-label={label}
        value={text}
        onChange={({ target: { value } }) => {
          setText(value);
          setMessage("");
          write(draft, value);
        }}
        className={ANSWER_FIELD}
      />
      <p className="mt-2 mb-0 flex flex-wrap items-center gap-2">
        <AppButton variant="gold" data-send={id} onClick={send}>
          {texts.keep}
        </AppButton>
        <span className="text-[14px] text-muted">{practice.words(countWords(text))}</span>
        <b role="status">{message}</b>
      </p>
    </>
  );
}

function Recorder({ onRecorded }: { onRecorded: () => void }) {
  const texts = useTexts(BOOK_TEXTS).speak;
  const { recording, toggle } = usePageRecorder(onRecorded);
  if (!canRecord()) return <Hint>{texts.noMicrophone}</Hint>;
  const isRecording = recording.state === "recording";
  const { seconds } = recording;
  return (
    <>
      <p className="flex flex-wrap items-center gap-2">
        <AppButton variant="gold" id="cbRc" onClick={() => void toggle()}>
          {isRecording ? <StopMark /> : <Mic aria-hidden className="size-4.5" />}
          {isRecording ? texts.stop : texts.record}
        </AppButton>
        <span id="cbRt" role={recording.state === "refused" ? "alert" : undefined}>
          {recording.state === "refused" && texts.noMicrophone}
          {isRecording && `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`}
        </span>
      </p>
      {recording.address && !isRecording && (
        // biome-ignore lint/a11y/useMediaCaption: the student's own voice
        <audio id="cbAu" controls src={recording.address} className="w-full" />
      )}
      <p className="text-[14px] text-muted">{texts.recordAbout}</p>
    </>
  );
}

/** The speaking task, the student's own view and the writing task. */
export function SpeakPage({ chapter, number, keeper, onScore, account }: PageProps & { account: number }) {
  const texts = useTexts(BOOK_TEXTS).speak;
  const [title, task] = chapter.P;
  const draft = (id: string) => `ddCb${account}.${number}.${id}`;
  const send = (page: string, about: string) => (text: string) => {
    keeper.keepText({ k: "book", lv: "C1", id: `${number}-${page}` }, about, text);
    onScore(100);
  };
  return (
    <>
      <Part>
        <PartTitle>
          <Mic aria-hidden className="size-5" /> {texts.task}: <German>{title}</German>
        </PartTitle>
        <p lang="de" className={`text-[18px]/[1.7] ${GERMAN}`}>
          {task}
        </p>
        <h4 className="mt-4 mb-1 text-[15px] font-bold">{texts.phrases}</h4>
        {chapter.A.map((phrase) => (
          <div key={phrase} className="flex min-h-10 items-center gap-2 py-0.5 [direction:ltr]">
            <span lang="de" className={`flex-1 ${GERMAN}`}>
              {phrase}
            </span>
            {/* a phrase with a gap in the middle has no recording */}
            {!/….+…/.test(phrase) && <Say text={phrase} keeper={keeper} />}
          </div>
        ))}
        <Recorder onRecorded={() => onScore(100)} />
        <h4 className="mt-4 mb-1 text-[15px] font-bold">{texts.check}</h4>
        {chapter.C.map((point) => (
          <label key={point} className="flex min-h-11 items-center gap-2 [direction:ltr]">
            <input type="checkbox" className="size-[22px] flex-none accent-navy" />
            <span lang="de" className={GERMAN}>
              {point}
            </span>
          </label>
        ))}
        {chapter.s && (
          <p className="mb-0">
            <GoTo to={["speak", "C1", chapter.s]} variant="soft">
              <span className="whitespace-normal">
                {texts.practice}: <German>{chapter.st}</German>
              </span>
            </GoTo>
          </p>
        )}
      </Part>
      <Part>
        <PartTitle>{texts.opinion}</PartTitle>
        <Hint>{texts.opinionAbout}</Hint>
        <ul lang="de" className={`pl-5 ${GERMAN}`}>
          {chapter.T.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
        <OwnText
          id="cbM"
          label={texts.opinion}
          draft={draft("cbM")}
          rows={4}
          onSend={send("memo", chapter.T.join(" "))}
        />
      </Part>
      <Part>
        <PartTitle>
          <NotebookText aria-hidden className="size-5" /> {texts.writing}
        </PartTitle>
        {chapter.V ? (
          <>
            <p lang="de" className={GERMAN}>
              {chapter.V}
            </p>
            <OwnText id="cbW" label={texts.writing} draft={draft("cbW")} rows={9} onSend={send("write", chapter.V)} />
          </>
        ) : (
          <GoTo to={["write", "C1", chapter.w]} variant="navy">
            <span className="whitespace-normal">{texts.toWriting}</span>
          </GoTo>
        )}
      </Part>
    </>
  );
}
