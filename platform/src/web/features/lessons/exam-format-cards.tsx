import { ExternalLink } from "lucide-react";
import { AppCard } from "../../app/ui";
import { longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { German, Pill } from "../student/parts";
import { CHECKED, EXAM_FORMATS } from "./exam-formats";
import { HEADING, LISTS } from "./practice-parts";
import { PRACTICE_TEXTS } from "./texts-practice";
import { WAY_TEXTS } from "./texts-way";

const TEXTS = {
  ar: {
    title: "كل الامتحانات في هذا المستوى: الوقت والنقاط والنجاح",
    note: "اختر الامتحان الذي تطلبه الجهة التي ستقدّم لها، ثم راجع صفحته الرسمية قبل أن تدفع: القواعد قد تتغيّر.",
  },
  en: {
    title: "All exams at this level: time, points, pass mark",
    note: "Choose the exam the office you apply to asks for, and check its official page before you pay: rules can change.",
  },
  de: {
    title: "Alle Prüfungen auf diesem Niveau: Zeit, Punkte, Bestehen",
    note: "Nimm die Prüfung, die deine Stelle verlangt, und lies vor dem Bezahlen die offizielle Seite: Regeln können sich ändern.",
  },
};

/** What the boards demand at this level, beside each other. */
export function ExamFormats({ level }: { level: string }) {
  const { language } = useLanguage();
  const texts = useTexts(TEXTS);
  const { states } = useTexts(WAY_TEXTS);
  const practice = useTexts(PRACTICE_TEXTS);
  return (
    <div id="examFormats">
      <h3 className={`${HEADING} mt-4.5`}>{texts.title}</h3>
      <p className="mt-0 text-[14px] text-muted">{texts.note}</p>
      <div className={LISTS}>
        {EXAM_FORMATS.filter((exam) => exam.levels.includes(level)).map((exam) => (
          <AppCard key={exam.name}>
            <h4 className="mt-0 mb-1.5 text-[16px] font-bold">
              <German>{exam.name}</German>
            </h4>
            <p className="mt-0 mb-2">{exam.use[language]}</p>
            <ul className="m-0 mb-2 flex list-none flex-wrap gap-1.5 p-0">
              {exam.parts.map(([name, minutes]) => (
                <li key={name}>
                  <Pill>
                    <German>{name}</German> {practice.minutes(minutes)}
                  </Pill>
                </li>
              ))}
            </ul>
            <p className="mt-0 mb-2">{exam.marks[language]}</p>
            <small className="block text-[13px] text-muted">
              <a href={exam.address} target="_blank" rel="noopener" className="text-navy wrap-anywhere">
                <German>{exam.source}</German> <ExternalLink aria-hidden className="inline size-3.5" />
              </a>{" "}
              · {longDate(CHECKED, language)} · {states[exam.state]}
            </small>
          </AppCard>
        ))}
      </div>
    </div>
  );
}
