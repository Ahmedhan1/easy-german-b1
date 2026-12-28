import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { AppButton } from "../app/ui";
import { openPreview } from "../features/admin/open-as-student";
import { reportError } from "../lib/telemetry";
import { type AdminApi, Unanswered } from "./admin-api";
import { draw } from "./admin-views";
import type { AdminHost } from "./host";
import { allowed, firstPlace, isAdmin, menuOf, placeAt, type Staff, type ViewName } from "./menu";
import type { Messages } from "./messages";
import { SideMenu } from "./side-menu";
import { ViewBoundary } from "./view-boundary";

interface Shown {
  /** Every opening starts the view anew. */
  id: number;
  view: ViewName;
  page: ReactNode;
}

/** The menu and the open view. */
export function Workplace({ staff, api, messages }: { staff: Staff; api: AdminApi; messages: Messages }) {
  const [shown, setShown] = useState<Shown>();
  const [chosen, setChosen] = useState<ViewName>();
  const [counts, setCounts] = useState<Record<string, number | undefined>>({});
  const last = useRef(0);

  const host = useMemo<AdminHost>(() => {
    const { items, folded } = menuOf(staff);
    const inMenu = new Set([...items, ...folded].map(({ view }) => view));
    /** Views load side by side, and only the one asked for last is shown. */
    async function open(view: ViewName, ...parts: (string | number | undefined)[]) {
      const id = ++last.current;
      const place = parts.filter((part) => part !== undefined).map(String);
      if (inMenu.has(view)) setChosen(view);
      const page = await draw(view, host, place).catch((error: unknown) => {
        if (!(error instanceof Unanswered)) reportError(error);
        return <NotLoaded onRetry={() => void open(view, ...place)} />;
      });
      if (id === last.current) setShown({ id, view, page });
    }
    const host: AdminHost = {
      ...api,
      ...messages,
      open: (view, ...place) => void open(view, ...place),
      isAdmin: isAdmin(staff),
      may: (permission) => allowed(staff, permission),
      count: (id, count) => setCounts((all) => ({ ...all, [id]: count })),
    };
    return host;
  }, [staff, api, messages]);

  useEffect(() => {
    const { view, place } = firstPlace(staff, location.hash);
    // a student opened by address belongs to the desk
    if (view === "student") setChosen("desk");
    host.open(view, ...place);
  }, [host, staff]);

  // the tabs of a student have addresses of their own: Back returns to the last one, and from the first to the view before
  useEffect(() => {
    const onMove = () => {
      const place = placeAt(location.hash);
      if (place) host.open(place.view, ...place.place);
      else if (shown?.view === "student" && chosen) host.open(chosen);
    };
    addEventListener("popstate", onMove);
    return () => removeEventListener("popstate", onMove);
  }, [host, shown, chosen]);

  return (
    <div id="ui">
      <SideMenu
        staff={staff}
        chosen={chosen}
        counts={counts}
        onOpen={(view) => {
          if (placeAt(location.hash)) history.pushState(null, "", location.pathname);
          setShown(undefined);
          host.open(view);
        }}
        onPreview={() => void openPreview(host)}
      />
      <main
        id="view"
        className="mainA ms-60 p-6.5 max-[860px]:m-0 max-[860px]:p-3.5 print:m-0 print:p-0 [&_fieldset]:min-w-0"
      >
        {shown ? (
          <div key={shown.id}>
            <ViewBoundary instead={<NotLoaded onRetry={() => host.open(shown.view)} />}>{shown.page}</ViewBoundary>
          </div>
        ) : (
          <p className="text-muted">بيحمّل…</p>
        )}
      </main>
    </div>
  );
}

const NotLoaded = ({ onRetry }: { onRetry: () => void }) => (
  <>
    <p className="msg err">
      ✗ الصفحة دي محمّلتش. جرّب تاني، ولو اتكررت <a href="/admin/">حدّث الصفحة</a>.
    </p>
    <AppButton variant="navy" onClick={onRetry}>
      جرّب تاني
    </AppButton>
  </>
);
