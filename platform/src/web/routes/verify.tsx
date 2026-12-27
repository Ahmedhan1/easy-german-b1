import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button, buttonClass } from "../components/button";
import { inputClass } from "../components/field";
import { get } from "../lib/api";
import { onSubmit } from "../lib/form";
import { useLanguage, useTexts } from "../lib/language";
import { usePageReady } from "../lib/page-ready";

const TEXTS = {
  ar: {
    title: "التحقق من شهادة",
    check: "تحقق",
    valid: "شهادة سليمة ✓",
    unknown: "لا يوجد شهادة بهذا الرقم.",
    name: "الاسم",
    level: "المستوى",
    score: "الدرجة",
    issued: "تاريخ الإصدار",
    view: "عرض الشهادة",
  },
  en: {
    title: "Verify a certificate",
    check: "Verify",
    valid: "Valid certificate ✓",
    unknown: "No certificate with this ID.",
    name: "Name",
    level: "Level",
    score: "Score",
    issued: "Issued",
    view: "View certificate",
  },
  de: {
    title: "Zertifikat prüfen",
    check: "Prüfen",
    valid: "Gültiges Zertifikat ✓",
    unknown: "Kein Zertifikat mit dieser Nummer.",
    name: "Name",
    level: "Niveau",
    score: "Ergebnis",
    issued: "Ausgestellt",
    view: "Zertifikat ansehen",
  },
};
const LOCALES = { ar: "ar-EG-u-nu-latn", en: "en-GB", de: "de-DE" };

interface Certificate {
  id: string;
  name: string;
  level: string;
  score: number;
  issued: string;
}

const linkedId = new URLSearchParams(location.search).get("id") ?? "";

export const Route = createFileRoute("/verify")({ component: VerifyPage });

function VerifyPage() {
  usePageReady();
  const texts = useTexts(TEXTS);
  const { language } = useLanguage();
  const [certificate, setCertificate] = useState<Certificate | null | undefined>();

  const check = useCallback(async (id: string) => {
    const result = await get<{ cert?: Certificate }>(`/api/cert?brief=1&id=${encodeURIComponent(id.trim())}`);
    setCertificate(result?.cert ?? null);
  }, []);
  useEffect(() => {
    if (linkedId) void check(linkedId);
  }, [check]);

  return (
    <section className="pt-14 pb-24">
      <div className="mx-auto max-w-[620px] px-[22px]">
        <div className="rounded-[20px] border border-line bg-white p-[26px] shadow-card">
          <h1 className="mb-[.5em] text-[clamp(28px,3.4vw,42px)]/tight font-bold tracking-[-0.01em] text-balance">
            {texts.title}
          </h1>
          <form className="flex gap-2" onSubmit={onSubmit(({ id = "" }) => check(id))}>
            <input
              id="id"
              name="id"
              required
              defaultValue={linkedId}
              placeholder="DD-B1-XXXX-XX"
              aria-label={texts.title}
              dir="ltr"
              className={`${inputClass} font-latin`}
            />
            <Button id="b" type="submit" variant="navy">
              {texts.check}
            </Button>
          </form>
          <div
            id="out"
            data-result={certificate ? "valid" : certificate === null ? "unknown" : undefined}
            aria-live="polite"
            className="mt-4"
          >
            {certificate === null && <p className="font-semibold text-danger">{texts.unknown}</p>}
            {certificate && (
              <div className="rounded-2xl border-[1.5px] border-[#bfe6d0] bg-[#f3fbf6] p-[18px]">
                <div className="mb-2 flex items-center gap-2 font-bold text-success">
                  <ShieldCheck aria-hidden className="size-[22px]" /> {texts.valid}
                </div>
                <p className="mb-4">
                  {texts.name}: <b>{certificate.name}</b>
                  <br />
                  {texts.level}: <b className="font-latin">{certificate.level}</b>
                  <br />
                  {texts.score}: <b>{certificate.score}%</b>
                  <br />
                  {texts.issued}:{" "}
                  <b>
                    {new Date(certificate.issued).toLocaleDateString(LOCALES[language], {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </b>
                </p>
                <a
                  href={`/cert/?id=${encodeURIComponent(certificate.id)}`}
                  className={buttonClass({ variant: "gold", size: "small" })}
                >
                  {texts.view}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
