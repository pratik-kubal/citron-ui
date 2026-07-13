import * as React from "react";
import { cx } from "../lib/cx";

export interface KickerProps extends React.HTMLAttributes<HTMLParagraphElement> {}

/** Uppercase mono eyebrow that sits above a heading. */
export const Kicker = React.forwardRef<HTMLParagraphElement, KickerProps>(
  function Kicker({ className, ...props }, ref) {
    return <p ref={ref} className={cx("ck-kicker", className)} {...props} />;
  },
);
