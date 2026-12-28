import type { AdminHost } from "../../admin/host";

/** Opens the platform as this student sees it, at one place, to read only. The window has to open at once, before the answer. */
export async function openAsStudent(host: AdminHost, user: number, go: string) {
  const opened = window.open("about:blank", "_blank");
  const { ok, url, error } = await host.send<{ url?: string }>("viewas", { user, go });
  if (!ok || !url) {
    opened?.close();
    host.notify(`✗ ${error ?? "الصفحة مفتحتش. جرّب تاني."}`, false);
  } else if (opened) opened.location = url;
  else location.href = url;
}
