import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard } from "../../app/ui";
import { onSubmit } from "../../lib/form";
import { Field, type Note, Notice, noteOf } from "./kit";

export function AccountPage({ host }: { host: AdminHost }) {
  const [note, setNote] = useState<Note>();
  const change = async ({ old, password }: Record<string, string>) =>
    setNote(
      noteOf(
        await host.send("password", { password, old }),
        "اتغير ✓ وأي جهاز تاني كان مفتوح عليه الأدمن اتسجّل خروجه.",
      ),
    );
  return (
    <>
      <h2>الحساب</h2>
      <AppCard className="max-w-120">
        <form onSubmit={onSubmit(change)}>
          <b>تغيير الباسورد</b>
          <Field label="الباسورد الحالي" type="password" id="op" name="old" autoComplete="current-password" />
          <Field
            label="الباسورد الجديد (10 حروف على الأقل)"
            type="password"
            id="np"
            name="password"
            autoComplete="new-password"
          />
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <AppButton variant="navy" id="cp" type="submit">
              غيّر
            </AppButton>
            <Notice id="cm" note={note} />
          </div>
        </form>
        <hr className="my-4.5 border-0 border-t border-solid border-line" />
        <AppButton
          variant="soft"
          id="lo"
          onClick={async () => {
            if ((await host.send("logout")).ok) location.reload();
          }}
        >
          تسجيل خروج
        </AppButton>
      </AppCard>
    </>
  );
}
