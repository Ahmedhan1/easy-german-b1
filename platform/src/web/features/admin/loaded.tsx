import { type ReactNode, useEffect, useRef, useState } from "react";
import type { AdminHost } from "../../admin/host";

/** A part of a page with an address of its own. What was read stays on the screen until the next answer is there. */
export function Loaded<T extends object>({
  host,
  path,
  wait = "بيحمّل…",
  children,
}: {
  host: AdminHost;
  path: string;
  wait?: string;
  children: (data: T, refresh: () => Promise<void>) => ReactNode;
}) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<string>();
  const last = useRef(0);
  async function read() {
    const own = ++last.current;
    const answer = await host.load<T & { ok?: boolean; error?: string }>(path).catch(() => undefined);
    if (own !== last.current) return;
    if (!answer || answer.ok === false) return setError(answer?.error || "ما حمّلتش. جرّب تاني.");
    setError(undefined);
    setData(answer);
  }
  useEffect(() => {
    void read();
    // an answer that comes after the page was left belongs to nobody
    return () => void last.current++;
  }, [path]);
  if (error) return <p className="msg err">✗ {error}</p>;
  return data ? children(data, read) : <p className="text-muted">{wait}</p>;
}
