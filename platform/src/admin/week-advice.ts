import type { PlanDay } from "../plan/volumes";
import type { Lesson, Mistake } from "./week";

/** The parts of learning German as the team reads them, and what to do in a session when one of them is weak. */
export const SKILLS: Record<string, { name: string; tip?: string } | undefined> = {
  gram: { name: "القواعد", tip: "اشرح القاعدة بثلاث جمل من حياته، وخليه يقول جملتين هو. ما تكتبش القاعدة كلها." },
  voc: { name: "الكلمات", tip: "اختار 8 كلمات من الأسبوع، وخليه يعمل بكل كلمة جملة بصوته." },
  read: { name: "القراءة", tip: "اقرا معاه فقرة واحدة: هو يقرا بصوته، وبعدها يقولك المعنى بجملة." },
  hear: { name: "الاستماع", tip: "اسمعوا نفس المقطع مرتين: الأولى للفكرة، والتانية لكلمة ناقصة." },
  dict: { name: "الإملاء", tip: "اقرا له 4 جمل قصيرة يكتبها، وصححوها سوا." },
  speak: { name: "الكلام", tip: "خليه يتكلم دقيقة كاملة من غير ما تقاطعه، وبعدها صحح غلطتين بس." },
  write: { name: "الكتابة", tip: "افتح آخر كتابة ليه، وخليه يصلّح الغلط بنفسه قبل ما تقوله الصح." },
  fun: { name: "الفيديو", tip: "اسأله الفيديو كان عن إيه في 3 جمل." },
  test: { name: "الاختبارات", tip: "افتح الأسئلة اللي غلط فيها، وخليه يشرحلك ليه الإجابة دي." },
  mock: { name: "الامتحان التجريبي", tip: "راجع معاه وقت كل جزء في الامتحان، مش الإجابات بس." },
  beruf: { name: "ألماني العمل", tip: "مثّلوا موقف شغل واحد: إنت الزميل وهو نفسه." },
  hw: { name: "الواجبات" },
  book: { name: "الكتب", tip: "افتح الصفحة اللي وقف عندها، وحل معاه أول سؤال بس." },
};

/** A counted thing in Arabic: one, two, a few (3–10), many. */
type Forms = readonly [one: string, two: string, few: string, many: string];
const DAY: Forms = ["يوم واحد", "يومين", "أيام", "يوم"];
const STEP: Forms = ["خطوة واحدة", "خطوتين", "خطوات", "خطوة"];
const HOMEWORK: Forms = ["واجب واحد", "واجبين", "واجبات", "واجب"];
function counted(n: number, [one, two, few, many]: Forms): string {
  if (n === 1) return one;
  if (n === 2) return two;
  const rest = n % 100;
  return `${n} ${rest > 2 && rest < 11 ? few : many}`;
}

interface Skill {
  k: string;
  name: string;
  avg: number;
}
interface HomeworkRow {
  t: string;
  grade: number | null;
  status: string | null;
}
const GOOD_GRADE = 80;
const VERY_GOOD = 90;

export function praiseFor({ days, lessons, homework }: { days: number; lessons: Lesson[]; homework: HomeworkRow[] }) {
  const good = homework.filter(({ grade }) => (grade ?? 0) >= GOOD_GRADE).length;
  const best = lessons.filter((lesson) => lesson.best >= VERY_GOOD).slice(0, 3);
  return [
    ...(days >= 5 ? [`ذاكر ${days} أيام من 7.`] : []),
    ...best.map(({ k, t, best }) => `${SKILLS[k]?.name ?? k}: ${t} (${best}%)`),
    ...(good ? [`${counted(good, HOMEWORK)} بدرجة 80 أو أكتر.`] : []),
  ];
}

interface Situation {
  weak: Skill[];
  /** Days with work, of the last seven. */
  days: number;
  /** Days behind the calendar. */
  late: number;
  /** The first step left open, and how many there are. */
  open: { n: number; t: string } | undefined;
  openCount: number;
}
const MUCH_LATE = 6;
/** What the trainer can do about it, from the numbers only. */
export function adviceFor({ weak, days, late, open, openCount }: Situation): { t: string; d: string }[] {
  const advice = weak.map(({ k, name, avg }) => ({ t: `${name} (${avg}% من أول محاولة)`, d: SKILLS[k]?.tip ?? "" }));
  if (open) {
    const title = open.t || "";
    const first = `${title}${/[.!?]$/.test(title) ? "" : "."}`;
    advice.push({
      t: `${counted(openCount, STEP)} متسابة من أيام فاتت`,
      d: `ابدأ بأول واحدة: يوم ${open.n || ""} · ${first} اتفق معاه على خطوتين زيادة كل يوم لحد ما يلحق.`,
    });
  }
  if (days < 4) {
    advice.push({
      t: days ? `ذاكر ${counted(days, DAY)} بس الأسبوع ده` : "ما ذاكرش خالص الأسبوع ده",
      d: "اسأله إيه اللي عطّله، واتفقوا على ساعة ثابتة كل يوم.",
    });
  }
  if (late > MUCH_LATE) {
    advice.push({
      t: `متأخر ${counted(late, DAY)} عن خطته`,
      d: "ركّز على خطوات اليوم الحالي بالترتيب، وما تفتحش موضوع جديد قبل ما يخلّصها.",
    });
  }
  return advice;
}

