import {
  ThemeProvider,
  ThemeToggle,
  Wordmark,
  Kicker,
  Button,
  Tag,
  Surface,
} from "../src";

/** A full mini-page assembled from the kit — the shape of a real nav + card. */
export function Showcase() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="ck-root" style={{ minHeight: "100vh" }}>
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 24px",
            borderBottom: "1px solid var(--ck-line)",
          }}
        >
          <Wordmark label="pratik-kubal" accent="." href="/" />
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <ThemeToggle />
            <Button variant="outline">Resume</Button>
          </div>
        </nav>

        <main style={{ maxWidth: 720, margin: "0 auto", padding: 48 }}>
          <Kicker>Case study</Kicker>
          <Surface shadow interactive style={{ marginTop: 16 }}>
            <h3
              style={{
                fontFamily: "var(--ck-font-display)",
                fontSize: "var(--ck-step-2)",
                margin: "0 0 12px",
              }}
            >
              Real-time FinTech microservices
            </h3>
            <p style={{ color: "var(--ck-muted)", margin: "0 0 16px" }}>
              Scaled a payments pipeline on AWS with sub-100ms p99 latency.
            </p>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              <Tag>Java</Tag>
              <Tag>AWS</Tag>
              <Tag>Kafka</Tag>
            </div>
            <Button variant="fill">Read the write-up</Button>
          </Surface>
        </main>
      </div>
    </ThemeProvider>
  );
}
