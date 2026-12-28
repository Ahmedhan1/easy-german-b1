import "react";

declare module "react" {
  /** Values handed to a style sheet. */
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }
}
