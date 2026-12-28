import { useRef, useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard } from "../../app/ui";
import type { ApiResult } from "../../lib/api";
import { LEVELS } from "./content";
import { Cell, ChoiceField, Field, type Note, Notice, noteOf, Table, TableRow, THREE, useLoaded } from "./kit";

export interface LevelFile {
  id: number;
  level: string;
  title: string;
  size: number;
  dl: number;
}

export function FilesPage({ host, start }: { host: AdminHost; start: LevelFile[] }) {
  const [files, refresh] = useLoaded(host, "files", start);
  const [level, setLevel] = useState("A1");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState<Note>();
  const [busy, setBusy] = useState(false);
  const chosen = useRef<HTMLInputElement>(null);
  async function upload() {
    const file = chosen.current?.files?.[0];
    if (!file || !title) return setNote({ good: false, text: "اختار ملف واكتب عنوان" });
    setNote({ good: true, text: "بيترفع…" });
    setBusy(true);
    const answer = await fetch(`/api/admin/files?level=${level}&title=${encodeURIComponent(title)}`, {
      method: "POST",
      headers: { "Content-Type": "application/pdf" },
      body: file,
    })
      .then((response) => response.json() as Promise<ApiResult>)
      .catch((): ApiResult => ({ ok: false, error: "✗ الملف ما اترفعش. اتأكد من النت وجرّب تاني." }));
    setBusy(false);
    setNote(noteOf(answer, "اترفع ✓"));
    if (!answer.ok) return;
    setTitle("");
    if (chosen.current) chosen.current.value = "";
    await refresh();
  }
  return (
    <>
      <h2>ملفات PDF للطلاب</h2>
      <p className="text-muted">
        الطالب بيشوف ملفات مستوياته بس، وينزّل كل ملف 50 مرة بالكتير، والملف بيتسمّى باسمه. (الحد الأقصى للملف الواحد 95
        MB)
      </p>
      <AppCard className="mb-3.5">
        <div className={THREE}>
          <ChoiceField
            label="المستوى"
            id="fl"
            choices={LEVELS.map((one) => [one, one])}
            value={level}
            onChange={({ target }) => setLevel(target.value)}
          />
          <Field
            label="العنوان"
            id="ft"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            placeholder="B1.1 – Kursbuch (PDF)"
          />
          <Field label="الملف" id="ff" type="file" accept="application/pdf" ref={chosen} />
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <AppButton variant="navy" id="fu" disabled={busy} onClick={upload}>
            ارفع
          </AppButton>
          <Notice id="fm" note={note} />
        </div>
      </AppCard>
      <Table head={["المستوى", "الملف", "الحجم", "تحميلات", ""]} empty="مفيش ملفات.">
        {files.map((file) => (
          <TableRow key={file.id}>
            <Cell label="المستوى" german>
              {file.level}
            </Cell>
            <Cell label="الملف">{file.title}</Cell>
            <Cell label="الحجم">{(file.size / 1048576).toFixed(1)} MB</Cell>
            <Cell label="تحميلات">{file.dl}</Cell>
            <Cell>
              <AppButton
                variant="soft"
                data-fdel={file.id}
                onClick={async () => {
                  if (!(await host.ask("تحذف الملف؟"))) return;
                  await host.send(`files?id=${file.id}`, undefined, "DELETE");
                  await refresh();
                }}
              >
                حذف
              </AppButton>
            </Cell>
          </TableRow>
        ))}
      </Table>
    </>
  );
}
