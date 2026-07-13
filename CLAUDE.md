# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`citron-ui` is a **published npm library** — a small, framework-agnostic React design
system (the "citron-on-paper" visual language extracted from pratik-kubal.com). It ships
compiled primitives plus plain CSS. There is no app to run here; the deliverable is the
`dist/` bundle consumed by downstream projects (and synced to claude.ai/design via
`/design-sync`).

## Commands

Package manager is **pnpm** (see `pnpm-lock.yaml`). Node version is pinned in `.nvmrc` (22).

```bash
pnpm install
pnpm build       # tsup → dist/ (ESM + .d.ts + sourcemaps), THEN copies stylesheets verbatim
pnpm dev         # tsup --watch
pnpm typecheck   # tsc --noEmit (the only "test" — there is no test suite or linter)
pnpm clean       # rm -rf dist
```

There is **no test framework and no ESLint config** (a lone `eslint-disable` comment in
`theme-provider.tsx` is vestigial). `pnpm typecheck` is the correctness gate — run it after
changes. `tsconfig.json` is strict with `noUncheckedIndexedAccess` and `verbatimModuleSyntax`,
so type-only imports must use `import type`.

## Architecture

### Two-layer token system — keep both layers in sync

Design tokens exist in **two parallel files** that must be updated together:

- **`src/styles/tokens.css`** — the **source of truth**. CSS custom properties (`--ck-*`)
  scoped under `.ck-root`, with per-theme overrides keyed on `[data-theme="…"]`.
- **`src/tokens.ts`** — a hand-maintained TS **mirror** of the same values, exported as data
  (`colors`, `typeScale`, `fonts`, …) for JS consumers (charts, canvas, inline styles).

Changing a color/scale value means editing **both** files. They are not generated from each
other.

### Styling idiom — plain CSS, no utilities, no CSS-in-JS

- Component styles live in `src/styles/components.css` as plain CSS classes prefixed `ck-`,
  with BEM-style `--modifier` suffixes (e.g. `ck-btn--fill`). Every class reads `--ck-*`
  tokens, so all three themes flow through automatically — **never hardcode a color in a
  component style; add/read a token instead.**
- The CSS is **copied verbatim** to `dist/` by `scripts/copy-styles.mjs` (run after tsup in
  the `build` script). There is no PostCSS/Sass/nesting step — only ship CSS that browsers
  parse natively.
- Everything is scoped under `.ck-root`; nothing outside it is styled. Components render no
  styles of their own — they only attach `ck-*` class names.

### Themes

Three themes: `light`, `dark`, `bw` ("Noir"), selected by a `data-theme` attribute. The
token selectors match `data-theme` on **either** an ancestor (`<html>`, the usual
ThemeProvider target) **or** the `.ck-root` element itself, so both wirings work.

`ThemeProvider` persists to localStorage and reflects the choice as `data-theme`.
`getThemeScript()` returns an inline `<head>` script that sets `data-theme` before first
paint to avoid a theme flash on SSR/hydration.

### Component conventions

- `React.forwardRef` for every DOM primitive; `data-slot="…"` attributes for targeting.
- `asChild` prop (on `Button`) merges props onto a single child via the minimal local
  `Slot` in `src/lib/slot.tsx` — a dependency-free, pared-down `@radix-ui/react-slot`.
  Class names concatenate, styles shallow-merge, refs compose, child props win on collision.
- `cx()` in `src/lib/cx.ts` is the only className joiner (no `clsx`/`classnames` dep).
- Add `"use client"` to any component using hooks/state (`ThemeProvider`, `ThemeToggle`) so
  it works in React Server Component apps.

### Build / packaging constraints

- `tsup.config.ts` builds only `src/index.ts` and marks `react`/`react-dom`/`react/jsx-runtime`
  as **external** — React is a peer dependency and must never be bundled.
- `package.json` `files` ships only `dist/`, and `exports` expose the JS entry plus three
  CSS subpaths (`./styles.css`, `./tokens.css`, `./components.css`). Adding a new public CSS
  entry means adding both an `exports` map entry and a line in `scripts/copy-styles.mjs`.
- `sideEffects` is `["**/*.css"]` so bundlers don't tree-shake the stylesheets away.

## Adding a component (the full path)

1. Create `src/components/<name>.tsx` (forwardRef, `cx("ck-<name>", …, className)`).
2. Add the `ck-<name>` class + any `--modifier`s to `src/styles/components.css`, styled only
   through `--ck-*` tokens.
3. Export the component **and its prop types** from `src/index.ts`.
4. If it needs a new token, add it to **both** `tokens.css` and `tokens.ts`.
5. `pnpm typecheck`, then `pnpm build`. Optionally add a `*.example.tsx` under `examples/`
   (examples are typechecked but not shipped).
