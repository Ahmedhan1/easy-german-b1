import type { Language } from "../../shared/languages";
import type {
  Checked,
  HandInAnswer,
  LessonHomework,
  LessonKeeper,
  LessonKind,
  LessonPlace,
  LevelNote,
  WordsQuiz,
} from "../features/lessons/lessons";
import { courseReason, LOCK_TEXTS } from "../features/lessons/lock-texts";
import type { MockAnswers } from "../features/lessons/mock-exam";
import type { Access } from "../features/overview/overview";
import { post, uploadRecording } from "../lib/api";
import { recordingName, type Speaker, sentences } from "../lib/recordings";
import { germanVoices, isRecorded, playedPart, speak, stopSpeaking } from "../lib/speech";
import { type Contents, LEVELS, type LockedTitles, loadLockedTitles, type Rights } from "./contents";
import { afterHomework, type Closed, type CourseState, findLesson } from "./course-state";
import type { CourseStore } from "./course-store";
import type { PathStore } from "./learning-path";
import type { LessonBooks } from "./lesson-books";
import { lessonPicture } from "./lesson-pictures";
import { orderOf, practiceSentences, shuffled, voicesOf } from "./lesson-tools";
import { whileOpen } from "./open-view";
import type { ProgressStore } from "./progress";
import { countWords, part, type ScoredKind, wordsThisWeek } from "./progress-data";
import { wordPicture } from "./word-pictures";
import type { createWords } from "./words";

export interface LessonKeeperOptions {
  access: Access;
  rights: Rights;
  language: Language;
  contents: Contents;
  progress: ProgressStore;
  words: ReturnType<typeof createWords>;
  course: CourseStore;
  /** The course of this level locks its lessons for this account. */
  runsCourse: (level: string) => boolean;
  path: Pick<PathStore, "load">;
  books: Pick<LessonBooks, "chaptersAbout">;
  /** Texts can be corrected at once. */
  corrects: boolean;
  chooseLevel: LessonKeeper["chooseLevel"];
  explainLock: LessonKeeper["explainLock"];
  nextStep: LessonKeeper["nextStep"];
}

const NORMAL = 0.9;

/** A lesson of the course that has a homework the student can hand in now. */
export function homeworkIn(state: CourseState | undefined, { k, id }: Pick<LessonPlace, "k" | "id">) {
  const lesson = state?.gate ? findLesson(state, k, id) : undefined;
  return lesson?.asg && !lesson.lock ? (lesson as unknown as LessonHomework) : undefined;
}

/** A homework is done when the server has it, any other lesson when it was practised. */
export const isLessonDone = (
  state: CourseState | undefined,
  lesson: Pick<LessonPlace, "k" | "id">,
  progress: Pick<ProgressStore, "has">,
): boolean => {
  const homework = homeworkIn(state, lesson);
  return homework ? ["pass", "wait"].includes(homework.st) : progress.has(lesson.k, lesson.id);
};

/** What a trial sees locked under each list. */
const TITLES_OF: Record<string, keyof LockedTitles> = {
  read: "read",
  hear: "hear",
  write: "write",
  speak: "speak",
  gram: "gram",
  fun: "fun",
  dict: "dict",
  prep: "test",
};

