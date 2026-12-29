import type { AppHost } from "../app/host";
import type { Notice } from "../features/notes/notes";
import type { Server } from "./server";

/** Back in the tab after so long, the app looks once for news. */
const AWAY = 60_000;

export interface Bell extends Pick<AppHost, "notices"> {
  /** Notices the student has not opened. */
  open: () => number;
  /** New messages of the trainer. */
  unread: () => number;
  messagesSeen: () => void;
  subscribe: (listener: () => void) => () => void;
  version: () => number;
}

export function createBell(server: Pick<Server, "load" | "drop">, first: { notices: Notice[]; unread: number }): Bell {
  const listeners = new Set<() => void>();
  let { notices, unread } = first;
  let looked = Date.now();
  let version = 0;
  const changed = () => {
    version++;
    for (const listener of listeners) listener();
  };
  const refresh = async () => {
    looked = Date.now();
    const answer = await server
      .load<{ ok?: boolean; notices: Notice[]; unread?: number }>("/api/me/notices")
      .catch(() => null);
    // news from the trainer: the day and the homework are read again, too
    server.drop();
    if (!answer?.ok) return false;
    notices = answer.notices;
    unread = answer.unread ?? 0;
    changed();
    return true;
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && Date.now() - looked > AWAY) void refresh();
  });
  return {
    open: () => notices.filter(({ seen }) => !seen).length,
    unread: () => unread,
    notices: {
      list: () => notices,
      refresh,
      seen: (notice) => {
        if (notice.seen) return;
        notice.seen = new Date().toISOString();
        changed();
        const headers = { "Content-Type": "application/json" };
        const init = { method: "POST", keepalive: true, headers, body: JSON.stringify({ id: notice.id }) };
        fetch("/api/me/notices", init).catch(() => undefined);
      },
    },
    messagesSeen: () => {
      for (const notice of notices) if (notice.k === "msg") notice.seen ??= new Date().toISOString();
      unread = 0;
      changed();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    version: () => version,
  };
}
