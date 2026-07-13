// Copy the plain CSS (tokens + components + the styles.css @import barrel) into
// dist/ verbatim. tsup/esbuild only handles the TS/JS entry; the stylesheets are
// framework-agnostic plain CSS and ship as-is so consumers `@import "citron-ui/styles.css"`.
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const srcDir = join(here, "..", "src", "styles");
const distDir = join(here, "..", "dist");

mkdirSync(distDir, { recursive: true });

const files = ["tokens.css", "components.css", "styles.css"];
for (const f of files) {
  cpSync(join(srcDir, f), join(distDir, f));
}

console.log(`copy-styles: wrote ${files.join(", ")} → dist/`);
