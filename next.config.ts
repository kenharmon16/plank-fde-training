import { execSync } from "node:child_process";
import type { NextConfig } from "next";

// Vercel sets this at build time. Locally, read HEAD once when Next starts.
if (!process.env.VERCEL_GIT_COMMIT_SHA) {
  try {
    process.env.VERCEL_GIT_COMMIT_SHA = execSync("git rev-parse HEAD", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    // Not a git checkout, or git isn't available.
  }
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
