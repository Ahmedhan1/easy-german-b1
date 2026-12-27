import { useEffect } from "react";

/**
 * Tells the script that scripts/prerender.ts put into the HTML that the forms work now. Called by the page itself, not by
 * main.tsx: React takes over the parts of a page one after another, and the page is the last of them.
 */
export const usePageReady = () => useEffect(() => void document.dispatchEvent(new Event("page-ready")), []);
