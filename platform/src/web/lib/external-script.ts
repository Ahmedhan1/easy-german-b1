const TIMEOUT = 10_000;

/** Loads a third-party script once it is needed. Resolves to false when it is blocked or too slow. */
export function loadScript(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    const finish = (loaded: boolean) => {
      clearTimeout(timer);
      if (!loaded) script.remove();
      resolve(loaded);
    };
    const timer = setTimeout(() => finish(false), TIMEOUT);
    script.src = src;
    script.onload = () => finish(true);
    script.onerror = () => finish(false);
    document.head.append(script);
  });
}
