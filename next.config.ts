
import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  // Caminho do repositório no GitHub Pages
  basePath: isGithubPages ? "/Portifolio" : "",

  // Permite HMR ao acessar o dev server pelo nome da máquina na rede
  allowedDevOrigins: ["xxxxxxxxxxxxxxx"],

  images: {
    unoptimized: true,
  },

  experimental: {
    agentFeedback: true,
  },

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
