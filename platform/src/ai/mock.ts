import type { Question } from "./providers";

/** Ready answers for local tests (AI_MOCK), the same as in the existing Worker. */
export const MOCK_TRANSCRIPT =
  "Ich heiße Sara und ich komme aus Kairo. Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.";
const CHAT = "أهلاً! هذا رد تجريبي من المدرّب الذكي (وضع الاختبار). مثال: «Ich habe Hunger» = أنا جائع.";
const INTERVIEW = {
  score: 68,
  content: 70,
  german: 64,
  politeness: 80,
  cefr: "B1",
  verdict: "ok",
  summary: "إجابة مفهومة ومؤدبة، لكن تحتاج مثال ملموس أكثر.",
  tips: ["ابدأ بجملة واضحة تجاوب على السؤال", "اذكر مثال حقيقي من عملك", "اختم بجملة عن الشركة"],
  corrections: [
    {
      original: "Ich habe arbeiten im Verkauf",
      corrected: "Ich habe im Verkauf gearbeitet",
      explanation: "Perfekt: haben + Partizip في النهاية",
    },
  ],
  better: "Ich habe zwei Jahre im Verkauf gearbeitet und spreche gern mit Kunden.",
};
const SPEAKING = {
  coherence: 60,
  cefr: "A2",
  fluency: 62,
  grammar: 58,
  vocabulary: 60,
  task: 70,
  summary: "إجابة واضحة ومفهومة، لكن تحتاج جمل أطول.",
  tips: ["استخدم weil و dass", "اربط الجمل", "تكلّم أبطأ قليلًا"],
  corrections: [
    { original: "ich komme aus Kairo", corrected: "Ich komme aus Kairo", explanation: "الأسماء والجمل تبدأ بحرف كبير" },
  ],
};
const WRITING = {
  cefr: "B1",
  score: 74,
  task_fulfilment: 80,
  grammar: 68,
  vocabulary: 75,
  coherence: 72,
  summary: "نص جيد ومترابط، فيه أخطاء بسيطة في ترتيب الكلمات.",
  strengths: ["استخدام أدوات ربط", "رأي واضح"],
  improve: ["ترتيب الفعل بعد weil", "حروف الجر"],
  corrections: [
    {
      original: "weil ich habe keine Zeit",
      corrected: "weil ich keine Zeit habe",
      explanation: "بعد weil الفعل يذهب إلى آخر الجملة",
    },
    { original: "Viele Grüße", corrected: "Mit freundlichen Grüßen", explanation: "خاتمة أكثر رسمية" },
    {
      original: "Was sind die Hausaufgaben?",
      corrected: "Könnten Sie mir bitte die Hausaufgaben mitteilen?",
      explanation: "سؤال مهذب",
    },
  ],
};

/** One entry for every numbered line of a part of the question. */
const linesOf = (question: string, part: RegExp, line: RegExp) => [...(part.exec(question)?.[1] ?? "").matchAll(line)];

/** Quotes the first words of the learner for every point, as the real marker does. */
function mark(question: string, result: object) {
  const written = question.split(/\n(?:Transcript|Learner text):\n/)[1]?.trim() ?? "";
  const quote = written.split(/\s+/).slice(0, 8).join(" ");
  const points = linesOf(question, /\nPoints:\n((?:\d+\. .*\n?)+)/, /^\d+\. /gm).map(() => quote);
  return { points, ...result };
}

const confirm = (question: string) => ({
  about: true,
  k: linesOf(question, /\nCorrections:\n([\s\S]*?)\n\nClaims:/, /^\d+\. original: /gm).map(() => ({
    ok: true,
    why: "",
  })),
  p: linesOf(question, /\nClaims:\n([\s\S]*)$/, /^\d+\. point: /gm).map(() => ({ says: "mock", ok: true })),
});

function objectFor({ system, turns }: Question): object {
  const question = turns[0]?.content ?? "";
  if (system.includes("German recruiter")) return INTERVIEW;
  if (system.includes("strict German proofreader")) return confirm(question);
  return mark(question, system.includes("oral exam)") ? SPEAKING : WRITING);
}

export function mockAnswer(question: Question): string {
  if (!question.json) return CHAT;
  const answer = objectFor(question);
  // «[mock-score:79]» in a text sets its mark
  const score = /\[mock-score:(\d{1,3})\]/.exec(JSON.stringify(question.turns))?.[1];
  return JSON.stringify(score ? { ...answer, score: Math.min(100, Number(score)) } : answer);
}
