import { BookOpen, FileText, Receipt } from "lucide-react";
import type { AppHost } from "../../app/host";
import { AppCard, appButton, ViewTitle } from "../../app/ui";
import { useTexts } from "../../lib/language";
import { PdfBooks } from "../subscribe/pdf-books";
import { German, Pill, Row, Rows } from "./parts";
import { FILES_TEXTS } from "./texts";

/** Missing without a subscription; the books bought in the shop are there all the same. */
interface Files {
  max: number;
  files: { id: number; level: string; title: string; size: number; used: number }[];
}
/** The PDF books bought in the shop, and the orders that are not finished. */
interface Orders {
  books: { band: number; title?: string; code: string; level?: string; pages?: number; ready: boolean }[];
  orders: { status: string }[];
}
const OPEN = ["awaiting_payment", "review", "info"];

export async function loadFiles(host: AppHost) {
  const [files, orders] = await Promise.all([
    host.load<Partial<Files>>("/api/me/files"),
    host.load<Partial<Orders>>("/api/shop/orders").catch((): Partial<Orders> => ({})),
  ]);
  return { max: files.max ?? 0, files: files.files ?? [], books: orders.books ?? [], orders: orders.orders ?? [] };
}

export function FilesPage({ host, data }: { host: AppHost; data: Awaited<ReturnType<typeof loadFiles>> }) {
  const texts = useTexts(FILES_TEXTS);
  const { files, books, orders, max } = data;
  const open = orders.filter(({ status }) => OPEN.includes(status)).length;
  return (
    <>
      <ViewTitle
        action={
          <a className={appButton("soft")} href="/shop/orders/">
            <Receipt aria-hidden className="size-5" /> {texts.myOrders}
            {open > 0 && ` (${open})`}
          </a>
        }
      >
        {texts.title}
      </ViewTitle>
      {files.length + books.length === 0 && (
        <AppCard>
          <p className="mt-0 text-muted">{texts.none}</p>
          <PdfBooks host={host} />
        </AppCard>
      )}
      <Rows>
        {books.map((book) => (
          <Row
            key={`book-${book.band}`}
            title={
              <>
                <BookOpen aria-hidden className="size-5" />
                <b>
                  <German>{book.title || book.code}</German>
                </b>
                {book.level && <Pill>{book.level}</Pill>}
              </>
            }
            details={<bdi>PDF{book.pages ? ` · ${book.pages} S.` : ""}</bdi>}
          >
            {book.ready ? (
              <a className={appButton("navy")} href={`/api/shop/pdf?band=${book.band}`}>
                {texts.download}
              </a>
            ) : (
              <span className="text-muted">…</span>
            )}
          </Row>
        ))}
        {files.map((file) => (
          <Row
            key={file.id}
            title={
              <>
                <FileText aria-hidden className="size-5" />
                <b>{file.title}</b> <Pill>{file.level}</Pill>
              </>
            }
            details={
              <>
                <bdi dir="ltr">{(file.size / 1048576).toFixed(1)} MB</bdi> ·{" "}
                {texts.downloadsLeft(Math.max(0, max - file.used))}
              </>
            }
          >
            <a className={appButton("navy")} href={`/api/me/file?id=${file.id}`}>
              {texts.download}
            </a>
          </Row>
        ))}
      </Rows>
    </>
  );
}
