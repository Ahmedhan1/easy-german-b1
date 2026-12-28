import type { Turn } from "../ai/providers";
import type { InterviewTrack } from "./bank";

/** Local tests (AI_MOCK): an interviewer with a script who still uses what the candidate said. */
const SUBJECTS: [RegExp, string][] = [
  [
    /schicht|arbeitszeit|uhr/i,
    "Bei uns arbeiten Sie in Schichten zwischen acht und zweiundzwanzig Uhr, fünf Tage pro Woche.",
  ],
  [/gehalt|verdien|geld|vergütung/i, "Das genaue Gehalt nennt Ihnen die Personalabteilung im Angebot."],
  [/(?:)/, "Das klärt die Fachabteilung gern mit Ihnen."],
];
const LAST_TURN = 6;

export function mockTurn(track: InterviewTrack, turns: readonly Turn[]): string {
  const said = turns.filter(({ role }) => role === "user").map(({ content }) => content);
  const last = said.at(-1);
  if (last === undefined) {
    return "Guten Tag, ich bin Frau Schulz. Schön, dass Sie da sind. Bitte stellen Sie sich kurz vor.";
  }
  if (/\?\s*$|^(wie|was|wann|wo|gibt|kann|muss|darf|haben|ist|sind)\b/i.test(last.trim())) {
    const answer = SUBJECTS.find(([subject]) => subject.test(last))?.[1];
    const place = /\b(?:aus|in)\s+([A-ZÄÖÜ][a-zäöüß]+)/.exec(said.slice(0, -1).join(" "))?.[1];
    const known = place ? `Sie haben erzählt, dass Sie aus ${place} kommen. ` : "";
    return `Gute Frage. ${answer} ${known}Wie würden Sie mit einem unzufriedenen Kunden am Telefon sprechen?`;
  }
  const count = turns.length - said.length;
  if (count >= LAST_TURN) return "Vielen Dank für das Gespräch. Wir melden uns bald bei Ihnen. Auf Wiedersehen. [ENDE]";
  return `Danke. ${track.q[Math.min(count, track.q.length - 1)]?.de}`;
}

export const mockReport = (level: string, turns: readonly Turn[]) => ({
  cefr: level,
  score: 64,
  scores: { content: 66, fluency: 60, grammar: 58, vocabulary: 63, interaction: 75, politeness: 80 },
  summary: "Mock report.",
  strengths: ["asks own questions"],
  improve: ["verb position after weil"],
  corrections: [],
  questions_asked: turns.filter(({ role, content }) => role === "user" && content.includes("?")).map((t) => t.content),
  next_step: "weil-sentences",
});
