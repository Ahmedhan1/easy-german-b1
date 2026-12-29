import { type ComponentProps, type ReactNode, useId, useRef, useState } from "react";
import { LANGUAGE_NAMES, LANGUAGES, type Language } from "../../../shared/languages";
import type { AdminHost } from "../../admin/host";
import { AppButton, type AppButtonVariant, appInput } from "../../app/ui";
import type { ApiResult } from "../../lib/api";

export const SMALL = "text-[13.6px]";
/** A German text of a student, as it was written. */
export const WRITTEN =
  "wtext max-h-40 overflow-auto rounded-lg bg-[#f6f7fb] p-2 text-left font-latin text-[13.5px] whitespace-pre-wrap [direction:ltr]";
/** What the automatic correction says. */
export const MACHINE = "aimini mt-1.5 rounded-[10px] border border-solid border-[#dcd6ff] bg-[#f7f5ff] p-2 text-[13px]";
export const TWO = "grid grid-cols-2 gap-3 max-[861px]:grid-cols-1 *:min-w-0";
export const THREE = "grid grid-cols-3 gap-3 max-[861px]:grid-cols-1 *:min-w-0";

const LABEL = "mt-3.5 mb-1.5 block text-[14.5px] font-semibold";
type Labelled = { label: ReactNode; german?: boolean };
const lookOf = (german: boolean | undefined, className = "") =>
  `${appInput} ${german ? "font-latin" : ""} ${className}`;
/** The text direction follows what is written, so German stays left to right on the Arabic page. */
const directionOf = (german: boolean | undefined) => (german ? "ltr" : undefined);

export function Field({ label, german, id, className, ...input }: Labelled & ComponentProps<"input">) {
  const own = useId();
  return (
    <div>
      <label htmlFor={id ?? own} className={LABEL}>
        {label}
      </label>
      <input id={id ?? own} dir={directionOf(german)} {...input} className={lookOf(german, className)} />
    </div>
  );
}

/** A number while it is typed ("0." on the way to 0.376); an empty field is 0. */
export const NumberField = ({
  value,
  onNumber,
  ...field
}: { value: number | null | undefined; onNumber: (value: number) => void } & Omit<
  ComponentProps<typeof Field>,
  "type" | "value" | "defaultValue" | "onChange"
>) => (
  <Field
    type="number"
    {...field}
    defaultValue={value || ""}
    onChange={({ target }) => onNumber(Number(target.value))}
  />
);

export function TextField({ label, german, id, ...input }: Labelled & ComponentProps<"textarea">) {
  const own = useId();
  return (
    <div>
      <label htmlFor={id ?? own} className={LABEL}>
        {label}
      </label>
      <textarea id={id ?? own} dir={directionOf(german)} {...input} className={lookOf(german)} />
    </div>
  );
}

export const Choices = ({
  choices,
  ...select
}: { choices: [value: string, name: string][] } & ComponentProps<"select">) => (
  <select {...select} className={`${appInput} ${select.className ?? ""}`}>
    {choices.map(([value, name]) => (
      <option key={value} value={value}>
        {name}
      </option>
    ))}
  </select>
);

export function ChoiceField({ label, id, ...select }: Labelled & ComponentProps<typeof Choices>) {
  const own = useId();
  return (
    <div>
      <label htmlFor={id ?? own} className={LABEL}>
        {label}
      </label>
      <Choices id={id ?? own} {...select} />
    </div>
  );
}

export const Check = ({ children, ...input }: { children: ReactNode } & ComponentProps<"input">) => (
  <label className="inline-flex min-h-8 cursor-pointer items-center gap-2">
    <input type="checkbox" {...input} className="size-4.5 flex-none max-[901px]:size-6" />
    <span>{children}</span>
  </label>
);

/** The line that opens a <details>. On a phone the page makes it a flex box, so what is in it has to be one piece. */
export const Summary = ({ quiet, children }: { quiet?: boolean; children: ReactNode }) => (
  <summary className={`cursor-pointer ${quiet ? `${SMALL} text-muted` : "min-h-8 max-[901px]:min-h-11"}`}>
    <span>{children}</span>
  </summary>
);

