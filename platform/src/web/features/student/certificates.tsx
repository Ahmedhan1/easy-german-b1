import { Award, FileBadge, GraduationCap, Link } from "lucide-react";
import type { AppHost } from "../../app/host";
import { AppButton, AppCard, appButton, ViewTitle } from "../../app/ui";
import { longDate } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import { useCopy } from "../../lib/use-copy";
import { OfficialResults } from "./official-results";
import { German, Row, Rows } from "./parts";
import { CERTIFICATES_TEXTS } from "./texts";

export interface Certificate {
  id: string;
  type: string;
  level: string;
  score: number;
  issued: string;
}

function Actions({ id, type }: Certificate) {
  const texts = useTexts(CERTIFICATES_TEXTS);
  const { copy, done } = useCopy();
  const address = `/cert/?id=${encodeURIComponent(id)}`;
  return (
    <div className="flex flex-wrap gap-1.5">
      <a className={appButton("gold")} href={address} target="_blank" rel="noopener">
        {type === "placement" ? (
          texts.print
        ) : (
          <>
            <FileBadge aria-hidden className="size-5" /> {texts.exam}
          </>
        )}
      </a>
      {type !== "placement" && (
        <a className={appButton("navy")} href={`${address}&d=course`} target="_blank" rel="noopener">
          <GraduationCap aria-hidden className="size-5" /> {texts.course}
        </a>
      )}
      <AppButton
        variant="soft"
        onClick={() => void copy(`https://dabeideutsch.com/verify/?id=${encodeURIComponent(id)}`, texts.verify)}
      >
        <Link aria-hidden className="size-4" /> {texts.verify} {done && "✓"}
      </AppButton>
    </div>
  );
}

export function CertificatesPage({ host }: { host: AppHost }) {
  const { language } = useLanguage();
  const texts = useTexts(CERTIFICATES_TEXTS);
  return (
    <>
      <ViewTitle>{texts.title}</ViewTitle>
      {host.certificates.length === 0 && (
        <AppCard className="text-center">
          <p className="mx-2.5 my-6 text-muted">{texts.none}</p>
        </AppCard>
      )}
      <Rows>
        {host.certificates.map((certificate) => (
          <Row
            key={certificate.id}
            title={
              <>
                <Award aria-hidden className="size-5" />
                <b>
                  <German>
                    {certificate.type === "placement" ? "Einstufung" : "Zertifikat"} {certificate.level}
                  </German>
                </b>
                <span>
                  ·{" "}
                  <bdi dir="ltr">
                    {certificate.score}
                    {certificate.type === "placement" ? "/100" : "%"}
                  </bdi>
                </span>
              </>
            }
            details={
              <>
                <bdi className="font-latin">{certificate.id}</bdi> · {longDate(certificate.issued, language)}
              </>
            }
          >
            <Actions {...certificate} />
          </Row>
        ))}
      </Rows>
      {!host.preview && <OfficialResults level={host.level} />}
    </>
  );
}
