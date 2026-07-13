/**
 * Design tokens as data — the TS mirror of tokens.css, for JS consumers that
 * need the raw values (charts, canvas, emails, inline styles). The CSS custom
 * properties remain the source of truth for component styling.
 */

export type Theme = "light" | "dark" | "bw";

export interface ThemeColors {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  accentText: string;
  accent: string;
  accentFill: string;
  onAccent: string;
  spark: string;
  lineWidth: string;
}

export const colors: Record<Theme, ThemeColors> = {
  light: {
    bg: "#f4f5f0",
    surface: "#fcfcf8",
    ink: "#16170f",
    muted: "#4c4f44",
    line: "#d7d9ce",
    accentText: "#475300",
    accent: "#6f7d00",
    accentFill: "#c7dd3a",
    onAccent: "#1f2400",
    spark: "#8c1722",
    lineWidth: "1px",
  },
  dark: {
    bg: "#101109",
    surface: "#2a2e22",
    ink: "#ecede2",
    muted: "#a4a794",
    line: "#454b38",
    accentText: "#c7dd3a",
    accent: "#c7dd3a",
    accentFill: "#c7dd3a",
    onAccent: "#1f2400",
    spark: "#b02334",
    lineWidth: "1px",
  },
  bw: {
    bg: "#edeae0",
    surface: "#f6f4ec",
    ink: "#14130f",
    muted: "#4e4940",
    line: "#14130f",
    accentText: "#14130f",
    accent: "#14130f",
    accentFill: "#14130f",
    onAccent: "#edeae0",
    spark: "#14130f",
    lineWidth: "1.5px",
  },
};

/** Fluid clamp type scale, step-0 (body) → step-5 (hero). */
export const typeScale = {
  step0: "clamp(1rem, 0.95rem + 0.25vw, 1.13rem)",
  step1: "clamp(1.25rem, 1.16rem + 0.45vw, 1.5rem)",
  step2: "clamp(1.56rem, 1.41rem + 0.75vw, 2rem)",
  step3: "clamp(1.95rem, 1.71rem + 1.2vw, 2.67rem)",
  step4: "clamp(2.44rem, 2.06rem + 1.9vw, 3.55rem)",
  step5: "clamp(3rem, 2.3rem + 3vw, 5rem)",
} as const;

export const fonts = {
  display: '"Space Grotesk", ui-sans-serif, system-ui, sans-serif',
  body: '"Geist", "Inter", ui-sans-serif, system-ui, sans-serif',
  mono: '"Geist Mono", ui-monospace, "JetBrains Mono", monospace',
} as const;

export const radius = {
  none: "0px",
  base: "2px",
  pill: "999px",
} as const;

/** The signature hard offset block shadow. `{ink}` is per-theme. */
export const shadowBlock = "3px 3px 0 0";

export const tokens = { colors, typeScale, fonts, radius, shadowBlock } as const;
