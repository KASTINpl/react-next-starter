import type { Metadata } from "next";
import { ContrastReport } from "../../components/contrast-report";
import { contrastRatio, pairUrl, parseHex, presets } from "../../lib/contrast";

const title = "Contrast desk | WCAG color checker";
const description =
  "Check a text and background color against WCAG 2.2 and share the result.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/desk" },
  openGraph: {
    type: "website",
    url: "/desk",
    title,
    description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "React Next Starter",
      },
    ],
  },
};

const applicationSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Contrast desk",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web browser",
  description: "WCAG 2.2 contrast checks for pairs of opaque sRGB colors.",
  isAccessibleForFree: true,
});

type Query = Record<string, string | string[] | undefined>;

export default async function Desk({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const query = await searchParams;
  const ink = parseHex(query.ink ?? presets[0].ink);
  const paper = parseHex(query.paper ?? presets[0].paper);
  const valid = ink !== null && paper !== null;
  return (
    <main id="main">
      <script type="application/ld+json">{applicationSchema}</script>
      <header className="intro">
        <h1>
          Contrast desk<span>.</span>
        </h1>
        <p>
          Test two colors for readable text. Share a pair by copying its URL.
        </p>
      </header>
      <div className="workbench">
        <section className="editor" aria-labelledby="pair-title">
          <h2 id="pair-title">Color pair</h2>
          <form action="/desk" method="get">
            {(
              [
                { name: "ink", label: "Text color", color: ink },
                { name: "paper", label: "Background color", color: paper },
              ] as const
            ).map(({ name, label, color }) => (
              <label key={name}>
                {label}
                <span className="field">
                  <i
                    aria-hidden="true"
                    style={{ backgroundColor: color ?? "transparent" }}
                  />
                  <input
                    name={name}
                    defaultValue={
                      color ??
                      (typeof query[name] === "string" ? query[name] : "")
                    }
                    autoComplete="off"
                    spellCheck={false}
                    required
                    pattern="#?([a-fA-F0-9]{3}|[a-fA-F0-9]{6})"
                    maxLength={7}
                    title="Use 3 or 6 hex digits, with an optional #."
                    aria-invalid={color === null || undefined}
                    aria-describedby={valid ? "hex-hint" : "pair-error"}
                  />
                </span>
              </label>
            ))}
            <p id="hex-hint">Use a hex color, such as #24362E.</p>
            {!valid && (
              <p id="pair-error" role="alert">
                This pair has an invalid color. Enter one hex value per field or
                choose a preset below.
              </p>
            )}
            <button type="submit">
              Check contrast <span aria-hidden="true">↗</span>
            </button>
          </form>
          <h3>Try a pair</h3>
          <ul className="presets">
            {presets.map((preset) => (
              <li key={preset.name}>
                <a
                  href={pairUrl(preset.ink, preset.paper)}
                  aria-current={
                    ink === preset.ink && paper === preset.paper
                      ? "true"
                      : undefined
                  }
                >
                  <span className="chips" aria-hidden="true">
                    <i style={{ background: preset.ink }} />
                    <i style={{ background: preset.paper }} />
                  </span>
                  {preset.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
        {valid ? (
          <section
            className="specimen"
            aria-label="Type specimen"
            style={{ color: ink, backgroundColor: paper }}
          >
            <div className="specimen-meta" aria-hidden="true">
              <span>TYPE SPECIMEN</span>
              <span>sRGB</span>
            </div>
            <div className="letters" aria-hidden="true">
              Aa<span>.</span>
            </div>
            <div className="specimen-foot" aria-hidden="true">
              <span>The quick brown fox jumps over the lazy dog.</span>
              <span>0123456789</span>
            </div>
          </section>
        ) : (
          <section className="empty">
            <h2>Preview unavailable</h2>
            <p>Check the color pair to see the specimen.</p>
          </section>
        )}
      </div>
      {valid && <ContrastReport ratio={contrastRatio(ink, paper)} />}
      <p>
        <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">
          WCAG text contrast reference
        </a>
      </p>
    </main>
  );
}
