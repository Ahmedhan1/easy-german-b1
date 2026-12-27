import { Mic, Play, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type Answer, countWords, LEVELS, type Level } from "../../../placement/level";
import { Button } from "../../components/button";
import { inputClass } from "../../components/field";
import { useTexts } from "../../lib/language";
import { loadRecordings, speak, stopSpeaking } from "../../lib/speech";
import { useRecorder } from "../../lib/use-recorder";
import { type Clip, LISTENING, READING, SPEAKING, WRITING } from "./bank";
import { GermanText, NextButton, PartClock, QuestionForm, Step, Warning } from "./parts";
import {
  answerOf,
  ask,
  listeningLevels,
  MAX_STEPS,
  nextGrammar,
  type Question,
  readingLevels,
  startGrammar,
} from "./question-path";
import { PLACEMENT_TEXTS } from "./texts";

const levelName = (index: number): Level => LEVELS[index] ?? "A1";
const answersOf = (questions: Question[], chosen: (number | null)[]): Answer[] =>
  questions.map((question, index) => answerOf(question, chosen[index] ?? null));

export function Grammar({ start, onDone }: { start: number; onDone: (answers: Answer[]) => void }) {
  const texts = useTexts(PLACEMENT_TEXTS);
  const [path, setPath] = useState(() => startGrammar(start));
  const step = path.checking ? "✓" : `${path.step + 1}/${MAX_STEPS}`;
  const position = `${path.step}-${path.level}-${path.floor.length}-${path.checking}`;
  return (
    <Step
      part={0}
      title={`Teil 1 · Grammatik und Wortschatz · ${step}`}
      task={texts.grammarTask}
      clock={<PartClock seconds={15 * 60} onEnd={() => onDone(path.answers)} />}
      step={position}
    >
      <QuestionForm
        key={position}
        questions={path.questions}
        onAnswers={(chosen) => {
          const given = path.questions.map((question, index) => ({
            ...answerOf(question, chosen[index] ?? null),
            topic: question.topic,
          }));
          const next = nextGrammar(path, given);
          if (next) setPath(next);
          else onDone([...path.answers, ...given]);
        }}
      />
    </Step>
  );
}

interface PartProps<T> {
  /** The level of the tasks. */
  level: number;
  onDone: (result: T) => void;
}

export function Reading({ level, onDone }: PartProps<Answer[]>) {
  const task = useTexts(PLACEMENT_TEXTS).readingTask;
  const [pages] = useState(() =>
    readingLevels(level).map((lv) => ({ ...READING[lv], questions: READING[lv].items.map((item) => ask(item, lv)) })),
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const page = pages[index];
  if (!page) return null;
  return (
    <Step
      part={1}
      title={`Teil 2 · Lesen · Text ${index + 1}/${pages.length}`}
      task={task}
      clock={<PartClock seconds={12 * 60} onEnd={() => onDone(answers)} />}
      step={index}
    >
      <GermanText>
        <b>{page.title}</b>
        {"\n"}
        {page.text}
      </GermanText>
      <QuestionForm
        key={index}
        numbered
        questions={page.questions}
        onAnswers={(chosen) => {
          const all = [...answers, ...answersOf(page.questions, chosen)];
          setAnswers(all);
          if (index + 1 < pages.length) setIndex(index + 1);
          else onDone(all);
        }}
      />
    </Step>
  );
}

const MAX_PLAYS = 2;
const SPEED: Partial<Record<Level, number>> = { A1: 0.85, A2: 0.92 };

function PlayButton({ clip, level }: { clip: Clip; level: Level }) {
  const texts = useTexts(PLACEMENT_TEXTS);
  const [plays, setPlays] = useState(0);
  const left = [texts.twoLeft, texts.oneLeft, texts.noneLeft][plays];
  return (
    <div className="mt-2.5 mb-1 flex flex-wrap items-center gap-3.5">
      <Button
        id="play"
        variant="gold"
        disabled={plays >= MAX_PLAYS}
        onClick={() => {
          setPlays(plays + 1);
          void speak(clip.lines, SPEED[level]);
        }}
      >
        <Play aria-hidden className="size-5" /> {texts.play}
      </Button>
      <span id="pl" role="status" className="text-muted">
        {left}
      </span>
      <bdi lang="de" className="font-latin text-muted">
        «{clip.title}»
      </bdi>
    </div>
  );
}

export function Listening({ level, onDone }: PartProps<Answer[]>) {
  const task = useTexts(PLACEMENT_TEXTS).listeningTask;
  const [clips] = useState(() =>
    listeningLevels(level).flatMap((lv) =>
      LISTENING[lv].map((clip) => ({ clip, lv, questions: clip.items.map((item) => ask(item, lv)) })),
    ),
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  useEffect(() => {
    void loadRecordings();
    return stopSpeaking;
  }, []);
  const current = clips[index];
  if (!current) return null;
  return (
    <Step
      part={2}
      title={`Teil 3 · Hören · ${index + 1}/${clips.length}`}
      task={task}
      clock={<PartClock seconds={10 * 60} onEnd={() => onDone(answers)} />}
      step={index}
    >
      <PlayButton key={`play-${index}`} clip={current.clip} level={current.lv} />
      <QuestionForm
        key={index}
        numbered
        questions={current.questions}
        onAnswers={(chosen) => {
          stopSpeaking();
          const all = [...answers, ...answersOf(current.questions, chosen)];
          setAnswers(all);
          if (index + 1 < clips.length) setIndex(index + 1);
          else onDone(all);
        }}
      />
    </Step>
  );
}

export function Writing({ level, onDone }: PartProps<string>) {
  const texts = useTexts(PLACEMENT_TEXTS);
  const lv = levelName(level);
  const { task, min } = WRITING[lv];
  const [text, setText] = useState("");
  const [warning, setWarning] = useState<string>();
  const words = countWords(text);
  const finish = () => {
    if (words < Math.ceil(min / 2) && !warning) setWarning(texts.fewWords(words));
    else onDone(text.trim());
  };
  return (
    <Step
      part={3}
      title={`Teil 4 · Schreiben (${lv})`}
      task={texts.writingTask}
      clock={<PartClock seconds={15 * 60} onEnd={finish} />}
      step={0}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          finish();
        }}
      >
        <GermanText>
          <span id="wtask">{task}</span>
          {"\n"}
          <small className="text-[85%] text-muted">(ca. {min} Wörter)</small>
        </GermanText>
        <textarea
          id="wt"
          rows={9}
          lang="de"
          dir="ltr"
          spellCheck={false}
          aria-labelledby="wtask"
          placeholder="Schreiben Sie hier…"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className={`${inputClass} font-latin`}
        />
        <div id="wc" className="mb-2.5 text-[14px] text-muted">
          {words} {texts.words} {words < min ? `(${texts.aimFor} ${min})` : "✓"}
        </div>
        {warning && <Warning id="wwarn">{warning}</Warning>}
        <NextButton>{warning && texts.sureNoText}</NextButton>
      </form>
    </Step>
  );
}

