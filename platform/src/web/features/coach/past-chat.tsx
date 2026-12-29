import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { splitAnswer } from "./answers";
import { Answer, Asked, Chip, Chips } from "./parts";

export interface PastQuestion {
  id: number;
  at: string;
  q: string;
  a: string | null;
}
export type LoadPast = (before: number | null) => Promise<{ ok?: boolean; items: PastQuestion[]; more: boolean }>;

const WHEN = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Cairo",
});
const LINE = "when mt-1 -mb-1 text-center text-[12px] text-[#5b6478]";

/** What a student asked the assistant, for the team: the newest page, older ones above it on demand; reading only. */
export function PastChat({ load }: { load: LoadPast }) {
  const [items, setItems] = useState<PastQuestion[]>([]);
  const [state, setState] = useState<"loading" | "more" | "end" | "failed">("loading");
  const list = useRef<HTMLDivElement>(null);
  const height = useRef(0);
  const first = items[0]?.id ?? null;
  const loadOlder = async () => {
    setState("loading");
    height.current = list.current?.parentElement?.scrollHeight ?? 0;
    const page = await load(first).catch(() => null);
    if (!page?.ok) return setState("failed");
    setItems((known) => [...page.items, ...known]);
    setState(page.more ? "more" : "end");
  };
  useEffect(() => void loadOlder(), []);
  // the line that was on top stays where it is
  useLayoutEffect(() => {
    const box = list.current?.parentElement;
    if (box) box.scrollTo({ top: box.scrollHeight - height.current, behavior: "instant" });
  }, [first]);
  return (
    <div ref={list} className="flex flex-col gap-3">
      {state === "loading" && (
        <p className={LINE} id="coachLd">
          جارٍ التحميل…
        </p>
      )}
      {(state === "more" || state === "failed") && (
        <Chips id="coachOld">
          <Chip onClick={() => void loadOlder()}>
            {state === "more" ? "رسائل أقدم" : "لم تُفتح المحادثة. جرّب مرة أخرى"}
          </Chip>
        </Chips>
      )}
      {state === "end" && !items.length && <p className={LINE}>لا توجد رسائل محفوظة من هذا الطالب للمساعد حتى الآن.</p>}
      {items.map(({ id, at, q, a }) => (
        <Fragment key={id}>
          <p className={LINE}>{WHEN.format(new Date(at))}</p>
          <Asked>{q}</Asked>
          {a ? <Answer>{splitAnswer(a, {})[0]}</Answer> : <Answer isError>لم يصله رد على هذا السؤال</Answer>}
        </Fragment>
      ))}
    </div>
  );
}
