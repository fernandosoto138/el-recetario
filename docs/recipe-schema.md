# Recipe Schema

Recipes are stored as one JSON file per recipe.

Recipe content should be Spanish. Schema keys should be English.

## Planned location

```text
data/recipes/
```

## Required fields

```json
{
  "id": "arroz-con-verduras",
  "title": "Arroz con verduras",
  "moments": ["Comidas"],
  "servings": {
    "amount": 2,
    "label": "porciones"
  },
  "ingredients": [
    {
      "name": "arroz",
      "quantity": "1",
      "unit": "taza",
      "notes": "mejor si ya está lavado"
    }
  ],
  "ingredients_table": {
    "servings": ["3 porciones", "6 porciones"],
    "rows": [
      {
        "ingredient": "arroz",
        "amounts": ["1 taza", "2 tazas"]
      }
    ]
  },
  "methodology": [
    "Lavar el arroz.",
    "Cocinar el arroz con las verduras hasta que esté listo."
  ],
  "flags": ["se puede recalentar"]
}
```

## Optional fields

```json
{
  "duration": {
    "activeMinutes": 15,
    "totalMinutes": 35
  },
  "difficulty": "facil",
  "source": "receta propia",
  "notes": [
    "Queda mejor con arroz del día anterior."
  ],
  "tags": ["rapido", "barato"]
}
```

## Field reference

### `id`

Stable machine-readable identifier.

Use lowercase words separated by hyphens.

Example:

```json
"id": "arroz-con-verduras"
```

### `title`

User-facing recipe title in Spanish.

Example:

```json
"title": "Arroz con verduras"
```

### `moments`

List of recipe groups where this recipe should appear.

Allowed MVP values:

```json
["Desayunos", "Meriendas", "Comidas", "Any"]
```

A recipe can have more than one value.

Example:

```json
"moments": ["Meriendas", "Desayunos"]
```

### `servings`

The baseline yield for the ingredient list.

Ingredient quantities are written for this serving amount. The MVP will display this information but will not automatically scale recipes, because some ingredients do not scale linearly.

Example:

```json
{
  "amount": 2,
  "label": "porciones"
}
```

### `ingredients`

List of ingredient objects.

Use free text for quantities when needed. This keeps recipe entry simple and avoids false precision.

Example:

```json
{
  "name": "huevo",
  "quantity": "2",
  "unit": "unidades",
  "notes": "opcional"
}
```

Only `name` is always required for each ingredient. `quantity`, `unit`, and `notes` are optional.

### `ingredients_table`

Optional manually scaled ingredient table.

Use this only when the scaled quantities are already known. The app does not calculate these values.

The first rendered header is always `Ingredients`. The remaining headers come from `servings`, such as `1 porción`, `2 porciones`, `3 porciones`, and so on.

Quantities are intentionally free text. Put the unit and amount together in each `amounts` value.

Example:

```json
{
  "servings": ["3 porciones", "6 porciones", "9 porciones"],
  "rows": [
    {
      "ingredient": "lentejas",
      "amounts": ["300 g", "600 g", "900 g"]
    },
    {
      "ingredient": "sal",
      "amounts": ["10 g", "20 g", "30 g"]
    }
  ]
}
```

If `ingredients_table` is missing, the app ignores this section.

### `methodology`

Ordered list of preparation steps.

Example:

```json
[
  "Batir los huevos.",
  "Cocinar en sarten caliente."
]
```

### `flags`

Free-text labels that help decision-making.

Examples:

```json
[
  "se puede recalentar",
  "se puede freezar",
  "requiere horno"
]
```

Flags are intentionally free text for the MVP.

### `duration`

Optional time estimate.

Example:

```json
{
  "activeMinutes": 10,
  "totalMinutes": 25
}
```

### `difficulty`

Optional free-text difficulty.

Suggested values:

```json
"facil"
```

```json
"media"
```

```json
"dificil"
```

### `source`

Optional source text.

Example:

```json
"source": "receta familiar"
```

### `notes`

Optional list of extra notes.

Example:

```json
[
  "No hace falta medir exacto.",
  "Sirve para usar sobras."
]
```

### `tags`

Optional free-text tags.

Example:

```json
["rapido", "barato", "sin horno"]
```

## Complete example

```json
{
  "id": "tostadas-con-huevo",
  "title": "Tostadas con huevo",
  "moments": ["Desayunos", "Meriendas"],
  "servings": {
    "amount": 1,
    "label": "persona"
  },
  "ingredients": [
    {
      "name": "pan",
      "quantity": "2",
      "unit": "rebanadas"
    },
    {
      "name": "huevo",
      "quantity": "1",
      "unit": "unidad"
    },
    {
      "name": "sal",
      "quantity": "a gusto"
    }
  ],
  "methodology": [
    "Tostar el pan.",
    "Cocinar el huevo como prefieras.",
    "Servir el huevo sobre las tostadas."
  ],
  "flags": ["rapido", "pocos ingredientes"],
  "duration": {
    "activeMinutes": 10,
    "totalMinutes": 10
  },
  "difficulty": "facil",
  "source": "receta propia",
  "notes": [
    "Puede hacerse con pan viejo si se tuesta bien."
  ],
  "tags": ["desayuno", "merienda"]
}
```
