import * as React from "react";
import { cx } from "../lib/cx";

export interface WordmarkProps extends React.HTMLAttributes<HTMLElement> {
  /** The wordmark text, e.g. "pratik-kubal". */
  label: string;
  /** Accent-colored trailing glyph, e.g. ".". Rendered in `--ck-accent-text`. */
  accent?: string;
  /** When set, renders as an <a> to this href; otherwise a <span>. */
  href?: string;
}

/** Mono wordmark / logo with an optional accent-colored trailing dot. */
export const Wordmark = React.forwardRef<HTMLElement, WordmarkProps>(
  function Wordmark({ label, accent, href, className, ...props }, ref) {
    const content = (
      <>
        {label}
        {accent ? <span className="ck-wordmark__dot">{accent}</span> : null}
      </>
    );
    const merged = cx("ck-wordmark", className);
    if (href !== undefined) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={merged}
          {...props}
        >
          {content}
        </a>
      );
    }
    return (
      <span ref={ref as React.Ref<HTMLSpanElement>} className={merged} {...props}>
        {content}
      </span>
    );
  },
);