interface Plan {
  minutes: number;
  /** The day of the plan with the next live session. */
  live: PlanDay | undefined;
  homework: HomeworkRow[];
  todo: { t: string }[];
  mistakes: Mistake[];
  wrong: { t: string | null }[];
  weak: Skill[];
  questions: { body: string; solved: boolean }[];
  next: { n: number; t: string }[];
}
const list = (texts: (string | null)[]) => texts.slice(0, 3).join("، ");
const quoted = (texts: string[]) => texts.slice(0, 3).map((text) => `«${text}»`);

function homeworkStep({ homework, todo }: Plan): string {
  const left = list(todo.map(({ t }) => t));
  if (homework.length) {
    const resultOf = ({ grade, status }: HomeworkRow) => {
      if (grade !== null) return ` (${grade})`;
      return status === "submitted" ? " (لسه ما اتصححش)" : "";
    };
    const last = list(homework.map((row) => row.t + resultOf(row)));
    return `آخر واجباته: ${last}.${left ? ` لسه عليه: ${left}.` : ""}`;
  }
  if (left) return `ما سلّمش حاجة الأسبوع ده. عليه: ${left}. حلوا أول واحد سوا.`;
  return "مفيش واجب متأخر. راجعوا سوا أسرع حاجة حلها.";
}

function mistakeStep({ mistakes, wrong, weak: [weakest] }: Plan): string {
  if (mistakes.length) return `اكتب الجملة الغلط وخليه يصلّحها: ${quoted(mistakes.map(({ bad }) => bad)).join("، ")}`;
  if (wrong.length) return `ارجعوا لأسئلة غلط فيها: ${list([...new Set(wrong.slice(0, 3).map(({ t }) => t))])}`;
  if (weakest) return `أضعف جزء: ${weakest.name}. ${SKILLS[weakest.k]?.tip ?? ""}`;
  return "مفيش أغلاط متسجلة الأسبوع ده. اسأله هو إيه أصعب حاجة.";
}

/** The parts of a session of 45 minutes; a longer or shorter one keeps their shares. */
const PARTS = [3, 7, 9, 5, 12, 6, 3];
const PARTS_LENGTH = 45;
const TOPIC_PART = 4;
function minutesOfParts(length: number): number[] {
  const minutes = PARTS.map((part) => Math.max(1, Math.round((part / PARTS_LENGTH) * length)));
  const rest = length - minutes.reduce((sum, one) => sum + one, 0);
  return minutes.map((one, index) => (index === TOPIC_PART ? one + rest : one));
}

/** What to do in the next session, minute by minute. */
export function sessionPlan(plan: Plan): { t: string; d: string; m: number | undefined }[] {
  const { live, questions, next, minutes } = plan;
  const examples = live?.say?.q ? ` مثلًا: ${live.say.q.slice(0, 2).join(" / ")}` : "";
  const open = questions.filter(({ solved }) => !solved).map(({ body }) => body.slice(0, 90));
  const [first] = next;
  const target = first
    ? `من يوم ${first.n} ليوم ${next.at(-1)?.n}: ${list(next.map(({ t }) => t))}. اتفقوا على معاد الحصة الجاية.`
    : "راجعوا سوا اللي فاضل قبل امتحان المستوى.";
  const steps: [title: string, text: string][] = [
    ["ترحيب وكلام خفيف", `اسأله بالألماني عن أسبوعه، سؤالين بس.${examples}`],
    ["مراجعة الواجب", homeworkStep(plan)],
    ["أهم الأغلاط", mistakeStep(plan)],
    ["أسئلته ومشاكله", quoted(open).join(" · ") || "ما بعتش أسئلة. اسأله لو في حاجة مش فاهمها أو مش شغالة عنده."],
    ["موضوع الحصة", live ? live.live?.t || live.goal || live.title : "كمّلوا من الدرس اللي واقف عنده."],
    ["تدريب كلام", live?.say?.t || "دقيقة كلام في موضوع الأسبوع، وبعدها أهم غلطتين."],
    ["هدف الأسبوع الجاي", target],
  ];
  const lengths = minutesOfParts(minutes);
  return steps.map(([t, d], index) => ({ t, d, m: lengths[index] }));
}
