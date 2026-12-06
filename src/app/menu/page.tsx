"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import {
  getCategories,
  getDishesByCategory,
  getFeaturedDishes,
  searchDishes,
} from "@/lib/mealdb";
import { DishCard } from "@/components/DishCard";
import type { Category, Dish } from "@/types/dish";

export default function MenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);

  // Load categories and initial dishes when the Menu page opens
  useEffect(() => {
    async function loadInitial() {
      const params = new URLSearchParams(window.location.search);
      const urlCategory = params.get("category") || "All";

      setActiveCategory(urlCategory);
      setLoading(true);

      const [cats, list] = await Promise.all([
        getCategories(),
        urlCategory === "All"
          ? getFeaturedDishes()
          : getDishesByCategory(urlCategory),
      ]);

      setCategories(cats);
      setDishes(list);
      setLoading(false);
    }

    loadInitial();
  }, []);

  // Fetch dishes for a selected category pill
  async function handleCategoryClick(category: string) {
    setActiveCategory(category);
    setSearchText("");
    setLoading(true);

    const list =
      category === "All"
        ? await getFeaturedDishes()
        : await getDishesByCategory(category);

    setDishes(list);
    setLoading(false);
  }

  // Search TheMealDB when the user submits the search form
  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = searchText.trim();
    if (!trimmed) return;

    setActiveCategory("Search");
    setLoading(true);
    const results = await searchDishes(trimmed);
    setDishes(results);
    setLoading(false);
  }

  // --- MENU UI ---
  return (
    <main className="page-wrap pb-12 pt-7">
      {/* Page title and search form */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ember">
            Live Kitchen Menu
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold">Our Menu</h1>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8b8579]" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search dishes (e.g. pasta)..."
              className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-xs outline-none focus:border-forest sm:w-64"
            />
          </div>
          <button type="submit" className="btn-forest px-5 py-2.5 text-xs">
            Search
          </button>
        </form>
      </div>

      {/* Category filter pills */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => handleCategoryClick("All")}
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
            activeCategory === "All"
              ? "bg-forest text-white"
              : "border border-line bg-white text-neutral-700 hover:bg-[#f5f0e3]"
          }`}
        >
          All
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleCategoryClick(cat.name)}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold ${
              activeCategory === cat.name
                ? "bg-forest text-white"
                : "border border-line bg-white text-neutral-700 hover:bg-[#f5f0e3]"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Dish results grid */}
      {loading ? (
        <p className="py-12 text-center text-sm text-[#8b8579]">
          Loading dishes from the kitchen...
        </p>
      ) : dishes.length === 0 ? (
        <div className="ember-card py-14 text-center">
          <p className="text-sm text-[#8b8579]">
            No dishes found. Try another search or category.
          </p>
          <button
            type="button"
            onClick={() => handleCategoryClick("All")}
            className="btn-forest mt-4 px-5 py-2.5 text-xs"
          >
            Show Featured Menu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      )}
    </main>
  );
}
