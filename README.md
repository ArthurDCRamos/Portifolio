&#x20;\<p align="center">   \<a href="[https://arthurdcramos.github.io/Portifolio/](https://arthurdcramos.github.io/Portifolio/)">     \<strong>VIEW LIVE PORTFOLIO ↗\</strong>   \</a> \</p>

\<h1 align="center">   \<img     src="public/images/FavLogo.svg"     alt="Arthur DC Ramos"     width="36"     height="36"   />   Arthur DC Ramos — Portfolio \</h1>

\<p align="center">
&#x20; \<strong>Software Development · Graphic Design · 3D\</strong>
\</p>

\<p align="center">
&#x20; Personal portfolio developed with Next.js, React, TypeScript and Three.js.
\</p>

---

## Project Overview

An interactive digital portfolio focused on software development, engineering and visual design.

The project combines technical development and visual identity through an interface inspired by industrial systems and interactive digital environments.

## Technology Stack

| Technology        | Purpose                                     |
| ----------------- | ------------------------------------------- |
| Next.js           | Application framework and static generation |
| React             | Component-based interface                   |
| TypeScript        | Type-safe development                       |
| Three.js          | 3D graphics and rendering                   |
| React Three Fiber | React integration for Three.js              |
| Tailwind CSS      | Utility-first styling                       |

## Architecture

The application follows a modular structure, separating interface components, project data, external integrations and visual styles.

The first version uses Next.js static export and is designed for deployment through GitHub Pages.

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

Current Next.js configuration:

- `output: "export"` — generates static output.
- `trailingSlash: true` — enables trailing slashes on routes.
- `basePath: "/Portifolio"` — applied when `GITHUB_PAGES=true`.
- `images.unoptimized: true` — supports static image export.

Deployment automation is configured in `.github/deploy.yml`.

## Live Website

\<p align="center">
&#x20; \<a href="[https://arthurdcramos.github.io/Portifolio/](https://arthurdcramos.github.io/Portifolio/)">
&#x20;   \<strong>arthurdcramos.github.io/Portifolio\</strong>
&#x20; \</a>
\</p>

---

\<p align="center">
&#x20; Designed and developed by \<strong>Arthur DC Ramos\</strong>.
&#x20; \<br />
&#x20; Software · Design · Engineering
\</p>
