import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appInput } from "../../app/ui";
import { German } from "../student/parts";
import { ChoiceField, Field, Light, type Note, Notice, SMALL, TWO, useLoaded } from "./kit";

export type Provider = "groq" | "openrouter" | "gemini";
/** Where the keys for the automatic correction come from. */
export const PROVIDERS: Record<Provider, { name: string; address: string }> = {
  groq: { name: "Groq", address: "https://console.groq.com/keys" },
  openrouter: { name: "OpenRouter", address: "https://openrouter.ai/settings/keys" },
  gemini: { name: "Google Gemini", address: "https://aistudio.google.com/apikey" },
};
const ALL = Object.entries(PROVIDERS) as [Provider, (typeof PROVIDERS)[Provider]][];

export interface Keys {
  ok: boolean;
  admin: boolean;
  total: Record<Provider, number>;
  /** Keys that are kept as secrets of the server. */
  env: Record<Provider, number>;
  keys: Record<
    Provider,
    { id: number; masked: string; label: string; by: string; resting: boolean; on: unknown }[] | undefined
  >;
}
interface Checked {
  key: string;
  ok: boolean;
  pv: Provider;
  why?: string;
}

/** Many keys can be pasted at once; each one is tried with its provider and works right away. Nobody sees a whole key again. */
export function KeyManager({ host, start, onOpenRouter }: { host: AdminHost; start: Keys; onOpenRouter?: () => void }) {
  const [{ admin, total, env, keys }, refresh] = useLoaded(host, "ai-keys", start);
  const [text, setText] = useState("");
  const [provider, setProvider] = useState("auto");
  const [label, setLabel] = useState("");
  const [note, setNote] = useState<Note>();
  const [checked, setChecked] = useState<Checked[]>([]);
  const [busy, setBusy] = useState(false);
  const change = async (method: "PATCH" | "DELETE", body: object) => {
    await host.send("ai-keys", body, method);
    await refresh();
  };
  async function add() {
    if (!text.trim()) return host.notify("✗ الصق المفاتيح الأول", false);
    setNote({ good: true, text: "بنجرّب المفاتيح…" });
    setBusy(true);
    const body = { keys: text.trim(), provider, label: label.trim() };
    const {
      added = 0,
      results = [],
      error,
    } = await host.send<{ added?: number; results?: Checked[] }>("ai-keys", body);
    setBusy(false);
    setNote({
      good: added > 0,
      text: added ? `اتضاف ${added} مفتاح ✓ وشغالين دلوقتي` : (error ?? "ولا مفتاح اتضاف"),
    });
    setChecked(results);
    if (!added) return;
    setText("");
    await refresh();
    if (results.some(({ ok, pv }) => ok && pv === "openrouter")) onOpenRouter?.();
  }
  return (
    <AppCard id="keyMgr" className="mb-3">
      <b>🔑 مفاتيح التصحيح الفوري</b>{" "}
      <span className={`text-muted ${SMALL}`}>(بتتحفظ على السيرفر بس، ومش بتظهر كاملة تاني)</span>
      <p className={`text-muted ${SMALL}`}>
        كل مفتاح من حساب مختلف بيزوّد الحصة اليومية، فالتصحيح مبيقفش على الطلاب. الصق مفتاح أو أكتر (كل مفتاح في سطر، لحد
        25 مرة واحدة). بنعرف المزوّد لوحده من أول المفتاح، وبنجرّب كل مفتاح قبل ما نحفظه، والمفاتيح السليمة بتشتغل على طول
        من غير Cloudflare. هات مفاتيح مجانية من:{" "}
        {ALL.map(([id, { name, address }], place) => (
          <span key={id}>
            {place > 0 && " · "}
            <a href={address} target="_blank" rel="noopener">
              {name}
            </a>
          </span>
        ))}
      </p>
      <div id="kList" className={SMALL}>
        <div>
          المفاتيح الشغالة دلوقتي على المنصة كلها:{" "}
          {ALL.map(([id, { name }], place) => (
            <span key={id}>
              {place > 0 && " · "}
              <Light on={total[id] > 0} />
              <b>{name}</b> {total[id]}
            </span>
          ))}
        </div>
        {ALL.filter(([id]) => keys[id]?.length).map(([id, { name }]) => (
          <div key={id} className="mt-2">
            <b>{name}</b> – {admin ? "كل المفاتيح المتضافة من هنا" : "المفاتيح اللي إنت ضفتها"}
            {admin && env[id] > 0 && <span className="text-muted"> (+ {env[id]} من Cloudflare)</span>}
            {keys[id]?.map((key) => (
              <div key={key.id} className="ms-4.5 my-1 flex flex-wrap items-center gap-1.5">
                <German>{key.masked}</German> {key.label} <span className="text-muted">· {key.by}</span>
                {key.resting && <span className="text-muted">(مستريح شوية)</span>}
                {!key.on && <span className="text-muted">(موقوف)</span>}
                <AppButton
                  variant={key.on ? "navy" : "gold"}
                  data-ktg={key.id}
                  onClick={() => change("PATCH", { provider: id, id: key.id, on: !key.on })}
                >
                  {key.on ? "إيقاف" : "تشغيل"}
                </AppButton>
                <AppButton
                  variant="soft"
                  data-kdel={key.id}
                  onClick={async () => {
                    if (await host.ask("تمسح المفتاح ده؟")) await change("DELETE", { provider: id, id: key.id });
                  }}
                >
                  مسح
                </AppButton>
              </div>
            ))}
          </div>
        ))}
      </div>
      <textarea
        id="kKeys"
        aria-label="المفاتيح، كل مفتاح في سطر"
        dir="ltr"
        rows={5}
        autoComplete="off"
        spellCheck={false}
        placeholder={"gsk_…\ngsk_…\nsk-or-v1-…\nAIza…"}
        value={text}
        onChange={({ target }) => setText(target.value)}
        className={`${appInput} mt-2.5 font-latin`}
      />
      <div className={TWO}>
        <ChoiceField
          label="المزوّد"
          id="kPv"
          choices={[["auto", "اعرفه لوحدك (مستحسن)"], ...ALL.map(([id, { name }]): [string, string] => [id, name])]}
          value={provider}
          onChange={({ target }) => setProvider(target.value)}
        />
        <Field
          label="اسم للتذكير (اختياري)"
          id="kLb"
          value={label}
          onChange={({ target }) => setLabel(target.value)}
          placeholder="مثلًا: حسابات أحمد"
        />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <AppButton variant="gold" id="kAdd" disabled={busy} onClick={add}>
          أضف المفاتيح
        </AppButton>
        <Notice id="kMsg" note={note} />
      </div>
      <div id="kRes" className={SMALL}>
        {checked.map(({ key, ok, pv, why }, place) => (
          <div key={place}>
            {ok ? "✅" : "❌"} <German>{key}</German> {ok ? PROVIDERS[pv].name : why}
          </div>
        ))}
      </div>
    </AppCard>
  );
}

export const KeysPage = ({ host, start }: { host: AdminHost; start: Keys }) => (
  <>
    <h2>🔑 مفاتيح التصحيح الفوري</h2>
    <KeyManager host={host} start={start} />
  </>
);
