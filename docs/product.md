# Product Notes

## Problem

The user does not want to spend mental energy deciding what to eat every day. Remembering recipes, planning in advance, and thinking through options creates cognitive load. When it is time to eat, the user often has a blank mind.

## Goal

Create a small recipe app that acts as a personal memory aid.

The app should make it easy to open a phone and answer:

- What recipes do I already know?
- What can I make for breakfast?
- What can I make for merienda?
- What can I make for lunch or dinner?

## MVP

The MVP is a mobile-first recipe browser.

It includes:

- A list of recipes.
- A way to separate recipes by:
  - `Desayunos`
  - `Meriendas`
  - `Comidas`
  - `Any`
- Recipe detail content:
  - title
  - servings
  - ingredients
  - optional manually scaled ingredients table
  - methodology
  - flags
  - duration
  - difficulty
  - source
  - notes
  - tags
- Browser-local memory of the last selected group.

## Non-goals for the MVP

- No ingredient-based filtering.
- No meal planning calendar.
- No automatic recommendation engine.
- No user accounts.
- No authentication.
- No backend.
- No database.
- No recipe scaling calculations.
- No complex taxonomy.
- No offline-first behavior.

## Recipe grouping

Use three user-facing groups:

- `Desayunos`
- `Meriendas`
- `Comidas`
- `Any`

`Comidas` covers both lunch and dinner for the MVP. A recipe can belong to more than one group.

`Any` is for recipes that are useful across moments or do not fit a specific meal group.

## Local state

Browser `localStorage` is allowed for small convenience features if needed later. Examples:

- Remembering the last selected group.
- Remembering a display preference.

Recipe content itself should remain in repository files.

## Offline note

For this project, "online-only" means the app needs an internet connection to load from GitHub Pages. After it loads, normal browser caching may make some files available temporarily, but the MVP will not intentionally implement offline support.

Intentional offline support would require extra service worker and cache behavior. That is out of scope for the MVP because it adds complexity.
