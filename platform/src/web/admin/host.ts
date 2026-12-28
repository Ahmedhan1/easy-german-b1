import type { ApiResult } from "../lib/api";
import type { ViewName } from "./menu";

/** What the frame of the admin area (workplace.tsx) does for its views. */
export interface AdminHost {
  /** Reads /api/admin/…; what goes wrong with the connection or the sign-in is shown by the page itself. */
  load: <T>(path: string) => Promise<T>;
  /** Changes something. An answer without a text was shown by the page. */
  send: <T = unknown>(
    path: string,
    body?: object,
    method?: "POST" | "PUT" | "PATCH" | "DELETE",
  ) => Promise<ApiResult & T>;
  /** A short note at the bottom of the page. */
  notify: (text: string, good?: boolean) => void;
  ask: (question: string) => Promise<boolean>;
  /** Asks for a text; empty or null when nothing was given. */
  askText: (question: string, type?: "text" | "password") => Promise<string | null>;
  /** Opens another view of the admin page. */
  open: (view: ViewName, ...place: (string | number)[]) => void;
  /** Not a trainer or an assistant. */
  isAdmin: boolean;
  /** What a trainer or an assistant was allowed; an administrator may do everything. */
  may: (permission: string) => boolean;
  /** A number in the menu, by its id. */
  count: (id: string, count: number | undefined) => void;
}
