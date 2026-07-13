// Citron UI — public API.
// Styles ship separately as plain CSS; import once in your app:
//   import "citron-ui/styles.css";

export { Button } from "./components/button";
export type { ButtonProps, ButtonVariant } from "./components/button";

export {
  ThemeProvider,
  useTheme,
  getThemeScript,
  THEMES,
} from "./components/theme-provider";
export type {
  Theme,
  ThemeProviderProps,
  ThemeScriptOptions,
} from "./components/theme-provider";

export { ThemeToggle } from "./components/theme-toggle";
export type { ThemeToggleProps } from "./components/theme-toggle";

export { Tag } from "./components/tag";
export type { TagProps } from "./components/tag";

export { Kicker } from "./components/kicker";
export type { KickerProps } from "./components/kicker";

export { Wordmark } from "./components/wordmark";
export type { WordmarkProps } from "./components/wordmark";

export { Surface } from "./components/surface";
export type { SurfaceProps } from "./components/surface";

// Tokens as data (raw values for JS consumers).
export {
  tokens,
  colors,
  typeScale,
  fonts,
  radius,
  shadowBlock,
} from "./tokens";
export type { ThemeColors } from "./tokens";
