import type { Category, Dish, IngredientItem } from "@/types/dish";

// Free, keyless TheMealDB API base URL
const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Shape of a single meal object returned by TheMealDB
interface MealDBItem {
  idMeal: string;
  strMeal: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  strMealThumb?: string;
  [key: string]: string | undefined;
}

// Shape of a category object returned by /categories.php
interface MealDBCategory {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
}

// Convert a MealDB object into our simple Dish type (adding price, prep time & rating)
function toDish(meal: MealDBItem, fallbackCategory = "Chef's Special"): Dish {
  // Use the meal's numeric ID to create a consistent price ($12-$21), time (15-24m), and rating
  const num = Number(meal.idMeal) || 1;
  const price = 12 + (num % 10);
  const time = 15 + (num % 10);
  const rating = Number((4.5 + (num % 5) * 0.1).toFixed(1));

  // TheMealDB stores ingredients in 20 numbered keys (strIngredient1..20)
  const ingredients: IngredientItem[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim() || "";
    if (name) {
      ingredients.push({ name, measure });
    }
  }

  return {
    id: meal.idMeal,
    name: meal.strMeal,
    category: meal.strCategory || fallbackCategory,
    area: meal.strArea || "International",
    price,
    time,
    rating,
    image: meal.strMealThumb || "",
    instructions: meal.strInstructions || "",
    ingredients,
  };
}

// --- API FETCHERS ---

// Fetch the top 8 restaurant-friendly menu categories
export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/categories.php`);
  if (!res.ok) return [];

  const data = await res.json();
  const list: MealDBCategory[] = data.categories || [];

  return list
    .filter((cat) => cat.strCategory !== "Miscellaneous")
    .slice(0, 8)
    .map((cat) => ({
      id: cat.idCategory,
      name: cat.strCategory,
      thumb: cat.strCategoryThumb,
    }));
}

// Fetch a list of featured dishes for the Home and default Menu pages
export async function getFeaturedDishes(): Promise<Dish[]> {
  const res = await fetch(`${BASE_URL}/search.php?s=chicken`);
  if (!res.ok) return [];

  const data = await res.json();
  const meals: MealDBItem[] = data.meals || [];

  return meals.slice(0, 12).map((meal) => toDish(meal));
}

// Fetch dishes belonging to a specific category (e.g. "Seafood", "Pasta")
export async function getDishesByCategory(category: string): Promise<Dish[]> {
  const res = await fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`
  );
  if (!res.ok) return [];

  const data = await res.json();
  const meals: MealDBItem[] = data.meals || [];

  return meals.slice(0, 16).map((meal) => toDish(meal, category));
}

// Search dishes by name (used by the Menu search bar)
export async function searchDishes(query: string): Promise<Dish[]> {
  const res = await fetch(
    `${BASE_URL}/search.php?s=${encodeURIComponent(query)}`
  );
  if (!res.ok) return [];

  const data = await res.json();
  const meals: MealDBItem[] = data.meals || [];

  return meals.slice(0, 16).map((meal) => toDish(meal));
}

// Fetch one dish's full details (ingredients + instructions) by its ID
export async function getDishById(id: string): Promise<Dish | null> {
  const res = await fetch(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`
  );
  if (!res.ok) return null;

  const data = await res.json();
  const meal: MealDBItem | undefined = data.meals?.[0];

  return meal ? toDish(meal) : null;
}
