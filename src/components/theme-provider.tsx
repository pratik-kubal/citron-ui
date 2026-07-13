"use client";

import * as React from "react";

export type Theme = "light" | "dark" | "bw";

/** All themes, in display order. `bw` is "Noir". */
export const THEMES: Theme[] = ["light", "dark", "bw"];

const DEFAULT_STORAGE_KEY = "citron-ui-theme";
const DEFAULT_ATTRIBUTE = "data-theme";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: Theme[];
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: React.ReactNode;
  /** Theme rendered on the server and before hydration. @default "light" */
  defaultTheme?: Theme;
  /** localStorage key the choice is persisted under. @default "citron-ui-theme" */
  storageKey?: string;
  /**
   * DOM attribute(s) set to the active theme value. The token CSS keys on
   * `[data-theme="…"]`, so keep `data-theme` in the list. @default "data-theme"
   */
  attribute?: string | string[];
}

function applyTheme(theme: Theme, attribute: string | string[]): void {
  if (typeof document === "undefined") return;
  const attrs = Array.isArray(attribute) ? attribute : [attribute];
  for (const attr of attrs) {
    document.documentElement.setAttribute(attr, theme);
  }
}

/**
 * Standalone theme provider — no framework coupling. Persists the choice to
 * localStorage and reflects it as `data-theme` on <html>, which the --ck-* tokens
 * key off. Pair with {@link getThemeScript} in your document <head> to avoid a
 * flash of the default theme before hydration.
 */
export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = DEFAULT_STORAGE_KEY,
  attribute = DEFAULT_ATTRIBUTE,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(defaultTheme);

  // Hydrate from storage after mount (SSR renders defaultTheme to match markup).
  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey) as Theme | null;
      if (stored && THEMES.includes(stored)) {
        setThemeState(stored);
        applyTheme(stored, attribute);
      } else {
        applyTheme(defaultTheme, attribute);
      }
    } catch {
      applyTheme(defaultTheme, attribute);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTheme = React.useCallback(
    (next: Theme) => {
      setThemeState(next);
      applyTheme(next, attribute);
      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        /* storage unavailable (private mode / SSR) — non-fatal */
      }
    },
    [attribute, storageKey],
  );

  const value = React.useMemo<ThemeContextValue>(
    () => ({ theme, setTheme, themes: THEMES }),
    [theme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Access the active theme and a setter. Throws outside a `<ThemeProvider>`. */
export function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a <ThemeProvider>");
  }
  return ctx;
}

export interface ThemeScriptOptions {
  storageKey?: string;
  defaultTheme?: Theme;
  attribute?: string;
}

/**
 * Returns a self-executing script string to inline in your document <head>
 * (e.g. `<script dangerouslySetInnerHTML={{ __html: getThemeScript() }} />`).
 * It sets `data-theme` from localStorage before first paint, preventing a flash
 * of the default theme.
 */
export function getThemeScript(options: ThemeScriptOptions = {}): string {
  const {
    storageKey = DEFAULT_STORAGE_KEY,
    defaultTheme = "light",
    attribute = DEFAULT_ATTRIBUTE,
  } = options;
  return `(function(){try{var t=localStorage.getItem(${JSON.stringify(
    storageKey,
  )})||${JSON.stringify(
    defaultTheme,
  )};document.documentElement.setAttribute(${JSON.stringify(
    attribute,
  )},t);}catch(e){}})();`;
}
