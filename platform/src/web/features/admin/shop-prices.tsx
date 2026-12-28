import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appInput } from "../../app/ui";
import { German } from "../student/parts";
import { Cell, Check, Field, NumberField, SMALL, Table, TableRow, THREE } from "./kit";
import { type BundleDraft, newBundle, type ShopBook, type ShopDraft } from "./shop-settings";

interface PartProps {
  draft: ShopDraft;
  onChange: (part: Partial<ShopDraft>) => void;
}

const LANGUAGES = [
  ["ar", "الاسم (عربي)"],
  ["en", "English"],
  ["de", "Deutsch"],
] as const;

function BundleBox({
  bundle,
  books,
  onChange,
  onDelete,
}: {
  bundle: BundleDraft;
  books: ShopBook[];
  onChange: (part: Partial<BundleDraft>) => void;
  onDelete: () => void;
}) {
  const { key, id, name = {}, price, old, bands, active, best } = bundle;
  return (
    <div data-bi={key} className="pkE mb-3 rounded-2xl border border-solid border-line bg-white p-4">
      <div className={THREE}>
        {LANGUAGES.map(([language, label]) => (
          <Field
            key={language}
            label={label}
            german={language !== "ar"}
            data-k={language}
            value={name[language] ?? ""}
            onChange={({ target }) => onChange({ name: { ...name, [language]: target.value } })}
          />
        ))}
      </div>
      <div className={THREE}>
        <NumberField
          label="السعر (ج.م)"
          min="1"
          data-k="price"
          value={price}
          onNumber={(value) => onChange({ price: value })}
        />
        <NumberField
          label="السعر قبل الخصم (اختياري)"
          data-k="old"
          value={old}
          onNumber={(value) => onChange({ old: value })}
        />
        <Field label="الكود" german data-k="id" value={id} onChange={({ target }) => onChange({ id: target.value })} />
      </div>
      <fieldset className={`${SMALL} mt-2 flex flex-wrap items-center gap-x-3 border-0 p-0`}>
        <legend className="float-start me-2">الكتب:</legend>
        {books.map(({ band, code }) => (
          <Check
            key={band}
            data-kb={band}
            checked={bands.includes(band)}
            onChange={({ target }) =>
              onChange({ bands: target.checked ? [...bands, band] : bands.filter((other) => other !== band) })
            }
          >
            <German>{code}</German>
          </Check>
        ))}
      </fieldset>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Check
          data-k="active"
          checked={active !== false}
          onChange={({ target }) => onChange({ active: target.checked })}
        >
          معروضة
        </Check>
        <Check data-k="best" checked={!!best} onChange={({ target }) => onChange({ best: target.checked })}>
          «الأوفر» (مميزة)
        </Check>
        <AppButton variant="soft" data-bdel={key} onClick={onDelete}>
          مسح الباقة
        </AppButton>
      </div>
    </div>
  );
}

function BookPrices({ books, draft, onChange }: { books: ShopBook[] } & PartProps) {
  const changeBook = (band: number, part: ShopDraft["books"][string]) =>
    onChange({ books: { ...draft.books, [band]: { ...draft.books[band], ...part } } });
  return (
    <Table head={["الكتاب", "العنوان", "فصول", "ملف الـ PDF", "سعر خاص", ""]} empty="">
      {books.map(({ band, code, title, ch, pdf }) => {
        const { price, active } = draft.books[band] ?? {};
        return (
          <TableRow key={band}>
            <Cell label="الكتاب">
              <b>
                <German>{code}</German>
              </b>
            </Cell>
            <Cell label="العنوان">
              <German className={SMALL}>{title}</German>
            </Cell>
            <Cell label="فصول">{ch}</Cell>
            <Cell label="ملف الـ PDF">
              <span className={SMALL}>{pdf ? `✅ ${pdf.pages} ص · ${(pdf.bytes / 1e6).toFixed(1)} MB` : "⏳ لسه"}</span>
            </Cell>
            <Cell label="سعر خاص">
              <div className="w-24">
                <input
                  type="number"
                  min="1"
                  aria-label={`سعر خاص ${code}`}
                  data-bp={band}
                  placeholder={String(draft.price_book || "")}
                  value={price || ""}
                  onChange={({ target }) => changeBook(band, { price: Number(target.value) })}
                  className={appInput}
                />
              </div>
            </Cell>
            <Cell>
              <Check
                data-ba={band}
                checked={active !== false}
                onChange={({ target }) => changeBook(band, { active: target.checked })}
              >
                معروض
              </Check>
            </Cell>
          </TableRow>
        );
      })}
    </Table>
  );
}

export function ShopPrices({ host, books, draft, onChange }: { host: AdminHost; books: ShopBook[] } & PartProps) {
  const { bundles } = draft;
  return (
    <div id="st_prices">
      <AppCard>
        <div className={THREE}>
          <NumberField
            label="سعر الكتاب الواحد (ج.م)"
            min="1"
            id="spb"
            value={draft.price_book}
            onNumber={(price_book) => onChange({ price_book })}
          />
          <NumberField
            label="تحميلات لكل كتاب في اليوم"
            min="1"
            max="50"
            id="sdl"
            value={draft.dl_per_day}
            onNumber={(dl_per_day) => onChange({ dl_per_day })}
          />
          <div className="self-end pb-3">
            <Check
              id="sact"
              checked={draft.active !== false}
              onChange={({ target }) => onChange({ active: target.checked })}
            >
              المتجر شغال
            </Check>
          </div>
        </div>
      </AppCard>
      <h3>الكتب</h3>
      <p className={`${SMALL} text-muted`}>سيب السعر فاضي عشان يمشي على سعر الكتاب الواحد.</p>
      <BookPrices books={books} draft={draft} onChange={onChange} />
      <h3 className="mt-4.5">الباقات</h3>
      <div id="bunL">
        {bundles.map((bundle) => (
          <BundleBox
            key={bundle.key}
            bundle={bundle}
            books={books}
            onChange={(part) =>
              onChange({ bundles: bundles.map((other) => (other === bundle ? { ...bundle, ...part } : other)) })
            }
            onDelete={async () => {
              if (await host.ask("تمسح الباقة دي؟"))
                onChange({ bundles: bundles.filter(({ key }) => key !== bundle.key) });
            }}
          />
        ))}
      </div>
      <AppButton variant="soft" id="bunAdd" onClick={() => onChange({ bundles: [...bundles, newBundle(Date.now())] })}>
        + باقة جديدة
      </AppButton>
    </div>
  );
}
