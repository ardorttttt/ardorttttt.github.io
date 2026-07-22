# Personal Website

A responsive, single-page personal portfolio built as a learning project with Vite and vanilla JavaScript. All personal facts are intentionally marked with `TODO` placeholders so nothing unverified is published.

## Before you publish

Open `src/content.js` and replace every `TODO` with information you are comfortable making public. Also replace the example email address, then check every link. Files placed in `public/` are publicly accessible.

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local address. Open it in your browser; saved source changes appear automatically.

## Available scripts

- `npm run dev` starts the development server.
- `npm run check:content` validates required portfolio content with Node.js.
- `npm run build` creates the production site in `dist/`.
- `npm run preview` previews the production build locally.

## Project structure

```text
.
├── scripts/check-content.mjs  # Node.js content validation
├── src/content.js             # Editable personal information
├── src/main.js                # Page rendering and interactions
├── src/style.css              # Responsive design and themes
├── AGENTS.md                  # Instructions for Codex
├── index.html                 # Browser entry point
└── package.json               # npm scripts and Vite dependency
```

## Current features

- Semantic sections for About, Education, Skills, Projects, and Contact
- Responsive desktop and mobile layouts
- Keyboard-accessible mobile navigation
- Light/dark theme selection saved on the current device
- Automatic footer year
- Reduced-motion support
- Node.js content validation

## Suggested next steps

1. Replace all `TODO` content with verified public information.
2. Add reviewed GitHub, LinkedIn, project, and résumé links.
3. Test the site at desktop and mobile widths.
4. Add a GitHub Pages workflow after choosing the final repository name and Vite `base` path.
