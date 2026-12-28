import type { ReactNode } from "react";
import { Handwriting, Name, Protection, QrCode, Rosette, SignatureMark, verifyAddress } from "./parts";
import { type Certificate, germanDate, namesOf, resultOf, type Signature } from "./results";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** The fine lines of the paper. */
const Guilloche = () => (
  <svg aria-hidden className="absolute inset-0 size-full opacity-55">
    <pattern id="lines" width="42mm" height="42mm" viewBox="0 0 160 160" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#C9CFDB" strokeWidth=".6">
        <circle cx="80" cy="80" r="78" />
        <circle cx="80" cy="80" r="64" />
        <circle cx="80" cy="80" r="50" />
        <path d="M0 80 Q40 20 80 80 T160 80M0 80 Q40 140 80 80 T160 80M80 0 Q20 40 80 80 T80 160M80 0 Q140 40 80 80 T80 160" />
      </g>
    </pattern>
    <rect width="100%" height="100%" fill="url(#lines)" />
  </svg>
);

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    {children}
    <small className="mt-[1mm] block font-sans text-[7.5pt] font-medium tracking-[.02em] text-muted">{label}</small>
  </div>
);
const Line = ({ title, value, isApart }: { title: string; value: string; isApart?: boolean }) => (
  <tr>
    <td className={`pb-[1.6mm] ${isApart ? "pt-[5mm]" : "pt-[1.6mm]"}`}>{title}</td>
    <td className={`pb-[1.6mm] text-right tabular-nums ${isApart ? "pt-[5mm]" : "pt-[1.6mm]"}`}>{value}</td>
  </tr>
);
const Signed = ({ mark, name, position }: { mark: ReactNode; name: string; position: string }) => (
  <div className="flex-1 text-[8pt] font-medium text-muted">
    <div className="flex h-[15mm] items-end">{mark}</div>
    <div className="border-t-[.3mm] border-[#8a93a6] pt-[1.5mm]">
      {name}
      <small className="mt-[.5mm] block text-[7pt] text-[#8a93a6]">{position}</small>
    </div>
  </div>
);

/** The certificate of a final exam or of the placement test, A4 portrait. */
export function ExamSheet({ certificate, signature }: { certificate: Certificate; signature: Signature }) {
  const { id, level, issued, birth_date, birth_place, detail } = certificate;
  const isPlacement = certificate.type === "placement";
  const { first, last } = namesOf(certificate);
  const { grade, parts, total } = resultOf(certificate);
  return (
    <article className="cp relative h-[297mm] w-[210mm] flex-none overflow-hidden bg-[#fbfaf7] shadow-[0_20px_60px_rgb(0_0_0/.18)] print:shadow-none">
      <Guilloche />
      <Protection id={id} />
      <div className="absolute bottom-[22mm] left-[5mm] origin-bottom-left -rotate-90 text-[7pt] font-semibold tracking-[.08em] text-[#9aa1b2]">
        dabei Deutsch · {id}
      </div>
      <div className="absolute inset-x-[18mm] top-[16mm] bottom-[14mm] flex flex-col">
        <div className="flex items-start justify-between">
          <img src="/assets/logo.svg" alt="dabei Deutsch" className="h-[15mm]" />
          <div className="size-[22mm]">
            <QrCode text={verifyAddress(id)} className="size-[15mm]" />
          </div>
        </div>
        <h1 className="mt-[9mm] font-heading text-[26pt] leading-[1.1] font-bold tracking-[.01em] text-navy uppercase">
          {isPlacement ? "dabei Deutsch Einstufungstest" : `Zertifikat Deutsch ${level}`}
          <small className="block text-[15pt] text-[#5b3a8e]">
            {isPlacement ? `Placement test · Niveau ${level}` : "Abschlussprüfung · Final exam"}
          </small>
        </h1>
        <div className="mt-[5mm] flex gap-[7mm] font-heading text-[13pt] font-bold text-[#c3c8d4]">
          {LEVELS.map((name) =>
            name === level ? (
              <b key={name} className="text-danger">
                {name}
              </b>
            ) : (
              <span key={name}>{name}</span>
            ),
          )}
        </div>
        <div className="mt-[10mm] grid grid-cols-2 gap-x-[14mm] gap-y-[5mm] font-serif text-[13.5pt]">
          <Field label="Name · Surname">{last ? <Name>{last}</Name> : "—"}</Field>
          <Field label="Vorname · First name">
            <Name>{first}</Name>
          </Field>
          {(birth_date || birth_place) && (
            <>
              <Field label="Geburtsdatum · Date of birth">{birth_date ? germanDate(birth_date) : "—"}</Field>
              <Field label="Geburtsort · Place of birth">{birth_place ? <Name>{birth_place}</Name> : "—"}</Field>
            </>
          )}
          <Field label="Prüfungsdatum · Date of exam">{germanDate(detail?.exam_date || issued)}</Field>
          <Field label="Prüfungsort · Place of exam">{detail?.place || "Online"} · dabei Deutsch</Field>
        </div>
        <section className="mt-[11mm] rounded-[3mm] bg-navy/[.055] px-[7mm] pt-[6mm] pb-[4mm]">
          <h2 className="mb-[5mm] flex justify-between font-heading text-[11pt] font-bold tracking-[.04em]">
            ERGEBNIS · RESULT{" "}
            <span className="font-sans text-[7.5pt] font-medium tracking-normal text-muted">
              erreichte/maximale Punktzahl · attained/maximum score
            </span>
          </h2>
          <table className="w-full font-heading text-[11pt] font-bold tracking-[.03em]">
            <tbody>
              {parts.map((part) => (
                <Line key={part.title} {...part} />
              ))}
              {total && <Line title="INSGESAMT · TOTAL" value={total} isApart />}
              {isPlacement ? (
                <Line
                  title="EINSTUFUNG · LEVEL"
                  value={`Niveau ${level}${detail?.start ? ` · Start ${detail.start}` : ""}`}
                  isApart
                />
              ) : (
                <Line title="PRÄDIKAT · GRADE" value={grade.join(" · ")} isApart />
              )}
            </tbody>
          </table>
        </section>
        <div className="mt-[12mm] grid grid-cols-2 items-end gap-[10mm] font-serif">
          <div>
            Kairo / Online, {germanDate(issued)}
            <small className="block font-sans text-[7.5pt] font-medium text-muted">Ort, Datum · Place, Date</small>
          </div>
          <div className="text-right">
            {id}
            <small className="block font-sans text-[7.5pt] font-medium text-muted">Nummer · Number</small>
          </div>
        </div>
        <div className="mt-auto flex items-end justify-between">
          <div className="flex w-[118mm] items-start gap-[10mm]">
            <Signed
              mark={<SignatureMark signature={signature} className="max-h-[15mm] max-w-[56mm]" />}
              name={[signature.name || "Kursleitung", signature.title].filter(Boolean).join(" · ")}
              position="Prüfungskommission · Examination committee"
            />
            <Signed
              mark={<Handwriting size="text-[17pt]">dabei Deutsch</Handwriting>}
              name="dabei Deutsch · Online"
              position="Prüfer/in · Examiner"
            />
          </div>
          <Rosette level={level} className="size-[31mm]" />
          <div className="text-right text-[15pt] leading-[1.1] font-extrabold text-navy">
            dabei Deutsch
            <span className="block text-[7.5pt] leading-[normal] font-semibold tracking-[.2em] text-[#8a93a6]">
              ICH BIN DABEI
            </span>
            <small className="text-[7pt] leading-[normal] font-medium text-[#8a93a6]">{location.host}/verify</small>
          </div>
        </div>
      </div>
    </article>
  );
}
