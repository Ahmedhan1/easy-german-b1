import { AppButton } from "../../../app/ui";
import { SMALL } from "../kit";

/** Under a list that shows only the first part of the students. */
export const MoreStudents = ({ shown, busy, onMore }: { shown: number; busy: boolean; onMore: () => void }) => (
  <div id="moreStu" className="my-3.5 flex flex-wrap items-center gap-2.5">
    <AppButton variant="soft" disabled={busy} onClick={onMore}>
      {busy ? "⏳ بنحمّل…" : "⬇ حمّل باقي الطلاب"}
    </AppButton>
    <span className={`${SMALL} text-muted`}>
      ظاهر {shown} طالب: طلابك الأول وبعدهم أحدث المشتركين. العدد والبحث فوق على اللي ظاهر بس.
    </span>
  </div>
);
