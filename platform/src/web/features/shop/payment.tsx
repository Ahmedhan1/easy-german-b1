import { CreditCard, Landmark, Smartphone, Upload } from "lucide-react";
import { type ReactNode, type SubmitEvent, useState } from "react";
import type { Catalog, Order } from "../../../shop/types";
import { Button, buttonClass } from "../../components/button";
import { CopyButton } from "../../components/copy-button";
import { inputClass } from "../../components/field";
import { WhatsAppMark } from "../../components/whatsapp-mark";
import { useLanguage, useTexts } from "../../lib/language";
import { NumberBadge, Section } from "./parts";
import { priceText } from "./price-text";
import { needsPayment, orderTitle, reportTransfer, uploadReceipt } from "./shop-api";
import { ABROAD_TEXTS, ORDER_TEXTS } from "./texts-orders";

type ShowToast = (tone: "error" | "success", text: string) => void;
interface PaymentProps {
  order: Order;
  showToast: ShowToast;
  /** The order changed on the server. */
  onChange: () => Promise<void>;
}

const EQUALS = {
  ar: (usd: number | null) => `يعادل ${usd} دولار أمريكي للتحويل البنكي`,
  en: (usd: number | null) => `equals ${usd} USD for the bank transfer`,
  de: (usd: number | null) => `entspricht ${usd} USD für die Banküberweisung`,
};
const PAY_BOX = "paybox rounded-[21px] border border-[#f5b700] [&>section]:border-[#f5b700]";
const COPY_ROW =
  "mt-1.5 flex items-center justify-between gap-2 rounded-[10px] border border-dashed border-[#b7c0d6] bg-[#f3f5fb] px-2.5 py-2 font-bold";

function ReceiptForm({ order, showToast, onChange }: PaymentProps) {
  const texts = useTexts(ORDER_TEXTS);
  const { language } = useLanguage();
  const [busy, setBusy] = useState(false);
  const send = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const file = fields.get("f");
    if (!(file instanceof File) || !file.size) return;
    setBusy(true);
    const result = await uploadReceipt(language, order.id, file, String(fields.get("ref") ?? ""));
    if (result.ok) await onChange();
    setBusy(false);
    showToast(result.ok ? "success" : "error", result.ok ? texts.uploaded : result.error || "Error");
  };
  return (
    <form id="rf" onSubmit={(event) => void send(event)} className="mt-2 grid gap-2">
      <input
        type="file"
        name="f"
        accept="image/*,application/pdf"
        required
        aria-label={texts.receipt}
        className={inputClass}
      />
      <input
        name="ref"
        placeholder={texts.reference}
        aria-label={texts.reference}
        maxLength={60}
        dir="ltr"
        className={inputClass}
      />
      <Button type="submit" variant="gold" disabled={busy}>
        <Upload aria-hidden className="size-[19px]" /> {texts.upload}
      </Button>
    </form>
  );
}

const Step = ({ number, title, children }: { number: number; title: string; children: ReactNode }) => (
  <div className="mt-3.5 flex items-start gap-3">
    <NumberBadge>{number}</NumberBadge>
    <div className="min-w-0 flex-1">
      <b>{title}</b>
      {children}
    </div>
  </div>
);

/** InstaPay or wallet inside Egypt: transfer, then upload the receipt or send it on WhatsApp. */
function LocalPayment({ instapay, ...props }: PaymentProps & { instapay: Catalog["instapay"] }) {
  const { order } = props;
  const texts = useTexts(ORDER_TEXTS);
  const hasTransfer = Boolean(instapay.handle || instapay.phone || instapay.link);
  const first = hasTransfer ? 2 : 1;
  return (
    <div className={PAY_BOX}>
      <Section badge={<CreditCard aria-hidden className="size-[22px]" />} title={texts.payTitle}>
        <div className={COPY_ROW}>
          <span>{texts.amount}</span>
          <span>{priceText(order.total, order.unit)}</span>
          <CopyButton value={String(order.total)} label={texts.amount} />
        </div>
        {hasTransfer && (
          <Step number={1} title={texts.transfer}>
            {[instapay.handle, instapay.phone]
              .filter((value): value is string => Boolean(value))
              .map((value) => (
                <div key={value} className={COPY_ROW}>
                  <span dir="ltr">{value}</span>
                  <CopyButton value={value} label={value} />
                </div>
              ))}
            {instapay.name && (
              <p className="m-0 text-[14px]">
                {texts.accountName}: <b>{instapay.name}</b>
              </p>
            )}
            {instapay.link && (
              <a
                href={instapay.link}
                target="_blank"
                rel="noopener"
                className={buttonClass({ variant: "navy", size: "small", className: "mt-2" })}
              >
                {texts.openLink}
              </a>
            )}
          </Step>
        )}
        <Step number={first} title={texts.receipt}>
          <ReceiptForm {...props} />
        </Step>
        <Step number={first + 1} title={texts.orWhatsapp}>
          <br />
          <a
            href={order.wa}
            target="_blank"
            rel="noopener"
            className={buttonClass({ variant: "whatsapp", size: "small", className: "mt-1.5" })}
          >
            <WhatsAppMark className="size-[19px]" /> {texts.sendWhatsapp}
          </a>
        </Step>
      </Section>
    </div>
  );
}

const Detail = ({ label, value, copy = value }: { label: string; value: string; copy?: string }) => (
  <div className="border-b border-[#dce5ed] py-2.5">
    <small className="text-muted">{label}</small>
    <div className="flex items-center justify-between gap-2">
      <bdi dir="ltr" className="font-bold tracking-[.02em] wrap-anywhere">
        {value}
      </bdi>
      <CopyButton value={copy} label={label} />
    </div>
  </div>
);

