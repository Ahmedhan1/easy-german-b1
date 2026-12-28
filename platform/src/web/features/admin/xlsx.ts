/** An Excel file with one table, without a library: the few XML files Excel needs, in a ZIP archive that is not compressed. */
export type Row = (string | number | null | undefined)[];

const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const SHEET = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
const OFFICE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const PACKAGE = "http://schemas.openxmlformats.org/package/2006";
const TYPES = "application/vnd.openxmlformats-officedocument.spreadsheetml";

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escaped = (text: string) =>
  text
    .replace(/[&<>"]/g, (sign) => ENTITIES[sign] ?? sign)
    // biome-ignore lint/suspicious/noControlCharactersInRegex: these are not allowed in XML, and Excel refuses the file
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");

/** A, B, … Z, AA, AB … */
export const columnName = (place: number): string =>
  (place >= 26 ? columnName(Math.floor(place / 26) - 1) : "") + String.fromCharCode(65 + (place % 26));

function sheet(rows: Row[]): string {
  const cell = (value: Row[number], x: number, y: number) => {
    const start = `<c r="${columnName(x)}${y + 1}"${y === 0 ? ' s="1"' : ""}`;
    return typeof value === "number"
      ? `${start}><v>${value}</v></c>`
      : `${start} t="inlineStr"><is><t xml:space="preserve">${escaped(value ?? "")}</t></is></c>`;
  };
  const body = rows.map((row, y) => `<row r="${y + 1}">${row.map((value, x) => cell(value, x, y)).join("")}</row>`);
  const head = rows[0] ?? [];
  const widths = head.map((_, x) => {
    const longest = Math.max(...rows.slice(0, 201).map((row) => String(row[x] ?? "").length + 3));
    return `<col min="${x + 1}" max="${x + 1}" width="${Math.min(40, Math.max(10, longest))}" customWidth="1"/>`;
  });
  const view = `<sheetViews><sheetView rightToLeft="1" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>`;
  const area = `A1:${columnName(head.length - 1)}${rows.length}`;
  return `${XML}<worksheet xmlns="${SHEET}">${view}<cols>${widths.join("")}</cols><sheetData>${body.join("")}</sheetData><autoFilter ref="${area}"/></worksheet>`;
}

const filesOf = (rows: Row[], name: string): Record<string, string> => ({
  "[Content_Types].xml": `${XML}<Types xmlns="${PACKAGE}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${TYPES}.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${TYPES}.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="${TYPES}.styles+xml"/></Types>`,
  "_rels/.rels": `${XML}<Relationships xmlns="${PACKAGE}/relationships"><Relationship Id="rId1" Type="${OFFICE}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
  "xl/workbook.xml": `${XML}<workbook xmlns="${SHEET}" xmlns:r="${OFFICE}"><sheets><sheet name="${escaped(name)}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
  "xl/_rels/workbook.xml.rels": `${XML}<Relationships xmlns="${PACKAGE}/relationships"><Relationship Id="rId1" Type="${OFFICE}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${OFFICE}/styles" Target="styles.xml"/></Relationships>`,
  "xl/styles.xml": `${XML}<styleSheet xmlns="${SHEET}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf/><xf fontId="1" applyFont="1"/></cellXfs></styleSheet>`,
  "xl/worksheets/sheet1.xml": sheet(rows),
});

const CHECKSUMS = Array.from({ length: 256 }, (_, start) => {
  let sum = start;
  for (let bit = 0; bit < 8; bit++) sum = sum & 1 ? 0xedb88320 ^ (sum >>> 1) : sum >>> 1;
  return sum >>> 0;
});
function checksum(bytes: Uint8Array): number {
  let sum = 0xffffffff;
  for (const byte of bytes) sum = (CHECKSUMS[(sum ^ byte) & 255] ?? 0) ^ (sum >>> 8);
  return (sum ^ 0xffffffff) >>> 0;
}

const short = (value: number) => [value & 255, (value >>> 8) & 255];
const long = (value: number) => [...short(value & 0xffff), ...short(value >>> 16)];

function zip(files: Record<string, string>): Uint8Array<ArrayBuffer> {
  const encoder = new TextEncoder();
  const parts: Uint8Array[] = [];
  const index: Uint8Array[] = [];
  const sizeOf = (list: Uint8Array[]) => list.reduce((sum, { length }) => sum + length, 0);
  for (const [name, text] of Object.entries(files)) {
    const title = encoder.encode(name);
    const data = encoder.encode(text);
    // version, names in UTF-8, not compressed, 1 January 1980, checksum, both sizes, length of the name, nothing more
    const facts = [
      ...[...short(20), ...short(0x0800), ...short(0), ...short(0), ...short(0x21), ...long(checksum(data))],
      ...[...long(data.length), ...long(data.length), ...short(title.length), ...short(0)],
    ];
    const place = long(sizeOf(parts));
    index.push(
      new Uint8Array([...long(0x02014b50), ...short(20), ...facts, ...Array<number>(10).fill(0), ...place]),
      title,
    );
    parts.push(new Uint8Array([...long(0x04034b50), ...facts]), title, data);
  }
  const count = short(Object.keys(files).length);
  const end = [...long(0x06054b50), ...short(0), ...short(0), ...count, ...count];
  const all = [
    ...parts,
    ...index,
    new Uint8Array([...end, ...long(sizeOf(index)), ...long(sizeOf(parts)), ...short(0)]),
  ];
  const archive = new Uint8Array(sizeOf(all));
  let at = 0;
  for (const part of all) {
    archive.set(part, at);
    at += part.length;
  }
  return archive;
}

/** The first row is the heading. */
export const xlsx = (rows: Row[], sheetName: string) => zip(filesOf(rows, sheetName));
