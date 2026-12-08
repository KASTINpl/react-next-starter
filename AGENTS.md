# Working in this starter

Read the feature and its tests before editing. The app lives in `src/app`, color math in `src/lib/contrast.ts`, and the display component in `src/components`. Node 26 and `npm ci` reproduce the CI setup.

Use the [project's ADAPTIVE 5 mentor](.claude/skills/mentor-biznesowy/SKILL.md) for questions about the site's purpose, audience, or direction.

When updating the public guide or README, explain stack choices through working features. Keep job ads and hiring research out of those documents.

For a Next.js API, search `node_modules/next/dist/docs/llms.txt` after installing dependencies. Open the matching local guide. Its version matches the lockfile.

Keep the checker's GET form usable with JavaScript disabled. Parse URL input before it reaches CSS or the luminance function. Compare the full contrast ratio with the WCAG thresholds. Keep the displayed report readable even for an unreadable color pair.

For visual changes read the relevant skill in `.claude/skills`. Use `ui-ux-pro-max` for component and layout choices and `impeccable` for visual review. Versions and commands are in [docs/skills.md](docs/skills.md).

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. For a UI change run `npm run test:e2e`. For component or story changes also run `npm run build-storybook`. Report the commands you ran and anything you could not verify.
