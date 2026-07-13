import * as React from "react";
import { cx } from "./cx";

/**
 * Lightweight Slot — merges its own props onto a single child element instead of
 * rendering a DOM node of its own. Powers `asChild` on primitives (e.g. render a
 * <Button> as an <a>). A pared-down take on @radix-ui/react-slot with no deps:
 * className is concatenated, style is shallow-merged, refs are composed, and the
 * child's own handlers/props win on collision.
 */
export interface SlotProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const Slot = React.forwardRef<HTMLElement, SlotProps>(function Slot(
  { children, ...slotProps },
  forwardedRef,
) {
  if (!React.isValidElement(children)) {
    return null;
  }

  const child = children as React.ReactElement<Record<string, unknown>> & {
    ref?: React.Ref<unknown>;
  };
  const childProps = child.props;

  return React.cloneElement(child, {
    ...slotProps,
    ...childProps,
    className: cx(
      slotProps.className,
      childProps.className as string | undefined,
    ),
    style: {
      ...(slotProps.style as React.CSSProperties | undefined),
      ...(childProps.style as React.CSSProperties | undefined),
    },
    ref: composeRefs(forwardedRef, child.ref),
  } as Record<string, unknown>);
});

type PossibleRef<T> = React.Ref<T> | undefined;

function setRef<T>(ref: PossibleRef<T>, value: T): void {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref !== null && ref !== undefined) {
    (ref as React.MutableRefObject<T>).current = value;
  }
}

function composeRefs<T>(...refs: PossibleRef<T>[]): React.RefCallback<T> {
  return (node) => {
    for (const ref of refs) setRef(ref, node);
  };
}
