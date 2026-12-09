import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "./globals.css";
import { currentTemplate } from "../lib/template-preference";
import "./templates.css";
import { siteUrl } from "../lib/site";

const fonts = [
  new URL(
    "@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
    import.meta.url,
  ),
  new URL(
    "@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
    import.meta.url,
  ),
];

const title = "React Next Starter | Frontend starter for Next.js";
const description =
  "Start a React and TypeScript website with the Next.js App Router, three themes, Storybook and a GitHub Actions test workflow.";
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  openGraph: { title, description, url: "/", type: "website" },
};

export default async function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-template={await currentTemplate()}>
      <head>
        {fonts.map(({ pathname }) => (
          <link
            key={pathname}
            rel="preload"
            href={pathname}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="shell">
          <header className="mast">
            <Link href="/" className="brand">
              <span className="mark" aria-hidden="true" />
              React Next Starter
            </Link>
            <nav aria-label="Project navigation">
              <Link href="/#templates">Themes</Link>
              <Link href="/#libraries">Libraries</Link>
              <Link href="/desk">Example app</Link>
              <a href="https://github.com/KASTINpl/react-next-starter">
                GitHub ↗
              </a>
            </nav>
          </header>
          {children}
          <footer>
            <span>React Next Starter</span>
            <a href="https://github.com/KASTINpl/react-next-starter/blob/main/LICENSE">
              MIT license ↗
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
