import { Button } from "../src";

/** All three button variants, plus the polymorphic `asChild` link. */
export function ButtonExample() {
  return (
    <div className="ck-root" style={{ display: "flex", gap: 12, padding: 24 }}>
      <Button variant="outline">Resume</Button>
      <Button variant="cta">Get in touch</Button>
      <Button variant="fill">Start a project</Button>
      <Button asChild variant="outline">
        <a href="https://github.com/pratik-kubal">GitHub ↗</a>
      </Button>
    </div>
  );
}
