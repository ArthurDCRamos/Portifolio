
import type { NextConfig } from "next";

const estaNoGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  // Caminho do repositório no GitHub Pages
  basePath: estaNoGithubPages ? "/Portifolio" : "",

  // Permite HMR ao acessar o dev server pelo nome da máquina na rede
  allowedDevOrigins: ["desktop-mit4m9q"],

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
