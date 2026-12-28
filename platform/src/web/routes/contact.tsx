import { createFileRoute } from "@tanstack/react-router";
import { PhoneCards } from "../components/phone-cards";
import { Eyebrow } from "../components/section-head";
import { AskQuestion } from "../features/contact/ask-question";
import { BookCall } from "../features/contact/book-call";
import { CONTACT_TEXTS } from "../features/contact/texts";
import { useTexts } from "../lib/language";
import { usePageReady } from "../lib/page-ready";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  const texts = useTexts(CONTACT_TEXTS);
  usePageReady();
  return (
    <div className="mx-auto max-w-[1200px] px-[22px] pt-14 pb-24">
      <div className="mb-10 text-center">
        <Eyebrow>{texts.eyebrow}</Eyebrow>
        <h1 className="mb-[0.5em] text-[clamp(28px,3.4vw,42px)]/[1.25] font-bold text-balance">{texts.title}</h1>
        <p className="mx-auto max-w-[720px] text-[18.5px] text-muted">{texts.lead}</p>
      </div>
      <PhoneCards />
      <div className="mt-[22px] grid grid-cols-2 items-start gap-5 max-[640px]:grid-cols-1">
        <AskQuestion />
        <BookCall />
      </div>
    </div>
  );
}
