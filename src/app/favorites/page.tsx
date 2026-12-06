"use client";

import Link from "next/link";
import {
  Award,
  Heart,
  HeartOff,
  Home,
  ShoppingBasket,
  User,
  UtensilsCrossed,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { DishCard } from "@/components/DishCard";

export default function FavoritesPage() {
  const { favorites, cartCount, addAllToCart } = useStore();

  return (
    <div className="page-wrap grid grid-cols-1 items-start gap-6 pb-12 pt-7 lg:grid-cols-[200px_1fr]">
      {/* Left sidebar matching Ember's reference design */}
      <aside className="flex flex-col gap-3">
        <div className="rounded-[14px] bg-forest p-4 text-white">
          <div className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-[#f4ead2] text-forest">
            <User className="h-[18px] w-[18px]" />
          </div>
          <h3 className="font-serif text-sm font-semibold">Alex Morgan</h3>
          <p className="mb-3 text-[10px] text-[#a9bbb4]">
            alex.morgan@email.com
          </p>
          <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-gold">
            <Award className="h-3 w-3" />
            Gold Tier · 1,240 pts
          </div>
        </div>

        <nav className="ember-card flex flex-col gap-1 p-2 text-xs font-medium">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-[#f5f0e3]"
          >
            <Home className="h-4 w-4" /> Home
          </Link>
          <Link
            href="/menu"
            className="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-[#f5f0e3]"
          >
            <UtensilsCrossed className="h-4 w-4" /> Order Menu
          </Link>
          <Link
            href="/favorites"
            className="flex items-center justify-between rounded-lg bg-forest px-2.5 py-2 text-white"
          >
            <span className="flex items-center gap-2">
              <Heart className="h-4 w-4" /> Favorites
            </span>
            <span className="rounded-full bg-ember px-1.5 text-[10px]">
              {favorites.length}
            </span>
          </Link>
          <Link
            href="/cart"
            className="flex items-center justify-between rounded-lg px-2.5 py-2 hover:bg-[#f5f0e3]"
          >
            <span className="flex items-center gap-2">
              <ShoppingBasket className="h-4 w-4" /> My Cart
            </span>
            {cartCount > 0 && (
              <span className="rounded-full bg-ember px-1.5 text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </aside>

      {/* --- FAVORITES GRID --- */}
      <main>
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-2xl font-bold">Favorites</h1>
            <p className="mt-0.5 text-xs text-[#8b8579]">
              {favorites.length} dish{favorites.length === 1 ? "" : "es"} saved
              to your wishlist.
            </p>
          </div>

          {favorites.length > 0 && (
            <button
              type="button"
              onClick={() => addAllToCart(favorites)}
              className="btn-ember px-7 py-3 text-xs"
            >
              Add All to Cart
            </button>
          )}
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        ) : (
          <div className="ember-card flex flex-col items-center gap-3 px-6 py-16 text-center text-xs text-[#8b8579]">
            <HeartOff className="h-8 w-8" />
            <p>
              No favorites yet. Tap the heart on any dish to save it here.
            </p>
            <Link href="/menu" className="btn-forest mt-1 px-6 py-2.5 text-xs">
              Explore Menu
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
