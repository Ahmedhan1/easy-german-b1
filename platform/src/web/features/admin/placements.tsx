import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appButton, appInput } from "../../app/ui";
import { whatsappLink } from "../../lib/whatsapp";
import { German } from "../student/parts";
import { LEVELS } from "./content";
import { downloadTable, today } from "./download";
import { Address, Choices, cairoTime, MACHINE, SMALL, TWO, WRITTEN } from "./kit";
import { nameOf, type Placement, placementTable, reviewOf, SKILLS, STATUSES, startPoints } from "./placement";
import { PlacementRuns } from "./placement-runs";

interface Released {
  code?: string;
  cert_id?: string;
}

function Person({ placement, released }: { placement: Placement; released: boolean }) {
  const { created, phone, birth_date, birth_place, goal, lang, level, scores, cert_id, final } = placement;
  const email = placement.email || placement.uemail;
  const home = [placement.country || placement.ucountry, placement.city || placement.ucity].filter(Boolean).join(" ");
  const parts = (
    [
      ["G", "Grammatik"],
      ["L", "Lesen"],
      ["H", "Hören"],
    ] as const
  ).flatMap(([name, part]) => (typeof scores?.[part] === "number" ? `${name} ${scores[part]}%` : []));
  const hello = `أهلاً ${placement.first_name || placement.name} 👋 نتيجة اختبار المستوى في dabei Deutsch جاهزة: ${final?.level || level}. شوف التقرير والشهادة في حسابك: ${location.origin}/app/#placement`;
  return (
    <div className="flex flex-wrap justify-between gap-2.5">
      <div>
        <b className="text-[17px]">{nameOf(placement)}</b>{" "}
        <span
          className={`pill inline-flex rounded-md px-2 py-0.5 text-[13px]/[1.6] font-semibold ${released ? "bg-[#e3f5ec] text-[#126b41]" : "bg-[#fff1d6] text-[#855400]"}`}
        >
          {released ? "✓ اتعتمد" : "⏳ مستني"}
        </span>
        <div className={SMALL}>
          {phone && <German>{phone}</German>}
          {phone && email && " · "}
          {email && (
            <German>
              <Address>{email}</Address>
            </German>
          )}
          {home && ` · ${home}`}
          {birth_date && ` · مواليد ${birth_date} ${birth_place ?? ""}`}
        </div>
        <div className={`text-muted ${SMALL}`}>
          {[cairoTime(created), goal, (lang || "ar").toUpperCase()].filter(Boolean).join(" · ")} · التقدير الآلي:{" "}
          <b>
            <German>{scores?.label || level}</German>
          </b>{" "}
          ({parts.length ? <German>{parts.join(" · ")}</German> : "لسه ما اتصححش"})
        </div>
      </div>
      <div className="flex items-start gap-1.5">
        {phone && (
          <a className={appButton("whatsapp")} target="_blank" rel="noopener" href={whatsappLink(phone, hello)}>
            واتساب
          </a>
        )}
        {cert_id && (
          <a
            className={appButton("soft")}
            target="_blank"
            rel="noopener"
            href={`/cert/?id=${encodeURIComponent(cert_id)}`}
          >
            الشهادة
          </a>
        )}
      </div>
    </div>
  );
}

function Work({ placement: { writing, speaking_key } }: { placement: Placement }) {
  const caption = `text-muted ${SMALL}`;
  return (
    <div>
      {writing ? (
        <>
          <div className={caption}>الكتابة:</div>
          <div lang="de" className={WRITTEN}>
            {writing}
          </div>
        </>
      ) : (
        <span className={caption}>من غير كتابة</span>
      )}
      {speaking_key ? (
        <>
          <div className={`mt-1.5 ${caption}`}>التسجيل:</div>
          {/* biome-ignore lint/a11y/useMediaCaption: the student's own recording; what the machine understood stands beside it */}
          <audio
            controls
            preload="none"
            aria-label="تسجيل الطالب"
            className="w-full"
            src={`/api/admin/file?key=${encodeURIComponent(speaking_key)}`}
          />
        </>
      ) : (
        <div className={caption}>من غير تسجيل</div>
      )}
    </div>
  );
}

