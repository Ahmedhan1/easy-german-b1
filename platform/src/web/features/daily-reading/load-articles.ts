import type { AppHost } from "../../app/host";
import type { FullArticle, ReadingList, SavedWords } from "./articles";

export const loadReadingList = (host: AppHost) => host.load<ReadingList>("/api/me/reading");
export const loadArticle = (host: AppHost, id = "") =>
  host.load<{ ok: boolean; a?: FullArticle }>(`/api/me/reading/a?id=${encodeURIComponent(id)}`);
export const loadSavedWords = (host: AppHost, { search = "", level = "", status = "" } = {}) =>
  host.load<SavedWords>(`/api/me/vocab?q=${encodeURIComponent(search)}&lv=${level}&st=${status}`);
