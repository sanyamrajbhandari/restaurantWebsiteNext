"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Heart, ShoppingBasket } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/favorites", label: "Favorites" },
  { href: "/cart", label: "Cart" },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, favorites } = useStore();

  // Highlight the active page in the navbar
  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="page-wrap flex flex-wrap items-center justify-between gap-4 py-3.5">
        {/* Brand logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-ember text-ember">
            <Flame className="h-[15px] w-[15px]" />
          </span>
          <span className="font-serif text-xl font-bold tracking-wide">
            EMBER
          </span>
        </Link>

        {/* Main navigation links */}
        <nav className="flex items-center gap-6 text-xs font-medium sm:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`py-1 transition-colors hover:text-ember ${
                isActive(link.href)
                  ? "font-semibold text-ember"
                  : "text-neutral-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Quick Favorites and Cart count buttons */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/favorites"
            aria-label="Favorites"
            className="relative grid h-9 w-9 place-items-center rounded-full border border-[#e6dfcc] bg-[#f1ebdc] hover:bg-[#ebe3cf]"
          >
            <Heart className="h-4 w-4 text-neutral-800" />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-forest px-1 text-[10px] font-semibold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative grid h-9 w-9 place-items-center rounded-full bg-forest text-white hover:bg-forest-2"
          >
            <ShoppingBasket className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-ember px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
