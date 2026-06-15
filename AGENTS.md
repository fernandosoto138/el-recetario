# El recetario - Agent Instructions

## Project intent

El recetario is a small static recipe app for reducing the cognitive load of deciding what to eat. The app should make saved recipes easy to browse from a phone, especially when the user has a blank mind around meals.

The product language is Spanish. Technical documentation, code, filenames, and agent instructions should be English unless a user-facing string or recipe content requires Spanish.

## Hard constraints

- No backend.
- No database.
- Deployable to GitHub Pages from this repository.
- Recipe content must be editable through simple recipe files, ideally understandable by a non-programmer using a template.
- Keep the MVP intentionally small.
- Do not add features outside the agreed MVP without explicit user approval.
- Do not start implementation code until the user explicitly approves the proposed solution.

## Current MVP scope

The MVP is a mobile-first static recipe list.

Included:

- Browse recipes.
- Separate recipes into these top-level groups:
  - `Desayunos`
  - `Meriendas`
  - `Comidas`
  - `Any`
- Allow one recipe to belong to multiple moments.
- Show recipe title, servings, ingredients, methodology, notes, flags, duration, difficulty, source, and tags when present.
- Use `localStorage` only for client-side convenience features if needed later, such as a remembered filter.

Excluded from MVP:

- Ingredient matching.
- Meal planning.
- Accounts.
- Authentication.
- Server APIs.
- Remote databases.
- Recipe scaling calculations.
- Offline-first/service worker behavior.
- "Almuerzo recalentado" as a separate moment.

## Recommended architecture

Use plain static `HTML`, `CSS`, and browser JavaScript for the MVP.

Rationale:

- It can run directly on GitHub Pages.
- It avoids a build step.
- It keeps the project easier to understand and maintain.
- It is enough for a mobile-first recipe list.

React, Vite, and TypeScript are acceptable later if the interface grows enough to justify a build tool. Do not introduce them for the MVP unless the user explicitly changes this decision.

## Recipe data direction

Recipes should be stored as one file per recipe. The planned location is:

```text
data/recipes/
```

Each recipe file should be JSON and follow the schema documented in `docs/recipe-schema.md`.

Recipe text is Spanish. Internal IDs and schema keys are English.

## Simplicity rules

- Prefer boring static files over frameworks.
- Prefer one obvious data shape over flexible abstractions.
- Prefer readable code over clever helpers.
- Add validation only when it prevents real recipe-entry mistakes.
- Avoid introducing package managers, bundlers, linters, or test runners until implementation needs them.
- If a new dependency is proposed, document why the dependency is worth the extra project complexity before adding it.

## Approval workflow

Before writing implementation code:

1. Read the docs in `docs/`.
2. Present the proposed implementation plan.
3. Wait for explicit user approval.

Docs may be edited during planning when the user approves documentation work.

Before expanding scope:

1. State what changes from the current MVP.
2. State the cost in complexity.
3. Wait for explicit user approval.

## UX guidance

- Mobile-first.
- The first screen should be the usable recipe list, not a landing page.
- Keep interactions simple and obvious.
- Do not explain the app inside the app unless the text directly helps the current workflow.
- Use Spanish labels for visible UI.
- Avoid decorative UI that makes scanning recipes harder.

## Development notes

- Keep paths, commands, and technical docs in English.
- Keep recipe examples realistic but short.
- Do not store personal/private information in recipe files.
- When making changes, preserve user edits and avoid unrelated refactors.
