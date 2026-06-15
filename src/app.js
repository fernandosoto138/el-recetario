(function () {
  const MOMENTS = ["Desayunos", "Meriendas", "Comidas", "Any"];
  const RECIPES_INDEX_URL = "data/recipes/index.json";
  const STORAGE_KEY = "el-recetario:selected-moment";

  const state = {
    recipes: [],
    selectedMoment: getInitialMoment(),
  };

  const elements = {
    tabs: Array.from(document.querySelectorAll(".moment-tab")),
    list: document.querySelector("#recipe-list"),
    status: document.querySelector("#status-message"),
    title: document.querySelector("#moment-title"),
    count: document.querySelector("#recipe-count"),
    template: document.querySelector("#recipe-card-template"),
  };

  init();

  async function init() {
    bindTabs();
    setSelectedTab();

    try {
      state.recipes = await loadRecipes();
      render();
    } catch (error) {
      console.error(error);
      elements.count.textContent = "No se pudieron cargar las recetas";
      elements.title.textContent = "Algo falló";
      elements.status.textContent =
        "No pude cargar los archivos de recetas. Si abriste el HTML directo, probalo desde un servidor local.";
    }
  }

  function bindTabs() {
    for (const tab of elements.tabs) {
      tab.addEventListener("click", () => {
        const nextMoment = tab.dataset.moment;

        if (!MOMENTS.includes(nextMoment)) {
          return;
        }

        state.selectedMoment = nextMoment;
        localStorage.setItem(STORAGE_KEY, nextMoment);
        setSelectedTab();
        render();
      });
    }
  }

  async function loadRecipes() {
    const recipeFiles = await fetchJson(RECIPES_INDEX_URL);

    if (!Array.isArray(recipeFiles)) {
      throw new Error("Recipe index must be an array.");
    }

    const recipes = await Promise.all(
      recipeFiles.map((fileName) => fetchJson(`data/recipes/${fileName}`)),
    );

    return recipes.map(normalizeRecipe).sort((left, right) => {
      return left.title.localeCompare(right.title, "es");
    });
  }

  async function fetchJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Could not load ${url}: ${response.status}`);
    }

    return response.json();
  }

  function normalizeRecipe(recipe) {
    return {
      id: String(recipe.id || ""),
      title: String(recipe.title || "Receta sin título"),
      moments: Array.isArray(recipe.moments) ? recipe.moments : [],
      servings: recipe.servings || null,
      ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients : [],
      ingredientsTable: normalizeIngredientsTable(recipe.ingredients_table),
      methodology: Array.isArray(recipe.methodology) ? recipe.methodology : [],
      flags: Array.isArray(recipe.flags) ? recipe.flags : [],
      duration: recipe.duration || null,
      difficulty: recipe.difficulty || "",
      source: recipe.source || "",
      notes: Array.isArray(recipe.notes) ? recipe.notes : [],
      tags: Array.isArray(recipe.tags) ? recipe.tags : [],
    };
  }

  function render() {
    const visibleRecipes = state.recipes.filter((recipe) => {
      return recipe.moments.includes(state.selectedMoment);
    });

    elements.title.textContent = state.selectedMoment;
    elements.count.textContent = formatCount(visibleRecipes.length);
    elements.status.textContent = visibleRecipes.length
      ? ""
      : "Todavía no hay recetas para este momento.";
    elements.list.replaceChildren(...visibleRecipes.map(createRecipeCard));
  }

  function createRecipeCard(recipe) {
    const fragment = elements.template.content.cloneNode(true);
    const card = fragment.querySelector(".recipe-card");
    const summaryButton = fragment.querySelector(".recipe-summary");
    const detail = fragment.querySelector(".recipe-detail");
    const title = fragment.querySelector(".recipe-title");
    const meta = fragment.querySelector(".recipe-meta");
    const icon = fragment.querySelector(".summary-icon");
    const summaryTags = fragment.querySelector(".recipe-summary-tags");
    const chips = fragment.querySelector(".recipe-chip-list");
    const servings = fragment.querySelector(".servings");
    const ingredients = fragment.querySelector(".ingredients");
    const ingredientsTableBlock = fragment.querySelector(
      ".ingredients-table-block",
    );
    const ingredientsTableHead = fragment.querySelector(
      ".ingredients-table thead",
    );
    const ingredientsTableBody = fragment.querySelector(
      ".ingredients-table tbody",
    );
    const methodology = fragment.querySelector(".methodology");
    const notesBlock = fragment.querySelector(".notes-block");
    const notes = fragment.querySelector(".notes");
    const source = fragment.querySelector(".recipe-source");

    title.textContent = recipe.title;
    meta.textContent = buildMeta(recipe);
    servings.textContent = formatServings(recipe.servings);

    appendSummaryTags(summaryTags, recipe.tags);

    const chipTexts = buildDetailChips(recipe);

    if (!chipTexts.length) {
      chips.hidden = true;
    }

    for (const chipText of chipTexts) {
      chips.append(createChip(chipText));
    }

    appendListItems(ingredients, recipe.ingredients.map(formatIngredient));
    renderIngredientsTable(
      recipe.ingredientsTable,
      ingredientsTableBlock,
      ingredientsTableHead,
      ingredientsTableBody,
    );
    appendListItems(methodology, recipe.methodology);

    if (recipe.notes.length) {
      notesBlock.hidden = false;
      appendListItems(notes, recipe.notes);
    }

    if (recipe.source) {
      source.hidden = false;
      source.textContent = `Fuente: ${recipe.source}`;
    }

    summaryButton.addEventListener("click", () => {
      const isOpen = !detail.hidden;
      detail.hidden = isOpen;
      summaryButton.setAttribute("aria-expanded", String(!isOpen));
      icon.textContent = isOpen ? "+" : "-";
    });

    return card;
  }

  function buildMeta(recipe) {
    const parts = [];

    const duration = formatDuration(recipe.duration);
    if (duration) {
      parts.push(duration);
    }

    if (recipe.difficulty) {
      parts.push(recipe.difficulty);
    }

    if (recipe.servings) {
      parts.push(formatServings(recipe.servings));
    }

    return parts.join(" · ");
  }

  function buildDetailChips(recipe) {
    return recipe.flags.filter(Boolean);
  }

  function normalizeIngredientsTable(table) {
    if (!table || !Array.isArray(table.servings) || !Array.isArray(table.rows)) {
      return null;
    }

    return {
      servings: table.servings.map(String),
      rows: table.rows
        .filter((row) => row && row.ingredient)
        .map((row) => ({
          ingredient: String(row.ingredient),
          amounts: Array.isArray(row.amounts) ? row.amounts.map(String) : [],
        })),
    };
  }

  function renderIngredientsTable(table, block, thead, tbody) {
    if (!table || !table.rows.length) {
      return;
    }

    block.hidden = false;

    const headerRow = document.createElement("tr");
    headerRow.append(createHeaderCell("Ingredients"));

    for (const serving of table.servings) {
      headerRow.append(createHeaderCell(serving));
    }

    thead.append(headerRow);

    for (const row of table.rows) {
      const tableRow = document.createElement("tr");
      tableRow.append(createCell(row.ingredient));

      for (let index = 0; index < table.servings.length; index += 1) {
        tableRow.append(createCell(row.amounts[index] || ""));
      }

      tbody.append(tableRow);
    }
  }

  function createHeaderCell(text) {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = text;
    return cell;
  }

  function createCell(text) {
    const cell = document.createElement("td");
    cell.textContent = text;
    return cell;
  }

  function appendSummaryTags(container, tags) {
    const visibleTags = tags.filter(Boolean);

    if (!visibleTags.length) {
      container.hidden = true;
      return;
    }

    for (const tag of visibleTags) {
      const chip = createChip(tag);
      chip.classList.add("summary-chip");
      container.append(chip);
    }
  }

  function createChip(text) {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = text;
    return chip;
  }

  function appendListItems(list, items) {
    for (const item of items.filter(Boolean)) {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      list.append(listItem);
    }
  }

  function formatIngredient(ingredient) {
    if (typeof ingredient === "string") {
      return ingredient;
    }

    const amount = [ingredient.quantity, ingredient.unit].filter(Boolean).join(" ");
    const mainText = [amount, ingredient.name].filter(Boolean).join(" ");

    if (ingredient.notes) {
      return `${mainText} (${ingredient.notes})`;
    }

    return mainText;
  }

  function formatServings(servings) {
    if (!servings) {
      return "";
    }

    return [servings.amount, servings.label].filter(Boolean).join(" ");
  }

  function formatDuration(duration) {
    if (!duration) {
      return "";
    }

    if (duration.activeMinutes && duration.totalMinutes) {
      return `${duration.activeMinutes} min activos · ${duration.totalMinutes} min total`;
    }

    if (duration.totalMinutes) {
      return `${duration.totalMinutes} min`;
    }

    if (duration.activeMinutes) {
      return `${duration.activeMinutes} min activos`;
    }

    return "";
  }

  function formatCount(count) {
    if (count === 1) {
      return "1 receta";
    }

    return `${count} recetas`;
  }

  function setSelectedTab() {
    for (const tab of elements.tabs) {
      const isSelected = tab.dataset.moment === state.selectedMoment;
      tab.setAttribute("aria-selected", String(isSelected));
    }
  }

  function getInitialMoment() {
    const storedMoment = localStorage.getItem(STORAGE_KEY);

    if (MOMENTS.includes(storedMoment)) {
      return storedMoment;
    }

    return "Comidas";
  }
})();
