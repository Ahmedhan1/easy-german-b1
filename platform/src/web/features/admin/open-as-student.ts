import type { AdminHost } from "../../admin/host";

/** The window has to open at once, before the server has answered, or the browser refuses it. */
async function openWindow(host: AdminHost, path: string, body: object, address?: string) {
  const opened = window.open("about:blank", "_blank");
  const { ok, url, error } = await host.send<{ url?: string }>(path, body);
  const target = address ?? url;
  if (!ok || !target) {
    opened?.close();
    host.notify(`✗ ${error ?? "الصفحة مفتحتش. جرّب تاني."}`, false);
  } else if (opened) opened.location = target;
  else location.href = target;
}

/** The platform as this student sees it, at one place, to read only. */
export const openAsStudent = (host: AdminHost, user: number, go: string) => openWindow(host, "viewas", { user, go });

/** The platform, or one address of it, with the preview account of the team, which has every level and all books. */
export const openPreview = (host: AdminHost, address?: string) => openWindow(host, "preview", {}, address);
