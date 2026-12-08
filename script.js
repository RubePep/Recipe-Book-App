document.addEventListener('DOMContentLoaded', function() {
    const recipesContainer = document.getElementById('recipes-container');
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    const filterBtns = document.querySelectorAll('.filter-btn');

    let recipes = [];
    let currentFilter = 'all';
    let currentSearch = '';

    // Initialise the app
    init();

    async function init() {
        await fetchRecipes();
        setupEventListeners();
    }

    async function fetchRecipes() {
        try {
            recipes = getRecipes();
            displayRecipes(recipes);
        
        } catch (error) {
            console.error('Error fetching recipes:', error);
            recipesContainer.innerHTML = `
            <div class="loading">
            <i class="fas fa-exclamation-triangle"></i>
            <p>Failed to load recipes. Please try again.</p>
            </div>
            `;
        }
    }

    // Display recipes in the container 
    function displayRecipes(recipesToDisplay) {
        if (recipesToDisplay.length === 0) {
            recipesContainer.innerHTML = `
            <div class="loading">
            <i class="fas fa-search"></i>
            <p>No recipes found. Try a different search.</p>
            </div>
            `;
            return;
        }

        recipesContainer.innerHTML = '';

        recipesToDisplay.forEach(recipe => {
            const recipeCard = document.createElement('div');
            recipeCard.classList.add('recipe-card');

            recipeCard.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.label}" class="recipe-image">
            <div class="recipe-content">
            <h3 class="recipe-title">${recipe.label}</h3>
            <div class="recipe-meta">
            <span><i class="fas fa-clock"></i> ${recipe.totalTime || 30} minutes</span>
            <span><i class="fas fa-user"></i> ${Math.ceil(recipe.yield || 4)} servings</span>
            </div>
            <div class="recipe-ingredients">
            <h4>Ingredients</h4>
            <ul class="ingredient-list">
            ${recipe.ingredientLines.map(ingredient => 
                `<li>${ingredient}</li>`
            ).join('')}
            </ul>
            </div>
            <a href="${recipe.url}" target="_blank" class="view-recipe">View Full Recipe</a>
            </div>
            `;

            recipesContainer.appendChild(recipeCard);
        });
    }

    // Setup event listeners
    function setupEventListeners() {
        // Search functionality
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keyup', function(event) {
            if (event.key === 'Enter') {
                performSearch();
            }
        });

        // Filter functionality
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.getAttribute('data-filter');
                applyFilters();
            });
        });
    }

    // Perform search
    function performSearch() {
        currentSearch = searchInput.value.trim().toLowerCase();
        applyFilters();
    }

    // Apply both search and filter
    function applyFilters() {
        let filteredRecipes = recipes;

        // Apply search filter
        if (currentSearch) {
            filteredRecipes = filteredRecipes.filter(recipe =>
                recipe.label.toLowerCase().includes(currentSearch) ||
                recipe.ingredientLines.some(ingredient =>
                    ingredient.toLowerCase().includes(currentSearch)
                )
            );
        }

        // Apply category filter
        if (currentFilter !== 'all') {
            filteredRecipes = filteredRecipes.filter(recipe =>
                recipe.mealType && recipe.mealType.includes(currentFilter)
            );
        }

        displayRecipes(filteredRecipes);
    }

    function getRecipes() {
        return [
            {
                label: "Chicken Curry",
                image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
                totalTime: 45,
                yield: 4,
                ingredientLines: [
                    "500g of chicken breast, cubed",
                    "2 tbsp of curry powder",
                    "1 onion, chopped",
                    "2 cloves garlic, minced",
                    "1 cup of coconut milk",
                    "1 tbsp of vegetable oil",
                    "Salt to taste"
                ],
                url: "https://example.com/chicken-curry",
                mealType: ["main course"]
            },
            {
                label: "Vegetable Stir Fry",
                image: "https://plus.unsplash.com/premium_photo-1664475934279-2631a25c42ce?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
                totalTime: 25,
                yield: 2,
                ingredientLines: [
                    "2 cups of mixed vegetables (Bell peppers, broccoli, carrots)",
                    "2 tbsp of soy sauce",
                    "1 tbsp of sesame oil",
                    "1 clove garlic, minced",
                    "1 tsp of ginger, grated",
                    "2 tbsps of vegetable oil",
                ],
                url: "https://example.com/vegetable-stir-fry",
                mealType: ["main course", "vegetarian"]
            },
            {
                label: "Chocolate Cake",
                image: "https://plus.unsplash.com/premium_photo-1715015440855-7d95cf92608a?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
                totalTime: 60,
                yield: 8,
                ingredientLines: [
                    "2 cups of flour",
                    "1 cup of cocoa powder",
                    "1.5 cups of sugar",
                    "2 eggs",
                    "1 cup of milk",
                    "1/2 cup of vegetable oil",
                    "2 tsp of baking powder"
                ],
                url: "https://example.com/chocolate-cake",
                mealType: ["dessert"]
            },
            {
                label: "Avocado Toast",
                image: "https://images.unsplash.com/photo-1687276287139-88f7333c8ca4?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
                totalTime: 10,
                yield: 1,
                ingredientLines: [
                    "2 slices of wholegrain bread",
                    "1 ripe avocado",
                    "1 tbsp of lemon juice",
                    "Salt and pepper to taste",
                    "Red pepper flakes (optional)",
                    "2 eggs (optional)",
                ],
                url: "https://example.com/avocado-toast",
                mealType: ["breakfast", "vegetarian"]
            },
            {
                label: "Greek Salad",
                image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?q=80&w=778&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
                totalTime: 15,
                yield: 4,
                ingredientLines: [
                    "2 cups of cucumber, diced",
                    "2 cups of tomato, diced",
                    "1/2 cup of red onion, sliced",
                    "1/2 cup of feta cheese, crumbled",
                    "1/4 cup of kalamata olives",
                    "2 tbsp of olive oil",
                    "1 tbsp of lemon juice",
                    "1 tsp of dried oregano"
                ],
                url: "https://example.com/greek-salad",
                mealType: ["main course", "vegetarian"]
            },
            {
                label: "Berry Smoothie",
                image: "https://images.unsplash.com/photo-1615478503562-ec2d8aa0e24e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
                totalTime: 5,
                yield: 2,
                ingredientLines: [
                    "1 cup of mixed berries (frozen)",
                    "1 banana",
                    "1 cup of yoghurt",
                    "1/2 cup of milk",
                    "1 tbsp of honey (optional)",
                ],
                url: "https://example.com/berry-smoothie",
                mealType: ["breakfast", "vegetarian"]
            }
        ];
    }
});