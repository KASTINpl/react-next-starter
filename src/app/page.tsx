import type { Metadata } from "next";
import Link from "next/link";
import { LibraryList } from "../components/library-list";
import { TemplateGallery } from "../components/template-gallery";
import { pairUrl, presets } from "../lib/contrast";
import { currentTemplate } from "../lib/template-preference";
import "./guide.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const repository = "https://github.com/KASTINpl/react-next-starter";
const source = `${repository}/blob/main/`;
const features = [
  [
    "App Router and TypeScript",
    "Follow a color pair from a plain GET form to a server-rendered result. The URL keeps it shareable, even with JavaScript off.",
    "Read the checker page",
    "src/app/desk/page.tsx",
  ],
  [
    "A component you can test",
    "Open the contrast report in Storybook. Its three stories show a perfect score, identical colors and a ratio just below the AA threshold.",
    "Explore the stories",
    "src/components/contrast-report.stories.tsx",
  ],
  [
    "Checks before release",
    "Vitest checks the color math. Playwright checks the form, keyboard navigation and recovery from invalid links. Biome, types and both builds run in CI.",
    "See the workflow",
    ".github/workflows/main.yml",
  ],
  [
    "Prompts and frontend skills",
    "Give a coding agent a small change with a clear result. The repo includes project instructions, sample prompts, Impeccable and UI UX Pro Max.",
    "Try a prompt",
    "docs/prompts.md",
  ],
] as const;
const schema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "React Next Starter",
  codeRepository: repository,
  programmingLanguage: "TypeScript",
  runtimePlatform: "Node.js",
});

export default async function ProjectGuide() {
  return (
    <main className="guide" id="main">
      <script type="application/ld+json">{schema}</script>
      <div className="guideHero">
        <div>
          <h1>
            React Next <br />
            Starter<span>.</span>
          </h1>
          <p className="guideLead">
            Build from a working example. Explore the UI templates, inspect the
            components, or follow a color pair from input to contrast report.
          </p>
          <div className="guideActions">
            <Link className="primaryLink" href="#templates">
              Explore templates <span aria-hidden="true">↗</span>
            </Link>
            <a href="#setup">Run it locally</a>
          </div>
        </div>
        <section className="sampleSheet" aria-labelledby="sample-title">
          <h2 id="sample-title">Contrast desk</h2>
          <p>Pick a pair to open its WCAG text contrast report.</p>
          <div className="samples">
            {presets.map(({ name, ink, paper }) => (
              <a href={pairUrl(ink, paper)} key={name}>
                <span
                  className="swatchType"
                  aria-hidden="true"
                  style={{ color: ink, backgroundColor: paper }}
                >
                  Aa
                </span>
                <span className="swatchName">
                  {name} <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
      <TemplateGallery active={await currentTemplate()} />
      <section className="guideSection">
        <h2>What’s inside</h2>
        <div className="featureList">
          {features.map(([heading, body, label, path]) => (
            <article key={path}>
              <h3>{heading}</h3>
              <p>{body}</p>
              <a href={source + path}>{label} ↗</a>
            </article>
          ))}
        </div>
      </section>
      <LibraryList />
      <section className="guideSection" id="setup">
        <h2>Run it locally</h2>
        <div className="setup">
          <p>
            With Node.js 26 and npm installed, run these commands in a terminal.
          </p>
          <pre>
            <code>{`git clone https://github.com/KASTINpl/react-next-starter.git
cd react-next-starter
npm ci
npm run dev`}</code>
          </pre>
          <p>
            Open <code>http://localhost:3000</code> and choose Contrast desk.
            Enter a text color and a background color, then select{" "}
            <strong>Check contrast</strong>. Copy the page URL to share the
            pair.
          </p>
          <p>
            For the component catalog, run <code>npm run storybook</code> in a
            second terminal and open <code>http://localhost:6006</code>.
          </p>
        </div>
      </section>
      <section className="guideSection">
        <h2>Where to take it next</h2>
        <div className="ideas">
          <p>Pick a direction for your own fork.</p>
          <ul>
            <li>
              <strong>Brand palette checker.</strong> Load a team’s design
              tokens and flag text and background combinations that fall below
              AA.
            </li>
            <li>
              <strong>Component library.</strong> Extract the color field and
              report into reusable components. Add stories for invalid inputs
              and small screens.
            </li>
            <li>
              <strong>Theme comparison.</strong> Put light and dark themes side
              by side and keep both pairs in one shareable URL.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