const MAX_SECONDS = 90;

export function Speaking({ level, onDone }: PartProps<Blob | null>) {
  const texts = useTexts(PLACEMENT_TEXTS);
  const lv = levelName(level);
  const recorder = useRecorder(MAX_SECONDS);
  const [warned, setWarned] = useState(false);
  const finishing = useRef(false);
  const recording = recorder.state === "recording";
  const left = MAX_SECONDS - recorder.seconds;
  const status = {
    recording: `${texts.recording} ${recorder.seconds}s`,
    refused: texts.noMicrophone,
    idle: recorder.recording && `${texts.recorded} (${recorder.seconds}s)`,
  }[recorder.state];
  return (
    <Step
      part={4}
      title={`Teil 5 · Sprechen (${lv}) – ${texts.optional}`}
      task={texts.speakingTask}
      clock={
        <b id="clock">{recording ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "max 1:30"}</b>
      }
      step={0}
    >
      <GermanText>{SPEAKING[lv]}</GermanText>
      <div className="mt-2.5 mb-1 flex flex-wrap items-center gap-3.5">
        <Button id="rec" variant="gold" onClick={() => void (recording ? recorder.stop() : recorder.start())}>
          {recording ? <Square aria-hidden className="size-4 fill-current" /> : <Mic aria-hidden className="size-5" />}
          {recording ? texts.stop : recorder.recording ? texts.recordAgain : texts.record}
        </Button>
        <span id="rs" role="status" className="text-muted">
          {status}
        </span>
      </div>
      {recorder.address && !recording && (
        // biome-ignore lint/a11y/useMediaCaption: the student's own recording
        <audio id="pb" controls src={recorder.address} className="my-2 w-full" />
      )}
      <form
        className="mt-2.5"
        onSubmit={(event) => {
          event.preventDefault();
          if (finishing.current) return;
          finishing.current = true;
          void recorder.stop().then(onDone);
        }}
      >
        <NextButton>{texts.finish}</NextButton>
      </form>
      {warned && <Warning>{texts.noRecording}</Warning>}
      <Button
        id="skip"
        variant="soft"
        size="small"
        className="mt-2"
        onClick={() => (warned ? onDone(null) : setWarned(true))}
      >
        {warned ? texts.sureNoRecording : texts.skip}
      </Button>
    </Step>
  );
}
