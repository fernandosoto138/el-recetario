# El recetario

El recetario is a small static recipe app for reducing the cognitive load of deciding what to eat.

The first version is intentionally simple: a mobile-first list of recipes grouped by `Desayunos`, `Meriendas`, `Comidas`, and `Any`. Recipes are edited as one JSON file per recipe and the app is intended to be deployed to GitHub Pages.

## Current status

Static MVP implemented.

## Product constraints

- No backend.
- No database.
- GitHub Pages deployment.
- Spanish user-facing text.
- English technical documentation and code.
- Recipe configuration through simple files.
- Keep the MVP small.

## Documentation

- `AGENTS.md`: working rules for agents.
- `docs/product.md`: product scope and user workflows.
- `docs/architecture.md`: proposed technical architecture.
- `docs/recipe-schema.md`: recipe JSON format.

## License

Application code is licensed under the MIT License in `LICENSE`.

Recipe content in `data/recipes/` is not covered by the MIT License. See `CONTENT_LICENSE.md`.

## Run locally

The app loads recipe JSON files with `fetch`, so use a local server instead of opening `index.html` directly.

```bash
./server.sh
```

Then open:

```text
http://localhost:4173
```

## Add a recipe

1. Create a new JSON file in `data/recipes/`.
2. Follow the shape documented in `docs/recipe-schema.md`.
3. Add the filename to `data/recipes/index.json`.

GitHub Pages cannot list files in a directory, so the index file is required.

## MVP

The MVP only needs to list recipes and separate them into:

- `Desayunos`
- `Meriendas`
- `Comidas`
- `Any`

Ingredient matching, meal planning, accounts, APIs, and database persistence are out of scope for the first version.
