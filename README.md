# Citron UI

A small, framework-agnostic React design system — the **citron-on-paper** visual
language extracted from [pratik-kubal.com](https://pratik-kubal.com) into reusable,
compiled primitives.

- **Three themes** — Light (base), Dark, Noir (`bw`) — swapped by a `data-theme` attribute.
- **Signature citron accent** `#c7dd3a` and the **`3px 3px 0` hard block-shadow** motif.
- **Fluid type scale** (`--ck-step-0` … `--ck-step-5`).
- **No runtime dependencies** beyond React. Plain CSS + `--ck-*` tokens — no Tailwind, no CSS-in-JS.

## Install

```bash
pnpm add citron-ui
```

## Setup

Three things, once:

1. **Import the stylesheet** (tokens + component styles):
   ```ts
   import "citron-ui/styles.css";
   ```
2. **Wrap your app in `.ck-root`** — this is where every `--ck-*` token lives.
   Nothing is styled outside it.
3. **Wrap in `<ThemeProvider>`** for theme state, and add `getThemeScript()` to
   your document `<head>` to avoid a flash of the default theme.

```tsx
import { ThemeProvider, getThemeScript } from "citron-ui";
import "citron-ui/styles.css";

// In your <head> (Next.js example):
<script dangerouslySetInnerHTML={{ __html: getThemeScript() }} />;

export default function App({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="ck-root">{children}</div>
    </ThemeProvider>
  );
}
```

> **Fonts:** load `Space Grotesk` (display), `Geist` (body), and `Geist Mono`
> (mono) however you like (`next/font`, `@fontsource`, Google Fonts). The token
> stacks fall back to system fonts if they're absent.

## The styling idiom

Citron UI styles through **plain CSS classes** (prefixed `ck-`) that read
**CSS custom properties** (prefixed `--ck-`). You don't need utility classes; for
your own layout, read the tokens directly:

```tsx
<div style={{ color: "var(--ck-muted)", fontFamily: "var(--ck-font-display)" }} />
```

### Token vocabulary

| Group | Tokens |
| --- | --- |
| Color | `--ck-bg` `--ck-surface` `--ck-ink` `--ck-muted` `--ck-line` `--ck-accent` `--ck-accent-text` `--ck-accent-fill` `--ck-on-accent` `--ck-spark` |
| Type scale | `--ck-step-0` … `--ck-step-5` |
| Fonts | `--ck-font-display` `--ck-font-body` `--ck-font-mono` |
| Radius | `--ck-radius-0` `--ck-radius-1` `--ck-radius-pill` |
| Effects | `--ck-shadow-block` `--ck-focus-ring` `--ck-line-w` |

The source of truth is `dist/tokens.css` and `dist/components.css` — read them
before adding styles.

## Components

| Component | Notes |
| --- | --- |
| `<Button variant="outline \| cta \| fill">` | Shared hover motif (nudge + block shadow). `asChild` renders as a link. |
| `<ThemeProvider>` / `useTheme()` / `getThemeScript()` | Standalone theme state → `data-theme`. |
| `<ThemeToggle>` | 3-segment Light / Dark / Noir control. |
| `<Tag>` | Mono outlined chip. |
| `<Kicker>` | Uppercase mono eyebrow. |
| `<Wordmark label accent href>` | Mono logo with accent dot. |
| `<Surface shadow interactive>` | Paper panel; opt into the block shadow. |

Tokens are also exported as data (`import { tokens, colors } from "citron-ui"`).

## Example

```tsx
import { ThemeProvider, Kicker, Surface, Tag, Button } from "citron-ui";
import "citron-ui/styles.css";

export function CaseStudy() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="ck-root" style={{ padding: 48 }}>
        <Kicker>Case study</Kicker>
        <Surface shadow interactive>
          <h3 style={{ fontFamily: "var(--ck-font-display)", fontSize: "var(--ck-step-2)" }}>
            Real-time FinTech microservices
          </h3>
          <p style={{ color: "var(--ck-muted)" }}>Sub-100ms p99 on AWS.</p>
          <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
            <Tag>Java</Tag>
            <Tag>AWS</Tag>
            <Tag>Kafka</Tag>
          </div>
          <Button variant="fill">Read the write-up</Button>
        </Surface>
      </div>
    </ThemeProvider>
  );
}
```

More in [`examples/`](./examples).

## Develop

```bash
pnpm install
pnpm build       # tsup → dist/ (ESM + .d.ts) then copies the stylesheets
pnpm typecheck   # tsc --noEmit
pnpm dev         # tsup --watch
```

## Provenance

Extracted from the `.pk-root` design in the `portfolio` repo. Colors, the type
scale, and the block-shadow motif are ported verbatim; the primitives are cleaned
up into framework-agnostic React with no Next.js coupling. Built to be synced to
[claude.ai/design](https://claude.ai/design) via `/design-sync`.
