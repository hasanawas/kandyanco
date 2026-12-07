import type { NextConfig } from "next";

// The site is exported as static files so it can be hosted on GitHub Pages.
// On https://hasanawas.github.io/kandyanco the site lives under /kandyanco, so the
// deploy workflow sets NEXT_PUBLIC_BASE_PATH=/kandyanco. With a custom domain
// (www.kandyanco.com) leave it empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    // GitHub Pages has no image server: images are pre-sized by `npm run images`.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};

export default nextConfig;
