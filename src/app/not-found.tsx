import type { Metadata } from "next";
export const metadata: Metadata = { title: "Page not found | Contrast desk" };
export default function NotFound() {
  return (
    <main id="main" className="intro">
      <h1>Page not found.</h1>
      <a href="/desk">Return to the desk</a>
    </main>
  );
}
