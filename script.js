const recipes = [
  {
    name: "Classic Beef Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    ingredients: [
      "500g ground beef",
      "1 tsp salt",
      "1 tsp pepper",
      "2 slices cheddar cheese",
      "Burger bun",
      "Lettuce, tomato, onion"
    ],
    instructions: [
      "Mix beef with salt and pepper.",
      "Form into patties.",
      "Cook 4-5 min each side.",
      "Melt cheese on top.",
      "Assemble burger with veggies."
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "35g",
      sodium: "920mg"
    }
  },

  {
    name: "Chicken Alfredo Pasta",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
    ingredients: [
      "200g pasta",
      "Chicken breast",
      "Cream",
      "Parmesan",
      "Garlic",
      "Butter"
    ],
    instructions: [
      "Boil pasta.",
      "Cook chicken until golden.",
      "Prepare Alfredo sauce.",
      "Mix everything together."
    ],
    nutrition: {
      calories: "720 kcal",
      protein: "45g",
      carbs: "60g",
      fat: "32g",
      sodium: "640mg"
    }
  },

  {
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop",
    ingredients: [
      "Pizza dough",
      "Tomato sauce",
      "Mozzarella",
      "Basil",
      "Olive oil"
    ],
    instructions: [
      "Spread the sauce on the dough.",
      "Add cheese.",
      "Bake for 12 min.",
      "Add basil before serving."
    ],
    nutrition: {
      calories: "550 kcal",
      protein: "22g",
      carbs: "70g",
      fat: "20g",
      sodium: "890mg"
    }
  }
];
const mealName = document.getElementById("meal-name");
const mealImage = document.getElementById("meal-image");
const ingredientsList = document.getElementById("ingredients");
const instructionsList = document.getElementById("instructions");
const nutritionCalories = document.getElementById("nut-cal");
const nutritionProtein = document.getElementById("nut-pro");
const nutritionCarbs = document.getElementById("nut-carb");
const nutritionFat = document.getElementById("nut-fat");
const nutritionSodium = document.getElementById("nut-sodium");
const btnRandom = document.getElementById("btn-random");
function showRandomRecipe() {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  const recipe = recipes[randomIndex];

  mealName.textContent = recipe.name;
  mealImage.src = recipe.image;

  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ingredientsList.appendChild(li);
  });
  instructionsList.innerHTML = "";
  recipe.instructions.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    instructionsList.appendChild(li);
  });

  nutritionCalories.textContent = recipe.nutrition.calories;
  nutritionProtein.textContent = recipe.nutrition.protein;
  nutritionCarbs.textContent = recipe.nutrition.carbs;
  nutritionFat.textContent = recipe.nutrition.fat;
  nutritionSodium.textContent = recipe.nutrition.sodium;
}
window.onload = showRandomRecipe;
btnRandom.addEventListener("click", showRandomRecipe);

const tabIng = document.getElementById('tab-ing');
const tabInst = document.getElementById('tab-inst');
const tabNut = document.getElementById('tab-nut');

const ingredientsBox = document.getElementById('ingredients-box');
const instructionsBox = document.getElementById('instructions-box');
const nutritionBox = document.getElementById('nutrition-box');

tabIng.addEventListener('click', () => {
    tabIng.classList.add('active');
    tabInst.classList.remove('active');
    tabNut.classList.remove('active');
    
    ingredientsBox.style.display = 'block';
    instructionsBox.style.display = 'none';
    nutritionBox.style.display = 'none';
});

tabInst.addEventListener('click', () => {
    tabIng.classList.remove('active');
    tabInst.classList.add('active');
    tabNut.classList.remove('active');
    
    ingredientsBox.style.display = 'none';
    instructionsBox.style.display = 'block';
    nutritionBox.style.display = 'none';
});

tabNut.addEventListener('click', () => {
    tabIng.classList.remove('active');
    tabInst.classList.remove('active');
    tabNut.classList.add('active');
    
    ingredientsBox.style.display = 'none';
    instructionsBox.style.display = 'none';
    nutritionBox.style.display = 'block';
});
