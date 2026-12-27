/** "كتاب واحد", "كتابان", "3 كتب", "11 كتابًا": the forms for one, two, 3–10 and the rest. */
export function arabicCount(count: number, one: string, two: string, few: string, many: string): string {
  const rest = count % 100;
  if (count === 1) return one;
  if (count === 2) return two;
  return `${count} ${rest > 2 && rest < 11 ? few : many}`;
}
