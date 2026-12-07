import manifest from "../../package.json";

const npmInfo: Record<string, string> = {
  next: "App Router and production builds",
  react: "UI components",
  "react-dom": "React rendering",
  "@fontsource-variable/dm-sans": "Variable sans serif",
  "@fontsource/instrument-serif": "Editorial type",
  "@typescript/native": "TypeScript 7 compiler",
  typescript: "Storybook compiler API",
  "@types/node": "Node.js types",
  "@types/react": "React types",
  "@types/react-dom": "React DOM types",
  storybook: "Component catalog",
  "@storybook/nextjs-vite": "Next.js adapter",
  vite: "Development tooling",
  vitest: "Unit tests",
  "@playwright/test": "Browser tests",
  "@axe-core/playwright": "Accessibility checks",
  "@biomejs/biome": "Lint and formatting",
};
export function LibraryList() {
  return (
    <section
      id="libraries"
      className="librarySection"
      aria-labelledby="libraries-title"
    >
      <div className="sectionHeading">
        <h2 id="libraries-title">Libraries</h2>
        <p>Direct dependencies and the versions pinned in this starter.</p>
      </div>
      {(
        [
          ["Application", manifest.dependencies],
          ["Development and testing", manifest.devDependencies],
        ] as const
      ).map(([label, packages], index) => (
        <details className="libraryGroup" key={label} open={index === 0}>
          <summary>
            {label}
            <span>{Object.keys(packages).length} packages</span>
          </summary>
          <ul>
            {Object.entries(packages).map(([name, spec]) => {
              const alias = spec.startsWith("npm:")
                ? spec.slice(4, spec.lastIndexOf("@"))
                : name;
              const version = spec.startsWith("npm:")
                ? spec.slice(spec.lastIndexOf("@") + 1)
                : spec;
              return (
                <li key={name}>
                  <a href={`https://www.npmjs.com/package/${alias}`}>{name}</a>
                  <span>{npmInfo[name]}</span>
                  <code>{version}</code>
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </section>
  );
}
