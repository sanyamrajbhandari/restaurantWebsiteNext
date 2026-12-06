import Link from "next/link";
import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-[#f5efe2]">
      <div className="page-wrap flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-ember text-ember">
            <Flame className="h-[15px] w-[15px]" />
          </span>
          <span className="font-serif text-lg font-bold tracking-wide">
            EMBER
          </span>
        </Link>

        <nav className="flex gap-6 text-xs font-medium text-neutral-700">
          <Link href="/" className="hover:text-ember">Home</Link>
          <Link href="/menu" className="hover:text-ember">Menu</Link>
          <Link href="/favorites" className="hover:text-ember">Favorites</Link>
          <Link href="/cart" className="hover:text-ember">Cart</Link>
        </nav>

        <p className="text-[11px] text-[#8b8579]">
          Powered by TheMealDB · © Ember Kitchen
        </p>
      </div>
    </footer>
  );
}
