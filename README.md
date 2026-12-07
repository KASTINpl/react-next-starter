# React Next Starter

A Next.js starter built around **Contrast desk**, a working color tool. Enter two opaque sRGB hex colors to check the WCAG 2.2 contrast ratio for normal and large text. Copy the URL to share the pair. The form, presets and browser history work with JavaScript disabled.

[Open the project guide](https://react-next-starter.vercel.app/) for setup instructions and ideas for your first change, or [try Contrast desk](https://react-next-starter.vercel.app/desk).

[Use this template](https://github.com/new?template_name=react-next-starter&template_owner=KASTINpl) to start with a fresh Git history. [Browse releases](https://github.com/KASTINpl/react-next-starter/releases) for versioned source and migration notes.

![Project guide showing the Apple-inspired template, three color presets and the template gallery](docs/project-guide.png)

## Templates and libraries

The [template gallery](https://react-next-starter.vercel.app/#templates) opens in the Apple-inspired style. Editorial keeps the original paper and serif design. Studio uses a dark canvas. Each choice sets a first-party preference cookie for a year and applies across the guide and the checker. The preview includes a typeface selector, size slider, help popover and navigation drawer.

The [library list](https://react-next-starter.vercel.app/#libraries) reads runtime and development packages from the project manifest. The TypeScript compiler and the Storybook compatibility API are listed separately.

## Run it

Use Node.js 26 LTS and npm. From a clone of this repo:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Try [a pair that fails AA for normal text](http://localhost:3000/desk?ink=777&paper=fff). Change the text to `#767676` and check again to see the result cross the 4.5 threshold. The app uses local fonts and needs no accounts, keys or database.

## Inside the example

[View the Contrast desk screenshot](docs/contrast-desk.png).

- [Color math](src/lib/contrast.ts) validates opaque sRGB hex values, expands shorthand and computes relative luminance. The report checks the original ratio against each threshold. It truncates the display to two decimal places. [WCAG contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [enhanced contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html)
- [The checker page](src/app/desk/page.tsx) reads a GET form through App Router search parameters. Invalid or repeated parameters show a recovery path. The URL holds the selected color pair. The first render includes the tool and the results.
- [The report](src/components/contrast-report.tsx) is a plain React component. Its Storybook stories cover maximum contrast, identical colors and a ratio just below AA. Run `npm run storybook` and open [localhost:6006](http://localhost:6006).
- [Browser tests](e2e/desk.spec.ts) exercise the production build on desktop and mobile layouts, including keyboard navigation, automated accessibility checks, invalid links and the 404 page.

## Checks

| Command                   | What it checks                                      |
| ------------------------- | --------------------------------------------------- |
| `npm run lint`            | Biome lint, formatting and import order             |
| `npm run typecheck`       | Generated Next.js route types and strict TypeScript |
| `npm test`                | Hex parsing, link encoding and WCAG math in Vitest  |
| `npm run build`           | Production app, metadata, social image and sitemap  |
| `npm run build-storybook` | Static component catalog                            |
| `npm run test:e2e`        | Playwright starts the production build on port 4173 |

Run `npx playwright install chromium` before the first browser test, or `npx playwright install --with-deps chromium` on Linux. Build the app before running E2E. GitHub Actions runs all checks on pull requests and pushes to main.

### Version choices and test scope

Node.js 26 LTS is used locally, in CI and on Vercel. The Node type definitions follow this major version. React DOM and its types use the same major version as React. Storybook uses the Vite adapter and typed component stories. Vite also runs the unit tests. Next.js builds the application with Turbopack.

Playwright runs the production build in Chromium at desktop and mobile viewport sizes. The suite covers keyboard navigation and a JavaScript-disabled form. The axe checks cover machine-testable rules. For changes to focus, colors or layout, also review the interface by hand. [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing)

## Make it yours

1. Replace the feature in `src/lib`, its page and its tests. Keep the report and its stories together when changing component props.
2. Update the site name and links in `src/app/layout.tsx` and `src/app/page.tsx`. Update the metadata and JSON-LD on both pages, the icon, the social image and this README. Set `SITE_URL` to the public origin **before building**. On Vercel the app can also use `VERCEL_PROJECT_PRODUCTION_URL`.
3. Run `npm run build && npm start` to serve the production app. Use a host that runs Next.js on Node. The page reads query parameters on each request.

The original starter demonstrated Redux session state, MUI with Emotion, Jest, Cypress and Storybook. This rewrite keeps a tested component catalog and a real 404. Native controls, CSS and URL state cover the example. Vitest and Playwright replace the two old test runners. The project runs TypeScript 7 through the native compiler. Storybook uses the TypeScript 6 compatibility package to read props for Controls. [Storybook TypeScript support](https://storybook.js.org/docs/configure/integration/typescript)

## Work with an AI coding agent

Start with [project instructions](AGENTS.md) and [three prompts for real changes](docs/prompts.md). The repo ships the public Impeccable and UI UX Pro Max frontend skills with their licenses. Both agents read the same files through `.claude/skills` and `.agents/skills`. [Skill sources and versions](docs/skills.md)

## Deploy and maintain a fork

Use the repository root as the project directory on Vercel and select the Next.js preset with Node 26. For a Node host, build with `npm ci && npm run build` and serve with `npm start` behind HTTPS. HTML is rendered per request because the theme comes from a cookie. Keep HTML private at the CDN. Hashed assets can use long-lived caches.

`SITE_URL` sets the origin for the canonical links, social images, robots and sitemap. On Vercel the production domain is the fallback. On other hosts copy `.env.example` to `.env.local` and replace localhost with the final HTTPS origin before building. Check both routes, `/robots.txt`, `/sitemap.xml` and `/opengraph-image` on your domain after deployment.

To add a template, register its ID and label in `src/lib/templates.ts` and define tokens for it in `src/app/templates.css`. Check the guide, checker, error state and focus styles with the new theme. To add a package, add its purpose to `src/components/library-list.tsx`. Package names and versions come from the manifest.

## Security and verification

The public form accepts three or six hex digits. Only validated colors reach inline CSS. The template action writes one allowlisted preference to a first-party HttpOnly, SameSite=Lax cookie with Secure enabled in production. The example has no accounts, database or API credentials.

The two application routes use a fresh script nonce per production response. Styles allow inline declarations for the color and type previews. The policy limits form submissions and framing to the same origin. If your fork adds an external service or embeds the demo on another site, review `src/proxy.ts` and `next.config.ts` for that origin.

Report vulnerabilities privately through the [security policy](SECURITY.md). Run `npm audit` to check the lockfile against known advisories. Run Lighthouse against a production deployment of both routes on mobile and desktop. Repeat each profile three times and compare median LCP, CLS and total blocking time. Field INP needs actual user interactions. [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist) · [Web Vitals](https://web.dev/articles/vitals)

## License

The starter code uses the [MIT license](LICENSE). The bundled frontend skills retain [their own licenses](docs/skills.md). The font packages include their SIL Open Font License notices.
