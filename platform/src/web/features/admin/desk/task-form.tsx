import { useEffect, useRef, useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton, appInput } from "../../../app/ui";
import { onSubmit } from "../../../lib/form";
import { Choices, SMALL } from "../kit";
import { loadPlaces, type Places } from "./load-places";
import { weekName } from "./places";
import type { Student } from "./student";

const KINDS: [value: string, name: string][] = [
  ["kb", "📗 فصل في كتاب"],
  ["les", "📘 درس من خطته"],
  ["free", "✍️ حاجة تكتبها إنت"],
];
const SHORTEST = 3;

/** A task: a chapter of a book, a lesson of the plan, or free words. The chosen place is linked by itself. */
export function TaskForm({ host, student, onSent }: { host: AdminHost; student: Student; onSent: () => void }) {
  const { day } = student;
  const [places, setPlaces] = useState<Places>();
  const [kind, setKind] = useState("kb");
  const [group, setGroup] = useState(0);
  const [place, setPlace] = useState(0);
  /** What the trainer wrote; until then the name of the place stands there. */
  const [ownTitle, setOwnTitle] = useState<string>();
  const [busy, setBusy] = useState(false);
  const titleField = useRef<HTMLInputElement>(null);
  const level = (day?.lv ?? student.level ?? "A1").slice(0, 2).toUpperCase();
  const volume = day?.v;
  useEffect(() => {
    let isLeft = false;
    void loadPlaces(level, volume).then((loaded) => {
      if (isLeft) return;
      setPlaces(loaded);
      if (!loaded.books.length) setKind("les");
    });
    return () => {
      isLeft = true;
    };
  }, [level, volume]);

  const groups = kind === "free" ? [] : ((kind === "kb" ? places?.books : places?.lessons) ?? []);
  const chosen = groups[group]?.places[place];
  const title = ownTitle ?? chosen?.title ?? "";
  function choosePlace(inGroup: number, next: number) {
    setGroup(inGroup);
    setPlace(next);
    if (!ownTitle?.trim()) setOwnTitle(undefined);
  }
  function chooseKind(next: string) {
    setKind(next);
    // a lesson is mostly one of the week the student is in
    const thisWeek = places?.lessons.findIndex(({ name }) => name === weekName(day?.day.w ?? 0)) ?? 0;
    choosePlace(next === "les" ? Math.max(0, thisWeek) : 0, 0);
  }
  async function send({ note = "", due }: Record<string, string>) {
    if (title.trim().length < SHORTEST) {
      titleField.current?.focus();
      return host.notify("✗ اكتب المطلوب من الطالب", false);
    }
    setBusy(true);
    const task = { user: student.user.id, title: title.trim(), note: note.trim(), go: chosen?.address ?? "", due };
    const result = await host.send("task", task);
    setBusy(false);
    if (!result.ok) return host.notify(`✗ ${result.error ?? "ما اتحفظش. جرّب تاني."}`, false);
    host.notify("✓ المهمة وصلت للطالب", true);
    onSent();
  }
  const numbered = (names: string[]) => names.map((name, index): [string, string] => [String(index), name]);
  return (
    <form id="tf" onSubmit={onSubmit(send)} className="mt-2 grid gap-2">
      <div className="flex flex-wrap gap-2 *:min-w-0 *:flex-[1_1_180px]">
        <div>
          <Choices
            id="tfK"
            aria-label="نوع المهمة"
            choices={KINDS}
            value={kind}
            onChange={({ target }) => chooseKind(target.value)}
          />
        </div>
        {kind !== "free" && (
          <>
            <div>
              <Choices
                id="tfB"
                aria-label="الكتاب أو الأسبوع"
                choices={numbered(groups.map(({ name }) => name))}
                value={group}
                onChange={({ target }) => choosePlace(Number(target.value), 0)}
              />
            </div>
            <div>
              <Choices
                id="tfC"
                aria-label="الفصل أو الدرس"
                choices={numbered(groups[group]?.places.map(({ name }) => name) ?? [])}
                value={place}
                onChange={({ target }) => choosePlace(group, Number(target.value))}
              />
            </div>
          </>
        )}
      </div>
      <input
        ref={titleField}
        id="tfT"
        maxLength={160}
        aria-label="المطلوب"
        placeholder="المطلوب بالظبط، مثال: Übung 3 و 4 صفحة 31"
        value={title}
        onChange={({ target }) => setOwnTitle(target.value)}
        className={appInput}
      />
      <textarea
        id="tfN"
        name="note"
        rows={2}
        maxLength={1500}
        aria-label="ملاحظة"
        placeholder="شرح أو ملاحظة (اختياري)"
        className={appInput}
      />
      <div className="flex flex-wrap items-center gap-2 *:flex-[1_1_180px]">
        <label className={SMALL}>
          يخلصها لحد
          <input id="tfD" type="date" name="due" className={appInput} />
        </label>
        <div className="grid">
          <AppButton id="tfS" variant="gold" type="submit" disabled={busy}>
            ابعتها للطالب
          </AppButton>
        </div>
      </div>
    </form>
  );
}
