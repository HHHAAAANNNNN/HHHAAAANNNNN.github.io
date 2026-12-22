import type { NextConfig } from "next";

// Untuk GitHub Pages di subpath (mis. username.github.io/nama-repo), set
// NEXT_PUBLIC_BASE_PATH=/nama-repo saat build. Default: root domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
