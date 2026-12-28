import type { Row } from "./xlsx";

/** Today, for the name of a file. */
export const today = () => new Date().toISOString().slice(0, 10);

/** Saves a table as an Excel file. */
export async function downloadTable(rows: Row[], sheetName: string, file: string) {
  const { xlsx } = await import("./xlsx");
  const type = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([xlsx(rows, sheetName)], { type }));
  link.download = `${file}.xlsx`;
  document.body.append(link);
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
    link.remove();
  }, 2000);
}
