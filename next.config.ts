import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is fully static: `next build` writes plain files to out/ for AWS Amplify.
  output: "export",
  // Emit /skills/docker/index.html so page addresses work on static hosting.
  trailingSlash: true,
  images: { unoptimized: true },
  // Allow opening the dev server from a phone via the server's public IP
  // (the EC2 public IP changes after a stop/start; keep old ones harmless).
  allowedDevOrigins: ["3.25.243.108", "3.26.206.28"],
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
