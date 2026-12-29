import { Calendar } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, buttonClass } from "../../components/button";
import { Card } from "../../components/card";
import { Field } from "../../components/field";
import { Message, type Notice } from "../../components/message";
import { Turnstile, type TurnstileHandle } from "../../components/turnstile";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { get, post } from "../../lib/api";
import { salesPhone } from "../../lib/config";
import { onSubmit } from "../../lib/form";
import { useLanguage, useTexts } from "../../lib/language";
import { useSiteConfig } from "../../lib/site-config";
import { whatsappLink } from "../../lib/whatsapp";
import { byDay, type Slot, timeOf } from "./slots";
import { CONTACT_TEXTS } from "./texts";

function Times({ slots, chosen, choose }: { slots: Slot[]; chosen: number | null; choose: (id: number) => void }) {
  const { language } = useLanguage();
  return byDay(slots, language).map(([day, times]) => (
    <div key={day}>
      <p className="mt-3.5 font-bold">{day}</p>
      <div className="my-2 grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-2">
        {times.map((slot) => (
          <button
            key={slot.id}
            type="button"
            aria-pressed={slot.id === chosen}
            onClick={() => choose(slot.id)}
            className="min-h-11 cursor-pointer rounded-[10px] border-[1.5px] border-line bg-white px-1.5 py-2.5 text-sm font-semibold aria-pressed:border-navy aria-pressed:bg-soft"
          >
            {timeOf(slot, language)}
          </button>
        ))}
      </div>
    </div>
  ));
}

function BookingForm({ slot, onBooked }: { slot: number; onBooked: () => void }) {
  const texts = useTexts(CONTACT_TEXTS);
  const { language } = useLanguage();
  const [problem, setProblem] = useState<Notice | null>(null);
  const [busy, setBusy] = useState(false);
  const check = useRef<TurnstileHandle>(null);
  async function book(fields: Record<string, string>) {
    setBusy(true);
    setProblem(null);
    const result = await post("/api/book", { ...fields, slot_id: slot, ts: check.current?.token() }, language);
    setBusy(false);
    if (result.ok) return onBooked();
    check.current?.reset();
    setProblem({ tone: "error", text: result.error ?? "…" });
  }
  return (
    <form id="bf" method="post" onSubmit={onSubmit(book)}>
      <Field id="bf_name" name="name" label={texts.name} required maxLength={80} autoComplete="name" />
      <Field
        id="bf_phone"
        name="phone"
        label={texts.phone}
        latin
        required
        inputMode="tel"
        maxLength={30}
        autoComplete="tel"
      />
      <Field id="bf_note" name="note" label={texts.about} maxLength={500} />
      <Turnstile id="ts2" handle={check} />
      <Button type="submit" variant="gold" className="mt-3 w-full" disabled={busy}>
        {texts.book}
      </Button>
      <Message notice={problem} />
    </form>
  );
}

/** A first call: the visitor picks a free time of the trainer. */
export function BookCall() {
  const texts = useTexts(CONTACT_TEXTS);
  const { localize } = useLanguage();
  const { config } = useSiteConfig();
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);
  useEffect(() => {
    void get<{ slots?: Slot[] }>("/api/slots").then((answer) => setSlots(answer?.slots ?? []));
  }, []);
  return (
    <Card className="min-w-0">
      <h2 className="flex items-center gap-2.5 text-[19px]/[1.25] font-bold">
        <Calendar aria-hidden className="size-[22px] flex-none text-navy" /> {texts.call}
      </h2>
      <p className="my-[1em] text-muted">{texts.callLead}</p>
      <div id="slotWrap">
        {slots === null && <p className="text-muted">{texts.loading}</p>}
        {slots?.length === 0 && !booked && (
          <>
            <p className="mb-[1em] text-muted">{texts.noTimes}</p>
            {config && (
              <a
                href={whatsappLink(salesPhone(config)?.number ?? "", localize(config.wa_ask))}
                target="_blank"
                rel="noopener"
                className={buttonClass({ variant: "whatsapp" })}
              >
                <WhatsAppMark className="size-[19px]" /> {texts.onWhatsApp}
              </a>
            )}
          </>
        )}
        {slots && (
          <Times
            slots={slots}
            chosen={chosen}
            choose={(id) => {
              setBooked(false);
              setChosen(id);
            }}
          />
        )}
      </div>
      {chosen !== null && (
        <BookingForm
          slot={chosen}
          onBooked={() => {
            setSlots((slots ?? []).filter(({ id }) => id !== chosen));
            setChosen(null);
            setBooked(true);
          }}
        />
      )}
      {booked && <Message notice={{ tone: "success", text: texts.booked }} />}
    </Card>
  );
}
