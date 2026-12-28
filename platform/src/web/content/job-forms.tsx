import { createRef } from "react";
import { createRoot } from "react-dom/client";
import type { Language } from "../../shared/languages";
import { Turnstile, type TurnstileHandle } from "../components/turnstile";
import { post } from "../lib/api";
import { Frame } from "./frame";

const SENT = {
  ar: ["وصلنا طلبك ✓ سنتواصل معك على واتساب قريبًا.", "وصلنا طلبكم ✓ سنتواصل معاكم خلال يوم عمل."],
  en: [
    "Application received ✓ We will contact you on WhatsApp soon.",
    "Request received ✓ We will get back to you within one working day.",
  ],
};
/** The answers the message carries, in this order; its labels are those of the form. */
const APPLICANT = ["level", "when", "shift", "exp", "city", "email", "edu", "note"];
const COMPANY = ["co", "role", "email", "need"];

function sendForm(id: string, box: string, answers: string[], topic: string, sent: string, page: Language) {
  const form = document.getElementById(id) as HTMLFormElement | null;
  const place = document.getElementById(box);
  const message = form?.querySelector<HTMLElement>(".msg");
  if (!form || !place || !message) return;
  const check = createRef<TurnstileHandle>();
  place.removeAttribute("id"); // the check brings it along
  place.className = "frame contents";
  createRoot(place).render(
    <Frame page={page} isWithoutPrices={false}>
      <Turnstile id={box} handle={check} />
    </Frame>,
  );
  const label = (name: string) => form.querySelector(`label[for="${id}_${name === "email" ? "mail" : name}"]`);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const value = (name: string) => String(fields.get(name) ?? "");
    // every answer as a line of its own, so that sales can reply without opening anything else
    const lines = answers.filter(value).map((name) => `${label(name)?.textContent}: ${value(name)}`);
    message.className = "msg";
    message.textContent = "…";
    const result = await post(
      "/api/question",
      {
        name: value("name"),
        phone: value("phone"),
        topic,
        message: [...lines, location.origin + location.pathname].join("\n"),
        ts: check.current?.token(),
      },
      page,
    );
    message.className = `msg ${result.ok ? "ok" : "err"}`;
    message.textContent = result.ok ? sent : (result.error ?? "✗");
    check.current?.reset();
    if (result.ok) form.reset();
  });
}

/** The two forms of the job programme (/train-to-hire/): for applicants and for companies. */
export function startJobForms(page: Language) {
  const [applicant, company] = page === "ar" ? SENT.ar : SENT.en;
  sendForm("tf", "ts1", APPLICANT, "Train to Hire · متقدم", applicant ?? "", page);
  sendForm("hf", "ts2", COMPANY, "Train to Hire · شركة", company ?? "", page);
}