/** A card that is folded away until it is needed. */
export const FoldCard = ({
  title,
  children,
  ...details
}: { title: ReactNode } & Omit<ComponentProps<"details">, "className" | "title">) => (
  <details
    {...details}
    className="card my-3.5 rounded-[14px] bg-white p-5 shadow-[0_1px_2px_rgb(16_24_40/.05)] max-[901px]:p-4"
  >
    <Summary>
      <b>{title}</b>
    </Summary>
    {children}
  </details>
);

/** On a phone every row is a card, and every cell says what it is. */
export function Table({
  id,
  head,
  empty,
  children,
}: {
  id?: string;
  head: string[];
  empty: string;
  children: ReactNode[];
}) {
  return (
    <table
      id={id}
      className="t w-full border-collapse overflow-hidden rounded-[14px] bg-white text-[14.5px] max-[861px]:block max-[861px]:overflow-x-auto max-[701px]:overflow-visible max-[701px]:bg-transparent"
    >
      <thead className="max-[701px]:hidden">
        <tr>
          {head.map((name, place) => (
            <th
              key={name || place}
              className="border-0 border-b border-solid border-line bg-[#f6f7fb] p-2.5 text-start align-top text-[13px] text-muted"
            >
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-[701px]:block">
        {children.length ? (
          children
        ) : (
          <TableRow>
            <td colSpan={head.length} className="p-2.5 text-muted">
              {empty}
            </td>
          </TableRow>
        )}
      </tbody>
    </table>
  );
}
/** A hidden row keeps what was typed in it. */
export const TableRow = ({ hidden, children, ...row }: Omit<ComponentProps<"tr">, "className">) => (
  <tr
    {...row}
    className={
      hidden
        ? "hide hidden"
        : "max-[701px]:mb-2.5 max-[701px]:block max-[701px]:rounded-[14px] max-[701px]:border max-[701px]:border-solid max-[701px]:border-line max-[701px]:bg-white max-[701px]:py-1.5"
    }
  >
    {children}
  </tr>
);
const NAMED =
  "max-[701px]:before:font-main max-[701px]:before:text-[12.5px] max-[701px]:before:font-semibold max-[701px]:before:text-muted max-[701px]:before:content-[attr(data-label)]";
const BESIDE =
  "max-[701px]:ps-[calc(34%+16px)] max-[701px]:before:absolute max-[701px]:before:start-3 max-[701px]:before:w-[32%]";
/** `wide`: on a phone the name stands above, because the content needs the whole width. */
export const Cell = ({
  label = "",
  german,
  wide,
  children,
}: {
  label?: string;
  german?: boolean;
  wide?: boolean;
  children?: ReactNode;
}) => (
  <td
    data-label={label}
    className={`border-0 border-b border-solid border-line p-2.5 text-start align-top wrap-break-word max-[701px]:wrap-anywhere max-[701px]:relative max-[701px]:block max-[701px]:min-h-9 max-[701px]:empty:hidden max-[701px]:border-0 max-[701px]:px-3 max-[701px]:py-1.5 ${german ? "de font-latin" : ""} ${label && NAMED} ${label && (wide ? "max-[701px]:before:mb-1.5 max-[701px]:before:block" : BESIDE)}`}
  >
    {children}
  </td>
);

/** A number with its name. */
export const Figure = ({ value, children, good }: { value: ReactNode; children: ReactNode; good?: boolean }) => (
  <div
    className={`kpi rounded-2xl border border-solid bg-white p-4 ${good === undefined ? "border-line" : good ? "border-[#9ed9b8]" : "border-[#f5c2c9]"}`}
  >
    <b
      className={`block font-latin text-[30px] leading-[1.2] font-extrabold ${good === undefined ? "text-navy" : good ? "text-[#14774a]" : "text-[#c81f37]"}`}
    >
      {value}
    </b>
    {children}
  </div>
);
export const Figures = ({ children }: { children: ReactNode }) => (
  <div className="kpis grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">{children}</div>
);

/** Green when something works. */
export const Light = ({ on }: { on: boolean }) => (
  <span aria-hidden className={`me-1.5 inline-block size-[9px] rounded-full ${on ? "bg-[#16834f]" : "bg-[#c9ced8]"}`} />
);

/** An e-mail address breaks before "@" or a dot, or after a hyphen, never in the middle of a word. */
export const Address = ({ children }: { children: string }) =>
  children.split(/(?=[@.])|(?<=-)/).flatMap((part, place) => (place ? [<wbr key={place} />, part] : [part]));

/** Stays at the bottom of the screen while a long form is edited. */
export const SaveBar = ({ children }: { children: ReactNode }) => (
  <div className="save *:[button]:px-5 *:[button]:py-3 *:[button]:text-[15px] sticky bottom-0 z-5 flex flex-wrap items-center gap-2 bg-[#eef1f7] py-3">
    {children}
  </div>
);

export interface Note {
  text: string;
  good: boolean;
}
export const Notice = ({ note, id }: { note: Note | undefined; id?: string }) => (
  <span id={id} role="status" className={`font-semibold ${note?.good === false ? "text-[#d7263d]" : "text-[#16834f]"}`}>
    {note?.text}
  </span>
);
/** What to say after something was sent. */
export const noteOf = (result: ApiResult, done: string): Note => ({
  text: result.ok ? done : (result.error ?? "✗ متحفظش"),
  good: result.ok,
});

/** A button that cannot be pressed twice, and says itself that it is done. */
export function SaveButton({
  onSave,
  children,
  variant = "navy",
  ...button
}: {
  onSave: () => Promise<boolean>;
  variant?: AppButtonVariant;
} & Omit<ComponentProps<"button">, "className" | "onClick">) {
  const [state, setState] = useState<"busy" | "done">();
  const save = async () => {
    setState("busy");
    setState((await onSave()) ? "done" : undefined);
  };
  return (
    <AppButton variant={variant} {...button} disabled={state === "busy"} onClick={save}>
      {state === "done" ? "اتحفظ ✓" : children}
    </AppButton>
  );
}

/** What the page shows, and a way to read it again. */
export function useLoaded<T>(host: AdminHost, path: string, start: T) {
  const [data, setData] = useState(start);
  const last = useRef(0);
  /** From the same address, or from another one, such as with a filter. */
  const refresh = async (from = path) => {
    const own = ++last.current;
    // a lost connection was reported; what is there stays
    const next = await host.load<T>(from).catch(() => undefined);
    if (next !== undefined && own === last.current) setData(next);
  };
  return [data, refresh] as const;
}

/** A moment as the team in Cairo sees it. */
export const cairoTime = (iso: string | number | null | undefined) =>
  iso
    ? new Date(iso).toLocaleString("ar-EG-u-nu-latn", {
        timeZone: "Africa/Cairo",
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

/** Which language of the site's contents is edited, and the buttons to change it. */
export function useContentLanguage() {
  const [language, setLanguage] = useState<Language>("ar");
  const names = LANGUAGES.map((one): [Language, string] => [one, LANGUAGE_NAMES[one]]);
  const bar = <Switch label="لغة المحتوى:" choices={names} value={language} onChange={setLanguage} data="cl" />;
  return [language, bar] as const;
}

/** A few buttons of which one is chosen. `data` names them for the browser tests. */
export function Switch<T extends string>({
  label,
  choices,
  value,
  onChange,
  data,
}: {
  label?: string;
  choices: [value: T, name: string][];
  value: T;
  onChange: (value: T) => void;
  data?: string;
}) {
  return (
    <div className="langbar mb-3.5 flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-solid border-line bg-white px-2.5 py-1.5">
      {label && <span className="text-[13px] text-muted">{label}</span>}
      {choices.map(([one, name]) => (
        <button
          key={one}
          type="button"
          aria-pressed={one === value}
          {...(data && { [`data-${data}`]: one })}
          onClick={() => onChange(one)}
          className={`cursor-pointer rounded-lg border-0 px-3 py-1.5 text-[14px] font-semibold ${one === value ? "bg-navy text-white" : "bg-transparent text-ink"}`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
