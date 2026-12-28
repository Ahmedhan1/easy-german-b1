import type { AdminHost } from "../../admin/host";
import { AppCard } from "../../app/ui";

export interface Conversation {
  id: number;
  name: string;
  unread: number | null;
}

/** Who wrote; the messages themselves are on the page of the student. */
export const InboxPage = ({ host, conversations }: { host: AdminHost; conversations: Conversation[] }) => (
  <>
    <h2>رسايل الطلاب</h2>
    <p className="text-muted">
      دوس على الطالب: رسايله بتفتح في صفحته، وكل رسالة بخصوص درس أو واجب عليها زرار يفتح المكان نفسه.
    </p>
    <AppCard className="grid max-w-140 gap-1.5">
      {conversations.map(({ id, name, unread }) => (
        <button
          key={id}
          type="button"
          data-u={id}
          onClick={() => host.open("student", id, "msg")}
          className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border border-solid border-[#c6cfdd] bg-white px-3.5 text-start text-[15px] font-semibold text-navy hover:bg-soft"
        >
          <span>{name}</span>
          {!!unread && <span className="cnt rounded-full bg-[#c81f37] px-2 text-[13px] text-white">{unread}</span>}
        </button>
      ))}
      {!conversations.length && <p className="m-0 text-muted">مفيش رسايل.</p>}
    </AppCard>
  </>
);
