import { ThemeProvider, ThemeToggle, Kicker, Tag } from "../src";

/**
 * The theme system in context: wrap the tree in <ThemeProvider>, add `ck-root`
 * for tokens, and drop in a <ThemeToggle> to switch Light / Dark / Noir.
 */
export function ThemeExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="ck-root" style={{ padding: 24, display: "grid", gap: 16 }}>
        <ThemeToggle />
        <Kicker>Selected work</Kicker>
        <div style={{ display: "flex", gap: 8 }}>
          <Tag>TypeScript</Tag>
          <Tag>React</Tag>
          <Tag>Next.js</Tag>
        </div>
      </div>
    </ThemeProvider>
  );
}
