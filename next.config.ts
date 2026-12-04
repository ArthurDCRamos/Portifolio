
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // V1: Exportação estática para GitHub Pages
  output: "export",
  trailingSlash: true,

  // Imagens sem depender do servidor Next.js
  images: {
    unoptimized: true,
  },

  // Mantido da configuração original
  experimental: {
    agentFeedback: true,
  },

  // Configuração original do Turbopack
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
