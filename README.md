# React Next Starter

A starting point for frontend websites built with React, Next.js and TypeScript. Choose one of three visual themes, build your pages in the App Router and preview your components in Storybook. Unit tests, browser tests and CI are already set up.

## Run it locally

Install Node.js 26 and npm, then run:

```sh
git clone https://github.com/KASTINpl/react-next-starter.git
cd react-next-starter
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Local development needs no API keys, database or environment file.

To start your own project with a fresh Git history, [use this template](https://github.com/new?template_name=react-next-starter&template_owner=KASTINpl) and clone your new repository instead.

## Make it yours

- **Pages** — Edit the home page in [src/app/page.tsx](src/app/page.tsx). Set the site name, navigation and metadata in [src/app/layout.tsx](src/app/layout.tsx).
- **Themes** — Try all three in the [live gallery](https://react-next-starter.vercel.app/#templates). Their colors, fonts and other shared styles live in [src/app/templates.css](src/app/templates.css).
- **Components** — Keep reusable UI and its stories in [src/components](src/components). Run `npm run storybook` and open [localhost:6006](http://localhost:6006) to preview them.
- **Project guidance** — See [AGENTS.md](AGENTS.md), the [sample prompts](docs/prompts.md) and the [bundled frontend skills](docs/skills.md).

## Checks

| Command                   | What it checks                                               |
| ------------------------- | ------------------------------------------------------------ |
| `npm run lint`            | Lint rules, formatting and import order                      |
| `npm run typecheck`       | Route types and TypeScript                                   |
| `npm test`                | Unit tests in Vitest                                         |
| `npm run build`           | Production build                                             |
| `npm run build-storybook` | Static component catalog                                     |
| `npm run test:e2e`        | Browser and accessibility tests against the production build |

Before your first browser test, run `npx playwright install chromium` and `npm run build`. The test suite starts its own server on port 4173.

## Deploy

On Vercel, use the Next.js preset with Node.js 26 and the repository root as the project directory. On another Node.js host, set `SITE_URL` to your public HTTPS origin before building, run `npm ci && npm run build`, then serve with `npm start`. The theme is stored in a cookie, so avoid shared caches for HTML.

For tagged versions, see [releases](https://github.com/KASTINpl/react-next-starter/releases). Report vulnerabilities through the [security policy](SECURITY.md).

## License

The starter uses the [MIT license](LICENSE). The bundled frontend skills retain [their own licenses](docs/skills.md). The font packages include their SIL Open Font License notices.
