import type { Language } from "../../shared/languages";
import { loadRecordings, speak } from "../lib/speech";
import { canListen, listenOnce } from "../lib/speech-recognition";
import { read, write } from "../lib/storage";
import { heardPercent, isPassed, shuffled } from "./pronunciation-lessons";

const TEXTS = {
  ar: {
    talk: "🎤 انطق",
    listening: "جارٍ الاستماع…",
    heard: "سمعتُك تقول",
    good: "ممتاز!",
    again: "اقتربت، حاول مرة أخرى.",
    right: "صحيح ✓",
    wrong: "لا، استمع مرة أخرى",
    done: "أنهيت الدرس ✓",
    cannotListen: "متصفحك لا يدعم التعرّف على الكلام؛ كرّر بصوت مرتفع وقارن بنفسك.",
    progress: (done: number, all: number) => `${done} من ${all} أنهيت`,
  },
  en: {
    talk: "🎤 Say it",
    listening: "Listening…",
    heard: "I heard",
    good: "Great!",
    again: "Close – try again.",
    right: "Right ✓",
    wrong: "No – listen again",
    done: "Lesson done ✓",
    cannotListen: "Your browser has no speech recognition; repeat out loud and compare yourself.",
    progress: (done: number, all: number) => `${done} of ${all} done`,
  },
};
const KEY = "dd_phon";
const GOOD = 80;
const NORMAL = 0.9;
const SLOW = 0.6;

const say = (text: string, rate = NORMAL) => void speak([["B", text]], rate);
const all = <T extends HTMLElement>(selector: string, inside: ParentNode = document) => [
  ...inside.querySelectorAll<T>(selector),
];

/** The exercises of the free pronunciation course; its lessons are written HTML (/aussprache/). */
export function startPronunciation(language: Language) {
  const texts = language === "ar" ? TEXTS.ar : TEXTS.en;
  const lessons = all(".ph");
  const done = read<Record<string, 1>>(() => localStorage, KEY) ?? {};

  function showProgress() {
    for (const lesson of lessons) {
      const isDone = lesson.id in done;
      lesson.classList.toggle("done", isDone);
      document.querySelector(`.xtoc a[href="#${lesson.id}"]`)?.classList.toggle("done", isDone);
    }
    const count = lessons.filter(({ id }) => id in done).length;
    const bar = document.getElementById("pBar");
    if (bar) bar.style.width = `${Math.round((count / lessons.length) * 100)}%`;
    const text = document.getElementById("pTxt");
    if (text) text.textContent = texts.progress(count, lessons.length);
  }
  function openLesson(id: string) {
    const details = document.getElementById(id)?.querySelector("details");
    if (details) details.open = true;
  }
  function finishLesson(lesson: HTMLElement) {
    const questions = all(".xqz li", lesson);
    if (!questions.every((question) => question.classList.contains("a"))) return;
    const right = questions.filter((question) => question.classList.contains("r")).length;
    const passed = isPassed(right, questions.length);
    const result = lesson.querySelector(".xres");
    if (result) result.textContent = `${right}/${questions.length} · ${passed ? texts.done : texts.again}`;
    if (!passed) return;
    done[lesson.id] = 1;
    write(() => localStorage, KEY, done);
    showProgress();
  }
  /** a = answered, x = wrong at least once, r = right at the first attempt */
  function answer(option: HTMLElement, question: HTMLElement, feedback: HTMLElement) {
    if (question.classList.contains("a")) return;
    if (option.dataset.ok === "1") {
      option.classList.add("r");
      question.classList.add("a");
      if (!question.classList.contains("x")) question.classList.add("r");
      feedback.textContent = texts.right;
      const lesson = question.closest<HTMLElement>(".ph");
      if (lesson) finishLesson(lesson);
    } else {
      option.classList.add("w");
      question.classList.add("x");
      feedback.textContent = texts.wrong;
      say(question.dataset.q ?? "");
    }
  }
  async function listen(button: HTMLButtonElement, sentence: string, feedback: HTMLElement) {
    if (!canListen()) {
      feedback.textContent = texts.cannotListen;
      return say(sentence);
    }
    button.disabled = true;
    button.textContent = texts.listening;
    const heard = await listenOnce();
    button.disabled = false;
    button.textContent = texts.talk;
    if (heard === undefined) return;
    const percent = heardPercent(sentence, heard);
    feedback.textContent = `${texts.heard}: „${heard}“ · ${percent}% · ${percent >= GOOD ? texts.good : texts.again}`;
  }

  document.addEventListener("click", ({ target }) => {
    const control = (target as Element).closest<HTMLElement>("button, a[data-open]");
    if (!control) return;
    const { say: sentence, slow, open, talk } = control.dataset;
    if (sentence) return say(sentence);
    if (slow) return say(slow, SLOW);
    if (open) return openLesson(open);
    const line = control.closest("li");
    const feedback = line?.querySelector<HTMLElement>(".xfb");
    if (!line || !feedback) return;
    if (control.classList.contains("opt")) answer(control, line, feedback);
    else if (talk) void listen(control as HTMLButtonElement, talk, feedback);
  });
  for (const options of all(".xopts")) options.append(...shuffled([...options.children]));
  if (location.hash) openLesson(location.hash.slice(1));
  showProgress();
  void loadRecordings();
}
