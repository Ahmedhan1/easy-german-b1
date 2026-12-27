import { Award, Lock, Play } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, ViewTitle } from "../../app/ui";
import { post } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { read } from "../../lib/storage";
import { SpeakingFeedback, WritingFeedback } from "../student/feedback";
import { German, Pill } from "../student/parts";
import { type ExamResult, type ExamState, keptSheet, type Sheet } from "./attempt";
import { ExamRun, sheetKey } from "./exam-run";
import { EXAM_TEXTS } from "./texts";

const PATH = "/api/me/exam";
export const loadExam = (host: AppHost) => host.load<ExamState>(PATH);

/** The exam of the course and the official one are two things: which skills are not ready for the official one yet. */
function OfficialExam({ weak }: { weak: string[] | undefined }) {
  const { official } = useTexts(EXAM_TEXTS);
  if (!weak) return null;
  return (
    <AppCard
      id="exReady"
      className={`mt-3.5 border-s-4! border-solid! ${weak.length ? "border-s-gold!" : "border-s-success!"}`}
    >
      <b>{official.title}</b>
      <p>
        {weak.length ? official.weak : official.ready}{" "}
        {weak.map((skill) => (
          <Pill key={skill}>
            <German>{skill}</German>
          </Pill>
        ))}
      </p>
      <p className="text-[13.6px] text-muted">{official.speaking}</p>
      <AppButton variant="soft" data-go="prep">
        {official.practise}
      </AppButton>
    </AppCard>
  );
}

/** Why there is no exam now. */
function NotNow({ status }: { status: ExamState["status"] }) {
  const texts = useTexts(EXAM_TEXTS);
  const { passed, pending, wait_ms: wait, open, unseen } = status;
  const reason = passed
    ? `✓ ${texts.passed}`
    : pending
      ? texts.pending
      : wait
        ? texts.wait(Math.ceil(wait / 3_600_000))
        : unseen && unseen === open
          ? texts.seen(unseen)
          : texts.locked(open);
  return (
    <AppCard>
      <p className="exst mt-0 flex items-start gap-1.5">
        {!passed && !pending && <Lock aria-hidden className="mt-1 size-4 flex-none" />}
        <span>{reason}</span>
      </p>
      {status.last_score != null && (
        <p className="text-muted">
          {texts.score}: {status.last_score}%
        </p>
      )}
      {passed && <OfficialExam weak={status.weak} />}
      {!passed && !pending && open > 0 && (
        <>
          <p className="text-muted">{texts.format}</p>
          <div className="flex flex-wrap gap-2">
            <AppButton variant="gold" data-go="hw">
              {texts.homework}
            </AppButton>
            <AppButton variant="soft" data-go="prep">
              {texts.practise}
            </AppButton>
          </div>
        </>
      )}
    </AppCard>
  );
}

function Result({ result }: { result: ExamResult }) {
  const texts = useTexts(EXAM_TEXTS);
  if (result.pending && result.preview)
    return (
      <AppCard className="center text-center">
        <div lang="ar" dir="rtl">
          <h2>وضع المعاينة</h2>
          <p className="text-muted">
            الطالب الحقيقي هنا يرى «امتحانك سُلّم، المدرّب يصحح الكتابة والكلام». في المعاينة لا شيء يُسجَّل ولا يُرسل للمدرّب.
          </p>
        </div>
      </AppCard>
    );
  if (result.pending)
    return (
      <AppCard className="center text-center">
        <h2>{texts.pending}</h2>
      </AppCard>
    );
  return (
    <>
      <AppCard className="center text-center">
        {result.late && <p className="font-semibold text-danger">{texts.late}</p>}
        <h2>{result.passed ? texts.success : texts.failure}</h2>
        <div className={`font-latin text-[64px]/[1.2] font-black ${result.passed ? "text-success" : "text-danger"}`}>
          {result.score}%
        </div>
        <dl className="mt-3.5 mb-0 grid grid-cols-3 gap-4 text-start max-[900px]:grid-cols-1">
          {Object.entries(result.detail).map(([part, percent]) => (
            <div key={part} className="rounded-[14px] border border-solid border-line p-4">
              <dt className="text-[13.6px]">
                <German>{part}</German>
              </dt>
              <dd className="m-0 font-latin text-[24px] font-extrabold">{percent}%</dd>
            </div>
          ))}
        </dl>
        {result.cert && (
          <p className="mb-0">
            <a
              className={appButton("gold")}
              href={`/cert/?id=${encodeURIComponent(result.cert)}`}
              target="_blank"
              rel="noopener"
            >
              <Award aria-hidden className="size-5" /> {texts.viewCertificate}
            </a>
          </p>
        )}
      </AppCard>
      {result.passed && <OfficialExam weak={result.weak} />}
      <WritingFeedback data={result.ai?.writing} />
      <SpeakingFeedback data={result.ai?.speaking} />
    </>
  );
}

export function ExamPage({ host, loaded }: { host: AppHost; loaded: ExamState }) {
  const { language } = useLanguage();
  const texts = useTexts(EXAM_TEXTS);
  const [state, setState] = useState(loaded);
  const [running, setRunning] = useState(false);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string>();
  const [result, setResult] = useState<ExamResult>();

  const { exam, attempt } = state;
  if (running && exam)
    return (
      <ExamRun
        host={host}
        exam={exam}
        attempt={attempt}
        onResult={(next) => {
          setRunning(false);
          setResult(next);
          window.scrollTo(0, 0);
        }}
        onClosed={async () => {
          const next = await loadExam(host).catch(() => ({ ...state, exam: null, startable: false }));
          setState(next);
          setRunning(false);
          window.scrollTo(0, 0);
        }}
      />
    );

  async function start() {
    if (!exam) {
      setStarting(true);
      const started = await post<Pick<ExamState, "exam" | "attempt">>(PATH, { action: "start" }, language);
      setStarting(false);
      if (!started.ok) return setError(started.error || "✗");
      setState({ ...state, exam: started.exam, attempt: started.attempt });
    }
    setRunning(true);
    window.scrollTo(0, 0);
  }
  const continues = Boolean(
    attempt ||
      keptSheet(
        read<Sheet>(() => localStorage, sheetKey(host)),
        attempt,
      ),
  );
  let content: ReactNode;
  if (result) content = <Result result={result} />;
  else if (!exam && !state.startable) content = <NotNow status={state.status} />;
  else
    content = (
      <AppCard>
        <p className="mt-0">{continues ? texts.resume : texts.ready}</p>
        {!host.user.complete && !host.preview && (
          <p className="rounded-[10px] border border-solid border-[#f2d98a] bg-[#fffbea] px-3 py-2.5 font-semibold">
            {texts.missing}{" "}
            <a href="#profile" data-go="profile">
              {texts.complete}
            </a>
          </p>
        )}
        <AppButton id="exGo" variant="gold" disabled={starting} onClick={() => void start()}>
          {continues && <Play aria-hidden className="size-4" />}
          {continues ? texts.resume.split(" (")[0] : texts.start}
        </AppButton>
        <p id="exGoM" role="status" className="mt-2.5 mb-0 font-semibold text-danger">
          {error}
        </p>
      </AppCard>
    );
  return (
    <>
      <ViewTitle>
        {texts.title} · <German>{host.fullLevel}</German>
      </ViewTitle>
      {content}
    </>
  );
}
