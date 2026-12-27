import type { SyntheticEvent } from "react";

/** The views that have not moved yet listen on the document for the same buttons (data-pkbuy, data-cart); this one is ours. */
export const keepFromApp = (event: SyntheticEvent) => event.stopPropagation();
