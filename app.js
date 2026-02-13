// --------------------
// Recipe Data
// --------------------
const recipes = [
  {
    id: 1,
    title: "Garlic Butter Pasta",
    time: 20,
    difficulty: "easy",
    description: "Quick and creamy pasta tossed with garlic butter.",
    category: "pasta",
  },
  {
    id: 2,
    title: "Vegetable Fried Rice",
    time: 25,
    difficulty: "easy",
    description: "Simple and tasty fried rice loaded with veggies.",
    category: "rice",
  },
  {
    id: 3,
    title: "Paneer Butter Masala",
    time: 45,
    difficulty: "medium",
    description: "Rich and creamy tomato-based paneer curry.",
    category: "curry",
  },
  {
    id: 4,
    title: "Chicken Biryani",
    time: 70,
    difficulty: "hard",
    description: "Aromatic rice dish layered with spiced chicken.",
    category: "rice",
  },
  {
    id: 5,
    title: "Greek Salad",
    time: 15,
    difficulty: "easy",
    description: "Fresh salad with olives, feta cheese, and veggies.",
    category: "salad",
  },
  {
    id: 6,
    title: "Lasagna",
    time: 90,
    difficulty: "hard",
    description: "Layered pasta baked with cheese and rich sauce.",
    category: "pasta",
  },
  {
    id: 7,
    title: "Mushroom Stir Fry",
    time: 35,
    difficulty: "medium",
    description: "Healthy stir-fried mushrooms with soy sauce.",
    category: "vegetable",
  },
  {
    id: 8,
    title: "Chocolate Brownies",
    time: 50,
    difficulty: "medium",
    description: "Soft and fudgy brownies with rich chocolate flavor.",
    category: "dessert",
  },
];

// --------------------
// DOM Selection
// --------------------
const recipeContainer = document.querySelector("#recipe-container");

// --------------------
// Create Recipe Card
// --------------------
const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// --------------------
// Render Recipes
// --------------------
const renderRecipes = (recipeList) => {
  const recipeHTML = recipeList
    .map((recipe) => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipeHTML;
};

// --------------------
// Initialize App
// --------------------
renderRecipes(recipes);
