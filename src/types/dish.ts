// One ingredient + amount pair (e.g. "Olive Oil" - "2 tbsp")
export interface IngredientItem {
  name: string;
  measure: string;
}

// Main dish object used across Home, Menu, Favorites, Cart, and Dish Detail
export interface Dish {
  id: string;
  name: string;
  category: string;
  area: string;
  price: number;
  time: number;
  rating: number;
  image: string;
  instructions: string;
  ingredients: IngredientItem[];
}

// Menu category returned by TheMealDB
export interface Category {
  id: string;
  name: string;
  thumb: string;
}

// One item inside the shopping cart
export interface CartItem {
  dish: Dish;
  quantity: number;
}
