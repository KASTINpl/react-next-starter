import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    // Shared color pairs used the home page before the project guide was added.
    return ["ink", "paper"].map((key) => ({
      source: "/",
      has: [{ type: "query" as const, key }],
      destination: "/desk",
      permanent: true,
    }));
  },
};
export default config;
