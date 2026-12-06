"use client";

import { useState } from "react";
import { Check, Heart, Minus, Plus, ShoppingBasket } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMoney } from "@/lib/format";
import type { Dish } from "@/types/dish";

// Interactive quantity stepper, Add to Cart, and Save buttons for the Dish Detail page
export function AddToCartBox({ dish }: { dish: Dish }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const saved = isFavorite(dish.id);

  // Add the chosen quantity to the cart and briefly show confirmation
  function handleAdd() {
    addToCart(dish, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {/* Quantity selector */}
      <div className="flex items-center gap-2 rounded-full border border-line bg-white px-2 py-1.5">
        <button
          type="button"
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          aria-label="Decrease quantity"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-cream hover:bg-sand"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[24px] text-center text-sm font-semibold">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => setQuantity(quantity + 1)}
          aria-label="Increase quantity"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-cream hover:bg-sand"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Add to Cart button */}
      <button
        type="button"
        onClick={handleAdd}
        className={`flex flex-1 items-center justify-center gap-2 px-6 py-3.5 text-xs ${
          added ? "btn-ember" : "btn-forest"
        }`}
      >
        {added ? (
          <>
            <Check className="h-4 w-4" />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingBasket className="h-4 w-4" />
            Add to Cart · {formatMoney(dish.price * quantity)}
          </>
        )}
      </button>

      {/* Favorite toggle button */}
      <button
        type="button"
        onClick={() => toggleFavorite(dish)}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-3.5 text-xs font-semibold ${
          saved
            ? "border-ember/30 bg-ember/10 text-ember"
            : "border-line bg-white hover:bg-[#f5f0e3]"
        }`}
      >
        <Heart className={`h-4 w-4 ${saved ? "fill-ember text-ember" : ""}`} />
        <span>{saved ? "Saved" : "Save"}</span>
      </button>
    </div>
  );
}
