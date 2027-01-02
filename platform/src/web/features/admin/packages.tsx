import { useState } from "react";
import type { Language } from "../../../shared/languages";
import type { AdminHost } from "../../admin/host";
import { AppButton } from "../../app/ui";
import { linesOf, movedUp, textIn, withText } from "./content";
import {
  Check,
  ChoiceField,
  Field,
  type Note,
  Notice,
  noteOf,
  SaveBar,
  TextField,
  THREE,
  useContentLanguage,
} from "./kit";
import type { Package } from "./plan-text";

/** A package with a number of its own: its id can be edited, too. */
type Entry = Package & { key: number; repriced?: boolean };

const CATEGORIES: [string, string][] = [
  ["level", "باقة مستوى"],
  ["bundle", "باقة شاملة"],
  ["special", "تدريب خاص"],
];
/** A year has five days more than twelve months of thirty. */
const daysOf = (months: number) => Math.round(months * 30) + 5 * Math.floor(months / 12);

function PackageBox({
  entry,
  language,
  first,
  onChange,
  onUp,
  onRemove,
}: {
  entry: Entry;
  language: Language;
  first: boolean;
  onChange: (part: Partial<Package> & { repriced?: boolean }) => void;
  onUp: () => void;
  onRemove: () => void;
}) {
  const text = (name: "name" | "intro" | "badge") => ({
    "data-k": name,
    // the names mix both ways of writing, the other texts follow the language
    dir: name === "name" ? "auto" : language === "ar" ? undefined : "ltr",
    value: textIn(entry[name], language) ?? "",
    onChange: ({ target }: { target: HTMLInputElement }) =>
      onChange({ [name]: withText(entry[name], language, target.value) }),
  });
  const price = (name: "price_old" | "price_new") => ({
    "data-k": name,
    type: "number",
    value: entry[name] || 0,
    onChange: ({ target }: { target: HTMLInputElement }) =>
      onChange({ [name]: Number(target.value), ...(name === "price_new" && { repriced: true }) }),
  });
  const abroad = (currency: "USD" | "SAR") => ({
    "data-k": currency,
    type: "number",
    value: entry.prices?.[currency] ?? "",
    placeholder: "محسوب من سعر مصر",
    onChange: ({ target }: { target: HTMLInputElement }) => {
      const { [currency]: _, ...others } = entry.prices ?? {};
      const price = Number(target.value);
      onChange({ prices: price > 0 ? { ...others, [currency]: price } : others, repriced: true });
    },
  });
  const mark = (name: "highlight" | "coming_soon" | "active") => ({
    "data-k": name,
    checked: name === "active" ? entry.active !== 0 : !!entry[name],
    onChange: ({ target }: { target: HTMLInputElement }) => onChange({ [name]: target.checked ? 1 : 0 }),
  });
  // the lines as they are typed; empty ones are left out of what is saved
  const [extras, setExtras] = useState((textIn(entry.extras, language) ?? []).join("\n"));
  return (
    <div className="pkE mb-3 rounded-2xl border border-solid border-line bg-white p-4">
      <div className={THREE}>
        <Field label="اسم الباقة" {...text("name")} className="font-latin" />
        <Field label="وصف قصير" {...text("intro")} />
        <ChoiceField
          label="النوع"
          data-k="category"
          choices={CATEGORIES}
          value={entry.category || "bundle"}
          onChange={({ target }) => onChange({ category: target.value })}
        />
        <Field label="السعر القديم" {...price("price_old")} />
        <Field label="السعر في مصر" {...price("price_new")} />
        <Field label="السعر بالدولار" {...abroad("USD")} />
        <Field label="السعر بالريال (السعودية والإمارات)" {...abroad("SAR")} />
        <div>
          <div className="mt-3.5 mb-1.5 text-[14.5px] font-semibold">مدة الوصول</div>
          <b>{entry.coming_soon ? "قريبًا" : `${daysOf(entry.ent?.months || 3)} يوم`}</b>
        </div>
        <Field label="شارة (اختياري)" {...text("badge")} placeholder="مثلاً: أوفر سعر" />
        <Field
          label="الكود"
          german
          data-k="id"
          value={entry.id}
          onChange={({ target }) => onChange({ id: target.value })}
        />
      </div>
      <div className="planInfo my-2 text-[13.6px]">
        {entry.repriced ? (
          <b>السعر برة مصر بيظهر بعد الحفظ</b>
        ) : (
          <b dir="ltr">
            {entry.usd ?? "–"} USD · {entry.sar ?? "–"} SAR / AED
          </b>
        )}
        <span className="text-muted">
          {" "}
          · برة مصر. باقي العملات بتتحسب من سعر الدولار. لو غيّرت سعر مصر راجع الدولار والريال كمان.
        </span>
        <br />
        {entry.preview?.[language]?.join(" • ")}
      </div>
      <TextField
        label="مزايا إضافية فقط، كل ميزة في سطر"
        rows={5}
        german={language !== "ar"}
        data-k="extras"
        value={extras}
        onChange={({ target }) => {
          setExtras(target.value);
          onChange({ extras: withText(entry.extras, language, linesOf(target.value)) });
        }}
      />
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <Check {...mark("highlight")}>⭐ مميزة</Check>
        <Check {...mark("coming_soon")}>🔒 قريبًا (من غير سعر)</Check>
        <Check {...mark("active")}>ظاهرة على الموقع</Check>
        <AppButton variant="soft" data-up disabled={first} onClick={onUp}>
          ↑ لفوق
        </AppButton>
        <AppButton variant="soft" data-rm onClick={onRemove}>
          حذف
        </AppButton>
      </div>
    </div>
  );
}

