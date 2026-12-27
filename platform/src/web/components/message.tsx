export interface Notice {
  tone: "error" | "success";
  text: string;
}

export const Message = ({ notice }: { notice: Notice | null }) => (
  <div
    id="m"
    role="status"
    className={`mt-2.5 font-semibold ${notice?.tone === "error" ? "text-danger" : "text-success"}`}
  >
    {notice?.text}
  </div>
);
