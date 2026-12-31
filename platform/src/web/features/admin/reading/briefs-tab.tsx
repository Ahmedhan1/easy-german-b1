import { useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton } from "../../../app/ui";
import { PLAYER } from "../../lessons/film-address";
import { German } from "../../student/parts";
import { Cell, cairoTime, Field, FoldCard, SMALL, Table, TableRow, TextField, TWO } from "../kit";
import { Loaded } from "../loaded";
import { Buttons, CategoryField, LevelField, SourceFields, sendReading, type TabProps } from "./parts";
import type { Briefs, DoubtedFilm, WordReport } from "./reading";

const STATES: Record<string, string> = { new: "جديد", used: "اتعمل منه مقال", failed: "فشل", skipped: "اتساب" };
const EMPTY = { lv: "A2", cat: "Gesellschaft", topic: "", facts: "", src: {} };

function NewBrief({ host, categories, onAdded }: Omit<TabProps, "go"> & { onAdded: () => Promise<void> }) {
  const [draft, setDraft] = useState(EMPTY);
  const change = (part: Partial<typeof draft>) => setDraft({ ...draft, ...part });
  async function add() {
    if (!(await sendReading(host, { action: "brief", ...draft }, "الملخص اتحفظ ✓")).ok) return;
    setDraft(EMPTY);
    await onAdded();
  }
  return (
    <FoldCard title="+ ملخص جديد">
      <div className={TWO}>
        <LevelField id="rbL" value={draft.lv} onChoose={(lv) => change({ lv })} />
        <CategoryField id="rbC" categories={categories} value={draft.cat} onChoose={(cat) => change({ cat })} />
      </div>
      <Field
        label="الموضوع"
        german
        lang="de"
        id="rbT"
        value={draft.topic}
        onChange={({ target }) => change({ topic: target.value })}
      />
      <TextField
        label="الحقائق من المصدر (200 حرف على الأقل)"
        german
        lang="de"
        id="rbF"
        rows={7}
        value={draft.facts}
        onChange={({ target }) => change({ facts: target.value })}
      />
      <SourceFields source={draft.src} onChange={(src) => change({ src })} />
      <div className="mt-2">
        <AppButton variant="navy" id="rbAdd" onClick={add}>
          احفظ الملخص
        </AppButton>
      </div>
    </FoldCard>
  );
}

function RunNow({ host, onRun }: { host: AdminHost; onRun: () => Promise<void> }) {
  const [text, setText] = useState("");
  const [isBusy, setBusy] = useState(false);
  async function run() {
    setBusy(true);
    setText("بيشتغل…");
    const result = await host.send<Briefs["runs"][number]["state"]>("reading", { action: "run" });
    setBusy(false);
    const missing = result.short ? ` · ناقص ${result.short}: ${result.why_short}` : "";
    setText(
      result.ok
        ? `اتعمل ${result.made} (اتنشر ${result.published}، مسودات ${result.drafts})${missing}`
        : `✗ ${result.error ?? ""}`,
    );
    await onRun();
  }
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <AppButton variant="navy" id="rbRun" disabled={isBusy} onClick={run}>
        شغّل دلوقتي
      </AppButton>
      <span id="rbM" role="status" className={SMALL}>
        {text}
      </span>
    </div>
  );
}

/** Facts from an allowed source, from which the program writes an article, and what it made of them. */
export const BriefsTab = ({ host, categories, go }: TabProps) => (
  <Loaded<Briefs> host={host} path="reading?briefs=1">
    {({ auto, daily, target, briefs, runs }, refresh) => (
      <>
        <p className={`text-muted ${SMALL}`}>
          حط الحقائق ورابط المقال نفسه (<bdi>/wiki/…</bdi>) واسم المصدر ورخصته (Wikipedia الألمانية برخصة CC BY-SA 4.0
          أو Wikinews الألمانية برخصة CC BY 2.5). البرنامج بيكتب منه مقال بكلامه هو على المستوى المطلوب، ويفحصه (الطول،
          النسخ من المصدر، الحقائق، التكرار). النشر التلقائي <b>{auto ? "شغال" : "مقفول"}</b>:{" "}
          {auto ? "المقال اللي يعدّي كل الفحوصات بيتنشر." : "كل المقالات بتطلع مسودات."}{" "}
          {daily ? "التشغيل اليومي شغال (أول زيارة في اليوم)." : "التشغيل اليومي مقفول (بالزرار بس)."} الهدف: {target}{" "}
          في اليوم.
        </p>
        <RunNow host={host} onRun={refresh} />
        <NewBrief host={host} categories={categories} onAdded={refresh} />
        <h3>الملخصات</h3>
        <Table head={["الموضوع", "المستوى", "القسم", "الحالة", "السبب / الفحوصات", ""]} empty="مفيش ملخصات.">
          {briefs.map(({ id, topic, lv, cat, status, reason, article_id }) => (
            <TableRow key={id}>
              <Cell label="الموضوع">
                <German>{topic}</German>
              </Cell>
              <Cell label="المستوى">{lv}</Cell>
              <Cell label="القسم">{cat}</Cell>
              <Cell label="الحالة">{STATES[status] ?? status}</Cell>
              <Cell label="السبب / الفحوصات">{reason}</Cell>
              <Cell>
                <Buttons>
                  {article_id && (
                    <AppButton variant="soft" data-ed={article_id} onClick={() => go("edit", article_id)}>
                      المقال
                    </AppButton>
                  )}
                  {status === "new" && (
                    <AppButton
                      variant="soft"
                      data-skip={id}
                      onClick={async () => {
                        await sendReading(host, { action: "skip", id }, "تم ✓");
                        await refresh();
                      }}
                    >
                      سيبه
                    </AppButton>
                  )}
                </Buttons>
              </Cell>
            </TableRow>
          ))}
        </Table>
        <h3>آخر التشغيلات</h3>
        <Table head={["اليوم", "اتعمل", "اتنشر", "مسودات", "ناقص"]} empty="لسه مفيش.">
          {runs.map(({ day, state }) => (
            <TableRow key={day}>
              <Cell label="اليوم">
                <bdi>{day}</bdi>
              </Cell>
              <Cell label="اتعمل">{state.made ?? "…"}</Cell>
              <Cell label="اتنشر">{state.published}</Cell>
              <Cell label="مسودات">{state.drafts}</Cell>
              <Cell label="ناقص">{state.short ? `${state.short} (${state.why_short ?? ""})` : 0}</Cell>
            </TableRow>
          ))}
        </Table>
      </>
    )}
  </Loaded>
);

