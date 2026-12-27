import { Mic, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { useTexts } from "../../lib/language";
import { German } from "./parts";
import { FEEDBACK_TEXTS } from "./texts";

interface Common {
  cefr?: string;
  summary?: string;
  grammar?: number | null;
  vocabulary?: number | null;
  corrections?: { original: string; corrected: string; explanation: string }[];
  /** What the task asks for, and whether the text has it. */
  points?: { t: string; ok: boolean; q?: string }[];
}
export interface WritingFeedbackData extends Common {
  score?: number | null;
  /** The text is a copy of the example: there is no mark. */
  copied?: boolean;
  task_fulfilment?: number | null;
  coherence?: number | null;
  strengths?: string[];
  improve?: string[];
  improved_text?: string;
}
export interface SpeakingFeedbackData extends Common {
  fluency?: number | null;
  task?: number | null;
  transcript?: string;
  tips?: string[];
}

const Box = ({ title, children }: { title: ReactNode; children: ReactNode }) => (
  <section className="mt-3.5 rounded-[14px] border border-solid border-line bg-white p-[18px]">
    <h4 className="mt-0 mb-2 flex items-center gap-2 text-[16px] font-bold text-navy">{title}</h4>
    {children}
  </section>
);

function Meters({ values }: { values: [label: string, value: number | null | undefined][] }) {
  return (
    <div className="my-2.5 grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2.5">
      {values.map(
        ([label, value]) =>
          value != null && (
            <div key={label}>
              <small className="text-[13.6px]">
                {label} · <b>{value}</b>
              </small>
              <progress
                max={100}
                value={value}
                aria-label={label}
                className="block h-2 w-full appearance-none overflow-hidden rounded-lg border-0 bg-[#e9ecf4] [&::-moz-progress-bar]:bg-navy [&::-webkit-progress-bar]:bg-[#e9ecf4] [&::-webkit-progress-value]:bg-navy"
              />
            </div>
          ),
      )}
    </div>
  );
}

function Details({ points = [], corrections = [] }: Common) {
  const texts = useTexts(FEEDBACK_TEXTS);
  return (
    <>
      {points.length > 0 && (
        <div className="mt-2.5">
          <b>{texts.points}</b>
          <ul className="my-1 list-none p-0">
            {points.map((point) => (
              <li key={point.t} className={point.ok ? "text-success" : "text-danger"}>
                {point.ok ? "✓" : "✗"} <German>{point.t}</German>
                {point.ok && point.q && (
                  <small className="block text-muted">
                    <German>„{point.q}“</German>
                  </small>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {corrections.length > 0 && (
        <>
          <h4 className="mt-3 mb-1 text-[16px]">
            {texts.corrections} ({corrections.length})
          </h4>
          {corrections.map((correction) => (
            <div
              key={`${correction.original}→${correction.corrected}`}
              className="border-0 border-t border-dashed border-line py-2"
            >
              <div dir="ltr" lang="de" className="font-latin">
                <del className="text-danger">{correction.original}</del> →{" "}
                <ins className="font-bold text-success no-underline">{correction.corrected}</ins>
              </div>
              <small className="text-[13.6px] text-muted">{correction.explanation}</small>
            </div>
          ))}
        </>
      )}
    </>
  );
}

const Labelled = ({ label, items }: { label: string; items?: string[] | undefined }) =>
  items?.length ? (
    <div>
      <b>{label}:</b> {items.join(" · ")}
    </div>
  ) : null;

export function WritingFeedback({ data }: { data: WritingFeedbackData | null | undefined }) {
  const texts = useTexts(FEEDBACK_TEXTS);
  if (!data || (data.score == null && !data.copied)) return null;
  const rated = data.score != null;
  return (
    <Box
      title={
        <>
          <Sparkles aria-hidden className="size-5" /> {texts.writing} · <German>{rated && data.cefr}</German>
        </>
      }
    >
      <p className="mt-0">{data.summary}</p>
      {data.copied && <p className="mt-0">{texts.copied}</p>}
      {rated && (
        <Meters
          values={[
            [texts.score, data.score],
            [texts.task, data.task_fulfilment],
            [texts.grammar, data.grammar],
            [texts.vocabulary, data.vocabulary],
            [texts.coherence, data.coherence],
          ]}
        />
      )}
      <Labelled label={texts.strengths} items={data.strengths} />
      <Labelled label={texts.improve} items={data.improve} />
      <Details {...data} />
      {data.improved_text && (
        <>
          <h4 className="mt-3 mb-1 text-[16px]">{texts.improved}</h4>
          <div
            dir="ltr"
            lang="de"
            className="rounded-[10px] border border-solid border-line bg-white p-2.5 text-left font-latin whitespace-pre-wrap"
          >
            {data.improved_text}
          </div>
        </>
      )}
    </Box>
  );
}

export function SpeakingFeedback({ data }: { data: SpeakingFeedbackData | null | undefined }) {
  const texts = useTexts(FEEDBACK_TEXTS);
  if (data?.fluency == null) return null;
  return (
    <Box
      title={
        <>
          <Mic aria-hidden className="size-5" /> {texts.speaking} · <German>{data.cefr}</German>
        </>
      }
    >
      {data.transcript && (
        <>
          <small className="text-[13.6px] text-muted">{texts.heard}:</small>
          <div dir="ltr" lang="de" className="text-left font-latin italic">
            „{data.transcript}“
          </div>
        </>
      )}
      <p>{data.summary}</p>
      <Meters
        values={[
          [texts.fluency, data.fluency],
          [texts.grammar, data.grammar],
          [texts.vocabulary, data.vocabulary],
          [texts.task, data.task],
        ]}
      />
      <p className="text-[13.6px] text-muted">{texts.limits}</p>
      {data.tips && data.tips.length > 0 && (
        <>
          <b>{texts.tips}:</b>
          <ul>
            {data.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </>
      )}
      <Details {...data} />
    </Box>
  );
}
