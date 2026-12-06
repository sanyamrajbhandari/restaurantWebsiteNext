"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Clock, Heart, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMoney } from "@/lib/format";
import type { Dish } from "@/types/dish";

// Reusable dish card displayed on Home, Menu, Favorites, and Related Dishes
export function DishCard({ dish }: { dish: Dish }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const [added, setAdded] = useState(false);

  const saved = isFavorite(dish.id);

  // Add dish to cart and briefly flip the button to "Added"
  function handleAdd() {
    addToCart(dish, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="ember-card group overflow-hidden pb-3.5 transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Dish photo with category badge and heart toggle */}
      <div className="relative aspect-[1.43/1] overflow-hidden bg-sand">
        <Link href={`/dish/${dish.id}`} className="block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        <span className="absolute left-2 top-2 rounded-full bg-forest px-2.5 py-1 text-[10px] font-semibold text-white">
          {dish.category}
        </span>

        <button
          type="button"
          onClick={() => toggleFavorite(dish)}
          aria-label={saved ? "Remove from favorites" : "Save to favorites"}
          className="absolute right-2 top-2 grid h-7 w-7 cursor-pointer place-items-center rounded-full bg-white shadow transition hover:scale-110"
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              saved ? "fill-ember text-ember" : "text-neutral-500"
            }`}
          />
        </button>
      </div>

      {/* Title, price, prep time, rating, and Add to Cart button */}
      <div className="px-3 pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <Link
            href={`/dish/${dish.id}`}
            className="line-clamp-1 font-serif text-sm font-bold hover:text-ember"
          >
            {dish.name}
          </Link>
          <span className="shrink-0 text-sm font-bold text-ember">
            {formatMoney(dish.price)}
          </span>
        </div>

        <div className="mt-1.5 flex items-center gap-3 text-[11px] text-[#6d675c]">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {dish.time} min
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-neutral-800">
            <Star className="h-3 w-3 fill-gold text-gold" />
            {dish.rating.toFixed(1)}
          </span>
        </div>

        <hr className="my-2.5 border-line" />

        <button
          type="button"
          onClick={handleAdd}
          className={`flex w-full items-center justify-center gap-1.5 py-2.5 text-xs ${
            added ? "btn-ember" : "btn-forest"
          }`}
        >
          {added ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added
            </>
          ) : (
            "+ Add to Cart"
          )}
        </button>
      </div>
    </article>
  );
}
