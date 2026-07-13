import * as React from "react";
import { cx } from "../lib/cx";

export interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Drop a resting hard block shadow. @default false */
  shadow?: boolean;
  /**
   * Snap the block shadow in on hover as the surface nudges up-left — the button
   * hover motif generalized to a card. Implies a shadow on hover. @default false
   */
  interactive?: boolean;
}

/**
 * Paper panel — the neutral container of the system. Reads `--ck-surface` and
 * `--ck-line`; opt into the signature block shadow via `shadow` / `interactive`.
 */
export const Surface = React.forwardRef<HTMLDivElement, SurfaceProps>(
  function Surface({ className, shadow = false, interactive = false, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx(
          "ck-surface",
          shadow && "ck-surface--shadow",
          interactive && "ck-surface--interactive",
          className,
        )}
        {...props}
      />
    );
  },
);
