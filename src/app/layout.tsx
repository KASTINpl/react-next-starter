import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "./globals.css";
import { siteUrl } from "../lib/site";

const title = "React Next Starter | Project guide";
const description =
  "Explore a Next.js starter through a working color checker, component stories, tests and frontend skills.";
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