const numbered = (packages: Package[]): Entry[] => packages.map((one, key) => ({ ...one, key }));

export function PackagesPage({ host, start }: { host: AdminHost; start: Package[] }) {
  const [entries, setEntries] = useState(() => numbered(start));
  const [language, languageBar] = useContentLanguage();
  const [note, setNote] = useState<Note>();
  const [busy, setBusy] = useState(false);
  /** Numbers for the packages that are added. */
  const [next, setNext] = useState(start.length);
  const update = (to: Entry[]) => {
    setEntries(to);
    setNote(undefined);
  };
  async function save() {
    setBusy(true);
    const packages = entries.map(({ key: _, repriced: __, preview: ___, ...one }) => one);
    const result = await host.send("packages", { packages }, "PUT");
    setBusy(false);
    setNote(noteOf(result, "تم الحفظ ✓"));
    if (!result.ok) return;
    // the prices abroad are worked out by the server
    const fresh = await host.load<Package[]>("packages").catch(() => undefined);
    if (fresh?.length === entries.length)
      setEntries((now) =>
        now.map(({ repriced: _, ...one }, place) => {
          const { usd, sar, preview } = fresh[place] ?? {};
          return {
            ...one,
            ...(usd !== undefined && { usd }),
            ...(sar !== undefined && { sar }),
            ...(preview && { preview }),
          };
        }),
      );
  }
  return (
    <>
      <h2>الباقات والأسعار</h2>
      <p className="text-muted">
        اكتب نصوص كل باقة بالعربي، وبعدين بدّل اللغة فوق واكتبها بالإنجليزي والألماني (لو سبتها فاضية بيظهر العربي). كل
        باقة ليها سعر بالجنيه وسعر بالدولار وسعر بالريال. لو سبت الدولار أو الريال فاضي بيتحسب من سعر مصر. الصلاحيات
        الأساسية بتتولد من الإعدادات، وأي وصف إضافي لا يفتح صلاحيات.
      </p>
      {languageBar}
      {entries.map((entry, place) => (
        <PackageBox
          key={`${entry.key} ${language}`}
          entry={entry}
          language={language}
          first={place === 0}
          onChange={(part) => update(entries.map((other) => (other === entry ? { ...entry, ...part } : other)))}
          onUp={() => update(movedUp(entries, place))}
          onRemove={async () => {
            if (await host.ask("تحذف الباقة دي؟")) update(entries.filter((other) => other !== entry));
          }}
        />
      ))}
      <SaveBar>
        <AppButton
          variant="soft"
          id="addP"
          onClick={() => {
            const fresh: Entry = {
              key: next,
              id: `new${entries.length}`,
              category: "bundle",
              name: { ar: "باقة جديدة" },
              price_old: 0,
              price_new: 0,
              highlight: 0,
              coming_soon: 0,
              active: 1,
            };
            setNext(next + 1);
            update([...entries, fresh]);
          }}
        >
          + باقة جديدة
        </AppButton>
        <AppButton variant="gold" id="saveP" disabled={busy} onClick={save}>
          حفظ الباقات
        </AppButton>
        <Notice id="pm" note={note} />
      </SaveBar>
    </>
  );
}
