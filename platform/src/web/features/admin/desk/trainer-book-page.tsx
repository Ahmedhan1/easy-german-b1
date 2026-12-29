import { type ReactNode, useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { AppButton, type AppButtonVariant, appButton } from "../../../app/ui";
import { German } from "../../student/parts";
import { Cell, SMALL, Table, TableRow } from "../kit";
import {
  type BookLanguage,
  bookFiles,
  type NextSession,
  PACKAGES,
  packageFor,
  planFile,
  savedLanguage,
  saveLanguage,
  type TrainerBook,
  volumeName,
  volumesOf,
} from "./trainer-book";

const File = ({ href, variant, children }: { href: string; variant: AppButtonVariant; children: ReactNode }) => (
  <a className={appButton(variant)} target="_blank" rel="noopener" href={href}>
    {children}
  </a>
);
function BothFiles(props: {
  book: TrainerBook;
  name: string;
  volume: string;
  language: BookLanguage;
  session?: number;
}) {
  const { manual, screen } = bookFiles(props.book, props.name, props.volume, props.language, props.session);
  return (
    <>
      <File href={manual} variant="navy">
        📕 شرح الحصة
      </File>
      <File href={screen} variant="soft">
        🖥️ شاشة الطالب
      </File>
    </>
  );
}
const Days = ({ days: [first, last] }: { days: [first: number, last: number] }) => (
  <bdi dir="ltr">
    {first}–{last}
  </bdi>
);

/** On the page of a student: the next session with its two files. */
export function NextSessionCard({
  host,
  book,
  next,
  subscription,
}: {
  host: AdminHost;
  book: TrainerBook;
  next: NextSession;
  subscription: string | null;
}) {
  const { volume, session, all, volumes } = next;
  const name = packageFor(book, subscription, volume);
  const language = savedLanguage();
  return (
    <>
      <h3 className="mt-0 mb-1.5 text-[16px] font-bold">
        📕 حصته الجاية: {session.n} من {all}
        {(volumes > 1 || /^[abc]/.test(volume)) && ` · ${volumeName(volume)}`}
      </h3>
      <p className="mt-0 mb-2">
        🎯 {session.t[language]}{" "}
        <span className={`${SMALL} text-muted`}>
          · أيام الخطة <Days days={session.d} />
        </span>
      </p>
      <div className="flex flex-wrap gap-1.5">
        <BothFiles book={book} name={name} volume={volume} language={language} session={session.n} />
        <File href={planFile(volume)} variant="soft">
          🗓️ خطته اليومية PDF
        </File>
        <AppButton id="tbAll" variant="soft" onClick={() => host.open("tbook", name, volume)}>
          كل الحصص
        </AppButton>
      </div>
    </>
  );
}

/** What was open last stays open when the trainer comes back. */
let last = { name: "pro", volume: "" };

/** Every session of every package: how to prepare and teach it, and the slides for the shared screen. */
export function TrainerBookPage({ book, place }: { book: TrainerBook; place: string[] }) {
  const [name = last.name, wanted = last.volume] = place;
  const [open, setOpen] = useState({ name, volume: wanted });
  const [language, setLanguage] = useState(savedLanguage);
  if (!book.ok)
    return (
      <>
        <h2>📕 كتاب المدرّب</h2>
        <p className="card rounded-[14px] bg-white p-5">الكتاب لسه بيترفع. جرّب بعد شوية.</p>
      </>
    );
  const volumes = volumesOf(book, open.name);
  const volume = volumes.includes(open.volume) ? open.volume : (volumes[0] ?? "");
  const show = (next: typeof last) => {
    last = next;
    setOpen(next);
  };
  const languages: [language: BookLanguage, name: string][] = [
    ["ar", "شرح بالعربي"],
    ["en", "Explained in English"],
  ];
  return (
    <>
      <h2>📕 كتاب المدرّب</h2>
      <p className="text-muted">
        لكل حصة: تحضير، والساعة دقيقة بدقيقة، ومراجعة الواجب بالحل، وشرح القاعدة، وأسئلة وكلام ونشاط، ورسالة بعد الحصة.
        و«شاشة الطالب» هي اللي تعرضها له وانت بتشرح.
      </p>
      <fieldset aria-label="الباقة" className="m-0 mb-2 flex flex-wrap gap-1.5 border-0 p-0">
        {PACKAGES.map(([one, title]) => (
          <AppButton
            key={one}
            variant={one === open.name ? "navy" : "soft"}
            aria-pressed={one === open.name}
            data-tp={one}
            onClick={() => show({ name: one, volume: "" })}
          >
            {title}
          </AppButton>
        ))}
      </fieldset>
      <fieldset aria-label="المستوى واللغة" className="m-0 mb-3 flex flex-wrap gap-1.5 border-0 p-0">
        {volumes.length > 1 &&
          volumes.map((one) => (
            <AppButton
              key={one}
              variant={one === volume ? "gold" : "soft"}
              aria-pressed={one === volume}
              data-tv={one}
              onClick={() => show({ name: open.name, volume: one })}
            >
              {volumeName(one)}
            </AppButton>
          ))}
        <span className="flex-1" />
        {languages.map(([one, title]) => (
          <AppButton
            key={one}
            variant={one === language ? "navy" : "soft"}
            aria-pressed={one === language}
            data-tl={one}
            onClick={() => {
              saveLanguage(one);
              setLanguage(one);
            }}
          >
            {title}
          </AppButton>
        ))}
      </fieldset>
      <div className="card mb-3 flex flex-wrap items-center gap-2 rounded-[14px] bg-white p-5 max-[901px]:p-4">
        <b>الكتاب كامل:</b>
        <BothFiles book={book} name={open.name} volume={volume} language={language} />
        <File href={planFile(volume)} variant="soft">
          🗓️ خطة الطالب اليومية
        </File>
      </div>
      <Table head={["الحصة", "الهدف", "القواعد", "أيام خطة الطالب", ""]} empty="لسه مفيش حصص.">
        {(book.v[volume] ?? []).map(({ n, t, g, d }) => (
          <TableRow key={n}>
            <Cell label="الحصة">
              <b>{n}</b>
            </Cell>
            <Cell label="الهدف">{t[language]}</Cell>
            <Cell label="القواعد">{g ? <German>{g}</German> : "—"}</Cell>
            <Cell label="أيام خطة الطالب">
              <Days days={d} />
            </Cell>
            <Cell>
              <div className="flex flex-wrap gap-1.5">
                <BothFiles book={book} name={open.name} volume={volume} language={language} session={n} />
              </div>
            </Cell>
          </TableRow>
        ))}
      </Table>
    </>
  );
}
