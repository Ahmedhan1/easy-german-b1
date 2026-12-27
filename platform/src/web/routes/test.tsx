import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { HandIn } from "../features/placement/hand-in";
import { Intro } from "../features/placement/intro";
import { type FinishedTest, finishTest, type Run } from "../features/placement/kept-result";
import { taskLevel } from "../features/placement/question-path";
import { Grammar, Listening, Reading, Speaking, Writing } from "../features/placement/test-parts";
import { post } from "../lib/api";
import { useLanguage } from "../lib/language";
import { usePageReady } from "../lib/page-ready";

export const Route = createFileRoute("/test")({ component: PlacementPage });

type Stage = "intro" | "grammar" | "reading" | "listening" | "writing" | "speaking";

function PlacementPage() {
  usePageReady();
  const { language } = useLanguage();
  const [stage, setStage] = useState<Stage>("intro");
  const [start, setStart] = useState(0);
  const [run, setRun] = useState<Run | null>(null);
  const [finished, setFinished] = useState<FinishedTest | null>(null);
  const collect = (part: Partial<Run>, next: Stage) => {
    setRun((before) => before && { ...before, ...part });
    setStage(next);
  };

  function begin(goal: Run["goal"], estimate: number) {
    void post("/api/activity", { stage: "start" }, language);
    // one level below the student's own estimate, then it adapts
    setStart(Math.max(0, Math.min(estimate, 2) - 1));
    setRun({
      startedAt: Date.now(),
      goal,
      task: 0,
      grammar: [],
      reading: [],
      listening: [],
      text: "",
      recording: null,
    });
    setStage("grammar");
  }

  return (
    <div id="app" className="mx-auto max-w-[860px] px-4 pt-[30px] pb-[70px]">
      {finished ? (
        <HandIn test={finished} recording={run?.recording ?? null} />
      ) : !run || stage === "intro" ? (
        <Intro onStart={begin} onKept={setFinished} />
      ) : (
        {
          grammar: (
            <Grammar start={start} onDone={(grammar) => collect({ grammar, task: taskLevel(grammar) }, "reading")} />
          ),
          reading: <Reading level={run.task} onDone={(reading) => collect({ reading }, "listening")} />,
          listening: <Listening level={run.task} onDone={(listening) => collect({ listening }, "writing")} />,
          writing: <Writing level={run.task} onDone={(text) => collect({ text }, "speaking")} />,
          speaking: (
            <Speaking
              level={run.task}
              onDone={(recording) => {
                const complete = { ...run, recording };
                setRun(complete);
                setFinished(finishTest(complete, language));
              }}
            />
          ),
        }[stage]
      )}
    </div>
  );
}
