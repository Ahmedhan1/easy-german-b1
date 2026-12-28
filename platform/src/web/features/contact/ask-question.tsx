import { Mail } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "../../components/button";
import { Card } from "../../components/card";
import { Field, inputClass } from "../../components/field";
import { Message, type Notice } from "../../components/message";
import { Turnstile, type TurnstileHandle } from "../../components/turnstile";
import { post } from "../../lib/api";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { CONTACT_TEXTS } from "./texts";

const label = "mt-3.5 mb-1.5 block text-[14.5px] font-semibold";

export function AskQuestion() {
  const texts = useTexts(CONTACT_TEXTS);
  const { language } = useLanguage();
  const [notice, setNotice] = useState<Notice | null>(null);
  const [busy, setBusy] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const check = useRef<TurnstileHandle>(null);

  async function send(fields: Record<string, string>) {
    setBusy(true);
    setNotice(null);
    const result = await post("/api/question", { ...fields, ts: check.current?.token() }, language);
    setBusy(false);
    setNotice(result.ok ? { tone: "success", text: texts.sent } : { tone: "error", text: result.error ?? "…" });
    check.current?.reset();
    if (result.ok) form.current?.reset();
  }
  return (
    <Card className="min-w-0">
      <h2 className="flex items-center gap-2.5 text-[19px]/[1.25] font-bold">
        <Mail aria-hidden className="size-[22px] text-navy" /> {texts.question}
      </h2>
      <form ref={form} id="qf" method="post" onSubmit={onSubmit(send)}>
        <Field id="qf_name" name="name" label={texts.name} required maxLength={80} autoComplete="name" />
        <Field
          id="qf_phone"
          name="phone"
          label={texts.phone}
          latin
          required
          inputMode="tel"
          maxLength={30}
          placeholder="01xxxxxxxxx"
          autoComplete="tel"
        />
        <label htmlFor="topic" className={label}>
          {texts.topic}
        </label>
        <select id="topic" name="topic" className={inputClass}>
          {texts.topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
        <label htmlFor="qf_msg" className={label}>
          {texts.message}
        </label>
        <textarea id="qf_msg" name="message" rows={5} required maxLength={3000} className={inputClass} />
        <Turnstile id="ts1" handle={check} />
        <Button type="submit" variant="navy" className="mt-3 w-full" disabled={busy}>
          {texts.send}
        </Button>
        <Message notice={notice} />
      </form>
    </Card>
  );
}