function PlacementCard({
  host,
  placement,
  hidden,
  onRelease,
}: {
  host: AdminHost;
  placement: Placement;
  hidden: boolean;
  onRelease: () => void;
}) {
  const { id, ai, final, scores, user_id } = placement;
  const released = placement.review === "released";
  const [points, setPoints] = useState(() => startPoints(placement));
  const [level, setLevel] = useState(final?.level || placement.level);
  const [start, setStart] = useState(final?.start || scores?.start || "");
  const [note, setNote] = useState(final?.note ?? "");
  const [status, setStatus] = useState(placement.status);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string>();
  async function release() {
    setBusy(true);
    const send = (extra?: object) =>
      host.send<Released>("placements", { id, action: "release", level, start, note, points, ...extra });
    let result = await send();
    const canReport = result.code === "missing" || result.code === "low";
    if (!result.ok && canReport && (await host.ask(`${result.error}\n\nتعتمدها كتقرير مراجعة بس (من غير شهادة)؟`)))
      result = await send({ report_only: true });
    else if (!result.ok && !canReport && result.error) host.notify(result.error, false);
    setBusy(false);
    if (!result.ok) return;
    setDone(result.cert_id ? "اتعتمد ✓ + شهادة" : "اتعتمد ✓ (تقرير بدون شهادة)");
    onRelease();
  }
  const caption = `block ${SMALL}`;
  return (
    <div
      hidden={hidden}
      data-r={done ? "released" : reviewOf(placement)}
      className={`pkE mb-3 rounded-2xl border border-solid border-line bg-white p-4 ${hidden ? "hide" : ""}`}
    >
      <Person placement={placement} released={released || !!done} />
      <div className={`mt-2.5 ${TWO}`}>
        <Work placement={placement} />
        <div>
          {ai ? (
            <div className={MACHINE}>
              🤖{" "}
              {ai.writing && (
                <>
                  كتابة{" "}
                  <b>
                    <German>{ai.writing.cefr}</German>
                  </b>{" "}
                  {ai.writing.score}/100 – {ai.writing.summary}
                </>
              )}
              {ai.speaking && (
                <>
                  <br />
                  كلام{" "}
                  <b>
                    <German>{ai.speaking.cefr}</German>
                  </b>{" "}
                  – <German>„{(ai.speaking.transcript ?? "").slice(0, 220)}“</German>
                </>
              )}
            </div>
          ) : (
            <div className={`text-muted ${SMALL}`}>تقييم الـ AI بيتجهز…</div>
          )}
          <div className="mt-2 grid grid-cols-4 gap-3 max-[860px]:grid-cols-2">
            {SKILLS.map((skill) => (
              <label key={skill} className={caption}>
                <German>{skill} /25</German>
                <input
                  type="number"
                  step="0.25"
                  min="0"
                  max="25"
                  data-p={id}
                  data-k={skill}
                  defaultValue={points[skill]}
                  onChange={({ target }) => setPoints({ ...points, [skill]: Number(target.value) })}
                  className={appInput}
                />
              </label>
            ))}
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-3">
            <label className={caption} htmlFor={`level${id}`}>
              المستوى المعتمد
              <Choices
                id={`level${id}`}
                data-lv={id}
                choices={LEVELS.map((one) => [one, one])}
                value={level}
                onChange={({ target }) => setLevel(target.value)}
              />
            </label>
            <label className={caption}>
              يبدأ من الكتاب
              <input
                data-st={id}
                dir="ltr"
                value={start}
                onChange={({ target }) => setStart(target.value)}
                className={`${appInput} font-latin`}
              />
            </label>
          </div>
          <div className={`mt-1 text-muted ${SMALL}`}>
            قواعد الاعتماد: لو عندك شك اختار المستوى الأقل. تقدر ترفع مستوى واحد بس فوق التقدير الآلي، وبسبب مكتوب في
            الملاحظة. الشهادة محتاجة 15 من 25 على الأقل في كل مهارة.
          </div>
          <textarea
            rows={2}
            data-nt={id}
            dir={note ? "auto" : undefined}
            aria-label="ملاحظة الترينر للطالب"
            placeholder="ملاحظة الترينر للطالب (بتظهر في تقريره)"
            value={note}
            onChange={({ target }) => setNote(target.value)}
            className={`${appInput} mt-1.5`}
          />
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {user_id ? (
              <AppButton variant="gold" data-rel={id} disabled={busy} onClick={release}>
                {done ?? (released ? "تحديث النتيجة" : "اعتماد وإرسال")}
              </AppButton>
            ) : (
              <span className={`text-muted ${SMALL}`}>(نتيجة قديمة من غير حساب)</span>
            )}
            <div>
              <Choices
                data-sts={id}
                aria-label="حالة المتابعة"
                choices={STATUSES}
                value={status}
                onChange={async ({ target }) => {
                  setStatus(target.value);
                  const { ok } = await host.send("placements", {
                    ...{ id, action: "status", status: target.value, note: "" },
                  });
                  if (!ok) setStatus(status);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PlacementsPage({ host, placements }: { host: AdminHost; placements: Placement[] }) {
  const [show, setShow] = useState("pending");
  const [search, setSearch] = useState("");
  /** Released on this page: they stay where they are until another list is chosen. */
  const [released, setReleased] = useState<number[]>([]);
  const [settled, setSettled] = useState<number[]>([]);
  const groupOf = (one: Placement) => (settled.includes(one.id) ? "released" : reviewOf(one));
  const count = (group: string) => placements.filter((one) => groupOf(one) === group).length;
  const wanted = search.toLowerCase();
  const isShown = (one: Placement) =>
    (show === "all" || groupOf(one) === show) &&
    `${nameOf(one)} ${one.phone ?? ""} ${one.email ?? ""}`.toLowerCase().includes(wanted);
  return (
    <>
      <h2>مراجعة اختبار المستوى</h2>
      <p className="text-muted">
        الطالب بيخلّص الاختبار ويسجّل ببياناته، ونتيجته بتفضل مقفولة لحد ما الترينر المعتمد يسمع تسجيله ويراجع كتابته
        ويعتمدها. أول ما تدوس <b>"اعتماد وإرسال"</b>، الشهادة بتطلع والتقرير بيوصله في حسابه.
      </p>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div>
          <Choices
            id="plf"
            aria-label="النتايج اللي تظهر"
            choices={[
              ["pending", `مستني المراجعة (${count("pending")})`],
              ["anon", `بدون حساب – قديم (${count("anon")})`],
              ["released", "اتعتمد"],
              ["all", `الكل (${placements.length})`],
            ]}
            value={show}
            onChange={({ target }) => {
              setShow(target.value);
              setSettled(released);
            }}
          />
        </div>
        <div className="w-65 max-w-full">
          <input
            id="pls"
            aria-label="بحث بالاسم أو الرقم"
            placeholder="بحث بالاسم أو الرقم…"
            value={search}
            onChange={({ target }) => {
              setSearch(target.value);
              setSettled(released);
            }}
            className={appInput}
          />
        </div>
        {host.isAdmin && placements.length > 0 && (
          <AppButton
            variant="gold"
            id="xls"
            onClick={() =>
              downloadTable(placementTable(placements), "اختبار المستوى", `dabei-deutsch-placement-${today()}`)
            }
          >
            ⬇️ تصدير Excel
          </AppButton>
        )}
      </div>
      <div id="plList">
        {placements.map((one) => (
          <PlacementCard
            key={one.id}
            host={host}
            placement={one}
            hidden={!isShown(one)}
            onRelease={() => setReleased([...released, one.id])}
          />
        ))}
        {!placements.length && <p className="text-muted">لسه مفيش نتايج.</p>}
      </div>
      <PlacementRuns host={host} />
    </>
  );
}
