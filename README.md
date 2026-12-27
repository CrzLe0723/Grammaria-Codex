# Grammaria Codex

The official, curated encyclopedia of the world of Grammaria.

Grammaria Codex is a documentation website built with [VitePress](https://vitepress.dev/). Its articles are maintained by the project owner and published through the repository's deployment workflow.

## Getting started

**Requirements:** Node.js 20 or newer and npm.

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run docs:dev
```

Build the production site:

```bash
npm run docs:build
```

Preview the production build:

```bash
npm run docs:preview
```

## Project structure

```text
.
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts
│   │   └── theme/
│   │       ├── custom.css
│   │       └── index.ts
│   ├── world/
│   │   └── locations/
│   ├── characters/
│   ├── creatures/
│   ├── items/
│   ├── game/
│   └── index.md
├── package.json
└── README.md
```

## Content

Write encyclopedia articles as Markdown files inside `docs/`. The reusable starter template is available at [docs/article-template.md](docs/article-template.md).

## Publishing

The site can be deployed to a static hosting provider such as Vercel. The production build is generated in `docs/.vitepress/dist`.

## Project ownership

Grammaria's original worldbuilding and creative content are proprietary project materials. No open-source license is granted by this repository.
