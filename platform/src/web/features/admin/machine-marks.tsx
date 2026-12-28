import { German } from "../student/parts";
import { MACHINE } from "./kit";
import type { MachineMarks } from "./queue";

/** What the automatic correction says about a hand-in. */
export function MachineBox({ marks, intro, spoken }: { marks: MachineMarks | null; intro?: string; spoken: number }) {
  if (!marks) return null;
  const { writing, speaking } = marks;
  return (
    <div className={MACHINE}>
      🤖 {intro}
      {writing && (
        <>
          كتابة{" "}
          <b>
            <German>{writing.cefr}</German>
          </b>{" "}
          {writing.copied
            ? "منقول من نموذج الإجابة، من غير درجة"
            : writing.score == null
              ? "من غير درجة"
              : `${writing.score}/100`}{" "}
          – {writing.summary}
        </>
      )}
      {speaking && (
        <>
          {writing && <br />}
          كلام{" "}
          <b>
            <German>{speaking.cefr}</German>
          </b>{" "}
          – <German>„{(speaking.transcript ?? "").slice(0, spoken)}“</German>
        </>
      )}
    </div>
  );
}