function BankDetails({ bank }: { bank: Order["bank"] }) {
  const texts = useTexts(ABROAD_TEXTS);
  if (!bank) return <p>{texts.noBank}</p>;
  return (
    <>
      <Detail label={texts.bank} value={bank.bank} />
      <Detail label={texts.beneficiary} value={bank.beneficiary} />
      <Detail label="IBAN" value={bank.iban.match(/.{1,4}/g)?.join(" ") ?? bank.iban} copy={bank.iban} />
      <Detail label={texts.account} value={bank.account} />
      <Detail label="SWIFT / BIC" value={bank.swift} />
      <p className="my-3.5 text-[14px]">{texts.fee}</p>
    </>
  );
}

function TransferApps({ order }: { order: Order }) {
  const texts = useTexts(ABROAD_TEXTS);
  return (
    <>
      <p className="my-4">{texts.appSteps}</p>
      <ul className="my-4 list-disc ps-6 text-[14px]">
        {texts.apps.map((app) => (
          <li key={app}>{app}</li>
        ))}
      </ul>
      {order.apps ? (
        <>
          {order.apps.name && <Detail label={texts.receiver} value={order.apps.name} />}
          <Detail label={texts.receiverAccount} value={order.apps.phone} />
          {order.apps.how && <p className="text-[14px]">{order.apps.how}</p>}
        </>
      ) : (
        <a
          href={order.wa_ask}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass({ variant: "whatsapp", className: "whitespace-normal" })}
        >
          <WhatsAppMark className="size-[19px] flex-none" /> {texts.ask}
        </a>
      )}
    </>
  );
}

/** Bank transfer or a money transfer app from outside Egypt. */
function PaymentFromAbroad(props: PaymentProps) {
  const { order, showToast } = props;
  const texts = useTexts(ABROAD_TEXTS);
  const orderTexts = useTexts(ORDER_TEXTS);
  const equals = useTexts(EQUALS);
  const { language } = useLanguage();
  const [way, setWay] = useState("bank");
  const [reported, setReported] = useState(order.status === "review");
  const [busy, setBusy] = useState(false);
  const pay = needsPayment(order);

  const report = async (event: { preventDefault: () => void }) => {
    if (reported || !order.bank) return; // the link opens WhatsApp
    event.preventDefault();
    if (busy || !confirm(texts.confirmQuestion)) return;
    setBusy(true);
    const result = await reportTransfer(language, order.id);
    setBusy(false);
    if (!result.ok) return showToast("error", texts.error);
    setReported(true);
    // the same tab works on phones without a pop-up; the order page offers the link again
    location.assign(order.wa);
  };
  const ways = [
    { id: "bank", icon: Landmark, title: texts.bankTransfer, hint: texts.bankTransferHint },
    { id: "app", icon: Smartphone, title: texts.app, hint: texts.appHint },
  ];
  return (
    <div id="bankTransfer" className={PAY_BOX}>
      <Section badge={<CreditCard aria-hidden className="size-[22px]" />} title={texts.title}>
        <div className="grid gap-0.5 rounded-[14px] bg-[#102f4f] p-4 text-white wrap-anywhere">
          <small>{texts.amount}</small>
          <b className="justify-self-start text-[30px]/snug text-[#ffda77]">{priceText(order.total, order.unit)}</b>
          {order.currency !== "USD" && <span>{equals(order.usd)}</span>}
          <bdi>{orderTitle(order)}</bdi>
        </div>
        {pay && (
          <>
            <div role="tablist" className="my-3.5 grid grid-cols-2 gap-2.5 max-[421px]:grid-cols-1">
              {ways.map(({ id, icon: Icon, title, hint }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`way-${id}`}
                  aria-controls={`wayx-${id}`}
                  aria-selected={way === id}
                  data-way={id}
                  onClick={() => setWay(id)}
                  className="flex min-w-0 cursor-pointer items-center gap-2.5 rounded-[14px] border-2 border-[#dce5ed] p-3 text-start aria-selected:border-[#12856f] aria-selected:bg-[#f0faf6]"
                >
                  <Icon aria-hidden className="size-[22px] flex-none" />
                  <span>
                    <b>{title}</b>
                    <small className="block text-[#51647a]">{hint}</small>
                  </span>
                </button>
              ))}
            </div>
            <div role="tabpanel" id="wayx-bank" aria-labelledby="way-bank" data-wayx="bank" hidden={way !== "bank"}>
              <BankDetails bank={order.bank} />
            </div>
            <div role="tabpanel" id="wayx-app" aria-labelledby="way-app" data-wayx="app" hidden={way !== "app"}>
              <TransferApps order={order} />
            </div>
            <h3 className="mt-[22px] mb-2 text-[19px] font-bold">{texts.afterTitle}</h3>
          </>
        )}
        <p id="transferNote" role="status" className="my-3.5 text-[14px]">
          {reported ? texts.reported : texts.afterHint}
        </p>
        {pay && <ReceiptForm {...props} />}
        <a
          id="usdReceipt"
          href={order.wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={busy}
          onClick={(event) => void report(event)}
          className={buttonClass({
            variant: "whatsapp",
            className: "mt-2.5 w-full text-center leading-normal whitespace-normal",
          })}
        >
          <WhatsAppMark className="size-[19px] flex-none" />{" "}
          {reported ? texts.send : order.bank ? texts.done : orderTexts.sendWhatsapp}
        </a>
      </Section>
    </div>
  );
}

export function Payment({ instapay, ...props }: PaymentProps & { instapay: Catalog["instapay"] }) {
  const { order } = props;
  if (order.abroad) return needsPayment(order) || order.status === "review" ? <PaymentFromAbroad {...props} /> : null;
  return needsPayment(order) ? <LocalPayment {...props} instapay={instapay} /> : null;
}
