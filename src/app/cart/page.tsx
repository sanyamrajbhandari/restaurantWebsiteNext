"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBasket,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMoney } from "@/lib/format";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Calculate flat delivery fee, 8% tax, and final total
  const delivery = cart.length > 0 ? 3.5 : 0;
  const tax = cartSubtotal * 0.08;
  const total = cartSubtotal + delivery + tax;

  // Simulate placing an order and clearing the cart
  function handlePlaceOrder() {
    setOrderPlaced(true);
    clearCart();
  }

  return (
    <main className="page-wrap pb-14 pt-7">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <Link
            href="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-ember"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Menu
          </Link>
          <h1 className="mt-2 font-serif text-3xl font-bold">Your Cart</h1>
          <p className="text-xs text-[#8b8579]">
            {cartCount} {cartCount === 1 ? "item" : "items"} in your order.
          </p>
        </div>

        {cart.length > 0 && !orderPlaced && (
          <button
            type="button"
            onClick={clearCart}
            className="cursor-pointer text-xs font-semibold text-[#8b8579] hover:text-ember"
          >
            Clear Cart
          </button>
        )}
      </div>

      {orderPlaced ? (
        <div className="ember-card mx-auto flex max-w-md flex-col items-center gap-3 px-6 py-14 text-center">
          <CheckCircle2 className="h-12 w-12 text-forest" />
          <h2 className="font-serif text-2xl font-bold">Order Confirmed!</h2>
          <p className="text-xs text-[#6d675c]">
            Your dishes are being prepared fresh in the Ember kitchen.
          </p>
          <Link href="/menu" className="btn-ember mt-2 px-6 py-3 text-xs">
            Order More Dishes
          </Link>
        </div>
      ) : cart.length === 0 ? (
        <div className="ember-card flex flex-col items-center gap-3 px-6 py-16 text-center">
          <ShoppingBasket className="h-8 w-8 text-[#8b8579]" />
          <h2 className="font-serif text-xl font-bold">Your cart is empty</h2>
          <p className="text-xs text-[#8b8579]">
            Browse our menu and add dishes to get started.
          </p>
          <Link href="/menu" className="btn-forest mt-1 px-6 py-2.5 text-xs">
            Explore Menu
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_340px]">
          {/* Cart item list */}
          <div className="flex flex-col gap-3">
            {cart.map(({ dish, quantity }) => (
              <div
                key={dish.id}
                className="ember-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-24 w-full shrink-0 rounded-xl object-cover sm:w-28"
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/dish/${dish.id}`}
                      className="font-serif text-base font-bold hover:text-ember"
                    >
                      {dish.name}
                    </Link>
                    <span className="text-sm font-bold text-ember">
                      {formatMoney(dish.price * quantity)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-full border border-line bg-cream px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(dish.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="grid h-6 w-6 cursor-pointer place-items-center rounded-full hover:bg-sand"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-[20px] text-center text-xs font-semibold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(dish.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="grid h-6 w-6 cursor-pointer place-items-center rounded-full hover:bg-sand"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(dish.id)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#8b8579] hover:text-ember"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* --- ORDER SUMMARY --- */}
          <aside className="ember-card p-6 lg:sticky lg:top-24">
            <h2 className="mb-4 font-serif text-xl font-bold">Order Summary</h2>

            <div className="space-y-2 text-xs text-[#6d675c]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-neutral-900">
                  {formatMoney(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="font-semibold text-neutral-900">
                  {formatMoney(delivery)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span className="font-semibold text-neutral-900">
                  {formatMoney(tax)}
                </span>
              </div>
              <hr className="my-2 border-line" />
              <div className="flex justify-between text-base font-bold text-neutral-900">
                <span className="font-serif">Total</span>
                <span className="text-ember">{formatMoney(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="btn-ember mt-5 w-full py-3.5 text-xs"
            >
              Place Order · {formatMoney(total)}
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