export function createLessonKeeper(options: LessonKeeperOptions): LessonKeeper {
  const { access, rights, language, contents, progress, words, course, runsCourse, path, books } = options;
  const { data } = progress;
  const reasonOf = (lock: Closed | null | undefined) => courseReason(LOCK_TEXTS[language], lock);

  /** The trainer reads there what was answered. */
  const intoFile = ({ k, lv, id }: LessonPlace, score: number | null, work: object) => {
    const body = JSON.stringify({ k, lv, id, score, ...work });
    const init = { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body };
    void fetch("/api/me/work", init).catch(() => undefined);
  };
  const doneToday = (kind: string, id: string | number, value?: number) =>
    window.dispatchEvent(new CustomEvent("dd:done", { detail: { k: kind, id, ...(value && { v: value }) } }));

  /** The course after something was passed or handed in. */
  const renew = (level: string, answer?: unknown) => course.reload(level, answer);

  const handIn: LessonKeeper["handIn"] = async (place, homework, answer: HandInAnswer, onStep) => {
    answer.job ??= crypto.randomUUID();
    if (answer.blob && !answer.key) {
      onStep("upload");
      const type = answer.type || answer.blob.type || "audio/webm";
      const { key, error } = await uploadRecording(new Blob([answer.blob], { type }));
      if (!key) return { ok: false, problem: error === "unsupported" || error === "size" ? "type" : "failed" };
      answer.key = key;
    }
    onStep("marking");
    const { ok, error, ...result } = await post<{ lock?: Closed; ai?: never }>(
      "/api/me/submit",
      {
        assignment_id: homework.asg,
        text: answer.text ?? "",
        audio_key: answer.key ?? null,
        request_id: answer.job,
      },
      language,
    );
    if (!ok) {
      const reason = error === "locked" ? reasonOf(result.lock) : /\s/.test(error ?? "") ? error : "";
      return { ok: false, problem: "failed", ...(reason && { reason }) };
    }
    const state = await renew(place.lv);
    const now = homeworkIn(state ?? undefined, { k: place.k, id: homework.id }) ?? { ...homework, st: "wait" as const };
    progress.mark(place.k, homework.id, now.g || 1);
    return { ok: true, homework: now, feedback: result.ai ?? null };
  };

  const mockDone = (level: string, number: number, score: number, workedOn: boolean, answers: MockAnswers) => {
    const mock = part(data, "mock");
    const best = `${level}@${number}`;
    mock[`${level}:a`] = score;
    if (!((mock[best] ?? Number.NaN) >= score)) mock[best] = score;
    mock[`${level}:n`] = (mock[`${level}:n`] || 0) + 1;
    if (workedOn && mock[level] == null) mock[level] = score;
    progress.countForToday();
    progress.save();
    void progress.flush();
    if (workedOn) doneToday("mock", level, 1);
    intoFile({ k: "mock" as LessonKind, lv: level, id: `${level}#${number}` }, score, answers);
  };

  const wordsQuiz = async (level: string, text: string): Promise<WordsQuiz | null> => {
    const state = await course.load(level, true).catch(() => null);
    const lesson = state && findLesson(state, "voc", text);
    if (!lesson || lesson.st === "pass" || lesson.lock) return null;
    const address = `/api/me/course/voc?lv=${encodeURIComponent(level)}&id=${encodeURIComponent(text)}&lang=${language}`;
    const answer = await fetch(address)
      .then((response) => response.json() as Promise<{ ok?: boolean; items?: []; quiz_version?: string }>)
      .catch(() => null);
    if (!answer?.ok || !answer.items?.length) return null;
    const { items, quiz_version: version } = answer;
    return { questions: items, place: { lv: level, k: "voc", id: text, ...(version && { version }) } };
  };

  const levelNote = (level: string): LevelNote | null => {
    if (rights.opens(level)) return null;
    if (rights.teases(level)) return { kind: "sample" };
    if (access.paid) return { kind: "level", open: access.levels ?? [] };
    return { kind: access.trial ? "trial" : "none" };
  };

  return {
    ...words,
    learningPath: (wanted) => whileOpen(path.load(rights.levelOf(wanted))),
    contents: <T>(name: string) => whileOpen(contents.load<T>(name)),
    announce: contents.announce,
    levelOf: rights.levelOf,
    best: (kind, id) => (data[kind as ScoredKind] as Record<string, number> | undefined)?.[id],
    ready: () => whileOpen(progress.ready),
    mark: (kind, id, score, words) => {
      if (words) countWords(data, kind, id, words);
      progress.mark(kind, id, score);
    },
    wordsThisWeek: () => wordsThisWeek(data),
    ticked: (point) => !!data.plan?.[point],
    tick: (point, done) => {
      part(data, "plan")[point] = done ? 1 : 0;
      progress.save();
    },
    say: (german, rate = NORMAL) => void speak([["N", german]], rate),
    sayParts: (parts, rate, on) => void speak(parts, rate, on),
    stopSpeaking,
    canSay: (sentence) => isRecorded(sentence) || germanVoices().length > 0,
    playedPart,
    recordingOf: (speaker, sentence) => recordingName(speaker as Speaker, sentence),
    sentencesOf: sentences,
    practiceSentences: (text) => practiceSentences(text, sentences),
    voicesOf,
    levels: () => LEVELS.map((name) => ({ name, open: rights.shows(name) })),
    levelNote,
    workLocked: () =>
      access.all || access.paid || access.sec?.includes("beruf") ? null : { kind: "work", mayTry: !access.trial },
    lockedTitles: async (view, level) => {
      const list = TITLES_OF[view];
      if (!list || !rights.teases(rights.levelOf(level))) return [];
      return (await loadLockedTitles())[list];
    },
    chooseLevel: options.chooseLevel,
    explainLock: options.explainLock,
    nextStep: options.nextStep,
    lockText: (lock) => reasonOf(lock as Closed | null),
    wordPicture,
    picture: lessonPicture,
    orderOf,
    shuffled,
    bookChapters: (topic, level) => whileOpen(books.chaptersAbout(topic, level)),
    runsCourse,
    courseReady: (level) => whileOpen(course.load(level).catch(() => null)),
    wordsQuiz,
    passed: (level: string, { course: state }: Checked) => void renew(level, state),
    homeworkOf: (place) => homeworkIn(course.known(place.lv), place),
    isDone: (place) => isLessonDone(course.known(place.lv), place, progress),
    handIn,
    lessonAfter: (level, homework) => {
      const state = course.known(level);
      const next = state && afterHomework(state, homework as LessonHomework & { k: "read"; t: string });
      if (!next) return null;
      return next.k === "hw" ? "hw" : next.go;
    },
    keepAnswers: (place, score, answers) => intoFile(place, score, { q: answers }),
    keepText: (place, task, text) => {
      if (text.trim()) intoFile(place, null, { task, text });
    },
    bestMock: (level, number) => {
      const best = data.mock?.[`${level}@${number}`];
      if (typeof best === "number") return { v: best };
      const old = data.mock?.[`${level}#${number}`];
      return typeof old === "number" ? { v: old, old: 1 } : null;
    },
    mockDone,
    bookProgress: () => ({ ...part(data, "book") }),
    keepChapter: (chapter, state) => {
      part(data, "book")[chapter] = state;
      progress.countForToday();
      progress.save();
      doneToday("book", chapter);
    },
    kidsProgress: () => ({ ...part(data, "kids") }),
    keepUnit: (unit, state) => {
      part(data, "kids")[unit] = state;
      progress.countForToday();
      progress.save();
    },
    hireProgress: () => ({ ...part(data, "hire") }),
    keepHire: (unit, state, counts) => {
      part(data, "hire")[unit] = state;
      if (counts) progress.countForToday();
      progress.save();
    },
    dayStreak: progress.daysInARow,
    corrects: options.corrects,
    draftKey: progress.keyOf,
  };
}