const articleOf = ({ ref }: WordReport) => Number(ref.split(":")[0]);
/** Words whose meaning a student thinks is wrong. */
const WordReports = ({ host, go }: TabProps) => (
  <Loaded<{ reports: WordReport[] }> host={host} path="reading?reports=1">
    {({ reports }, refresh) => (
      <>
        <p className={`text-muted ${SMALL}`}>
          الطلاب بيبلغوا لما معنى كلمة يبان غلط. صحّح المعنى من تعديل المقال (التحليل بيتعمل تاني عند الحفظ) وبعدين اقفل
          البلاغ.
        </p>
        <Table head={["الطالب", "المقال / مكان الكلمة", "الملاحظة", "التاريخ", ""]} empty="مفيش بلاغات مفتوحة.">
          {reports.map((report) => (
            <TableRow key={report.id}>
              <Cell label="الطالب">{report.name}</Cell>
              <Cell label="المقال / مكان الكلمة">
                <AppButton variant="soft" data-ed={articleOf(report)} onClick={() => go("edit", articleOf(report))}>
                  مقال {articleOf(report)}
                </AppButton>{" "}
                <span dir="ltr" className={`text-muted ${SMALL}`}>
                  {report.ref}
                </span>
              </Cell>
              <Cell label="الملاحظة">
                <German>{report.note}</German>
              </Cell>
              <Cell label="التاريخ">{cairoTime(report.created)}</Cell>
              <Cell>
                <AppButton
                  variant="navy"
                  data-rdone={report.id}
                  onClick={async () => {
                    await sendReading(host, { action: "report", id: report.id }, "تم ✓");
                    await refresh();
                  }}
                >
                  اتحل
                </AppButton>
              </Cell>
            </TableRow>
          ))}
        </Table>
      </>
    )}
  </Loaded>
);

const placeOf = ({ ref }: DoubtedFilm) => {
  const [film = "", second = "0"] = ref.split(":");
  return { film, second: Number(second) };
};
/** Questions of lesson films that do not fit what is said in the film, as students say; the film plays right here. */
function FilmReports({ host }: Pick<TabProps, "host">) {
  const [open, setOpen] = useState<string>();
  return (
    <Loaded<{ films: DoubtedFilm[] }> host={host} path="reading?films=1">
      {({ films }, refresh) => (
        <>
          <h3>أسئلة الفيديوهات</h3>
          <p className={`text-muted ${SMALL}`}>
            الطالب بيبلغ لما سؤال ما يبقاش مطابق للكلام في الفيديو. اسمع المقطع هنا، ولو السؤال غلط ابعت رقم الفيديو
            والثانية للي بيعدّل المحتوى، وبعدين اقفل البلاغ.
          </p>
          <Table head={["الفيديو", "السؤال", "طلاب", "التاريخ", ""]} empty="مفيش بلاغات مفتوحة.">
            {films.map((report) => {
              const { film, second } = placeOf(report);
              return (
                <TableRow key={report.ref}>
                  <Cell label="الفيديو">
                    <AppButton variant="soft" data-film={report.ref} onClick={() => setOpen(report.ref)}>
                      <bdi>
                        {film} · {second}s
                      </bdi>
                    </AppButton>
                    {open === report.ref && (
                      <iframe
                        title={report.ref}
                        allow="autoplay; encrypted-media; fullscreen"
                        referrerPolicy="strict-origin-when-cross-origin"
                        src={`${PLAYER}/embed/${film}?start=${Math.max(0, second - 20)}&rel=0&cc_load_policy=1&hl=de`}
                        className="mt-2 block aspect-video w-full max-w-[360px] border-0"
                      />
                    )}
                  </Cell>
                  <Cell label="السؤال">
                    <German>{report.note}</German>
                  </Cell>
                  <Cell label="طلاب">{report.students}</Cell>
                  <Cell label="التاريخ">{cairoTime(report.created)}</Cell>
                  <Cell>
                    <AppButton
                      variant="navy"
                      data-fdone={report.id}
                      onClick={async () => {
                        await sendReading(host, { action: "film", id: report.id }, "تم ✓");
                        await refresh();
                      }}
                    >
                      اتحل
                    </AppButton>
                  </Cell>
                </TableRow>
              );
            })}
          </Table>
        </>
      )}
    </Loaded>
  );
}

export const ReportsTab = (props: TabProps) => (
  <>
    <WordReports {...props} />
    <FilmReports host={props.host} />
  </>
);
