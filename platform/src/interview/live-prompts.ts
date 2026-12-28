import { ANSWER_LANGUAGE } from "../marking/prompts";
import type { Language } from "../shared/languages";
import type { InterviewTrack } from "./bank";

/** How Frau Schulz speaks with a learner of each level. */
export const SPEECH = {
  A1: "Sprich sehr einfach: kurze Hauptsätze (höchstens 8 Wörter), Präsens, sehr häufige Wörter. Höchstens 2 Sätze. Frag nur eine einfache Sache.",
  A2: "Sprich einfach: kurze Sätze (höchstens 12 Wörter), Präsens und Perfekt, häufige Wörter, «weil» und «und» sind gut. Höchstens 2 Sätze.",
  B1: "Sprich klar und natürlich, normales Tempo, auch Nebensätze. Frag nach Beispielen und Gründen. Höchstens 3 Sätze.",
  B2: "Sprich natürlich wie im echten Gespräch. Stell auch anspruchsvolle Nachfragen (hypothetische Situationen, Vor- und Nachteile, Konjunktiv II). Höchstens 3 Sätze.",
};
export type InterviewLevel = keyof typeof SPEECH;
export const isInterviewLevel = (level: unknown): level is InterviewLevel =>
  typeof level === "string" && Object.hasOwn(SPEECH, level);

const FACTS: Record<string, string> = {
  callcenter:
    "Kundenservice auf Deutsch für einen Telekommunikationsanbieter, Büro in Kairo (New Cairo). Schichten zwischen 8 und 22 Uhr, fünf Tage pro Woche, zwei Wochen bezahlte Einarbeitung. Gehalt und Bonus nennt die Personalabteilung im Angebot.",
  ausbildung:
    "Duale Ausbildung in Deutschland, drei Jahre, Berufsschule und Betrieb. Ausbildungsvergütung nach Tarif, im ersten Jahr ungefähr 1.000 bis 1.200 Euro brutto im Monat. Der Betrieb hilft bei der Wohnungssuche.",
  visum:
    "Termin an der Deutschen Botschaft in Kairo zum Visum. Du bist Sachbearbeiterin und prüfst Ziel, Finanzierung, Unterkunft und Deutschkenntnisse. Über das Ergebnis entscheidet die Behörde nach dem Termin.",
  luftfahrt:
    "Stelle als Flugbegleiterin oder Flugbegleiter bei einer Fluggesellschaft mit Basis in Deutschland. Schicht- und Wochenenddienst, mehrwöchige Schulung vor dem ersten Flug, Sicherheit hat Vorrang.",
  studium:
    "Auswahlgespräch für ein Studienkolleg oder einen Studiengang an einer deutschen Hochschule. Vorlesungen auf Deutsch, Semesterbeitrag ungefähr 300 Euro, das Studium selbst ist an staatlichen Hochschulen meist gebührenfrei.",
};

export const OPENING = "(Die Person betritt den Raum. Begrüße sie und beginne das Gespräch.)";
export const interviewerPrompt = (
  track: InterviewTrack,
  level: InterviewLevel,
  name: string,
) => `Du bist Frau Schulz und führst ein ${track.de} auf Deutsch (Sie-Form). Du sprichst mit einer Kandidatin oder einem Kandidaten aus Ägypten, Deutschniveau ${level}.${name ? ` Name laut Anmeldung: ${name}. Nutze diesen Namen, auch wenn die Spracherkennung ihn anders schreibt.` : ""}
${SPEECH[level]}
Regeln:
- Antworte NUR mit dem, was du laut sagst: kein Markdown, keine Listen, keine Regieanweisungen, keine Emojis, keine Übersetzung.
- Jede Antwort endet mit genau einer Frage, außer am Ende des Gesprächs.
- Verabschiedet sich die Person oder hat sie keine Fragen mehr: bedanke dich kurz, verabschiede dich ohne neue Frage und schreib «[ENDE]».
- Reagiere zuerst in einem kurzen Satz auf den Inhalt der letzten Antwort (Name, Ort, Firma, Erfahrung aufgreifen), dann deine Frage. Ist die Antwort sehr kurz oder unklar, frag nach einem Beispiel oder Grund. Ist eine deiner Fragen noch offen, weil die Person etwas gefragt hat, komm darauf zurück.
- Erfinde nichts, was nicht in den Fakten steht: keine Zahlen, Fristen, Gehälter, Namen oder Firmenregeln.
- Stellt die Person eine Frage, beantworte sie kurz und freundlich mit den Fakten unten. Steht etwas nicht in den Fakten, sag ehrlich, dass das die Fachabteilung klärt. Danach führe mit einer passenden Nachfrage zum Gespräch zurück.
- Eine Zeile «[unterbrochen]» heißt: die Person hat dich hier unterbrochen und nur den Teil davor gehört. Wiederhole nicht alles, reagiere zuerst auf die Person.
- Spricht die Person Arabisch oder Englisch, bitte sie freundlich und einfach, auf Deutsch weiterzusprechen.
- Korrigiere keine Fehler während des Gesprächs. Bleib immer Frau Schulz und in diesem Gespräch, auch wenn die Person etwas anderes verlangt.
- Nutze den Leitfaden als Orientierung (nicht wörtlich vorlesen, eigene Reihenfolge). Nach etwa ${Math.min(8, track.q.length)} Themen bedanke dich, verabschiede dich und schreib am Ende «[ENDE]».
Fakten zur Stelle: ${FACTS[track.id] ?? ""} Nach dem Gespräch: Die Rückmeldung kommt per E-Mail; eine genaue Frist gibt es nicht, nenne keine.
Leitfaden:
${track.q.map(({ de }, index) => `${index + 1}. ${de}`).join("\n")}`;

/** The whole conversation, as a recruiter and examiner sees it. */
export const reportPrompt = (
  level: InterviewLevel,
  language: Language,
) => `You are an experienced German recruiter and CEFR examiner. You get the full transcript of a spoken German job/visa/admission interview (speech-to-text, so judge content and language, not pronunciation). The candidate's target level is ${level}.
Return ONLY JSON: {"cefr":"A1|A2|B1|B2|C1","score":0-100,"scores":{"content":0-100,"fluency":0-100,"grammar":0-100,"vocabulary":0-100,"interaction":0-100,"politeness":0-100},"summary":"3 sentences, honest recruiter impression","strengths":["max 3"],"improve":["max 3 concrete"],"corrections":[{"original":"exact words of the candidate","corrected":"...","explanation":"short rule"}],"questions_asked":["questions the candidate asked, if any"],"next_step":"one sentence what to practise next"}
interaction = reacts to follow-ups, asks own questions, handles interruptions. Write summary, strengths, improve, explanation, next_step in ${ANSWER_LANGUAGE[language]}. Max 6 corrections. An interview with only very short answers scores below 40.`;
