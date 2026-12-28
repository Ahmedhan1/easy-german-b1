import { type ReactNode, useEffect, useRef, useState } from "react";
import { useTexts } from "../../lib/language";
import { feedback } from "../effects";
import { useMessages } from "../messages";
import { Overlay } from "../overlay";
import type { Preferences } from "../preferences";
import { Recall } from "../recall";
import { useStore } from "../store";
import type { Translated } from "../story";
import { useStoryText } from "../use-story-text";
import { type Chapter, CLUES, type ClueId, type Level, type Progress, requiredClues } from "./chapter";
import { DepartureBoard, MarkedText } from "./documents";
import { STATION_TEXTS } from "./texts";

export type StationPreferences = Preferences<{ vol: number; tr: boolean; timer: boolean }>;

export function Window({
  label,
  closeLabel,
  onClose,
  children,
}: {
  label: string;
  closeLabel?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const texts = useTexts(STATION_TEXTS);
  return (
    <Overlay label={label} onClose={onClose}>
      <div className="grid w-full place-items-center">
        {children}
        <div className="ovbar w-full max-w-[760px]">
          <button type="button" className="abtn ghost" data-x onClick={onClose}>
            {closeLabel ?? texts.close}
          </button>
        </div>
      </div>
    </Overlay>
  );
}

function Translation({ text, preferences }: { text: Translated; preferences: StationPreferences }) {
  const { meaning, helpLanguage } = useStoryText();
  return (
    <p className="tr" lang={helpLanguage} hidden={!useStore(preferences).tr}>
      {meaning(text)}
    </p>
  );
}

/** A line of the story with its speaker. Without `onNext` the story goes on by itself. */
export function SpokenLine({
  chapter,
  who,
  text,
  onReplay,
  onNext,
  preferences,
}: {
  chapter: Chapter;
  who: string;
  text: Translated;
  onReplay: (() => void) | undefined;
  onNext: (() => void) | undefined;
  preferences: StationPreferences;
}) {
  const texts = useTexts(STATION_TEXTS);
  const { own } = useStoryText();
  const speaker = chapter.cast[who];
  useEffect(() => {
    if (!onNext) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if ((event.target as Element).closest?.("button,input,summary,[role=dialog]")) return;
      event.preventDefault();
      onNext();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onNext]);
  return (
    <>
      <div className={`who${speaker ? "" : " you"}`}>
        <Avatar chapter={chapter} who={who} />
        <span>
          <b>{speaker?.name ?? texts.you}</b> <small>{own(speaker?.role)}</small>
        </span>
        {onReplay && (
          <button type="button" className="ib rp" aria-label={texts.replay} onClick={onReplay}>
            ↺
          </button>
        )}
      </div>
      <p className={`cap${who === "pa" ? " pa" : ""}`} lang="de">
        <MarkedText text={text.de} chapter={chapter} />
      </p>
      <Translation text={text} preferences={preferences} />
      {onNext && (
        <div className="next">
          <button type="button" className="abtn sm" id="nx" onClick={onNext}>
            {texts.next} →
          </button>
        </div>
      )}
    </>
  );
}

function Avatar({ chapter: { art }, who }: { chapter: Chapter; who: string }) {
  const picture = art[`av_${who}`];
  return <span className="av" aria-hidden="true" style={picture ? { backgroundImage: `url('${picture}')` } : {}} />;
}

interface Choice {
  id: string;
  mark: string;
  text: ReactNode;
}
function Choices({ choices, onChoose }: { choices: Choice[]; onChoose: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.querySelector("button")?.focus(), []);
  return (
    <div ref={box} className="ch">
      {choices.map(({ id, mark, text }) => (
        <button
          key={id}
          type="button"
          data-c={id}
          onClick={(event) => {
            feedback.tap(event.currentTarget);
            onChoose(id);
          }}
        >
          <span className="k">{mark}</span>
          {text}
        </button>
      ))}
    </div>
  );
}

function GermanChoice({ text, preferences }: { text: Translated; preferences: StationPreferences }) {
  const { meaning, helpLanguage } = useStoryText();
  return (
    <span lang="de">
      {text.de}
      {useStore(preferences).tr && <small lang={helpLanguage}>{meaning(text)}</small>}
    </span>
  );
}

export function LevelChoice({ teaser, onChoose }: { teaser: Translated; onChoose: (level: Level) => void }) {
  const texts = useTexts(STATION_TEXTS);
  const { own, language } = useStoryText();
  const level = (id: Level, mark: string, name: string, note: string): Choice => ({
    id,
    mark,
    text: (
      <span>
        {name}
        <small>{note}</small>
      </span>
    ),
  });
  return (
    <>
      <h2 className="mt-0 mb-1">{texts.chooseLevel}</h2>
      <p className="muted m-0" lang={language}>
        {own(teaser)}
      </p>
      <Choices
        choices={[level("a", "A", texts.easier, texts.easierNote), level("b", "B", texts.advanced, texts.advancedNote)]}
        onChoose={(id) => onChoose(id as Level)}
      />
    </>
  );
}

export function QuestionChoice<Id extends string>({
  chapter,
  questions,
  mayGoOn,
  preferences,
  onChoose,
}: {
  chapter: Chapter;
  questions: { id: Id; text: Translated }[];
  mayGoOn: boolean;
  preferences: StationPreferences;
  onChoose: (id: Id | "go") => void;
}) {
  const texts = useTexts(STATION_TEXTS);
  const choices: Choice[] = questions.map(({ id, text }, i) => ({
    id,
    mark: String(i + 1),
    text: <GermanChoice text={text} preferences={preferences} />,
  }));
  if (mayGoOn) choices.push({ id: "go", mark: "→", text: <span>{texts.toClues}</span> });
  return (
    <>
      <div className="who">
        <Avatar chapter={chapter} who="mira" />
        <b>{texts.askMira}</b>
      </div>
      <Choices choices={choices} onChoose={(id) => onChoose(id as Id | "go")} />
    </>
  );
}

const CLUE_ICONS: Record<ClueId, string> = { notice: "📄", shift: "📝", board: "🚆", map: "🗺", vm: "📞" };

export function ClueBar({ seen, onOpen }: { seen: Progress["seen"]; onOpen: (clue: ClueId) => void }) {
  const texts = useTexts(STATION_TEXTS);
  const names: Record<ClueId, string> = { ...texts, vm: texts.message };
  return CLUES.map((clue) => (
    <button
      key={clue}
      type="button"
      className={`clue${seen[clue] ? " seen" : ""}`}
      data-k={clue}
      onClick={(event) => {
        if (!seen[clue]) feedback.find(event.currentTarget);
        onOpen(clue);
      }}
    >
      <span className="dot" aria-hidden="true" />
      {CLUE_ICONS[clue]} {names[clue]}
      {seen[clue] && <span className="sr"> ✓</span>}
    </button>
  ));
}

export function Investigation({
  chapter,
  level,
  seen,
  preferences,
  onSolve,
}: {
  chapter: Chapter;
  level: Level;
  seen: Progress["seen"];
  preferences: StationPreferences;
  onSolve: () => void;
}) {
  const texts = useTexts(STATION_TEXTS);
  const question = chapter.puzzle.question[level];
  const required = requiredClues(chapter);
  return (
    <>
      <p className="cap text-[19px]" lang="de">
        {question.de}
      </p>
      <Translation text={question} preferences={preferences} />
      <div className="next">
        <span className="muted me-auto self-center">
          <bdi dir="ltr">
            {required.filter((clue) => seen[clue]).length} / {required.length}
          </bdi>{" "}
          {texts.clues}
        </span>
        <button type="button" className="abtn" id="slv" onClick={onSolve}>
          {texts.know}
        </button>
      </div>
    </>
  );
}

export function Solution({
  chapter,
  level,
  usedHints,
  preferences,
  onHint,
  onCheck,
  onClose,
}: {
  chapter: Chapter;
  level: Level;
  usedHints: number;
  preferences: StationPreferences;
  onHint: () => void;
  onCheck: (train: string, platform: number) => void;
  onClose: () => void;
}) {
  const texts = useTexts(STATION_TEXTS);
  const { meaning, helpLanguage } = useStoryText();
  const { notify } = useMessages();
  const { tr } = useStore(preferences);
  const [train, setTrain] = useState<string>();
  const [platform, setPlatform] = useState<number>();
  const [hints, setHints] = useState(usedHints);
  const { question, hints: allHints } = chapter.puzzle;
  return (
    <Window label={texts.solve} onClose={onClose}>
      <div className="solve">
        <h2>{texts.solve}</h2>
        <p className="q" lang="de">
          {question[level].de}
        </p>
        <p className="muted mt-0 mb-1.5">{texts.pickTrain}</p>
        <DepartureBoard chapter={chapter} level={level} time="23:57" picked={train} onPick={setTrain} />
        <p className="muted mt-3 mb-0">{texts.pickPlatform}</p>
        {/* biome-ignore lint/a11y/useSemanticElements: buttons, not fields of a form */}
        <div className="gls" role="group" aria-label="Gleis">
          {chapter.canon.platforms.map((number) => (
            <button
              key={number}
              type="button"
              data-gl={number}
              aria-pressed={platform === number}
              aria-label={`Gleis ${number}`}
              onClick={() => setPlatform(number)}
            >
              {number}
            </button>
          ))}
        </div>
        {allHints.slice(0, hints).map((hint, i) => (
          <div key={hint.de} className="hint">
            <small className="muted">{texts.hintOf(i + 1, allHints.length)}</small>
            <br />
            <span lang="de">{hint.de}</span>
            {tr && (
              <>
                <br />
                <small lang={helpLanguage}>{meaning(hint)}</small>
              </>
            )}
          </div>
        ))}
        <div className="next">
          <button
            type="button"
            className="abtn ghost"
            id="hb"
            onClick={() => {
              if (hints >= allHints.length) return notify(texts.noHint);
              setHints(hints + 1);
              onHint();
            }}
          >
            💡 {texts.hint}
          </button>
          <button
            type="button"
            className="abtn"
            id="ck"
            disabled={!train || !platform}
            onClick={() => train && platform && onCheck(train, platform)}
          >
            {texts.check}
          </button>
        </div>
      </div>
    </Window>
  );
}

const RING = 238.8;
const LOW = 10;

/** The last decision; when the time is up, the story decides. */
export function LastMinute({
  decision: { seconds, options, timeout },
  preferences,
  onTick,
  onDecide,
}: {
  decision: Chapter["decision"];
  preferences: StationPreferences;
  onTick: (left: number) => void;
  onDecide: (option: string, isLate: boolean) => void;
}) {
  const texts = useTexts(STATION_TEXTS);
  const [isTimed] = useState(preferences.value.timer);
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (!isTimed) return;
    const timer = setInterval(() => setLeft((before) => before - 1), 1000);
    return () => clearInterval(timer);
  }, [isTimed]);
  useEffect(() => {
    if (left < seconds) onTick(left);
    if (left <= 0) onDecide(timeout, true);
  }, [left]);
  return (
    <>
      <div className="who">
        <b>{texts.decision}</b>
      </div>
      {isTimed ? (
        <div className={`timer${left <= LOW ? " low" : ""}`} id="tmr" role="timer" aria-live="off">
          <svg viewBox="0 0 86 86" width="86" height="86" aria-hidden="true">
            <circle cx="43" cy="43" r="38" stroke="rgba(255,255,255,.12)" strokeWidth="7" fill="none" />
            <circle
              cx="43"
              cy="43"
              r="38"
              stroke="#F2B705"
              strokeWidth="7"
              fill="none"
              strokeDasharray={RING}
              strokeDashoffset={RING * (1 - left / seconds)}
              strokeLinecap="round"
            />
          </svg>
          <b>{left}</b>
        </div>
      ) : (
        <p className="muted">{texts.takeTime}</p>
      )}
      <Choices
        choices={options.map((option, i) => ({
          id: option.id,
          mark: String(i + 1),
          text: <GermanChoice text={option} preferences={preferences} />,
        }))}
        onChoose={(id) => onDecide(id, false)}
      />
    </>
  );
}

