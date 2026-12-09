# React Next Starter

Use this repository as the base for a React and TypeScript website with the Next.js App Router. It includes three themes, a Storybook catalog and a GitHub Actions workflow for linting, type checks, tests and production builds.

[Use this template](https://github.com/KASTINpl/react-next-starter/generate) to create your own repository, or [explore the live starter](https://react-next-starter.vercel.app/).

## Run it locally

With Node.js 26 and npm installed, clone the starter and start the dev server. If you created a repository from the template, use its clone URL and directory name below.

```sh
git clone https://github.com/KASTINpl/react-next-starter.git
cd react-next-starter
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Local development needs no API keys, database or environment file.

## Make your first change

Edit the heading in [src/app/page.tsx](src/app/page.tsx) and save. The home page updates while the dev server is running. To add a route, create `src/app/about/page.tsx` with a default React component export and open `/about`.

- **Site identity.** Change the title, description and navigation in [src/app/layout.tsx](src/app/layout.tsx). Replace the [icon](src/app/icon.tsx) and [social preview](src/app/opengraph-image.tsx) before publishing.
- **Themes.** Try all three in the [live gallery](https://react-next-starter.vercel.app/#templates). Their colors, fonts and other shared styles live in [src/app/templates.css](src/app/templates.css).
- **Components.** Keep reusable UI and its stories in [src/components](src/components). Run `npm run storybook` and open [localhost:6006](http://localhost:6006) to preview them.
- **Project guidance.** See [AGENTS.md](AGENTS.md), the [sample prompts](docs/prompts.md) and the [bundled frontend skills](docs/skills.md).

## Checks

| Command                   | What it checks                                               |
| ------------------------- | ------------------------------------------------------------ |
| `npm run lint`            | Lint rules, formatting and import order                      |
| `npm run typecheck`       | Route types and TypeScript                                   |
| `npm test`                | Unit tests in Vitest                                         |
| `npm run build`           | Production build                                             |
| `npm run build-storybook` | Static component catalog                                     |
| `npm run test:e2e`        | Browser and accessibility tests against the production build |

Install Chromium once with `npx playwright install chromium`. After changing the app, run `npm run build && npm run test:e2e` to test the latest code. Playwright starts its own server on port 4173.

## Deploy

On Vercel, use the Next.js preset with Node.js 26 and the repository root as the project directory. On another Node.js host, set `SITE_URL` to your public HTTPS origin before building, run `npm ci && npm run build`, then serve with `npm start`. The theme is stored in a cookie, so avoid shared caches for HTML.

For tagged versions, see [releases](https://github.com/KASTINpl/react-next-starter/releases). Report vulnerabilities through the [security policy](SECURITY.md).

## License

The starter uses the [MIT license](LICENSE). The bundled frontend skills retain [their own licenses](docs/skills.md). The font packages include their SIL Open Font License notices.
