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

const title = "React Next Starter | Project guide";
const description =
  "Explore a Next.js starter through a working color checker, component stories, tests and frontend skills.";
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
              <Link href="/#templates">Templates</Link>
              <Link href="/#libraries">Libraries</Link>
              <Link href="/desk">Contrast desk</Link>
              <a href="https://github.com/KASTINpl/react-next-starter">
                Source code ↗
              </a>
            </nav>
          </header>
          {children}
          <footer>
            <span>React Next Starter</span>
            <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">
              WCAG 2.2 reference ↗
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
