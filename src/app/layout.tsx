import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "./globals.css";
import { siteUrl } from "../lib/site";

const title = "Contrast desk | WCAG color checker";
const description =
  "Check a text and background color against WCAG 2.2 and share the result.";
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
          <div className="mast">
            <a href="/" className="brand">
              <span className="mark" aria-hidden="true" />
              Contrast desk
            </a>
            <a href="https://github.com/KASTINpl/react-next-starter">
              Source code ↗
            </a>
          </div>
          {children}
          <footer>
            <span>Contrast desk</span>
            <a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">
              WCAG 2.2 reference ↗
            </a>
          </footer>
        </div>
      </body>
    </html>
  );
}
