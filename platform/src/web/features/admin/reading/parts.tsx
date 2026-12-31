import type { ComponentProps, ReactNode } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton } from "../../../app/ui";
import { LEVELS } from "../content";
import { ChoiceField, Field, TWO } from "../kit";
import type { Source } from "./reading";

export type Tab = "mag" | "list" | "edit" | "briefs" | "reports" | "set";
const TABS: [Tab, string][] = [
  ["mag", "موضوع كل يوم"],
  ["list", "كل المقالات"],
  ["edit", "مقال جديد"],
  ["briefs", "مقال من مصدر"],
  ["reports", "بلاغات الكلمات والفيديوهات"],
  ["set", "الإعدادات"],
];

/** What every tab is given. */
export interface TabProps {
  host: AdminHost;
  categories: string[];
  /** Opens a tab, and with it an article or the texts of a topic. */
  go: (tab: Tab, item?: string | number) => void;
}

export const TabBar = ({ tab, go }: { tab: Tab } & Pick<TabProps, "go">) => (
  <div role="tablist" className="mb-3 flex flex-wrap gap-2">
    {TABS.map(([one, name]) => (
      <AppButton
        key={one}
        variant={one === tab ? "navy" : "soft"}
        role="tab"
        aria-selected={one === tab}
        data-rt={one}
        onClick={() => go(one)}
      >
        {name}
      </AppButton>
    ))}
  </div>
);

export const Buttons = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap gap-1.5">{children}</div>
);

/** Sends something and says how it went. */
export async function sendReading<T>(host: AdminHost, body: object, done: string) {
  const result = await host.send<T>("reading", body);
  host.notify(result.ok ? done : `✗ ${result.error ?? "مااتحفظش"}`, result.ok);
  return result;
}

type Chosen = { value: string; onChoose: (value: string) => void };
export const LevelField = ({ onChoose, ...field }: Chosen & Pick<ComponentProps<"select">, "id">) => (
  <ChoiceField
    label="المستوى"
    {...field}
    choices={LEVELS.map((level) => [level, level])}
    onChange={({ target }) => onChoose(target.value)}
  />
);
export const CategoryField = ({
  categories,
  onChoose,
  ...field
}: Chosen & { categories: string[] } & Pick<ComponentProps<"select">, "id">) => (
  <ChoiceField
    label="القسم"
    {...field}
    choices={categories.map((category) => [category, category])}
    onChange={({ target }) => onChoose(target.value)}
  />
);

const SOURCE: { part: keyof Source; id: string; label: string; hint: string }[] = [
  { part: "name", id: "rsN", label: "اسم المصدر", hint: "Wikipedia: …" },
  { part: "url", id: "rsU", label: "رابط المصدر", hint: "https://…" },
  { part: "lic", id: "rsL", label: "الرخصة", hint: "CC BY-SA 4.0" },
  { part: "lic_url", id: "rsLU", label: "رابط الرخصة", hint: "https://creativecommons.org/…" },
];
export const SourceFields = ({ source, onChange }: { source: Source; onChange: (source: Source) => void }) => (
  <div className={TWO}>
    {SOURCE.map(({ part, id, label, hint }) => (
      <Field
        key={part}
        label={label}
        german
        id={id}
        placeholder={hint}
        value={source[part] ?? ""}
        onChange={({ target }) => onChange({ ...source, [part]: target.value })}
      />
    ))}
  </div>
);
