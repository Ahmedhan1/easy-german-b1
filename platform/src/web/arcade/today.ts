/** The server's calendar day is accepted within a day of its own date, so the student's day is sent. */
export function today(date = new Date()): string {
  const two = (part: number) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}
