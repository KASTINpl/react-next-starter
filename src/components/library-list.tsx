import manifest from "../../package.json";

const { dependencies, devDependencies } = manifest;
const libraries = [
  [
    "Next.js",
    dependencies.next,
    "Turn files in the app folder into pages with their own URLs.",
    "https://nextjs.org/docs",
  ],
  [
    "React",
    dependencies.react,
    "Build buttons, forms and other parts of a page as reusable components.",
    "https://react.dev/learn",
  ],
  [
    "TypeScript",
    devDependencies["@typescript/native"],
    "Catch mistakes in component props and other values before you run the site.",
    "https://www.typescriptlang.org/docs/",
  ],
  [
    "Storybook",
    devDependencies.storybook,
    "Preview a component in different states without opening the whole site.",
    "https://storybook.js.org/docs",
  ],
  [
    "Vitest",
    devDependencies.vitest,
    "Test individual functions as you change the code.",
    "https://vitest.dev/guide/",
  ],
  [
    "Playwright",
    devDependencies["@playwright/test"],
    "Check that visitors can complete a task in a real browser.",
    "https://playwright.dev/docs/intro",
  ],
] as const;

export function LibraryList() {
  return (
    <section
      id="libraries"
      className="librarySection"
      aria-labelledby="libraries-title"
    >
      <div className="sectionHeading">
        <h2 id="libraries-title">Libraries</h2>
      </div>
      {/* biome-ignore lint/a11y/noRedundantRoles: Safari drops list semantics when CSS removes the markers. */}
      <ul className="libraryGrid" role="list">
        {libraries.map(([name, spec, description, href]) => (
          <li key={name}>
            <h3>
              <a href={href}>{name}</a>
              <span className="libraryVersion">
                v{spec.slice(spec.lastIndexOf("@") + 1).split(".")[0]}
              </span>
            </h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
