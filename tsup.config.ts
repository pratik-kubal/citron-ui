import { defineConfig } from "tsup";

// Library build. esbuild-based (via tsup) so the compiled dist/ is directly
// consumable by downstream bundlers — including claude.ai/design's package-shape
// converter, which esbuilds dist/ and exposes the exports on a window global.
// CSS is not processed here; the plain token/component stylesheets are copied to
// dist/ verbatim by scripts/copy-styles.mjs (run after tsup in the build script).
export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  target: "es2021",
  // React is a peer dependency — never bundle it.
  external: ["react", "react-dom", "react/jsx-runtime"],
});
