import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appInput } from "../../app/ui";
import { Field, type Note, Notice, noteOf, SaveBar } from "./kit";

export interface Signature {
  img?: string;
  name?: string;
  title?: string;
}

/** Small enough for a certificate, and with the white paper taken out. */
async function readSignature(file: File): Promise<string> {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, 700 / picture.width, 240 / picture.height);
  const canvas = document.createElement("canvas");
  canvas.width = picture.width * scale;
  canvas.height = picture.height * scale;
  const context = canvas.getContext("2d");
  if (!context) return "";
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  const dots = context.getImageData(0, 0, canvas.width, canvas.height);
  for (let dot = 0; dot < dots.data.length; dot += 4)
    if (dots.data.subarray(dot, dot + 3).every((colour) => colour > 235)) dots.data[dot + 3] = 0;
  context.putImageData(dots, 0, 0);
  return canvas.toDataURL("image/png");
}

export function SignaturePage({ host, signature }: { host: AdminHost; signature: Signature }) {
  const [image, setImage] = useState(signature.img ?? "");
  const [name, setName] = useState(signature.name ?? "");
  const [title, setTitle] = useState(signature.title ?? "");
  const [note, setNote] = useState<Note>();
  const save = async (img: string, done: string) => {
    if (img.length > 300_000) return setNote({ good: false, text: "الصورة كبيرة، جرّب صورة أصغر" });
    const result = await host.send("settings", { signature: { img, name, title } }, "PUT");
    if (result.ok) setImage(img);
    setNote(noteOf(result, done));
  };
  return (
    <>
      <h2>✍️ التوقيع على الشهادات</h2>
      <p className="text-muted">
        ارفع صورة توقيعك (PNG بخلفية شفافة أو بيضا). هيظهر على كل الشهادات: شهادة الامتحان، وشهادة اختبار المستوى،
        وشهادة إتمام الكورس، حتى اللي اتصدرت قبل كده.
      </p>
      <AppCard className="max-w-140">
        <div
          id="sgPrev"
          className="grid h-27.5 place-items-center rounded-xl border border-dashed border-line bg-white text-muted"
        >
          {image ? <img src={image} alt="صورة التوقيع" className="max-h-25 max-w-full" /> : "مفيش توقيع"}
        </div>
        <input
          type="file"
          id="sgF"
          aria-label="صورة التوقيع (PNG أو JPG)"
          accept="image/png,image/jpeg"
          onChange={async ({ target }) => {
            const file = target.files?.[0];
            if (!file) return;
            const read = await readSignature(file).catch(() => "");
            if (read) setImage(read);
            setNote(read ? undefined : { good: false, text: "✗ الصورة دي مش بتتفتح، جرّب صورة تانية" });
          }}
          className={`${appInput} mt-2.5`}
        />
        <Field
          label="الاسم تحت التوقيع"
          id="sgN"
          value={name}
          onChange={({ target }) => setName(target.value)}
          placeholder="مثلاً: Ahmed Han"
        />
        <Field
          label="الصفة"
          id="sgT"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          placeholder="Kursleitung · Prüfungskommission"
        />
        <SaveBar>
          <AppButton variant="gold" id="sgS" onClick={() => save(image, "اتحفظ ✓")}>
            حفظ
          </AppButton>
          <AppButton variant="soft" id="sgD" onClick={() => save("", "اتمسح ✓")}>
            مسح التوقيع
          </AppButton>
          <Notice id="sgM" note={note} />
        </SaveBar>
      </AppCard>
    </>
  );
}
