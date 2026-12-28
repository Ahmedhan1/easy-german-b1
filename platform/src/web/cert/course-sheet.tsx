import { Name, Protection, QrCode, Rosette, SignatureMark, verifyAddress } from "./parts";
import { ABILITIES, type Certificate, germanDate, gradeOf, type Signature } from "./results";

const Corner = ({ className }: { className: string }) => (
  <div aria-hidden className={`absolute size-[64mm] rotate-45 bg-deep p-[8mm] ${className}`}>
    <div className="size-full border-2 border-gold" />
  </div>
);

/** The certificate of a whole course, A4 landscape. */
export function CourseSheet({ certificate, signature }: { certificate: Certificate; signature: Signature }) {
  const { id, level, name, score, issued } = certificate;
  const cefr = level.slice(0, 2);
  const [german, english] = ABILITIES[cefr] ?? [];
  return (
    <article className="cl relative h-[210mm] w-[297mm] flex-none overflow-hidden bg-white shadow-[0_20px_60px_rgb(0_0_0/.15)] print:shadow-none">
      <Corner className="-top-[40mm] -left-[40mm]" />
      <Corner className="-right-[40mm] -bottom-[40mm]" />
      <div aria-hidden className="absolute inset-[10mm] rounded-[6px] border-[2.5px] border-gold p-[3mm]">
        <div className="size-full border border-[#e7d8a0]" />
      </div>
      <Protection id={id} />
      <div className="absolute inset-x-[26mm] inset-y-[18mm] flex flex-col items-center text-center">
        <img src="/assets/logo.svg" alt="dabei Deutsch" className="mt-[2mm] h-[16mm]" />
        <p className="mt-[7mm] text-[11pt] font-extrabold tracking-[.42em] text-danger">CERTIFICATE OF COMPLETION</p>
        <h1 className="mt-[2mm] font-display text-[34pt] font-bold">Zertifikat</h1>
        <p className="mt-[5mm] text-[11pt] text-muted">Hiermit wird bestätigt, dass · This is to certify that</p>
        <p className="mt-[3mm] mb-[1mm] min-w-[140mm] border-b-[1.5px] border-line px-[14mm] pb-[2mm] font-display text-[34pt] font-semibold text-navy italic">
          <Name>{name}</Name>
        </p>
        <div className="mt-[4mm] max-w-[200mm] text-[12.5pt] leading-[1.6]">
          den Kurs <b className="text-navy">Deutsch {level}</b> erfolgreich abgeschlossen und die Abschlussprüfung mit
          dem Prädikat{" "}
          <b className="text-navy">
            „{gradeOf(score)[0]}“ ({score} %)
          </b>{" "}
          bestanden hat.
          <br />
          <span lang="en" className="text-[11pt] text-muted">
            has successfully completed <b className="text-navy">German {level}</b> (CEFR) and passed the final exam with{" "}
            <b className="text-navy">{score}%</b>.
          </span>
        </div>
        {german && (
          <div className="mt-[6mm] max-w-[190mm] rounded-[3mm] border border-[#efe3b5] bg-[#fffcf0] px-[6mm] py-[3mm] text-[9.5pt] leading-normal text-[#3d4659]">
            <b className="mr-[2mm] tracking-[.06em] text-[#b98a00]">GER / CEFR {cefr}</b> {german}
            <span lang="en" className="block text-[8.5pt] text-[#7a8294]">
              {english}
            </span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between text-left text-[9.5pt] text-muted">
          <div>
            <div className="relative w-[62mm] border-t border-[#9aa1b2] pt-[2mm] text-center">
              <SignatureMark
                signature={signature}
                className="absolute bottom-[11mm] left-1/2 max-h-[20mm] max-w-[58mm] -translate-x-1/2"
              />
              {signature.name || "dabei Deutsch · Kursleitung"}
              {signature.title && (
                <>
                  <br />
                  {signature.title}
                </>
              )}
            </div>
            <div className="mt-[3mm]">
              Ausgestellt / Issued: {germanDate(issued, "long")}
              <br />
              ID: <b>{id}</b>
            </div>
          </div>
          <Rosette level={level} className="size-[34mm]" />
          <div className="text-right">
            <div className="ml-auto size-[24mm]">
              <QrCode text={verifyAddress(id)} className="size-[84px]" />
            </div>
            <div className="mt-[2mm]">Verify: {location.host}/verify</div>
          </div>
        </div>
      </div>
    </article>
  );
}
