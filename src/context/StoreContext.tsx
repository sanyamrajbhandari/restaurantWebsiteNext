"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { CartItem, Dish } from "@/types/dish";

// Shape of the shared Cart & Favorites state available to every page
interface StoreContextType {
  cart: CartItem[];
  favorites: Dish[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (dish: Dish, quantity?: number) => void;
  addAllToCart: (dishes: Dish[]) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  removeFromCart: (dishId: string) => void;
  clearCart: () => void;
  toggleFavorite: (dish: Dish) => void;
  isFavorite: (dishId: string) => boolean;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Dish[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load saved cart and favorites from localStorage once when the app opens
  useEffect(() => {
    const timer = setTimeout(() => {
      const savedCart = localStorage.getItem("ember_cart");
      const savedFavs = localStorage.getItem("ember_favorites");

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
      setLoaded(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Save cart and favorites to localStorage whenever they change
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("ember_cart", JSON.stringify(cart));
    localStorage.setItem("ember_favorites", JSON.stringify(favorites));
  }, [cart, favorites, loaded]);

  // --- CART & FAVORITE ACTIONS ---

  // Add a dish to the cart (or increase its quantity if it's already there)
  function addToCart(dish: Dish, quantity = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { dish, quantity }];
    });
  }

  // Add every dish in a list (used by "Add All to Cart" on the Favorites page)
  function addAllToCart(dishes: Dish[]) {
    for (const dish of dishes) {
      addToCart(dish, 1);
    }
  }

  // Change an item's quantity, or remove it if quantity drops to 0
  function updateQuantity(dishId: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(dishId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.dish.id === dishId ? { ...item, quantity } : item
      )
    );
  }

  // Remove a single item from the cart
  function removeFromCart(dishId: string) {
    setCart((prev) => prev.filter((item) => item.dish.id !== dishId));
  }

  // Empty the entire cart (after placing an order or clicking Clear)
  function clearCart() {
    setCart([]);
  }

  // Add a dish to Favorites if it isn't saved yet, or remove it if it is
  function toggleFavorite(dish: Dish) {
    setFavorites((prev) => {
      const exists = prev.some((d) => d.id === dish.id);
      if (exists) {
        return prev.filter((d) => d.id !== dish.id);
      }
      return [dish, ...prev];
    });
  }

  // Check if a dish is currently in Favorites (to color the heart icon)
  function isFavorite(dishId: string) {
    return favorites.some((d) => d.id === dishId);
  }

  // Total number of items and total price in the cart
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.dish.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        favorites,
        cartCount,
        cartSubtotal,
        addToCart,
        addAllToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

// Custom hook so any component can easily read cart & favorites state
export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
