import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard } from "../../app/ui";
import { German } from "../student/parts";
import { KeyManager, type Keys, PROVIDERS, type Provider } from "./keys";
import { Check, ChoiceField, Field, type Note, Notice, noteOf, SaveBar, SMALL, TWO } from "./kit";

export interface AiSettings {
  enabled: unknown;
  chat: unknown;
  order?: Provider[];
  daily_cap: number;
  groq_model: string;
  openrouter_model?: string;
  gemini_model: string;
  whisper_model: string;
}

const NAMES: Provider[] = ["groq", "openrouter", "gemini"];
/** When one provider stops, the next one takes over. */
const ORDERS = NAMES.flatMap((first) =>
  NAMES.filter((second) => second !== first).map((second) => [
    first,
    second,
    ...NAMES.filter((third) => third !== first && third !== second),
  ]),
);
const modelsOf = (text: string) => text.split(",").flatMap((model) => model.trim() || []);

export function AiPage({ host, start, keys }: { host: AdminHost; start: AiSettings; keys: Keys }) {
  const [settings, setSettings] = useState({ ...start, openrouter_model: start.openrouter_model ?? "" });
  const [note, setNote] = useState<Note>();
  const [test, setTest] = useState<{ provider?: string; text: string }>();
  const [free, setFree] = useState<string[] | string>();
  const change = (part: Partial<AiSettings>) => {
    setSettings({ ...settings, ...part });
    setNote(undefined);
  };
  const text = (name: "groq_model" | "openrouter_model" | "gemini_model" | "whisper_model") => ({
    german: true,
    value: settings[name],
    onChange: ({ target }: { target: HTMLInputElement }) => change({ [name]: target.value }),
  });
  async function showFree() {
    setFree("…");
    const { ok, models, error } = await host
      .load<{ ok: boolean; models?: { id: string }[]; error?: string }>("openrouter-free")
      .catch(() => ({ ok: false, models: undefined, error: undefined }));
    setFree(ok && models ? models.map(({ id }) => id) : (error ?? "—"));
  }
  async function tryOut() {
    setTest({ text: "…" });
    const { ok, provider, text: answer = "", error } = await host.send<{ provider?: string; text?: string }>("ai-test");
    setTest(ok ? { ...(provider && { provider }), text: answer } : { text: `✗ ${error ?? ""}` });
  }
  const save = async () => {
    const ai = {
      ...settings,
      enabled: !!settings.enabled,
      chat: !!settings.chat,
      order: [...new Set([...(settings.order ?? []), ...NAMES])],
      daily_cap: settings.daily_cap || 3000,
      groq_model: settings.groq_model.trim(),
      openrouter_model: settings.openrouter_model.trim(),
      gemini_model: settings.gemini_model.trim(),
      whisper_model: settings.whisper_model.trim(),
    };
    setNote(noteOf(await host.send("settings", { ai }, "PUT"), "اتحفظ ✓"));
  };
  return (
    <>
      <h2>🤖 التصحيح الفوري (إعدادات)</h2>
      <p className="text-muted">
        بيصحح كتابة وكلام اختبار المستوى والواجبات، وبيرد على أسئلة الطلاب السريعة. لو مفتاح خلص حصته بينتقل للمفتاح
        اللي بعده، ولو المزوّد كله وقف بينتقل للمزوّد اللي بعده.
      </p>
      <KeyManager
        host={host}
        start={keys}
        onOpenRouter={() => {
          if (!settings.openrouter_model.trim()) void showFree();
        }}
      />
      <AppCard className="mb-3">
        <p className={`mt-0 text-muted ${SMALL}`}>
          ممكن كمان تحطهم في Cloudflare كـ Secrets: <German>GROQ_API_KEY</German> و <German>OPENROUTER_API_KEY</German>{" "}
          و <German>GEMINI_API_KEY</German> (أكتر من مفتاح مفصولين بفاصلة، أو <German>GROQ_API_KEY_2</German> …{" "}
          <German>_9</German>). مش لازم: المفاتيح اللي بتضيفها هنا بتشتغل على طول.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <AppButton variant="navy" id="aiTest" onClick={tryOut}>
            جرّب دلوقتي
          </AppButton>
          <span id="aiT" role="status" className={SMALL}>
            {test?.provider && (
              <>
                ✓ <b>{test.provider}</b>:{" "}
              </>
            )}
            {test?.provider ? <German>{test.text}</German> : test?.text}
          </span>
        </div>
      </AppCard>
      <AppCard>
        <b>الإعدادات</b>
        <div className={TWO}>
          <Check id="aEn" checked={!!settings.enabled} onChange={({ target }) => change({ enabled: target.checked })}>
            التصحيح الفوري شغال
          </Check>
          <Check id="aCh" checked={!!settings.chat} onChange={({ target }) => change({ chat: target.checked })}>
            الأسئلة السريعة للطلاب شغالة
          </Check>
          <ChoiceField
            label="ترتيب المزوّدين"
            id="aOrd"
            choices={ORDERS.map((order) => [order.join(), order.map((id) => PROVIDERS[id].name).join(" ← ")])}
            value={[...new Set([...(settings.order ?? []), ...NAMES])].join()}
            onChange={({ target }) => change({ order: target.value.split(",") as Provider[] })}
          />
          <Field
            label="حد أقصى للطلبات في اليوم (حماية من الاستهلاك)"
            id="aCap"
            type="number"
            value={settings.daily_cap || ""}
            onChange={({ target }) => change({ daily_cap: Number(target.value) })}
          />
          <Field label="موديلات Groq (بالترتيب، مفصولة بفاصلة)" id="aGq" {...text("groq_model")} />
          <div>
            <Field
              label="موديلات OpenRouter (بالترتيب، مفصولة بفاصلة)"
              id="aOr"
              placeholder="اختار من «الموديلات المجانية»"
              {...text("openrouter_model")}
            />
            <div className="mt-1.5">
              <AppButton variant="navy" id="orFree" onClick={showFree}>
                اعرض الموديلات المجانية
              </AppButton>
            </div>
            <div id="orList" className={SMALL}>
              {typeof free === "string" && free}
              {Array.isArray(free) && (
                <>
                  <p className="text-muted">دوس على موديل يتضاف للقايمة (القايمة دي بتتغير من OpenRouter):</p>
                  <div className="flex flex-wrap gap-1">
                    {free.map((model) => (
                      <AppButton
                        key={model}
                        variant="soft"
                        data-om={model}
                        onClick={() =>
                          change({
                            openrouter_model: [...new Set([...modelsOf(settings.openrouter_model), model])].join(","),
                          })
                        }
                      >
                        <German>{model}</German>
                      </AppButton>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
          <Field label="موديلات Gemini" id="aGm" {...text("gemini_model")} />
          <Field label="موديل تحويل الصوت لكتابة (Groq)" id="aW" {...text("whisper_model")} />
        </div>
        <SaveBar>
          <AppButton variant="gold" id="saveA" onClick={save}>
            حفظ
          </AppButton>
          <Notice id="am" note={note} />
        </SaveBar>
      </AppCard>
    </>
  );
}
