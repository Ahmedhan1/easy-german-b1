import { useEffect } from "react";

/** On paper only the view is left: the menu of the page and its margins stay away as long as the view is open. */
export function usePrintable() {
  useEffect(() => {
    const changes: [element: Element | null, classes: string[]][] = [
      [document.querySelector(".side"), ["print:hidden"]],
      [document.querySelector(".mainA"), ["print:m-0", "print:p-0"]],
    ];
    for (const [element, classes] of changes) element?.classList.add(...classes);
    return () => {
      for (const [element, classes] of changes) element?.classList.remove(...classes);
    };
  }, []);
}
