import * as React from "react";
import { cx } from "../lib/cx";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {}

/** Mono outlined chip for tech / skill labels. */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { className, ...props },
  ref,
) {
  return <span ref={ref} className={cx("ck-tag", className)} {...props} />;
});
