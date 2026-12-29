<p align="center">
  <a href="https://arthurdcramos.github.io/Portifolio/">
    <strong>VIEW LIVE PORTFOLIO ↗</strong>
  </a>
</p>

<h1 align="center">
  <img src="./public/images/FavLogo.svg" alt="" width="36" height="36" />
  Arthur DC Ramos — Portfolio
</h1>

<p align="center">
  <strong>Software Development · Graphic Design · 3D</strong>
</p>

<p align="center">
  Personal portfolio developed with Next.js, React, TypeScript and Three.js.
</p>

---

## Project Overview

An interactive digital portfolio focused on software development, engineering and visual design.

The project brings together software development and visual design in an interface inspired by industrial systems and interactive digital environments.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework and static generation |
| React | Component-based interface |
| TypeScript | Type-safe application development |
| Three.js | 3D graphics and rendering |
| React Three Fiber | React integration for Three.js |
| Tailwind CSS | Utility-first styling |

## Architecture

The application follows a modular structure, separating routes, interface components, project data, external integrations and visual styles.

The first version is a statically exported application designed for deployment through GitHub Pages.

## Roadmap

- **V1 — Static Portfolio:** Core interface and project presentation.
- **V2 — Local Backend:** Local backend integration.
- **V3 — E-commerce:** E-commerce functionality.
- **V4 — Licensing & SDK:** Licensing system and software development kit.

## Development

### Requirements

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/ArthurDCRamos/Portifolio.git
cd Portifolio
```

Install dependencies:

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Build static output

```bash
npm run build
```

### Code verification

```bash
npm run lint
```

## Deployment

The portfolio is configured for static deployment through GitHub Pages.

The Next.js configuration uses:

- `output: "export"` to generate static output.
- `trailingSlash: true` for route compatibility.
- `basePath: "/Portifolio"` when `GITHUB_PAGES=true`.
- `images.unoptimized: true` for static image export.

Deployment automation is configured in `.github/deploy.yml`.

## Live Website

<p align="center">
  <a href="https://arthurdcramos.github.io/Portifolio/">
    <strong>arthurdcramos.github.io/Portifolio</strong>
  </a>
</p>

---

<p align="center">
  Designed and developed by <strong>Arthur DC Ramos</strong>.
  <br />
  Software · Design · Engineering
</p>
