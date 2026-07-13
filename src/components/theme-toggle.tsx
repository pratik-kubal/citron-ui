"use client";

import * as React from "react";
import { cx } from "../lib/cx";
import { THEMES, useTheme, type Theme } from "./theme-provider";

const THEME_LABELS: Record<Theme, string> = {
  light: "Light",
  dark: "Dark",
  bw: "Noir",
};

export interface ThemeToggleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Override the visible label per theme. Defaults to Light / Dark / Noir. */
  labels?: Partial<Record<Theme, string>>;
}

/**
 * 3-segment segmented control that drives {@link ThemeProvider}. The active
 * segment fills with citron. Must be rendered inside both a `<ThemeProvider>`
 * (for state) and a `.ck-root` container (for tokens).
 */
export function ThemeToggle({ labels, className, ...props }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  return (
    <div
      className={cx("ck-toggle", className)}
      role="group"
      aria-label="Theme mode"
      {...props}
    >
      {THEMES.map((value) => (
        <button
          key={value}
          type="button"
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
        >
          {labels?.[value] ?? THEME_LABELS[value]}
        </button>
      ))}
    </div>
  );
}
