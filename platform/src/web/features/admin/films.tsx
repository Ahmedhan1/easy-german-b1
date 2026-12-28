import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appInput } from "../../app/ui";
import { German, Pill } from "../student/parts";
import { Switch, useLoaded } from "./kit";

interface Film {
  id: string;
  /** Title, channel and length. */
  t: string;
  c: string;
  d?: string;
}
interface Topic {
  id: string;
  level: string;
  de: string;
  ar: string;
  vids: Film[];
  /** Not the list the site came with. */
  custom?: unknown;
}
export interface Films {
  topics: Topic[];
}
const LEVELS: [string, string][] = ["A1", "A2", "B1", "B2"].map((level) => [level, level]);
const MOST = 6;

function TopicCard({
  topic,
  number,
  onSave,
  host,
}: {
  topic: Topic;
  number: number;
  /** Null brings the original list back. */
  onSave: (films: Film[] | null) => Promise<void>;
  host: AdminHost;
}) {
  const { id, de, ar, vids, custom } = topic;
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);
  const move = (from: number, to: number) => {
    const films = [...vids];
    films.splice(to, 0, ...films.splice(from, 1));
    return onSave(films);
  };
  async function add() {
    if (!link.trim()) return;
    if (vids.length >= MOST) return host.notify(`✗ أقصى حاجة ${MOST} فيديوهات للموضوع.`, false);
    setBusy(true);
    const { ok, v, error } = await host
      .load<{ ok: boolean; v?: Film; error?: string }>(`videos/check?u=${encodeURIComponent(link.trim())}`)
      .catch(() => ({ ok: false, v: undefined, error: undefined }));
    setBusy(false);
    if (!ok || !v) return error ? host.notify(`✗ ${error}`, false) : undefined;
    if (vids.some((film) => film.id === v.id)) return host.notify("✗ الفيديو ده موجود بالفعل.", false);
    setLink("");
    await onSave([...vids, v]);
  }
  return (
    <AppCard id={`vt-${id}`} className="mb-3">
      <b>
        {number}. <German>{de}</German>
      </b>{" "}
      <span className="text-muted">· {ar}</span> {!!custom && <Pill>متعدّل</Pill>}
      {vids.map((film, place) => (
        <div key={film.id} className="my-1.5 flex flex-wrap items-center gap-2.5">
          <img
            src={`https://i.ytimg.com/vi/${film.id}/default.jpg`}
            alt=""
            width="80"
            height="60"
            loading="lazy"
            className="rounded-md object-cover"
          />
          <div className="min-w-45 flex-1">
            <a href={`https://www.youtube.com/watch?v=${film.id}`} target="_blank" rel="noopener">
              <German>{film.t || film.id}</German>
            </a>
            <br />
            <span className="text-muted">
              {film.c}
              {film.d && ` · ${film.d}`}
            </span>
          </div>
          <div className="flex gap-2.5">
            <AppButton
              variant="soft"
              aria-label="لفوق"
              data-mv={id}
              disabled={place === 0}
              onClick={() => move(place, place - 1)}
            >
              ↑
            </AppButton>
            <AppButton
              variant="soft"
              aria-label="لتحت"
              data-mv={id}
              disabled={place === vids.length - 1}
              onClick={() => move(place, place + 1)}
            >
              ↓
            </AppButton>
            <AppButton
              variant="soft"
              data-rm={id}
              data-i={place}
              onClick={async () => {
                if (await host.ask("تشيل الفيديو ده من الموضوع؟")) await onSave(vids.filter((other) => other !== film));
              }}
            >
              ✕ شيل
            </AppButton>
          </div>
        </div>
      ))}
      {!vids.length && <p className="text-muted">مفيش فيديو للموضوع ده.</p>}
      <form
        className="mt-2 flex flex-wrap gap-1.5"
        onSubmit={(event) => {
          event.preventDefault();
          void add();
        }}
      >
        <div className="min-w-50 flex-1">
          <input
            data-add={id}
            aria-label={`لينك فيديو يوتيوب: ${de}`}
            placeholder="لينك فيديو يوتيوب"
            dir="ltr"
            value={link}
            onChange={({ target }) => setLink(target.value)}
            className={appInput}
          />
        </div>
        <AppButton variant="navy" type="submit" data-addb={id} disabled={busy}>
          + ضيف
        </AppButton>
        {!!custom && (
          <AppButton variant="soft" data-reset={id} onClick={() => onSave(null)}>
            ↺ رجّع الأصلي
          </AppButton>
        )}
      </form>
    </AppCard>
  );
}

/** The films by German teachers under each grammar topic. */
export function FilmsPage({ host, start }: { host: AdminHost; start: Films }) {
  const [{ topics }, refresh] = useLoaded(host, "videos", start);
  const [level, setLevel] = useState("A1");
  const save = async (topic: string, vids: Film[] | null) => {
    const { ok, error } = await host.send("videos", { topic, vids }, "PUT");
    if (!ok) return error ? host.notify(`✗ ${error}`, false) : undefined;
    host.notify("اتحفظ ✓ (بيظهر في الكتب خلال دقيقتين)");
    await refresh();
  };
  return (
    <>
      <h2>🎬 فيديوهات القواعد (مدرسين ألمان)</h2>
      <p className="text-muted">
        الفيديوهات دي بتظهر تحت كل قاعدة في الكتب، وفي بوصلة القواعد، وفي «اتفرّج واتعلّم» عند الطالب. الطالب بيشغّلها جوه
        الصفحة بترجمة ألماني، وتبطيء، وتكرار جملة، وتسجيل صوته ومقارنته. أي فيديو بتضيفه بيتراجع الأول إنه شغال وينفع
        يتعرض جوه المواقع.
      </p>
      <Switch choices={LEVELS} value={level} onChange={setLevel} data="lv" />
      <p className="text-muted">
        {topics.filter(({ custom }) => custom).length} موضوع متعدّل ·{" "}
        {topics.reduce((sum, { vids }) => sum + vids.length, 0)} فيديو
      </p>
      {topics
        .filter((topic) => topic.level === level)
        .map((topic, place) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            number={place + 1}
            host={host}
            onSave={(films) => save(topic.id, films)}
          />
        ))}
    </>
  );
}