export function Debrief({
  chapter: { title, debrief, glossary, credits = [] },
  progress: { ms, tries, hints, seen },
  onClose,
}: {
  chapter: Chapter;
  progress: Progress;
  onClose: () => void;
}) {
  const texts = useTexts(STATION_TEXTS);
  const { own, meaning } = useStoryText();
  useEffect(() => {
    const timer = setTimeout(feedback.win, 300);
    return () => clearTimeout(timer);
  }, []);
  const number = (label: string, value: ReactNode) => (
    <div className="st">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
  return (
    <Window label={texts.finished} closeLabel={texts.toGames} onClose={onClose}>
      <div className="deb">
        <h2 className="text-[30px]">🏁 {texts.finished}</h2>
        <p className="muted">
          <span lang="de">{title.de}</span> · {own(title)}
        </p>
        <div className="sum">
          {number(texts.time, `${Math.max(1, Math.round(ms / 60_000))} ${texts.minutes}`)}
          {number(texts.tries, tries)}
          {number(texts.hints, hints)}
          {number(
            texts.cluesRead,
            <bdi dir="ltr">
              {Object.keys(seen).length} / {CLUES.length}
            </bdi>,
          )}
        </div>
        <h3>{texts.phrases}</h3>
        <ul>
          {debrief.phrases.map((phrase) => (
            <li key={phrase} lang="de">
              <b>{phrase}</b>
            </li>
          ))}
        </ul>
        <h3>{texts.words}</h3>
        <ul>
          {glossary.map((word) => (
            <li key={word.de}>
              <b lang="de">{word.de}</b> <small className="muted">{word.gram}</small> – {meaning(word)}
            </li>
          ))}
        </ul>
        <div className="note">
          <h2>
            {texts.nextChapter}: <span lang="de">{debrief.next.de}</span>
          </h2>
          <p>
            {own(debrief.next)} · {texts.soon}
          </p>
        </div>
        {credits.length > 0 && (
          <details className="cred">
            <summary>{texts.credits}</summary>
            <ul lang="de">
              {credits.map((credit) => (
                <li key={credit}>{credit}</li>
              ))}
            </ul>
          </details>
        )}
        <Recall words={glossary} />
      </div>
    </Window>
  );
}

export function StationSettings({ preferences, onClose }: { preferences: StationPreferences; onClose: () => void }) {
  const texts = useTexts(STATION_TEXTS);
  const { tr, timer, vol } = useStore(preferences);
  return (
    <Overlay label={texts.settings} onClose={onClose}>
      <div className="solve max-w-[460px]">
        <h2>{texts.settings}</h2>
        <div className="set">
          <label>
            {texts.translation}
            <input
              type="checkbox"
              checked={tr}
              onChange={(event) => preferences.set({ tr: event.currentTarget.checked })}
            />
          </label>
          <label>
            <span>
              {texts.timer}
              <br />
              <small className="muted">{texts.timerNote}</small>
            </span>
            <input
              type="checkbox"
              checked={timer}
              onChange={(event) => preferences.set({ timer: event.currentTarget.checked })}
            />
          </label>
          <label>
            {texts.volume}
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={vol}
              onChange={(event) => preferences.set({ vol: Number(event.currentTarget.value) })}
            />
          </label>
        </div>
        <button type="button" className="abtn ghost" data-x onClick={onClose}>
          {texts.close}
        </button>
      </div>
    </Overlay>
  );
}
