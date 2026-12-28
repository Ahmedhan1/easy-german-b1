import { StrictMode, useEffect, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { get } from "../lib/api";
import { reportError } from "../lib/telemetry";
import "./cert.css";
import { CourseSheet } from "./course-sheet";
import { ExamSheet } from "./exam-sheet";
import { verifyAddress } from "./parts";
import type { Certificate, Signature } from "./results";

type Sheet = "exam" | "course";
/** A4 at 96 dpi */
const SIZES = {
  exam: { width: 794, height: 1123, page: "portrait" },
  course: { width: 1123, height: 794, page: "landscape" },
};
const query = new URLSearchParams(location.search);
const id = query.get("id") ?? "";
/** No number: nothing to ask the server. */
const answer = id
  ? get<{ cert?: Certificate; signature?: Signature }>(`/api/cert?id=${encodeURIComponent(id)}`)
  : Promise.resolve(null);

function onResize(changed: () => void) {
  addEventListener("resize", changed);
  return () => removeEventListener("resize", changed);
}

const buttonClass = (isGold = false) =>
  `cursor-pointer rounded-[10px] px-4 py-2.5 text-sm font-semibold ${isGold ? "bg-gold text-deep" : "bg-navy text-white"} aria-pressed:outline-3 aria-pressed:outline-gold`;

function CertificatePage({ certificate, signature }: { certificate: Certificate; signature: Signature }) {
  const isPlacement = certificate.type === "placement";
  const [sheet, setSheet] = useState<Sheet>(!isPlacement && query.get("d") === "course" ? "course" : "exam");
  const { width, height, page } = SIZES[sheet];
  const room = useSyncExternalStore(onResize, () => innerWidth);
  const scale = Math.min(1, (room - 16) / width);
  return (
    <>
      <title>{`${isPlacement ? "Einstufung" : "Zertifikat"} ${certificate.level} – ${certificate.name}`}</title>
      {/* the size of the paper cannot be said with a utility */}
      <style>{`@page{size:A4 ${page};margin:0}`}</style>
      <div className="flex flex-wrap justify-center gap-2 p-3.5 print:hidden">
        <button type="button" className={buttonClass(true)} onClick={() => print()}>
          Drucken / PDF · Print
        </button>
        {!isPlacement &&
          (["exam", "course"] as const).map((name) => (
            <button
              key={name}
              type="button"
              data-m={name}
              aria-pressed={sheet === name}
              className={buttonClass()}
              onClick={() => setSheet(name)}
            >
              {name === "exam" ? "Prüfungszertifikat" : "Kursabschluss"}
            </button>
          ))}
        <a className={buttonClass()} href={verifyAddress(id)}>
          Verify
        </a>
        <a className={buttonClass()} href="/app/#certs">
          dabei Deutsch
        </a>
      </div>
      <div
        className="flex origin-top justify-center pb-[30px] print:h-auto! print:transform-none! print:p-0"
        style={scale < 1 ? { transform: `scale(${scale})`, height: height * scale + 30 } : undefined}
      >
        {sheet === "exam" ? (
          <ExamSheet certificate={certificate} signature={signature} />
        ) : (
          <CourseSheet certificate={certificate} signature={signature} />
        )}
      </div>
    </>
  );
}

function App() {
  const [found, setFound] = useState<Awaited<typeof answer>>();
  useEffect(() => void answer.then(setFound), []);
  if (found === undefined) return null;
  if (found?.cert) return <CertificatePage certificate={found.cert} signature={found.signature ?? {}} />;
  return (
    <div className="mx-auto my-[12vh] max-w-[520px] rounded-2xl bg-white p-7 text-center">
      <h1 className="my-5 text-2xl font-bold">Zertifikat nicht gefunden · Certificate not found</h1>
      <p className="my-4">ID: {id}</p>
    </div>
  );
}

addEventListener("error", ({ error, message }) => reportError(error ?? message));
addEventListener("unhandledrejection", ({ reason }) => reportError(reason));
const container = document.getElementById("root");
if (!container) throw new Error("#root is missing");
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
