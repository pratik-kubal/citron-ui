import * as React from "react";
import { cx } from "../lib/cx";
import { Slot } from "../lib/slot";

export type ButtonVariant = "outline" | "cta" | "fill";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  outline: "ck-btn--outline",
  cta: "ck-btn--cta",
  fill: "ck-btn--fill",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual style:
   * - `outline` — bordered, compact (nav / secondary actions)
   * - `cta` — bordered, roomy (primary call-to-action)
   * - `fill` — citron filled (highest-emphasis action)
   * @default "outline"
   */
  variant?: ButtonVariant;
  /**
   * Merge props onto the single child element instead of rendering a <button>.
   * Use to render a link that looks like a button: `<Button asChild><a … /></Button>`.
   * @default false
   */
  asChild?: boolean;
}

/**
 * The citron button. Shares one hover motif across variants: nudges up-left 1px
 * and drops a hard block shadow. Must be rendered inside a `.ck-root` container.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ className, variant = "outline", asChild = false, ...props }, ref) {
    const Comp: React.ElementType = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        data-slot="button"
        className={cx("ck-btn", VARIANT_CLASS[variant], className)}
        {...props}
      />
    );
  },
);
