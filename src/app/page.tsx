import type { Metadata } from "next";
import { LibraryList } from "../components/library-list";
import { TemplateGallery } from "../components/template-gallery";
import { currentTemplate } from "../lib/template-preference";
import "./guide.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const repository = "https://github.com/KASTINpl/react-next-starter";
const source = `${repository}/blob/main/`;
const firstChanges = [
  [
    "Replace the home page",
    "Edit the component that renders the / route.",
    "src/app/page.tsx",
  ],
  [
    "Set the site name",
    "Change the page title and the navigation shared by every route.",
    "src/app/layout.tsx",
  ],
  [
    "Style a theme",
    "Change its colors, fonts and corner radius in one stylesheet.",
    "src/app/templates.css",
  ],
  [
    "Preview a component",
    "Run npm run storybook to preview the same component with different props.",
    "src/components/contrast-report.stories.tsx",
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
            Build a React and TypeScript website with the Next.js App Router.
            Start with three themes, a Storybook catalog and tests that run on
            pull requests.
          </p>
          <div className="guideActions">
            <a className="primaryLink" href={`${repository}/generate`}>
              Use this template <span aria-hidden="true">↗</span>
            </a>
            <a href="#setup">Run it locally</a>
          </div>
        </div>
        <section className="setup" id="setup" aria-labelledby="setup-title">
          <h2 id="setup-title">Run it locally</h2>
          <p>
            Clone your repository and open its directory. With Node.js 26 and
            npm installed, run the two commands below.
          </p>
          <pre>
            <code>{`npm ci
npm run dev`}</code>
          </pre>
          <p>
            Open <code>http://localhost:3000</code> in your browser.
          </p>
        </section>
      </div>
      <section className="guideSection">
        <h2>Your first changes</h2>
        <div className="featureList">
          {firstChanges.map(([heading, body, path]) => (
            <article key={path}>
              <h3>{heading}</h3>
              <p>{body}</p>
              <a href={source + path}>
                <code>{path}</code>
              </a>
            </article>
          ))}
        </div>
      </section>
      <TemplateGallery active={await currentTemplate()} />
      <LibraryList />
    </main>
  );
}
