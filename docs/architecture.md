# Architecture

## Current MVP architecture

Use a static website made of:

- `index.html`
- `styles.css`
- browser JavaScript
- JSON recipe files

This avoids a compile step and keeps the project easy to deploy on GitHub Pages.

## Why not React/Vite/TypeScript for the MVP?

React, Vite, and TypeScript are good tools, but they add a build step and project dependencies. For the first version, the app only needs to load recipe files, group them, and show readable details on a phone.

Plain static files are enough for that.

Use React/Vite/TypeScript later if the app grows into a more interactive tool where component structure, type checking, and build-time validation become worth the added complexity.

## File structure

```text
.
├── AGENTS.md
├── README.md
├── docs/
│   ├── architecture.md
│   ├── product.md
│   └── recipe-schema.md
├── index.html
├── styles.css
├── src/
│   └── app.js
└── data/
    └── recipes/
        ├── index.json
        ├── arroz-con-verduras.json
        ├── avena-con-banana.json
        ├── tostadas-con-huevo.json
        ├── yogur-con-fruta.json
        └── ...
```

## Data loading

Because GitHub Pages serves static files and does not provide directory listing as an API, the app should have an explicit recipe index file:

```text
data/recipes/index.json
```

That file lists the recipe JSON files to load.

Example:

```json
[
  "tostadas-con-huevo.json",
  "arroz-con-verduras.json"
]
```

This is slightly manual, but it keeps the app backend-free and build-free.

## Deployment

Deploy from this repository to GitHub Pages.

The simplest path is to keep the static app at the repository root and configure GitHub Pages to serve the selected branch. If the repo later uses a build step, deployment can be revisited.

## Persistence

Recipe data lives in Git-tracked JSON files.

`localStorage` may be used only for small browser-local preferences. It should not become the source of truth for recipes.

## Complexity budget

Before adding any of the following, pause and ask for approval:

- A frontend framework.
- A package manager.
- A build step.
- A router.
- A service worker.
- A schema validation library.
- A test runner.
- Any remote service.
