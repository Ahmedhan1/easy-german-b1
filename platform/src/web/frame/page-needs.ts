/** What a lesson still asks of the student: its questions, a hand-in, or practice without questions (dictation, speaking, cards). */
export type PageNeed = "questions" | "homework" | "practice";

const questionsOn = (view: Element) =>
  [...view.querySelectorAll<HTMLElement>('[id^="qz-"]')].find((exercise) => exercise.offsetParent);
const handInOn = (view: Element) => view.querySelector<HTMLElement>("#hwBox, .hwin");
const practiceOn = (view: Element) => view.querySelector<HTMLElement>("#dIn, .fc, .card");

/** The lessons do not know about the plan of the day, so the page itself is asked. */
export const needOf = (view: Element): PageNeed =>
  questionsOn(view) ? "questions" : handInOn(view) ? "homework" : "practice";

/** Something on the page can still be worked on. */
export const hasWork = (view: Element): boolean =>
  Boolean(
    questionsOn(view) ||
      handInOn(view) ||
      view.querySelector("#dIn, .fc, .qz") ||
      [...view.querySelectorAll(".btn.gold")].some((button) => !button.closest("#stepBar, #stepEnd")),
  );

const HEAD = 90;
/** Leads to what is missing; questions that were answered begin again. */
export function showWork(view: Element) {
  const work = questionsOn(view) ?? handInOn(view) ?? practiceOn(view);
  if (!work) return;
  work.querySelector<HTMLElement>("[data-again]")?.click();
  const before = work.previousElementSibling;
  const top = before && /^H\d$/.test(before.tagName) ? before : work;
  scrollTo({ top: Math.max(0, top.getBoundingClientRect().top + scrollY - HEAD), behavior: "smooth" });
}
