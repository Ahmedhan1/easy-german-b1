import { useEffect, useState } from "react";
import type { Catalog } from "../../../shop/types";
import { useLanguage } from "../../lib/language";
import { getCatalog } from "./shop-api";

/** undefined while loading, null when the shop did not answer. Prices and names hold every language, so once is enough. */
export function useCatalog(): Catalog | null | undefined {
  const { language } = useLanguage();
  const [catalog, setCatalog] = useState<Catalog | null>();
  useEffect(() => {
    void getCatalog(language).then((result) => setCatalog(result.ok ? result : null));
  }, []);
  return catalog;
}
