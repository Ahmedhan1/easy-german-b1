import type { AdminHost } from "../../../admin/host";
import { AppButton, appButton } from "../../../app/ui";
import type { Library } from "../../books/books";
import { AllBooks, type ShelfLinks } from "../../books/shelf";
import { SMALL, Summary } from "../kit";
import { CARD } from "./follow-one";

export interface StaffLibrary extends Library {
  /** Session plans and guides, named "folder/file". */
  files: { key: string }[];
}
const WITHOUT_FOLDER = "ملفات";

function Files({ files }: { files: StaffLibrary["files"] }) {
  const folders = new Map<string, { key: string; name: string }[]>();
  for (const { key } of files) {
    const [folder = "", ...path] = key.split("/");
    const [where, name] = path.length ? [folder, path.join("/")] : [WITHOUT_FOLDER, folder];
    folders.set(where, [...(folders.get(where) ?? []), { key, name }]);
  }
  return (
    <div className={`${CARD} mb-3.5`}>
      <h3 className="mt-0">🗂️ خطط الحصص والأدلة</h3>
      {[...folders].map(([folder, inside]) => (
        <details key={folder}>
          <Summary>
            <b>{folder}</b> <span className={`${SMALL} text-muted`}>({inside.length})</span>
          </Summary>
          <div className="flex flex-wrap gap-1.5 py-2">
            {inside.map(({ key, name }) => (
              <a
                key={key}
                dir="ltr"
                target="_blank"
                rel="noopener"
                href={`/api/admin/staff-file?f=${encodeURIComponent(key)}`}
                className={appButton("soft")}
              >
                {name.replaceAll("_", " ")}
              </a>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

/** Opens a page with the preview account of the team. The window has to open at once, before the answer. */
async function openPreview(host: AdminHost, address: string) {
  const opened = window.open("about:blank", "_blank");
  const { ok, error } = await host.send("preview");
  if (!ok) {
    opened?.close();
    host.notify(`✗ ${error ?? "الصفحة مفتحتش. جرّب تاني."}`, false);
  } else if (opened) opened.location = address;
  else location.href = address;
}

/** Every book of every level, and the team's own files. */
export function StaffLibraryPage({ host, library }: { host: AdminHost; library: StaffLibrary }) {
  const links: ShelfLinks = {
    book: (band, name) => (
      <AppButton variant="navy" data-ib={band} onClick={() => void openPreview(host, `/api/me/books?to=/band${band}/`)}>
        {name}
      </AppButton>
    ),
    c1: (name) => (
      <AppButton variant="navy" data-op="/app/#book" onClick={() => void openPreview(host, "/app/#book")}>
        {name}
      </AppButton>
    ),
    kids: (name) => (
      <AppButton variant="navy" data-op="/app/#kids" onClick={() => void openPreview(host, "/app/#kids")}>
        {name}
      </AppButton>
    ),
    pdf: (band) => `/api/admin/book-pdf?band=${band}`,
  };
  return (
    <>
      <h2>📚 الكتب وملفات المدرّب</h2>
      <p className="text-muted">كل كتب المستويات (تفاعلي وPDF) عشان تشتغل عليها مع طلابك، وتحتها خطط الحصص والأدلة.</p>
      {library.files.length > 0 && <Files files={library.files} />}
      <AllBooks library={library} c1Done={0} start="" links={links} />
    </>
  );
}
